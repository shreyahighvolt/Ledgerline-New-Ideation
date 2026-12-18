import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  Folder,
  LineChart,
  Calendar,
  Search,
  Shield,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import '../../app-screens.css';

const DASH_TABS = ['AI Efficiency', 'Invoice-to-Pay', 'Invoice-to-Cash', 'Team Expenses', 'File Management'];

const payMetrics = [
  { tone: 'blue', label: 'Bills processed', value: '45', unit: 'posted', hint: 'This period', icon: 'doc', bars: [28, 46, 34, 58, 40, 62, 36, 70, 48, 64] },
  { tone: 'orange', label: 'Straight-through rate', value: '93.3%', hint: 'Automated processing rate', icon: 'zap', bar: 93 },
  { tone: 'green', label: 'First-pass validation', value: '96.9%', hint: 'Validated on first pass', icon: 'check', bar: 97 },
  { tone: 'blue', label: 'Avg turnaround time', value: '43.8', unit: 'min', hint: 'From receipt to completion', icon: 'clock', bars: [40, 55, 36, 62, 44, 70, 38, 58, 46, 66] },
  { tone: 'green', label: 'Time saved', value: '133', unit: 'hrs', hint: 'Keying time avoided', icon: 'check', bars: [32, 48, 40, 60, 36, 72, 44, 58, 50, 68] },
  { tone: 'blue', label: 'Automation savings', value: 'A$1,211', hint: 'Cost savings to date', icon: 'line', line: true },
  { tone: 'orange', label: 'Duplicates blocked', value: '3', unit: 'docs', hint: 'Duplicate submissions stopped', icon: 'copy', bars: [30, 50, 38, 64, 42, 58, 34, 70, 46, 60] },
  { tone: 'red', label: 'Fraud documents flagged', value: '0', unit: 'open', hint: 'No frauds flagged', icon: 'shield', bars: [36, 52, 40, 60, 34, 66, 44, 56, 38, 62] },
  { tone: 'green', label: 'Ledger sync success', value: '95.8%', hint: 'XERO export success', icon: 'sheet', bar: 96, bars: [34, 48, 40, 62, 36, 70, 44, 58, 50, 66] },
];

const cashMetrics = [
  { tone: 'blue', label: 'Days sales outstanding (DSO)', value: '—', icon: 'clock' },
  { tone: 'orange', label: 'Collection effectiveness', value: '—', icon: 'zap' },
  { tone: 'green', label: 'Invoices issued', value: '0', icon: 'doc' },
  { tone: 'blue', label: 'Auto-matched receipts', value: '—', icon: 'sheet' },
  { tone: 'orange', label: 'Automated follow-ups', value: 'Coming soon', icon: 'spark', soon: true },
  { tone: 'green', label: 'Time saved', value: 'Coming soon', icon: 'check', soon: true },
];

