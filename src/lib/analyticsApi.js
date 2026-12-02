import { supabase } from './supabase.js';

export const STATUS_LABELS = {
  new: 'New',
  contacted: 'Contacted',
  follow_up: 'Follow-Up',
  converted: 'Converted'
};

/**
 * Paginated fetch so large lead datasets are never silently truncated at 1,000 rows.
 */
export async function fetchAllLeadsForAnalytics() {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const PAGE_SIZE = 1000;
  let from = 0;
  const allRows = [];

  while (true) {
    const { data, error } = await supabase
      .from('leads')
      .select('id, full_name, email, phone, service, budget, inquiry_type, status, created_at')
      .order('created_at', { ascending: false })
      .range(from, from + PAGE_SIZE - 1);

    if (error) {
      throw new Error(error.message || 'Failed to load analytics data.');
    }
    if (!data || data.length === 0) break;
    allRows.push(...data);
    if (data.length < PAGE_SIZE) break;
    from += PAGE_SIZE;
  }

  return allRows;
}

export function toLocalDateKey(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function toLocalMonthKey(isoString) {
  const dateKey = toLocalDateKey(isoString);
  return dateKey ? dateKey.slice(0, 7) : '';
}

export function filterLeadsForAnalytics(leads, { startDate = '', endDate = '', service = 'all', status = 'all' } = {}) {
  return (leads || []).filter((lead) => {
    const dateKey = toLocalDateKey(lead.created_at);
    if (startDate && dateKey && dateKey < startDate) return false;
    if (endDate && dateKey && dateKey > endDate) return false;
    if (service !== 'all' && (lead.service || 'Unspecified') !== service) return false;
    if (status !== 'all' && lead.status !== status) return false;
    return true;
  });
}

export function computeLeadAnalytics(leads) {
  const list = leads || [];
  const total = list.length;
  const statusCounts = { new: 0, contacted: 0, follow_up: 0, converted: 0 };
  const monthMap = new Map();
  const serviceMap = new Map();

  for (const lead of list) {
    if (Object.hasOwn(statusCounts, lead.status)) {
      statusCounts[lead.status] += 1;
    }

    const month = toLocalMonthKey(lead.created_at) || 'Unknown';
    if (!monthMap.has(month)) {
      monthMap.set(month, { month, total: 0, converted: 0 });
    }
    const mEntry = monthMap.get(month);
    mEntry.total += 1;
    if (lead.status === 'converted') mEntry.converted += 1;

    const svc = (lead.service || 'Unspecified').trim() || 'Unspecified';
    serviceMap.set(svc, (serviceMap.get(svc) || 0) + 1);
  }

  const conversionRate = total > 0 ? Number(((statusCounts.converted / total) * 100).toFixed(1)) : 0;

  const monthlyTrends = Array.from(monthMap.values()).sort((a, b) => a.month.localeCompare(b.month));
  const serviceDistribution = Array.from(serviceMap.entries())
    .map(([service, count]) => ({
      service,
      count,
      percentage: total > 0 ? Number(((count / total) * 100).toFixed(1)) : 0
    }))
    .sort((a, b) => b.count - a.count);

  const statusDistribution = Object.entries(statusCounts).map(([status, count]) => ({
    status,
    label: STATUS_LABELS[status] || status,
    count,
    percentage: total > 0 ? Number(((count / total) * 100).toFixed(1)) : 0
  }));

  return {
    total,
    ...statusCounts,
    conversionRate,
    monthlyTrends,
    serviceDistribution,
    statusDistribution
  };
}

/**
 * Escapes a single CSV cell and neutralizes spreadsheet formula injection (=, +, -, @, tab, CR).
 */
export function escapeCsvCell(value) {
  let str = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function buildAggregatedAnalyticsCsv(analytics) {
  const lines = [
    ['Section', 'Metric / Label', 'Count', 'Secondary Metric'].map(escapeCsvCell).join(',')
  ];

  lines.push(['Summary', 'Total Enquiries', analytics.total, `Conversion Rate: ${analytics.conversionRate}%`].map(escapeCsvCell).join(','));
  for (const s of analytics.statusDistribution) {
    lines.push(['Status', s.label, s.count, `${s.percentage}%`].map(escapeCsvCell).join(','));
  }
  for (const m of analytics.monthlyTrends) {
    lines.push(['Monthly Trend', m.month, m.total, `Converted: ${m.converted}`].map(escapeCsvCell).join(','));
  }
  for (const svc of analytics.serviceDistribution) {
    lines.push(['Service', svc.service, svc.count, `${svc.percentage}%`].map(escapeCsvCell).join(','));
  }

  return lines.join('\r\n');
}

export function buildFilteredLeadsCsv(leads) {
  const headers = ['Date', 'Name', 'Email', 'Phone', 'Inquiry Type', 'Service', 'Budget', 'Status'];
  const rows = (leads || []).map((l) => [
    toLocalDateKey(l.created_at),
    l.full_name,
    l.email,
    l.phone,
    l.inquiry_type,
    l.service,
    l.budget || '',
    STATUS_LABELS[l.status] || l.status
  ]);

  return [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => r.map(escapeCsvCell).join(','))
  ].join('\r\n');
}

/**
 * Phase 6E: Pure monthly reporting summary with Month-over-Month comparison.
 */
export function buildMonthlyReportSummary(leads, targetMonthYYYYMM = null) {
  const now = new Date();
  const currentMonth =
    targetMonthYYYYMM ||
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const [yr, mo] = currentMonth.split('-').map(Number);
  const prevDate = new Date(yr, mo - 2, 1);
  const previousMonth = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

  const currentLeads = (leads || []).filter((l) => toLocalMonthKey(l.created_at) === currentMonth);
  const prevLeads = (leads || []).filter((l) => toLocalMonthKey(l.created_at) === previousMonth);

  const currentStats = computeLeadAnalytics(currentLeads);
  const prevTotal = prevLeads.length;
  const momChangePct =
    prevTotal > 0 ? Number((((currentStats.total - prevTotal) / prevTotal) * 100).toFixed(1)) : null;

  return {
    month: currentMonth,
    previousMonth,
    totalEnquiries: currentStats.total,
    previousMonthTotal: prevTotal,
    momChangePct,
    converted: currentStats.converted,
    pending: currentStats.new + currentStats.contacted,
    followUps: currentStats.follow_up,
    conversionRate: currentStats.conversionRate,
    popularServices: currentStats.serviceDistribution.slice(0, 3)
  };
}
