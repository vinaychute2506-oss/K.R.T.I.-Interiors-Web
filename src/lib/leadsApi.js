import { supabase } from './supabase';

export const LEAD_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'follow_up', label: 'Follow-Up' },
  { value: 'converted', label: 'Converted' }
];

function ensureSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.');
  }
  return supabase;
}

export async function submitLead({
  full_name,
  email,
  phone,
  service = 'Turnkey Solutions',
  budget = null,
  message = '',
  inquiry_type = 'contact'
}) {
  const client = ensureSupabase();

  const cleanName = (full_name || '').trim();
  const cleanEmail = (email || '').trim();
  const cleanPhone = (phone || '').trim();

  if (cleanName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (cleanPhone.length < 7) {
    throw new Error('Please enter a valid phone number.');
  }
  if (!['contact', 'consultation'].includes(inquiry_type)) {
    throw new Error('Invalid inquiry type.');
  }

  const leadId = crypto.randomUUID();
  const { error } = await client.from('leads').insert([
    {
      id: leadId,
      full_name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      service: (service || 'Turnkey Solutions').trim(),
      budget: budget || null,
      message: (message || '').trim() || null,
      inquiry_type,
      status: 'new'
    }
  ]);

  if (error) {
    throw new Error(error.message || 'Failed to submit enquiry. Please try again.');
  }

  // Email notifications remain safely disabled until Phase 6A (Resend + Edge Function) is activated
  if (import.meta.env?.VITE_ENABLE_EMAIL_NOTIFICATIONS === 'true') {
    client.functions.invoke('notify-enquiry', { body: { leadId } }).catch(() => {});
  }
}

export async function checkIsAdmin(userId) {
  const client = ensureSupabase();
  if (!userId) return false;
  const { data, error } = await client
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();

  if (error || !data) return false;
  return true;
}

export async function signInAdmin(email, password) {
  const client = ensureSupabase();
  const { data, error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password
  });

  if (error) {
    throw new Error(error.message || 'Invalid login credentials.');
  }

  const isAdmin = await checkIsAdmin(data.user?.id);
  if (!isAdmin) {
    await client.auth.signOut();
    throw new Error('Access denied. This account is not authorized as an administrator.');
  }

  return data.session;
}

export async function signOutAdmin() {
  const client = ensureSupabase();
  await client.auth.signOut();
}

export async function getAdminSession() {
  const client = ensureSupabase();
  const { data: { session } } = await client.auth.getSession();
  if (!session?.user) return null;

  const isAdmin = await checkIsAdmin(session.user.id);
  if (!isAdmin) return null;
  return session;
}

export async function fetchLeads() {
  const client = ensureSupabase();
  const { data, error } = await client
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Failed to fetch enquiries.');
  }
  return data || [];
}

export async function updateLeadStatus(id, status) {
  const client = ensureSupabase();
  const { data, error } = await client
    .from('leads')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to update lead status.');
  }
  return data;
}
