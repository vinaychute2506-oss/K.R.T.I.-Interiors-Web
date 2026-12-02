import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    const toEmail = Deno.env.get('NOTIFICATION_TO_EMAIL');
    const fromEmail = Deno.env.get('NOTIFICATION_FROM_EMAIL') || 'K.R.T.I. Enquiries <onboarding@resend.dev>';

    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(JSON.stringify({ error: 'Missing Supabase server configuration' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const leadId = body?.leadId || body?.record?.id;
    if (!leadId) {
      return new Response(JSON.stringify({ error: 'leadId is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: lead, error: fetchError } = await adminClient
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .single();

    if (fetchError || !lead) {
      return new Response(JSON.stringify({ error: 'Lead not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Prevent duplicate notifications
    if (lead.notification_status === 'sent') {
      return new Response(JSON.stringify({ status: 'already_sent' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!resendApiKey || !toEmail) {
      await adminClient
        .from('leads')
        .update({
          notification_status: 'skipped',
          notification_error: 'Email provider secrets not configured yet',
        })
        .eq('id', leadId);

      return new Response(JSON.stringify({ status: 'skipped', reason: 'Secrets not configured' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const typeLabel = lead.inquiry_type === 'consultation' ? 'Priority Consultation' : 'Contact Enquiry';
    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #E8E8E8; border-radius: 10px; overflow: hidden;">
        <div style="background: #1B365D; padding: 24px 28px; border-bottom: 3px solid #D4AF37;">
          <p style="margin: 0; color: #D4AF37; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">K.R.T.I. Interior &amp; Turnkey Contracting</p>
          <h1 style="margin: 6px 0 0; color: #FFFFFF; font-size: 22px;">New ${escapeHtml(typeLabel)}</h1>
        </div>
        <div style="padding: 24px 28px; background: #FFFFFF; color: #222222; line-height: 1.6;">
          <p style="margin-top: 0;">A new enquiry was submitted on <strong>krtiinteriors.com</strong>:</p>
          <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
            <tr><td style="padding: 8px 0; color: #666; width: 140px;">Client Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.full_name)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;">${escapeHtml(lead.email)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Phone</td><td style="padding: 8px 0;">${escapeHtml(lead.phone)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Service</td><td style="padding: 8px 0;">${escapeHtml(lead.service || 'Turnkey Solutions')}</td></tr>
            ${lead.budget ? `<tr><td style="padding: 8px 0; color: #666;">Budget</td><td style="padding: 8px 0;">${escapeHtml(lead.budget)}</td></tr>` : ''}
            <tr><td style="padding: 8px 0; color: #666; vertical-align: top;">Message</td><td style="padding: 8px 0;">${escapeHtml(lead.message || '—')}</td></tr>
          </table>
          <div style="margin-top: 24px;">
            <a href="https://krtiinteriors.com/admin" style="display: inline-block; background: #D4AF37; color: #1B365D; font-weight: 700; text-decoration: none; padding: 12px 22px; border-radius: 6px;">Open Admin Dashboard</a>
          </div>
        </div>
      </div>
    `;

    const resendResp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `[K.R.T.I.] New ${typeLabel} from ${lead.full_name}`,
        html,
      }),
    });

    if (!resendResp.ok) {
      const errText = await resendResp.text();
      await adminClient
        .from('leads')
        .update({ notification_status: 'failed', notification_error: errText.slice(0, 500) })
        .eq('id', leadId);

      return new Response(JSON.stringify({ status: 'failed', error: errText }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await adminClient
      .from('leads')
      .update({
        notification_status: 'sent',
        notification_error: null,
        notified_at: new Date().toISOString(),
      })
      .eq('id', leadId);

    return new Response(JSON.stringify({ status: 'sent' }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
