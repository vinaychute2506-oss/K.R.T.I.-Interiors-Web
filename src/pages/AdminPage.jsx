import React, { useState, useEffect, useCallback } from 'react';
import styles from './AdminPage.module.scss';
import {
  Shield,
  LogOut,
  RefreshCw,
  Search,
  AlertCircle,
  Phone,
  Mail,
  MessageCircle,
  Briefcase,
  Inbox,
  BarChart3
} from 'lucide-react';
import { buildLeadWhatsAppUrl } from '../lib/whatsapp';
import AdminPortfolio from '../components/AdminPortfolio/AdminPortfolio';
import AdminAnalytics from '../components/AdminAnalytics/AdminAnalytics';
import {
  LEAD_STATUSES,
  getAdminSession,
  signInAdmin,
  signOutAdmin,
  fetchLeads,
  updateLeadStatus
} from '../lib/leadsApi';
import { supabase } from '../lib/supabase';

const AdminPage = () => {
  const [session, setSession] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [leads, setLeads] = useState([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadsError, setLeadsError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);
  const [activeTab, setActiveTab] = useState('enquiries');

  const loadLeads = useCallback(async () => {
    setLeadsLoading(true);
    setLeadsError('');
    try {
      const data = await fetchLeads();
      setLeads(data);
    } catch (err) {
      setLeadsError(err.message || 'Failed to load enquiries.');
    } finally {
      setLeadsLoading(false);
    }
  }, []);

  useEffect(() => {
    getAdminSession()
      .then((activeSession) => {
        setSession(activeSession);
        if (activeSession) {
          loadLeads();
        }
      })
      .finally(() => setAuthChecking(false));

    if (!supabase) return undefined;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) {
        setSession(null);
        setLeads([]);
      }
    });
    return () => subscription.unsubscribe();
  }, [loadLeads]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loginLoading) return;
    setAuthError('');
    setLoginLoading(true);

    try {
      const activeSession = await signInAdmin(email, password);
      setSession(activeSession);
      setPassword('');
      await loadLeads();
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setSession(null);
    setLeads([]);
  };

  const handleStatusChange = async (leadId, newStatus) => {
    setUpdatingId(leadId);
    setLeadsError('');
    try {
      const updated = await updateLeadStatus(leadId, newStatus);
      setLeads((prev) => prev.map((item) => (item.id === leadId ? updated : item)));
    } catch (err) {
      setLeadsError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = {
    total: leads.length,
    new: leads.filter((l) => l.status === 'new').length,
    contacted: leads.filter((l) => l.status === 'contacted').length,
    follow_up: leads.filter((l) => l.status === 'follow_up').length,
    converted: leads.filter((l) => l.status === 'converted').length
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lead.full_name?.toLowerCase().includes(q) ||
      lead.email?.toLowerCase().includes(q) ||
      lead.phone?.toLowerCase().includes(q) ||
      lead.service?.toLowerCase().includes(q) ||
      lead.message?.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (authChecking) {
    return (
      <section className={styles.adminPage}>
        <div className="container" style={{ textAlign: 'center', paddingTop: '60px' }}>
          <p>Verifying administrator session...</p>
        </div>
      </section>
    );
  }

  if (!session) {
    return (
      <section className={styles.adminPage}>
        <div className="container">
          <div className={styles.loginWrap}>
            <div className={styles.loginHeader}>
              <div className={styles.shieldIcon}>
                <Shield size={24} />
              </div>
              <h1>Admin Portal</h1>
              <p>Authorized K.R.T.I. administrators only.</p>
            </div>

            {authError && (
              <div className={styles.errorBanner}>
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className={styles.formGroup}>
                <label htmlFor="admin-email">Administrator Email</label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@krtiinteriors.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
              >
                {loginLoading ? 'Signing in...' : 'Sign In to Dashboard'}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.adminPage}>
      <div className="container">
        <div className={styles.dashboardHeader}>
          <div>
            <span className="tagline">K.R.T.I. Lead Management</span>
            <h1>Enquiries <span>Dashboard</span></h1>
            <p className={styles.userEmail}>Signed in as {session.user.email}</p>
          </div>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={`${styles.filterPill} ${activeTab === 'enquiries' ? styles.active : ''}`}
              onClick={() => setActiveTab('enquiries')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Inbox size={15} />
              <span>Enquiries</span>
            </button>
            <button
              type="button"
              className={`${styles.filterPill} ${activeTab === 'portfolio' ? styles.active : ''}`}
              onClick={() => setActiveTab('portfolio')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Briefcase size={15} />
              <span>Portfolio</span>
            </button>
            <button
              type="button"
              className={`${styles.filterPill} ${activeTab === 'analytics' ? styles.active : ''}`}
              onClick={() => setActiveTab('analytics')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <BarChart3 size={15} />
              <span>Analytics</span>
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={loadLeads}
              disabled={leadsLoading}
              style={{ color: '#1B365D', borderColor: '#1B365D' }}
            >
              <RefreshCw size={16} />
              <span>{leadsLoading ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button type="button" className="btn btn-primary" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {activeTab === 'portfolio' ? (
          <AdminPortfolio />
        ) : activeTab === 'analytics' ? (
          <AdminAnalytics />
        ) : (
          <>
            {/* Summary KPI Cards */}
        <div className={styles.statsGrid}>
          <div className={`${styles.statCard} ${styles.goldAccent}`}>
            <div className={styles.statLabel}>Total Enquiries</div>
            <div className={styles.statValue}>{counts.total}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>New</div>
            <div className={styles.statValue}>{counts.new}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Contacted</div>
            <div className={styles.statValue}>{counts.contacted}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Follow-Up</div>
            <div className={styles.statValue}>{counts.follow_up}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Converted</div>
            <div className={styles.statValue}>{counts.converted}</div>
          </div>
        </div>

        {/* Search & Status Filters */}
        <div className={styles.controlsBar}>
          <div className={styles.searchBox}>
            <Search size={16} />
            <input
              type="text"
              placeholder="Search by name, email, phone, service, or brief..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <button
              type="button"
              className={`${styles.filterPill} ${statusFilter === 'all' ? styles.active : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              All ({counts.total})
            </button>
            {LEAD_STATUSES.map((st) => (
              <button
                key={st.value}
                type="button"
                className={`${styles.filterPill} ${statusFilter === st.value ? styles.active : ''}`}
                onClick={() => setStatusFilter(st.value)}
              >
                {st.label} ({counts[st.value]})
              </button>
            ))}
          </div>
        </div>

        {leadsError && (
          <div className={styles.errorBanner}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{leadsError}</span>
          </div>
        )}

        {/* Leads Table */}
        <div className={styles.tableCard}>
          {filteredLeads.length === 0 ? (
            <div className={styles.emptyState}>
              {leadsLoading ? 'Loading enquiries...' : 'No enquiries match the current filter.'}
            </div>
          ) : (
            <table className={styles.leadsTable}>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Contact</th>
                  <th>Type & Service</th>
                  <th>Brief / Budget</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.full_name}</strong>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <Mail size={13} /> <span>{lead.email}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#666', marginBottom: '6px' }}>
                        <Phone size={13} /> <span>{lead.phone}</span>
                      </div>
                      {buildLeadWhatsAppUrl(lead) && (
                        <a
                          href={buildLeadWhatsAppUrl(lead)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: '#1B365D',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            backgroundColor: '#FBF7ED',
                            border: '1px solid rgba(212, 175, 55, 0.35)'
                          }}
                        >
                          <MessageCircle size={12} />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </td>
                    <td>
                      <span className={styles.typeBadge}>{lead.inquiry_type}</span>
                      <div style={{ marginTop: '6px', fontWeight: 500 }}>{lead.service}</div>
                    </td>
                    <td style={{ maxWidth: '300px' }}>
                      {lead.budget && (
                        <div style={{ fontSize: '0.8rem', color: '#1B365D', fontWeight: 600, marginBottom: '4px' }}>
                          Budget: {lead.budget}
                        </div>
                      )}
                      <div style={{ color: '#555', lineHeight: 1.5 }}>
                        {lead.message || '—'}
                      </div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap', color: '#666', fontSize: '0.84rem' }}>
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                    <td>
                      <select
                        className={styles.statusSelect}
                        value={lead.status}
                        disabled={updatingId === lead.id}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        aria-label={`Status for ${lead.full_name}`}
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
          </>
        )}
      </div>
    </section>
  );
};

export default AdminPage;
