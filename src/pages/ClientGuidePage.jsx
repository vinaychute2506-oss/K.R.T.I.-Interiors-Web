import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './ClientGuidePage.module.scss';
import { Download, Printer, ArrowUp, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

const TOC_ITEMS = [
  { id: 'sec-1', title: '1. Welcome & Website Overview' },
  { id: 'sec-2', title: '2. Main Navigation & Public Pages' },
  { id: 'sec-3', title: '3. Accessing the Admin Dashboard' },
  { id: 'sec-4', title: '4. Understanding the Enquiries Dashboard' },
  { id: 'sec-5', title: '5. Search, Filters & Status Updates' },
  { id: 'sec-6', title: '6. Contacting Clients via WhatsApp' },
  { id: 'sec-7', title: '7. Managing Portfolio Projects' },
  { id: 'sec-8', title: '8. Uploading Cover & Gallery Images' },
  { id: 'sec-9', title: '9. Analytics Dashboard & KPIs' },
  { id: 'sec-10', title: '10. Applying Analytics Filters' },
  { id: 'sec-11', title: '11. Downloading Summary & Leads CSV' },
  { id: 'sec-12', title: '12. Automatic Enquiry Email Notifications' },
  { id: 'sec-13', title: '13. Automated Monthly Reports' },
  { id: 'sec-14', title: '14. WhatsApp Integration Touchpoints' },
  { id: 'sec-15', title: '15. Security Best Practices' },
  { id: 'sec-16', title: '16. Daily & Monthly Checklists' },
  { id: 'sec-17', title: '17. Important Website & Admin Links' },
  { id: 'sec-18', title: '18. Troubleshooting Common Issues' }
];

const ClientGuidePage = () => {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  return (
    <div className={`${styles.guidePage} fade-in`}>
      {/* Hero Header */}
      <div className={styles.heroBanner}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Official Handover Documentation</span>
            <h1>
              K.R.T.I. Website &amp; <span>Admin User Guide</span>
            </h1>
            <p>
              A complete, step-by-step operating manual for managing client enquiries, portfolio
              projects, analytics exports, WhatsApp follow-ups, and automated email reports on
              krtiinteriors.com.
            </p>

            <div className={styles.heroActions}>
              <a
                href="/KRTI-Client-User-Guide.pdf"
                download="KRTI-Client-User-Guide.pdf"
                className="btn btn-primary"
              >
                <Download size={18} />
                <span>Download Branded PDF</span>
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => window.print()}
              >
                <Printer size={18} />
                <span>Print Guide</span>
              </button>
            </div>

            <div className={styles.quickLinks}>
              <Link to="/">Website Home</Link>
              <Link to="/projects">Portfolio</Link>
              <Link to="/contact">Contact Page</Link>
              <Link to="/admin">Admin Dashboard</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content + Sticky TOC */}
      <div className="container">
        <div className={styles.layoutGrid}>
          {/* Desktop Sticky TOC */}
          <aside className={styles.tocDesktop} aria-label="Table of Contents">
            <h2>Table of Contents</h2>
            <ol>
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.title}</a>
                </li>
              ))}
            </ol>
          </aside>

          <div className={styles.sectionsCol}>
            {/* Mobile Collapsible TOC */}
            <div className={styles.tocMobile}>
              <button
                type="button"
                className={styles.tocToggle}
                onClick={() => setMobileTocOpen(!mobileTocOpen)}
                aria-expanded={mobileTocOpen}
              >
                <span>Table of Contents (18 Sections)</span>
                {mobileTocOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {mobileTocOpen && (
                <ol>
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} onClick={() => setMobileTocOpen(false)}>
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Section 1 */}
            <article id="sec-1" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 01</span>
              <h2>Welcome &amp; Website Overview</h2>
              <p>
                Welcome to the official digital platform for <strong>K.R.T.I. Interior &amp; Turnkey Contracting Co.</strong>
                The website is designed to showcase your residential, commercial, healthcare, hospitality, and turnkey
                capabilities while capturing qualified client enquiries directly into a private management dashboard.
              </p>
              <div className={styles.callout}>
                <strong>Approved Live Configuration</strong>
                Website: https://krtiinteriors.com · Notification &amp; Report Email: krtiinteriorsweb@gmail.com ·
                Sender: no-reply@krtiinteriors.com · Official WhatsApp: +91 90469 34916
              </div>
              <figure className={styles.figure}>
                <img src="/images/guide/guide-home-hero.png" alt="K.R.T.I. Homepage Hero and Navigation" loading="lazy" />
                <figcaption>Figure 1: K.R.T.I. Homepage featuring the main navigation bar, hero call-to-action, and WhatsApp button.</figcaption>
              </figure>
            </article>

            {/* Section 2 */}
            <article id="sec-2" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 02</span>
              <h2>Main Navigation &amp; Public Pages</h2>
              <p>Every visitor can browse six core public sections from the top navigation bar or footer:</p>
              <table className={styles.infoTable}>
                <thead>
                  <tr><th>Page</th><th>URL</th><th>Purpose</th></tr>
                </thead>
                <tbody>
                  <tr><td>Home</td><td><code>/</code></td><td>Hero showcase, About, Services, Featured Projects, Partners, Testimonials, and Contact.</td></tr>
                  <tr><td>About</td><td><code>/about</code></td><td>Company overview, mission, vision, and 5-step turnkey workflow.</td></tr>
                  <tr><td>Services</td><td><code>/services</code></td><td>Residential, Commercial, Turnkey Renovation, and Bespoke Joinery scopes.</td></tr>
                  <tr><td>Projects</td><td><code>/projects</code></td><td>Filterable portfolio grid with dedicated project detail pages.</td></tr>
                  <tr><td>Journal</td><td><code>/blog</code></td><td>Design &amp; architectural editorial previews.</td></tr>
                  <tr><td>Contact</td><td><code>/contact</code></td><td>Consultation &amp; BOQ enquiry form plus direct WhatsApp chat button.</td></tr>
                </tbody>
              </table>
              <figure className={styles.figure}>
                <img src="/images/guide/guide-contact.png" alt="K.R.T.I. Contact Page and Consultation Form" loading="lazy" />
                <figcaption>Figure 2: Public Contact page with the consultation form and direct WhatsApp click-to-chat button.</figcaption>
              </figure>
            </article>

            {/* Section 3 */}
            <article id="sec-3" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 03</span>
              <h2>Accessing &amp; Logging Into the Admin Dashboard</h2>
              <p>Your private management portal is not linked in the public header to keep it discreet for staff use.</p>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span>Open <strong>https://krtiinteriors.com/admin</strong> in your browser.</span></li>
                <li><span className={styles.stepBadge}>2</span><span>Enter your authorized administrator email (<code>krtiinteriorsweb@gmail.com</code>) and password.</span></li>
                <li><span className={styles.stepBadge}>3</span><span>Click <strong>Sign In to Dashboard</strong>. Only authorized administrator accounts can access leads, portfolio controls, and analytics.</span></li>
              </ol>
              <figure className={styles.figure}>
                <img src="/images/guide/guide-admin-login.png" alt="K.R.T.I. Admin Portal Login Screen" loading="lazy" />
                <figcaption>Figure 3: Private Admin Portal login gate at /admin.</figcaption>
              </figure>
            </article>

            {/* Section 4 */}
            <article id="sec-4" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 04</span>
              <h2>Understanding the Enquiries Dashboard</h2>
              <p>
                Once signed in, the <strong>Enquiries</strong> tab opens automatically. At the top, five summary cards
                display real-time counts for <strong>Total Enquiries</strong>, <strong>New</strong>, <strong>Contacted</strong>,
                <strong>Follow-Up</strong>, and <strong>Converted</strong>.
              </p>
              <p>
                Below the summary cards, every enquiry submitted via the Contact page or the “Get a Quote” Consultation Modal
                appears with the client’s name, email, phone number, inquiry type badge, requested service, budget/brief, date, and current status.
              </p>
              <figure className={styles.figure}>
                <img src="/images/guide/guide-admin-enquiries.png" alt="Enquiries Dashboard with Sample Records" loading="lazy" />
                <figcaption>Figure 4: Enquiries Dashboard showing KPI cards, search, status filters, and sample lead rows.</figcaption>
              </figure>
            </article>

            {/* Section 5 */}
            <article id="sec-5" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 05</span>
              <h2>Searching, Filtering &amp; Updating Enquiry Statuses</h2>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span><strong>Search:</strong> Type any client name, email, phone number, service, or keyword from the brief into the search bar.</span></li>
                <li><span className={styles.stepBadge}>2</span><span><strong>Filter by Status:</strong> Click any status pill (<em>All</em>, <em>New</em>, <em>Contacted</em>, <em>Follow-Up</em>, <em>Converted</em>) to focus on specific leads.</span></li>
                <li><span className={styles.stepBadge}>3</span><span><strong>Update Status:</strong> Use the dropdown in the right-most column of any row to move a lead from <em>New</em> → <em>Contacted</em> → <em>Follow-Up</em> → <em>Converted</em>. Changes save immediately.</span></li>
              </ol>
            </article>

            {/* Section 6 */}
            <article id="sec-6" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 06</span>
              <h2>Contacting Customers Through WhatsApp</h2>
              <p>
                Each enquiry row includes a <strong>WhatsApp</strong> button under the client’s contact details. Clicking it
                opens WhatsApp (or WhatsApp Web on desktop) with a polite, prefilled message mentioning the client’s name and
                requested service.
              </p>
              <div className={styles.callout}>
                <strong>Important Note</strong>
                WhatsApp messages are prepared for convenience only — nothing is sent automatically. You review and send
                every message manually.
              </div>
            </article>

            {/* Section 7 */}
            <article id="sec-7" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 07</span>
              <h2>Adding, Editing, Publishing &amp; Deleting Portfolio Projects</h2>
              <p>Switch to the <strong>Portfolio</strong> tab inside <code>/admin</code> to manage showcase projects without editing code.</p>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span><strong>Create / Draft:</strong> Fill in Title, URL Slug (auto-generated), Category (Residential, Commercial, Healthcare, Hospitality, Retail), Location, Completion Date, and Description. Leave <em>Published</em> unchecked to save as a private draft.</span></li>
                <li><span className={styles.stepBadge}>2</span><span><strong>Publish / Unpublish:</strong> Public visitors only see <em>Published</em> projects. Click <strong>Publish</strong> or <strong>Unpublish</strong> on any project card at any time.</span></li>
                <li><span className={styles.stepBadge}>3</span><span><strong>Concept Imagery Notice:</strong> Keep the <em>Concept / Demo Visual</em> box checked for any AI-generated or concept artwork so it is clearly labeled as concept imagery rather than verified completed work.</span></li>
                <li><span className={styles.stepBadge}>4</span><span><strong>Delete:</strong> Click the trash icon and confirm deletion. Deleting a project permanently removes the entry and its uploaded portfolio images.</span></li>
              </ol>
              <figure className={styles.figure}>
                <img src="/images/guide/guide-admin-portfolio.png" alt="Admin Portfolio Management Tab" loading="lazy" />
                <figcaption>Figure 5: Portfolio Management tab for creating drafts, uploading imagery, and publishing projects.</figcaption>
              </figure>
            </article>

            {/* Section 8 */}
            <article id="sec-8" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 08</span>
              <h2>Uploading Cover &amp; Project Gallery Images</h2>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span>Use high-resolution <strong>JPEG, PNG, or WebP</strong> images under <strong>5 MB</strong> each.</span></li>
                <li><span className={styles.stepBadge}>2</span><span>Under <strong>Cover Image</strong>, select your primary hero photo for the project card. A live preview appears immediately.</span></li>
                <li><span className={styles.stepBadge}>3</span><span>Under <strong>Gallery Images</strong>, you can select multiple photos at once and remove individual thumbnails with the <strong>×</strong> button before saving.</span></li>
              </ol>
            </article>

            {/* Section 9 */}
            <article id="sec-9" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 09</span>
              <h2>Understanding the Analytics Dashboard &amp; KPIs</h2>
              <p>
                Open the <strong>Analytics</strong> tab in <code>/admin</code> to view live performance metrics calculated directly
                from your enquiry records: <strong>Total Enquiries</strong>, status breakdown (New, Contacted, Follow-Up, Converted),
                <strong>Conversion Rate (%)</strong>, <strong>Monthly Enquiry Trends</strong>, and <strong>Service Distribution</strong>.
              </p>
              <figure className={styles.figure}>
                <img src="/images/guide/guide-admin-analytics.png" alt="Analytics Dashboard KPIs and Charts" loading="lazy" />
                <figcaption>Figure 6: Analytics Dashboard displaying KPIs, Monthly Enquiry Trends, Service Distribution, and CSV export controls.</figcaption>
              </figure>
            </article>

            {/* Section 10 */}
            <article id="sec-10" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 10</span>
              <h2>Applying Analytics Filters</h2>
              <p>
                Use the filter bar at the top of the Analytics tab to narrow results by <strong>From Date</strong>,
                <strong>To Date</strong>, <strong>Service</strong>, or <strong>Status</strong>. All KPI cards and charts
                update immediately, and clicking <strong>Reset</strong> clears all active filters.
              </p>
            </article>

            {/* Section 11 */}
            <article id="sec-11" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 11</span>
              <h2>Downloading Summary CSV &amp; Filtered Enquiries CSV</h2>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span><strong>Summary CSV (No PII):</strong> Downloads aggregated counts, conversion rate, monthly trends, and service breakdown without any customer names, emails, or phone numbers — safe for management sharing.</span></li>
                <li><span className={styles.stepBadge}>2</span><span><strong>Leads CSV:</strong> Downloads the currently filtered enquiry rows (Date, Name, Email, Phone, Type, Service, Budget, Status).</span></li>
              </ol>
              <div className={styles.callout}>
                <strong>Data Privacy Notice</strong>
                The Filtered Enquiries CSV contains customer personal contact information. Store downloaded files securely and
                share them only with authorized K.R.T.I. staff.
              </div>
            </article>

            {/* Section 12 */}
            <article id="sec-12" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 12</span>
              <h2>How Automatic Enquiry Email Notifications Work</h2>
              <p>
                Whenever a visitor submits either the Contact form or the Consultation Modal, the website saves the enquiry and
                automatically triggers a branded email alert from <code>no-reply@krtiinteriors.com</code> to
                <strong> krtiinteriorsweb@gmail.com</strong>.
              </p>
              <p>
                Each email includes the client’s name, email, phone, service, budget, message, and a direct button to open the
                Admin Dashboard. Duplicate alerts for the same enquiry are automatically prevented, and enquiry saving remains
                operational even if an email delivery error occurs.
              </p>
            </article>

            {/* Section 13 */}
            <article id="sec-13" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 13</span>
              <h2>How Automated Monthly Reports Work</h2>
              <p>
                On the <strong>1st day of every month at 9:00 AM IST</strong>, an automated scheduled report is generated for the
                completed previous month and emailed to <strong>krtiinteriorsweb@gmail.com</strong>.
              </p>
              <p>
                The report includes total enquiries, month-over-month comparison, New/Contacted counts, outstanding Follow-Ups,
                Converted leads, conversion rate, and your top services. You can also preview the current month’s live figures
                anytime in the <strong>Analytics</strong> tab.
              </p>
            </article>

            {/* Section 14 */}
            <article id="sec-14" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 14</span>
              <h2>WhatsApp Integration &amp; Its Three Locations</h2>
              <p>
                Configured with K.R.T.I.’s official WhatsApp number (<strong>+91 90469 34916</strong>), click-to-chat is active in three places:
              </p>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span><strong>Floating Button:</strong> Visible at the bottom-right corner across public pages with a prefilled general enquiry message.</span></li>
                <li><span className={styles.stepBadge}>2</span><span><strong>Contact Page Button:</strong> “Chat Directly on WhatsApp” alongside your studio contact details.</span></li>
                <li><span className={styles.stepBadge}>3</span><span><strong>Admin Lead Follow-Up:</strong> Per-enquiry “WhatsApp” button in the Enquiries table to message a client directly.</span></li>
              </ol>
            </article>

            {/* Section 15 */}
            <article id="sec-15" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 15</span>
              <h2>Security Recommendations &amp; Best Practices</h2>
              <ol className={styles.stepList}>
                <li><span className={styles.stepBadge}>1</span><span>Always click <strong>Logout</strong> when finishing an Admin Dashboard session on a shared computer.</span></li>
                <li><span className={styles.stepBadge}>2</span><span>Never share your administrator password or forward exported Leads CSV files to unauthorized parties.</span></li>
                <li><span className={styles.stepBadge}>3</span><span>Keep public project drafts unpublished until client photography and descriptions are finalized.</span></li>
              </ol>
            </article>

            {/* Section 16 */}
            <article id="sec-16" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 16</span>
              <h2>Daily &amp; Monthly Operating Checklists</h2>
              <table className={styles.infoTable}>
                <thead>
                  <tr><th>Cadence</th><th>Recommended Actions</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Daily</strong></td>
                    <td>Check <code>krtiinteriorsweb@gmail.com</code> for new enquiry alerts; open <code>/admin</code>, contact <em>New</em> leads via phone/WhatsApp, and update statuses to <em>Contacted</em> or <em>Follow-Up</em>.</td>
                  </tr>
                  <tr>
                    <td><strong>Weekly</strong></td>
                    <td>Review <em>Follow-Up</em> leads, mark closed projects as <em>Converted</em>, and publish newly completed portfolio projects.</td>
                  </tr>
                  <tr>
                    <td><strong>Monthly (1st at 9 AM IST)</strong></td>
                    <td>Review the automated Monthly Performance Report email, inspect service trends in Analytics, and archive a Summary CSV.</td>
                  </tr>
                </tbody>
              </table>
            </article>

            {/* Section 17 */}
            <article id="sec-17" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 17</span>
              <h2>Important Website &amp; Dashboard Links</h2>
              <table className={styles.infoTable}>
                <thead>
                  <tr><th>Resource</th><th>Link</th></tr>
                </thead>
                <tbody>
                  <tr><td>Live Website</td><td><a href="https://krtiinteriors.com" target="_blank" rel="noreferrer">https://krtiinteriors.com <ExternalLink size={12} style={{ display: 'inline' }} /></a></td></tr>
                  <tr><td>Admin Dashboard</td><td><Link to="/admin">https://krtiinteriors.com/admin</Link></td></tr>
                  <tr><td>Public Portfolio</td><td><Link to="/projects">https://krtiinteriors.com/projects</Link></td></tr>
                  <tr><td>Contact Page</td><td><Link to="/contact">https://krtiinteriors.com/contact</Link></td></tr>
                  <tr><td>Client User Guide</td><td><Link to="/client-guide">https://krtiinteriors.com/client-guide</Link></td></tr>
                  <tr><td>Downloadable PDF Guide</td><td><a href="/KRTI-Client-User-Guide.pdf" download>KRTI-Client-User-Guide.pdf</a></td></tr>
                </tbody>
              </table>
            </article>

            {/* Section 18 */}
            <article id="sec-18" className={styles.sectionCard}>
              <span className={styles.secNum}>Section 18</span>
              <h2>Troubleshooting Common Issues</h2>
              <table className={styles.infoTable}>
                <thead>
                  <tr><th>Issue</th><th>What to Check</th></tr>
                </thead>
                <tbody>
                  <tr><td>Cannot log into <code>/admin</code></td><td>Verify you are using <code>krtiinteriorsweb@gmail.com</code>, check Caps Lock, and ensure no extra spaces exist in the email field.</td></tr>
                  <tr><td>New project not visible on <code>/projects</code></td><td>Open <code>/admin</code> → Portfolio and confirm the project status badge shows <strong>Published</strong> (not <em>Draft</em>).</td></tr>
                  <tr><td>Image upload rejected</td><td>Ensure the file is <strong>JPEG, PNG, or WebP</strong> and under <strong>5 MB</strong>.</td></tr>
                  <tr><td>Email alert not in Inbox</td><td>Check Spam/Promotions in <code>krtiinteriorsweb@gmail.com</code> for messages from <code>no-reply@krtiinteriors.com</code>, and confirm the enquiry still appears in <code>/admin</code>.</td></tr>
                </tbody>
              </table>
            </article>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        type="button"
        className={styles.backTopBtn}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
        <span>Top</span>
      </button>
    </div>
  );
};

export default ClientGuidePage;