const documents = [
  ['DOC-83', 'upload', '19 Nov 2026', 'Expense Claim', 'Employee Expense Cl…', '—', 'Expense Claim', '19 Nov 2026', '—', 'A$9.60', 'Office Expenses', 'done'],
  ['DOC-81', 'cloud', '19 Nov 2026', 'Invoice', 'Software Subscription…', 'Z15EN5ID-0056', 'Deep Infra Inc.', '17 Oct 2026', '17 Oct 2026', 'US$25.00', '—', 'pending'],
  ['DOC-80', 'slack', '19 Nov 2026', 'Invoice', 'Software Subscription…', 'Z15EN5ID-0053', 'Deep Infra Inc.', '09 Oct 2026', '09 Oct 2026', 'US$25.00', 'Subscriptions & …', 'done'],
  ['DOC-79', 'mail', '18 Nov 2026', 'Receipt', 'Software Subscription…', 'EL1KAGEN-0025', 'ZenLeads Inc. dba Ap…', '02 Oct 2026', '02 Oct 2026', 'US$18.00', 'Subscriptions & …', 'done'],
  ['DOC-78', 'app', '18 Nov 2026', 'Invoice', 'Software Subscription…', 'POQRJCYR-0001', 'Paidcast', '28 Oct 2026', '28 Oct 2026', 'US$6.99', 'Subscriptions & …', 'done'],
  ['DOC-76', 'upload', '18 Nov 2026', 'Expense Claim', 'Employee Expense Cl…', '—', 'Expense Claim', '18 Nov 2026', '—', 'A$550.00', '—', 'pending'],
  ['DOC-70', 'cloud', '18 Nov 2026', 'Receipt', 'Software Subscription…', '806A600A-172…', 'Paddle.com Market Ltd', '15 Nov 2026', '15 Nov 2026', '₹3,199.00', '—', 'na'],
  ['DOC-67', 'upload', '16 Nov 2026', 'Expense Claim', 'Employee Expense Cl…', '—', 'Expense Claim', '16 Nov 2026', '—', 'A$39.20', 'Office Expenses', 'done'],
  ['DOC-66', 'upload', '14 Nov 2026', 'Expense Claim', 'Employee Expense Cl…', '—', 'Expense Claim', '14 Nov 2026', '—', 'A$100.00', 'Office Expenses', 'done'],
  ['DOC-65', 'upload', '13 Nov 2026', 'Expense Claim', 'Employee Expense Cl…', '—', 'Expense Claim', '14 Nov 2026', '—', 'A$5,000.00', 'Office Expenses', 'done'],
];

const payments = [
  ['K', 'Khushi', '', 'DOC-83', '2026-11-19', 'Overdue (28d)', 'A$9.60'],
  ['K', 'Khushi', '', 'DOC-67', '2026-11-16', 'Overdue (31d)', 'A$39.20'],
  ['K', 'Khushi', '', 'DOC-65', '2026-11-14', 'Overdue (33d)', 'A$5,000.00'],
  ['K', 'Khushi', '', 'DOC-64', '2026-11-13', 'Overdue (34d)', 'A$10.00'],
  ['K', 'Khushi', '', 'DOC-63', '2026-11-13', 'Overdue (34d)', 'A$500.00'],
  ['AP', 'Anthropic, PBC', 'HHJGERGJ-0015', 'DOC-53', '2026-09-07', 'Overdue (101d)', 'A$154.54'],
  ['TI', 'Timescale, Inc., d/b/a TigerData', 'TRSTKL-00005', 'DOC-18', '2026-10-01', 'Overdue (77d)', 'US$236.19'],
  ['GA', 'Google Australia Pty Limited', '5657270804', 'DOC-18', '2026-07-31', 'Overdue (139d)', 'A$3,866.77'],
  ['GA', 'Google Australia Pty Limited', '5643441720', 'DOC-17', '—', '', 'A$201.98'],
];

const vaultFolders = [
  ['Expenses Management', '49'],
  ['Invoice', '5'],
  ['Receipt', '1'],
  ['Tax Invoice', '4'],
  ['Team Expenses', '2'],
  ['Unrouted', '3'],
];

const vaultFiles = [
  ['DOC-3 · Anthropic, PBC', 'AUJXXGJS-0003 · 2026-07-04', 'Direct upload', 'Invoice', 'Software Subscription Invoice', 'A$34.00'],
  ['DOC-67 · Anthropic, PBC', 'HHJGERGJ-0015 · 2026-09-07', 'Email', 'Invoice', 'Software Subscription Invoice', 'A$154.54'],
  ['DOC-14 · Supertec B.V.', 'DS20202717742 · 2026-06-05', 'Direct upload', 'INVOICE', 'Software Subscription Invoice', 'US$14.99'],
  ['DOC-50 · Unknown', '—', 'Direct upload', 'Invoice', 'Not classified', '—'],
  ['DOC-34 · Scrape Creators', '20CH3LUN-0013 · 2026-07-07', 'Direct upload', 'Invoice', 'Software Subscription Invoice', 'US$47.00'],
  ['DOC-22 · Catamorphic Co DBA LaunchDarkly', 'BCARFZJ6-0010 · 2026-07-05', 'Direct upload', 'Receipt', 'Software Subscription Invoice', 'US$48.00'],
  ['DOC-7 · Unknown', '—', 'Direct upload', 'TAX INVOICE', 'Not classified', '—'],
  ['DOC-11 · Deep Infra Inc.', 'Z15EN5ID-0008 · 2026-07-21', 'Direct upload', 'Invoice', 'Software Subscription Invoice', 'US$25.00'],
  ['DOC-19 · HubSpot Australia', '790434688 · 2026-07-13', 'Direct upload', 'Tax Invoice', 'Software Subscription Invoice', 'US$148.50'],
];

