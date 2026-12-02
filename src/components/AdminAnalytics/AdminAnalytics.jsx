import React, { useState, useEffect, useCallback } from 'react';
import styles from './AdminAnalytics.module.scss';
import {
  STATUS_LABELS,
  fetchAllLeadsForAnalytics,
  filterLeadsForAnalytics,
  computeLeadAnalytics,
  buildAggregatedAnalyticsCsv,
  buildFilteredLeadsCsv,
  buildMonthlyReportSummary
} from '../../lib/analyticsApi';
import { Download, AlertCircle, RotateCcw } from 'lucide-react';

function triggerCsvDownload(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const AdminAnalytics = () => {
  const [rawLeads, setRawLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadData = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await fetchAllLeadsForAnalytics();
      setRawLeads(data);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to retrieve analytics data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const serviceOptions = Array.from(
    new Set(rawLeads.map((l) => (l.service || 'Unspecified').trim() || 'Unspecified'))
  ).sort();

  const filteredLeads = filterLeadsForAnalytics(rawLeads, {
    startDate,
    endDate,
    service: serviceFilter,
    status: statusFilter
  });

  const analytics = computeLeadAnalytics(filteredLeads);
  const monthlyReport = buildMonthlyReportSummary(rawLeads);

  const resetFilters = () => {
    setStartDate('');
    setEndDate('');
    setServiceFilter('all');
    setStatusFilter('all');
  };

  if (loading) {
    return <div className={styles.stateBox}>Loading real-time analytics from Supabase...</div>;
  }

  if (errorMsg) {
    return (
      <div className={styles.errorBox}>
        <AlertCircle size={18} />
        <span>{errorMsg}</span>
      </div>
    );
  }

  const maxMonthlyTotal = Math.max(1, ...analytics.monthlyTrends.map((m) => m.total));

  return (
    <div className={styles.analyticsWrap}>
      {/* Filters & CSV Export */}
      <div className={styles.filterCard}>
        <div className={styles.filterInputs}>
          <div className={styles.filterField}>
            <label htmlFor="ana-start">From Date</label>
            <input
              id="ana-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className={styles.filterField}>
            <label htmlFor="ana-end">To Date</label>
            <input
              id="ana-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className={styles.filterField}>
            <label htmlFor="ana-service">Service</label>
            <select
              id="ana-service"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
            >
              <option value="all">All Services</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterField}>
            <label htmlFor="ana-status">Status</label>
            <select
              id="ana-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {Object.entries(STATUS_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.exportActions}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={resetFilters}
            style={{ color: '#1B365D', borderColor: '#1B365D', padding: '0.55rem 0.9rem', fontSize: '0.82rem' }}
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => triggerCsvDownload('krti-analytics-summary.csv', buildAggregatedAnalyticsCsv(analytics))}
            style={{ color: '#1B365D', borderColor: '#1B365D', padding: '0.55rem 0.9rem', fontSize: '0.82rem' }}
          >
            <Download size={14} />
            <span>Summary CSV (No PII)</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => triggerCsvDownload('krti-filtered-enquiries.csv', buildFilteredLeadsCsv(filteredLeads))}
            style={{ padding: '0.55rem 0.95rem', fontSize: '0.82rem' }}
          >
            <Download size={14} />
            <span>Leads CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <div className={`${styles.kpiCard} ${styles.highlight}`}>
          <div className={styles.kpiLabel}>Total Enquiries</div>
          <div className={styles.kpiValue}>{analytics.total}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>New</div>
          <div className={styles.kpiValue}>{analytics.new}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Contacted</div>
          <div className={styles.kpiValue}>{analytics.contacted}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Follow-Up</div>
          <div className={styles.kpiValue}>{analytics.follow_up}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Converted</div>
          <div className={styles.kpiValue}>{analytics.converted}</div>
        </div>
        <div className={`${styles.kpiCard} ${styles.highlight}`}>
          <div className={styles.kpiLabel}>Conversion Rate</div>
          <div className={styles.kpiValue}>{analytics.conversionRate}%</div>
        </div>
      </div>

      {analytics.total === 0 ? (
        <div className={styles.stateBox}>
          No enquiries match the selected filters. Adjust your date range, service, or status filter to view trends.
        </div>
      ) : (
        <div className={styles.chartsGrid}>
          {/* Monthly Trends */}
          <div className={styles.chartCard}>
            <h3>Monthly Enquiry Trends</h3>
            <p className={styles.chartSub}>Enquiries grouped by month (local timezone)</p>
            <div className={styles.barList}>
              {analytics.monthlyTrends.map((m) => (
                <div key={m.month} className={styles.barRow}>
                  <div className={styles.barHeader}>
                    <span>{m.month}</span>
                    <span>{m.total} total • {m.converted} converted</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{ width: `${Math.round((m.total / maxMonthlyTotal) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Distribution */}
          <div className={styles.chartCard}>
            <h3>Service Distribution</h3>
            <p className={styles.chartSub}>Breakdown of enquiries by requested service</p>
            <div className={styles.barList}>
              {analytics.serviceDistribution.map((svc) => (
                <div key={svc.service} className={styles.barRow}>
                  <div className={styles.barHeader}>
                    <span>{svc.service}</span>
                    <span>{svc.count} ({svc.percentage}%)</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${svc.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Phase 6E Monthly Report Preview */}
      <div className={styles.reportCard}>
        <div className={styles.reportHead}>
          <div>
            <h3>Monthly Summary Preview ({monthlyReport.month})</h3>
            <p className={styles.chartSub} style={{ marginBottom: 0 }}>
              Prepared from live database leads vs {monthlyReport.previousMonth}
            </p>
          </div>
          <span className={styles.statusPill}>
            Automated Email Inactive (Awaiting Recipient &amp; Schedule Approval)
          </span>
        </div>

        <div className={styles.reportGrid}>
          <div className={styles.reportMetric}>
            <span>Current Month Enquiries</span>
            <strong>{monthlyReport.totalEnquiries}</strong>
          </div>
          <div className={styles.reportMetric}>
            <span>Month-over-Month</span>
            <strong>
              {monthlyReport.momChangePct === null
                ? 'N/A (No prior month data)'
                : `${monthlyReport.momChangePct > 0 ? '+' : ''}${monthlyReport.momChangePct}%`}
            </strong>
          </div>
          <div className={styles.reportMetric}>
            <span>Converted / Follow-Ups</span>
            <strong>{monthlyReport.converted} / {monthlyReport.followUps}</strong>
          </div>
          <div className={styles.reportMetric}>
            <span>Top Service</span>
            <strong>{monthlyReport.popularServices[0]?.service || '—'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
