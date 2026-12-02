import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// Phase 6E Preparation — NOT scheduled or activated until recipient email & schedule are approved.
Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const reportRecipient = Deno.env.get('MONTHLY_REPORT_TO_EMAIL');

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: 'Missing Supabase server configuration' }), { status: 500 });
  }

  // Require server-side service_role authorization so public callers cannot invoke or read summaries
  const authHeader = req.headers.get('Authorization');
  if (authHeader !== `Bearer ${serviceRoleKey}`) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  if (!reportRecipient) {
    return new Response(
      JSON.stringify({ status: 'skipped', reason: 'MONTHLY_REPORT_TO_EMAIL not approved/configured' }),
      { status: 200 }
    );
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const now = new Date();
  const monthPrefix = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;

  const { data: leads, error } = await adminClient
    .from('leads')
    .select('service, status, created_at');

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  const monthly = (leads || []).filter((l) => String(l.created_at).startsWith(monthPrefix));
  const summary = {
    month: monthPrefix,
    total: monthly.length,
    converted: monthly.filter((l) => l.status === 'converted').length,
    follow_up: monthly.filter((l) => l.status === 'follow_up').length,
    pending: monthly.filter((l) => l.status === 'new' || l.status === 'contacted').length
  };

  return new Response(JSON.stringify({ status: 'prepared', summary }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
});