function Glyph({ name }) {
  const common = { size: 14, strokeWidth: 2.2 };
  if (name === 'zap') return <Zap {...common} />;
  if (name === 'check') return <Check {...common} />;
  if (name === 'clock') return <Clock {...common} />;
  if (name === 'copy') return <Copy {...common} />;
  if (name === 'shield') return <Shield {...common} />;
  if (name === 'line') return <LineChart {...common} />;
  if (name === 'spark') return <Sparkles {...common} />;
  return <FileText {...common} />;
}

function Bars({ tone, heights }) {
  return (
    <span className={`ll-bars is-${tone}`} aria-hidden="true">
      {heights.map((height, index) => (
        <i key={index} style={{ height: `${height}%` }} />
      ))}
    </span>
  );
}

function MetricCard({ tone, label, value, unit, hint, icon, bars, bar, line, soon }) {
  return (
    <article className={`ll-metric is-${tone}`}>
      <header>
        <span>{label}</span>
        <i className={`ll-bubble is-${tone}`}>
          <Glyph name={icon} />
        </i>
      </header>
      <p className={soon ? 'is-soon' : ''}>
        <strong>{value}</strong>
        {unit ? <em>{unit}</em> : null}
      </p>
      {hint ? <small>{hint}</small> : <small>&nbsp;</small>}
      {bar ? <span className={`ll-track is-${tone}`}><i style={{ width: `${bar}%` }} /></span> : null}
      {line ? (
        <svg className="ll-line" viewBox="0 0 120 36" aria-hidden="true">
          <path d="M2 24 C16 24 18 26 28 22 C40 16 46 20 56 18 C68 16 74 10 86 14 C96 17 104 8 118 6" />
        </svg>
      ) : null}
      {bars ? <Bars tone={tone} heights={bars} /> : null}
    </article>
  );
}

