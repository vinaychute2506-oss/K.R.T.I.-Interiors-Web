import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getPreviousMonthKeyIST(): { reportMonth: string; prevMonth: string } {
  // IST is UTC+05:30
  const nowIst = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const yr = nowIst.getUTCFullYear();
  const mo = nowIst.getUTCMonth(); // 0-based current month; on 1st of month we report previous month
  const target = new Date(Date.UTC(yr, mo - 1, 1));
  const prior = new Date(Date.UTC(yr, mo - 2, 1));
  const fmt = (d: Date) => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  return { reportMonth: fmt(target), prevMonth: fmt(prior) };
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const reportRecipient = Deno.env.get('MONTHLY_REPORT_TO_EMAIL');
  const fromEmail = Deno.env.get('NOTIFICATION_FROM_EMAIL') || 'K.R.T.I. Reports <onboarding@resend.dev>';

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: 'Missing Supabase server configuration' }), { status: 500 });
  }

  const authHeader = req.headers.get('Authorization');
  if (authHeader !== `Bearer ${serviceRoleKey}`) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const { reportMonth, prevMonth } = getPreviousMonthKeyIST();

  // Deduplication: check if already sent for reportMonth
  const { data: existing } = await adminClient
    .from('monthly_reports')
    .select('id, status')
    .eq('report_month', reportMonth)
    .maybeSingle();

  if (existing?.status === 'sent') {
    return new Response(JSON.stringify({ status: 'already_sent', reportMonth }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { data: leads, error: leadsErr } = await adminClient
    .from('leads')
    .select('service, status, created_at');

  if (leadsErr) {
    return new Response(JSON.stringify({ error: leadsErr.message }), { status: 500 });
  }

  const toIstMonth = (iso: string) => {
    const d = new Date(new Date(iso).getTime() + 5.5 * 60 * 60 * 1000);
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  };

  const curr = (leads || []).filter((l) => toIstMonth(l.created_at) === reportMonth);
  const prev = (leads || []).filter((l) => toIstMonth(l.created_at) === prevMonth);

  const total = curr.length;
  const newCount = curr.filter((l) => l.status === 'new').length;
  const contacted = curr.filter((l) => l.status === 'contacted').length;
  const followUp = curr.filter((l) => l.status === 'follow_up').length;
  const converted = curr.filter((l) => l.status === 'converted').length;
  const convRate = total > 0 ? ((converted / total) * 100).toFixed(1) : '0.0';
  const momPct = prev.length > 0 ? (((total - prev.length) / prev.length) * 100).toFixed(1) : 'N/A';

  const svcCounts = new Map<string, number>();
  for (const l of curr) {
    const s = (l.service || 'Unspecified').trim() || 'Unspecified';
    svcCounts.set(s, (svcCounts.get(s) || 0) + 1);
  }
  const topServices = Array.from(svcCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  if (!resendApiKey || !reportRecipient) {
    await adminClient.from('monthly_reports').upsert({
      report_month: reportMonth,
      total_enquiries: total,
      converted,
      status: 'skipped',
      error_message: 'Resend or recipient secret missing',
    }, { onConflict: 'report_month' });

    return new Response(JSON.stringify({ status: 'skipped', reportMonth }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const topServicesHtml = topServices.length
    ? topServices.map(([s, c]) => `<li>${escapeHtml(s)}: <strong>${c}</strong></li>`).join('')
    : '<li>No enquiries recorded in this period.</li>';

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #E8E8E8; border-radius: 10px; overflow: hidden;">
      <div style="background: #1B365D; padding: 24px 28px; border-bottom: 3px solid #D4AF37;">
        <p style="margin: 0; color: #D4AF37; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">K.R.T.I. Monthly Performance Report</p>
        <h1 style="margin: 6px 0 0; color: #FFFFFF; font-size: 22px;">Reporting Period: ${escapeHtml(reportMonth)} (IST)</h1>
      </div>
      <div style="padding: 24px 28px; background: #FFFFFF; color: #222222; line-height: 1.6;">
        <p style="margin-top: 0;">Here is your automated monthly lead &amp; conversion summary compared to <strong>${escapeHtml(prevMonth)}</strong>:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding: 8px 0; color: #666;">Total Enquiries</td><td style="padding: 8px 0; font-weight: 700;">${total} (MoM: ${momPct === 'N/A' ? 'N/A' : `${momPct}%`})</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">New / Contacted</td><td style="padding: 8px 0;">${newCount} New · ${contacted} Contacted</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Outstanding Follow-Ups</td><td style="padding: 8px 0;">${followUp}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Converted Leads</td><td style="padding: 8px 0; font-weight: 700; color: #065F46;">${converted} (${convRate}% conversion rate)</td></tr>
        </table>
        <h3 style="color: #1B365D; margin-bottom: 6px;">Popular Services</h3>
        <ul style="margin-top: 0; padding-left: 20px;">${topServicesHtml}</ul>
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
      to: [reportRecipient],
      subject: `[K.R.T.I.] Monthly Enquiries Report — ${reportMonth}`,
      html,
    }),
  });

  if (!resendResp.ok) {
    const errText = await resendResp.text();
    await adminClient.from('monthly_reports').upsert({
      report_month: reportMonth,
      total_enquiries: total,
      converted,
      status: 'failed',
      error_message: errText.slice(0, 500),
    }, { onConflict: 'report_month' });
    return new Response(JSON.stringify({ status: 'failed', error: errText }), { status: 502 });
  }

  await adminClient.from('monthly_reports').upsert({
    report_month: reportMonth,
    total_enquiries: total,
    converted,
    status: 'sent',
    error_message: null,
    sent_at: new Date().toISOString(),
  }, { onConflict: 'report_month' });

  return new Response(JSON.stringify({ status: 'sent', reportMonth, total, converted }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
});