function DashSection({ kicker, title, cards }) {
  return (
    <section className="ll-block">
      <h3>{kicker}</h3>
      <p>{title}</p>
      <div className={`ll-metrics${cards.length === 6 ? ' is-six' : ''}`}>
        {cards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </div>
    </section>
  );
}

export function PayDashboard({ focus = 'pay' }) {
  const active = focus === 'cash' ? 'Invoice-to-Cash' : 'AI Efficiency';
  const sections = focus === 'cash'
    ? [
        ['INVOICE-TO-CASH', 'How AI is speeding up customer payments.', cashMetrics],
        ['INVOICE-TO-PAY', 'How AI is handling your supplier bills.', payMetrics],
      ]
    : [
        ['INVOICE-TO-PAY', 'How AI is handling your supplier bills.', payMetrics],
        ['INVOICE-TO-CASH', 'How AI is speeding up customer payments.', cashMetrics],
      ];

  return (
    <div className="ll-app">
      <header className="ll-top">
        <div>
          <h2>Dashboard</h2>
          <p>Financial overview · FY27 YTD to 17 Dec 2026</p>
        </div>
        <span className="ll-year">
          Financial year YTD <ChevronDown size={14} />
        </span>
      </header>
      <nav className="ll-tabs" aria-hidden="true">
        {DASH_TABS.map((tab) => (
          <span key={tab} className={tab === active ? 'is-on' : ''}>{tab}</span>
        ))}
      </nav>
      {sections.map(([kicker, title, cards]) => (
        <DashSection key={kicker} kicker={kicker} title={title} cards={cards} />
      ))}
    </div>
  );
}

function SourceMark({ kind }) {
  return <i className={`ll-src is-${kind}`} aria-hidden="true" />;
}

function Status({ kind }) {
  if (kind === 'done') return <span className="ll-status is-done">Done</span>;
  if (kind === 'pending') return <span className="ll-status is-pending">Pending</span>;
  return <span className="ll-status is-na">NA</span>;
}

export function DocumentsScreen() {
  return (
    <div className="ll-app ll-docs">
      <div className="ll-docbar">
        <nav>
          {['All Documents', 'Upload', 'App', 'Email', 'Slack', 'WhatsApp', 'Viber', 'Bank'].map((item, index) => (
            <span key={item} className={index === 0 ? 'is-on' : ''}>
              {item}
              {item === 'Bank' ? <b>17</b> : null}
            </span>
          ))}
        </nav>
        <span className="ll-analysis">Analysis</span>
      </div>
      <div className="ll-filters">
        <div className="ll-chips">
          {['Summary', 'Team Exp', 'Expenses Mgt', 'Purchase Mgt', 'Sales Mgt'].map((chip, index) => (
            <span key={chip} className={index === 0 ? 'is-on' : ''}>{chip}</span>
          ))}
        </div>
        <div className="ll-legend">
          <span><i className="dot amber" /> Pending Classification 23</span>
          <span><i className="dot blue" /> Policy Approval 7</span>
          <span><i className="dot indigo" /> Payment Approval 33</span>
          <span><i className="dot red" /> Rejected 0</span>
          <span><i className="dot green" /> Paid — waiting for bank</span>
        </div>
      </div>
      <label className="ll-search">
        <Search size={14} />
        <span>Search documents…</span>
      </label>
      <div className="ll-table-wrap">
        <table className="ll-table">
          <thead>
            <tr>
              {['Document', 'Uploaded', 'Type', 'Doc Type', 'Invoice no.', 'Counterparty', 'Invoice date', 'Due date', 'Amount', 'Ledger', 'Transaction Auth'].map((heading) => (
                <th key={heading}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {documents.map((row) => (
              <tr key={row[0]}>
                <td className="ll-strong">{row[0]}</td>
                <td><SourceMark kind={row[1]} /> {row[2]}</td>
                <td>{row[3]}</td>
                <td>{row[4]}</td>
                <td>{row[5]}</td>
                <td>{row[6]}</td>
                <td>{row[7]}</td>
                <td>{row[8]}</td>
                <td className="ll-num">{row[9]}</td>
                <td>{row[10]}</td>
                <td><Status kind={row[11]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PaymentsScreen() {
  return (
    <div className="ll-app ll-pays">
      <label className="ll-search">
        <Search size={14} />
        <span>Search payments…</span>
      </label>
      <nav className="ll-tabs ll-paytabs" aria-hidden="true">
        <span className="is-on">Payment approval (33)</span>
        <span>Paid — waiting for bank (7)</span>
        <span>Paid (14)</span>
        <span>Failed (0)</span>
        <span>Integration logs</span>
      </nav>
      <div className="ll-paytools">
        <p>Select ready-to-pay payments to bundle into one batch bank payment file (e.g. an AU ABA export).</p>
        <div>
          <span>Bank file settings</span>
          <span className="ll-solid">Download bank file</span>
        </div>
      </div>
      <div className="ll-table-wrap">
        <table className="ll-table ll-paytable">
          <thead>
            <tr>
              {['', 'Vendor', 'Doc No.', 'Due', 'Amount', 'Payment method', 'Approval Stage', 'Status', 'Pay'].map((heading) => (
                <th key={heading || 'check'}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.map((row) => (
              <tr key={`${row[3]}-${row[6]}`}>
                <td><i className="ll-check" /></td>
                <td className="ll-vendor">
                  <i className={`av is-${row[0].toLowerCase()}`}>{row[0]}</i>
                  <span>
                    <b>{row[1]}</b>
                    {row[2] ? <small>{row[2]}</small> : null}
                  </span>
                </td>
                <td>{row[3]}</td>
                <td className="ll-due">
                  {row[4]}
                  {row[5] ? <small>{row[5]}</small> : null}
                </td>
                <td className="ll-num">{row[6]}</td>
                <td><span className="ll-select">Stripe <ChevronDown size={12} /></span></td>
                <td>0+ · Any approver</td>
                <td>Ready to pay</td>
                <td><span className="ll-paybtn">Pay</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const REPORTS = [
  {
    title: 'Invoice-to-Pay',
    tone: 'green',
    count: 8,
    items: ['Aged Payables', 'Payment Schedule', 'Invoice Register', 'Vendor Spend Summary', 'Cash Forecast', ['Invoice Exception', true], 'Invoice Processing Efficiency', 'Control Centre'],
  },
  {
    title: 'Team Expenses',
    tone: 'blue',
    count: 15,
    items: ['Expense summary by month', 'Spend by location', 'Spend for others', 'Spend for others (detailed)', 'Spend by employee', 'Cost centre', 'Spend by category', 'Top claims by value', 'Budget vs actual by location and month', 'Budget vs actual by category', 'Budget vs actual by employee', 'Budget exception report', 'Advance register', 'Advance aging by bucket'],
  },
  {
    title: 'File Management',
    tone: 'orange',
    count: 4,
    items: ['Missing Documents', 'Invoice Processing Efficiency', 'Control Centre', 'Documents bundle'],
  },
  {
    title: 'Invoice-to-Cash',
    tone: 'sky',
    count: 0,
    items: [],
  },
];

const REPORT_FILTERS = [
  ['All', ''],
  ['Invoice-to-Pay', 'green'],
  ['Invoice-to-Cash', 'sky'],
  ['Team Expenses', 'violet'],
  ['File Management', 'orange'],
];

export function ReportsScreen() {
  return (
    <div className="ll-app ll-reports">
      <header className="ll-rep-top">
        <div>
          <h2>Reports</h2>
          <p>25 reports · 4 categories · 1 flagged</p>
          <span className="ll-sched"><Calendar size={13} /> Scheduler</span>
        </div>
        <label className="ll-rep-search">
          <Search size={14} />
          <span>Search reports</span>
        </label>
      </header>
      <div className="ll-rep-filters">
        {REPORT_FILTERS.map(([label, tone], index) => (
          <span key={label} className={index === 0 ? 'is-on' : ''}>
            {tone ? <i className={`is-${tone}`} /> : null}
            {label}
          </span>
        ))}
      </div>
      <div className="ll-rep-cols">
        {REPORTS.map((column) => (
          <section key={column.title} className={`is-${column.tone}`}>
            <header>
              <b>{column.title}</b>
              <em>{column.count}</em>
            </header>
            {column.items.map((item) => {
              const name = Array.isArray(item) ? item[0] : item;
              const flagged = Array.isArray(item);
              return (
                <p key={name}>
                  <Star size={13} />
                  {name}
                  {flagged ? <i /> : null}
                </p>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}

export function VaultScreen() {
  return (
    <div className="ll-app ll-vault">
      <header className="ll-top">
        <div>
          <h2>Vault</h2>
          <p>Document vault for Pactify Pty Ltd.</p>
        </div>
      </header>
      <div className="ll-vault-grid">
        <aside>
          <p>Folders</p>
          <div className="ll-folder is-open">
            <span><ChevronDown size={14} /> NeFlowTesting</span>
            <b>64</b>
          </div>
          {vaultFolders.map(([name, count]) => (
            <div className="ll-folder is-child" key={name}>
              <span><ChevronRight size={14} /> <Folder size={14} /> {name}</span>
              <b>{count}</b>
            </div>
          ))}
        </aside>
        <div>
          <div className="ll-crumb">
            <span>Vault <ChevronRight size={12} /> NeFlowTesting</span>
            <b>64 files</b>
          </div>
          <ul>
            {vaultFiles.map((file) => (
              <li key={file[0]}>
                <span className="ll-file">
                  <FileText size={16} />
                  <span>
                    <b>{file[0]}</b>
                    <small>{file[1]}</small>
                  </span>
                </span>
                <em>{file[2]}</em>
                <em className="tag">{file[3]}</em>
                <em className="pill">{file[4]}</em>
                <strong>{file[5]}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
