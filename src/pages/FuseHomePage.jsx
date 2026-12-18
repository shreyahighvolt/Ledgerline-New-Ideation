import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Check, ChevronRight, Clock, PiggyBank, Play, ShieldCheck, Sparkles } from 'lucide-react';
import Header from '../components/layout/Header';
import Logo from '../components/ui/Logo';
import HeroProductStage from '../components/sections/HeroProductStage';
import { bookDemoPath, externalLinks, productNav, resourcesPath } from '../data/navigation';
import { homeVideos } from '../data/videos';
import '../fuse-home.css';

const logos = [
  ['Xero', '/integrations/xero.svg'],
  ['QuickBooks', '/integrations/quickbooks.svg'],
  ['NetSuite', '/integrations/netsuite.svg'],
  ['SAP', '/integrations/sap.svg'],
  ['Zoho', '/integrations/zoho.svg'],
  ['Slack', '/integrations/slack.svg'],
  ['Stripe', '/integrations/stripe.svg'],
  ['Microsoft', '/integrations/microsoft.svg'],
  ['Oracle', '/integrations/oracle.svg'],
  ['MYOB', '/integrations/myob.svg'],
  ['Tally', '/integrations/tally.svg'],
  ['WhatsApp', '/integrations/whatsapp.svg'],
  ['Plaid', '/integrations/plaid.svg'],
  ['Google Drive', '/integrations/googledrive.svg'],
  ['Viber', '/integrations/viber.svg'],
  ['Zapier', '/integrations/zapier.svg'],
];

const txns = [
  { id: 'shopify', name: 'Shopify', meta: 'Jan 9, 2024 · Subscription', amount: '-$79.00' },
  { id: 'airbnb', name: 'Airbnb', meta: 'Feb 8, 2024 · Travel', amount: '-$320.00' },
  { id: 'slack', name: 'Slack', meta: 'Dec 12, 2024 · Software', amount: '-$12.50' },
  { id: 'starbucks', name: 'Starbucks', meta: 'Aug 22, 2024 · Meals', amount: '-$6.40' },
  { id: 'canva', name: 'Canva', meta: 'Jun 20, 2024 · Subscription', amount: '-$12.75' },
];

const features = [
  {
    id: 'invoice-to-pay',
    title: 'Invoice to Pay',
    body: 'Invoices arrive from email, WhatsApp, Viber, or Slack. Ledgerline reads each file, checks the rules, and drafts the entry before anyone re-keys it.',
    image: '/qll/industries/accounting.png',
    imageAlt: 'Calculator and ledger sheets on a desk',
  },
  {
    id: 'team-expenses',
    title: 'Team Expenses',
    body: 'Advance requests and expense claims follow the approval matrix. Budgets are checked before money moves, not after the month closes.',
    visual: 'approval',
  },
  {
    id: 'invoice-to-cash',
    title: 'Invoice to Cash',
    body: 'Billing documents are matched to the customer, the receivable is raised, and the incoming payment is reconciled back to the open invoice.',
    image: '/qll/industries/professional.png',
    imageAlt: 'Two colleagues shaking hands across a meeting table',
  },
  {
    id: 'bank-to-books',
    title: 'Bank to Books',
    body: 'Bank transactions land in the books in minutes. Ledgerline suggests the ledger, the sub-ledger, and the description from your history.',
    visual: 'fx',
  },
];

const details = [
  {
    kicker: 'Real-time visibility',
    title: 'See every document the moment it arrives.',
    body: 'Most finance teams find missing invoices and overspending too late. Ledgerline keeps a live view from capture through payment.',
    points: [
      'Live capture from email, chat, and the app',
      'Spend and documents by team, vendor, and entity',
      'Alerts when a document is duplicate or out of policy',
      'Export any view when the auditor asks',
    ],
    visual: 'feed',
    tone: 'slate',
    screen: '/qll/app-home.png',
  },
  {
    id: 'controls',
    kicker: 'Smart controls',
    title: 'Set the rules once. Ledgerline enforces them.',
    body: 'Writing an expense policy is easy. Ledgerline applies the rulebook, the budget, and the approval matrix on every document.',
    points: [
      'Budget and advance checks before an entry is created',
      'Approval routes by amount, role, and department',
      'Duplicate invoice detection across accounts',
      'A different policy for each team or entity',
    ],
    visual: 'policy',
    tone: 'blue',
    screen: '/qll/app-approvals.png',
  },
  {
    kicker: 'AI automation',
    title: 'Your finance team’s new coworker works around the clock.',
    body: 'Ledgerline reads the document, suggests the coding, and leaves a draft in the accounting system. People review exceptions.',
    points: [
      'AI reads and classifies every invoice and receipt',
      'Suggested ledger and sub-ledger from your history',
      'Supporting files attached and filed automatically',
      'Draft entries ready for review, not silent posts',
    ],
    visual: 'activity',
    tone: 'violet',
    screen: '/qll/app-capture.png',
  },
];

const DETAIL_AUTO_MS = 7000;

const metrics = [
  ['95%+', 'First-pass coding without a manual re-key'],
  ['<30s', 'From an approved invoice to a journal entry'],
  ['6', 'Control gates from receipt through payment'],
  ['$0.00', 'Reconciliation delta across debits, credits, and payments'],
];

const steps = [
  ['01', 'Connect your accounts', 'Link email, chat, and the accounting system. Ledgerline syncs documents into one queue.'],
  ['02', 'Set your policies', 'Define budgets, approval routes, and coding rules for every team and entity.'],
  ['03', 'Invite your team', 'Staff submit from the app or chat. Finance reviews exceptions and posts the draft.'],
];

const stories = [
  {
    href: '/industries/spectra',
    company: 'Spectra',
    image: '/qll/industries/spectra-hero.jpg',
    result: 'One commercial invoice number for the whole shipment',
    quote:
      'Spectra’s shipments cross countries, languages, and currencies. Ledgerline collects, classifies, validates, and posts from one commercial invoice number.',
  },
  {
    href: '/industries/pactify',
    company: 'Pactify',
    image: '/qll/industries/accounting.png',
    result: 'A quarterly review cut from 6–7 hours to 1',
    quote:
      'Pactify’s client sends 120 to 150 invoices in a couple of days. Invoice to Pay drafts the entries, and consultancy fees for the work dropped by half.',
  },
];

const plans = [
  {
    name: 'Small Business',
    desc: 'For teams that want invoices captured, checked, and drafted without a long setup.',
    price: 'US$100',
    suffix: '/ month',
    features: ['10 page documents included', '2 hr onboarding & setup call', 'Additional page: US$0.30', 'Secured by Microsoft', 'Data residency in your country'],
    cta: 'Sign up here',
    href: externalLinks.getStarted,
    external: true,
  },
  {
    name: 'Medium Business',
    desc: 'For growing finance teams that need more volume, onboarding time, and a lower page rate.',
    price: 'US$150',
    suffix: '/ month',
    popular: true,
    features: ['25 page documents included', '6 hr onboarding & setup call', 'Additional page: US$0.25', 'Secured by Microsoft', 'Data residency in your country'],
    cta: 'Sign up here',
    href: externalLinks.getStarted,
    external: true,
  },
  {
    name: 'Enterprise',
    desc: 'Custom rollout, volume pricing, and a dedicated contact for multi-entity teams.',
    price: 'Custom',
    features: ['Tailored onboarding', 'Volume-based pricing', 'Dedicated support', 'Secured by Microsoft', 'Data residency in your country'],
    cta: 'Contact sales',
    href: 'mailto:sales@highvolt.tech',
    email: 'sales@highvolt.tech',
  },
];

const securityPoints = [
  { n: '1', title: 'End-to-end encryption', line: 'Encrypted in transit and at rest.' },
  { n: '2', title: 'Role-based access control', line: 'Permissions for every role and team.' },
  { n: '3', title: 'Expense Management', line: 'Anomalies flagged as they happen.' },
];

const securityList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.08 } },
};

const securityItem = {
  hidden: { opacity: 0, x: 28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

function Donut({ pct, color, track = '#e8eef3', size = 46 }) {
  const r = 15.5;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  const gap = ((100 - pct) / 2) * 3.6;
  const rot = pct > 50 ? -90 - gap : -90;
  return (
    <svg width={size} height={size} viewBox="0 0 42 42" aria-hidden="true">
      <circle cx="21" cy="21" r={r} fill="none" stroke={track} strokeWidth="4.5" />
      <circle
        cx="21"
        cy="21"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        transform={`rotate(${rot} 21 21)`}
      />
    </svg>
  );
}

function MerchantIcon({ id }) {
  if (id === 'shopify') {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#95BF47" />
        <path d="M14.2 16.2h11.6l-.9 11.4a1.2 1.2 0 0 1-1.2 1.1H16.3a1.2 1.2 0 0 1-1.2-1.1l-.9-11.4Z" fill="#fff" />
        <path d="M16.4 16.2v-1.1a3.6 3.6 0 0 1 7.2 0v1.1" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M18.2 20.6c.35 1.5 1.05 2.2 1.8 2.2s1.45-.7 1.8-2.2" fill="none" stroke="#95BF47" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'airbnb') {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#fff" />
        <path
          fill="#FF5A5F"
          d="M20 8.4c.7 0 1.3.6 1.9 1.6.8 1.5 1.7 3.7 2.8 6.4 1.4 3.3 2.6 7.1 2.6 9.2 0 2.8-2 5-4.8 5-1.7 0-2.9-.8-3.4-1.8-.5 1-1.8 1.8-3.4 1.8-2.8 0-4.8-2.2-4.8-5 0-2.1 1.2-5.9 2.6-9.2 1.1-2.7 2-4.9 2.8-6.4.6-1 1.2-1.6 1.9-1.6Zm0 3.1c-.35.55-.9 1.6-1.6 3.4-1.15 2.8-2.3 6.2-2.3 7.9 0 1.5.9 2.6 2.15 2.6.8 0 1.35-.45 1.6-1.1.2-.55.55-.8 1-.8s.8.25 1 .8c.25.65.8 1.1 1.6 1.1 1.25 0 2.15-1.1 2.15-2.6 0-1.7-1.15-5.1-2.3-7.9-.7-1.8-1.25-2.85-1.6-3.4Z"
        />
      </svg>
    );
  }
  if (id === 'slack') {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#fff" />
        <g transform="translate(8.2 8.2)">
          <path fill="#E01E5A" d="M6.1 13.6A2.55 2.55 0 1 1 3.55 11h2.55v2.6Zm1.25 0a2.55 2.55 0 1 1 5.1 0v6.4a2.55 2.55 0 1 1-5.1 0v-6.4Z" />
          <path fill="#36C5F0" d="M9.9 6.1A2.55 2.55 0 1 1 12.45 3.55V6.1H9.9Zm0 1.25a2.55 2.55 0 1 1 0 5.1H3.5a2.55 2.55 0 1 1 0-5.1h6.4Z" />
          <path fill="#2EB67D" d="M17.4 9.9a2.55 2.55 0 1 1 2.55 2.55H17.4V9.9Zm-1.25 0a2.55 2.55 0 1 1-5.1 0V3.5a2.55 2.55 0 1 1 5.1 0v6.4Z" />
          <path fill="#ECB22E" d="M13.6 17.4a2.55 2.55 0 1 1-2.55 2.55V17.4h2.55Zm0-1.25a2.55 2.55 0 1 1 0-5.1h6.4a2.55 2.55 0 1 1 0 5.1h-6.4Z" />
        </g>
      </svg>
    );
  }
  if (id === 'starbucks') {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#00704A" />
        <circle cx="20" cy="21" r="9.2" fill="none" stroke="#fff" strokeWidth="1.25" />
        <path
          fill="#fff"
          d="M20 13.2c1.15 1.7 2.15 2.7 2.15 4.15 0 .85-.35 1.55-.9 2.15 1.25.35 2.15 1.35 2.15 2.65 0 1.65-1.45 2.9-3.4 2.9s-3.4-1.25-3.4-2.9c0-1.3.9-2.3 2.15-2.65-.55-.6-.9-1.3-.9-2.15 0-1.45 1-2.45 2.15-4.15Z"
        />
        <path fill="#00704A" d="M20 17.1c.4.65.55 1.05.55 1.5 0 .45-.25.8-.55 1.1-.3-.3-.55-.65-.55-1.1 0-.45.15-.85.55-1.5Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="fh-canva" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="1" stopColor="#7B2FF7" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#fh-canva)" />
      <text x="20" y="23.5" textAnchor="middle" fontFamily="Geist, Inter, Arial, sans-serif" fontSize="8" fontWeight="700" fill="#fff">
        Canva
      </text>
    </svg>
  );
}

function FeatureVisual({ name }) {
  if (name === 'txns') {
    return (
      <div className="fh-visual fh-txns-stage">
        <div className="fh-mock fh-txns">
          <header>
            <strong>Recent transaction</strong>
            <span className="fh-viewall">View all</span>
          </header>
          {txns.slice(0, 4).map((txn) => (
            <div className="fh-txn-row" key={txn.id}>
              <span className="fh-brand">
                <MerchantIcon id={txn.id} />
              </span>
              <div>
                <b>{txn.name}</b>
                <span>{txn.meta}</span>
              </div>
              <span className="fh-amt">
                {txn.amount}
                <ChevronRight size={16} strokeWidth={2} />
              </span>
            </div>
          ))}
        </div>
        <div className="fh-callout fh-callout-alert">
          <span className="fh-badge fh-badge-green">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="12" cy="12" r="7.5" fill="none" stroke="#fff" strokeWidth="1.7" />
              <path d="M12 8.2v4.6" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="12" cy="15.8" r="0.9" fill="#fff" />
            </svg>
          </span>
          <div>
            <strong>Budgets alert</strong>
            <span>Marketing spend is at 92% of monthly.</span>
          </div>
        </div>
        <div className="fh-callout fh-callout-save">
          <span className="fh-badge fh-badge-blue">
            <PiggyBank size={18} strokeWidth={2} />
          </span>
          <div>
            <strong>Identify savings</strong>
            <span>You found $1,240 in potential savings</span>
          </div>
        </div>
      </div>
    );
  }

  if (name === 'rings') {
    return (
      <div className="fh-visual fh-budgets">
        <article className="fh-bcard design">
          <header>
            <h4>Design</h4>
            <Donut pct={18} color="#7eb6ff" />
          </header>
        </article>
        <article className="fh-bcard sales">
          <header>
            <h4>Sales</h4>
            <Donut pct={78} color="#2563eb" />
          </header>
          <div className="fh-bline">
            <span>Budget</span>
            <strong>$200k</strong>
          </div>
          <div className="fh-bline">
            <span>Spent</span>
            <strong>$4M</strong>
          </div>
          <div className="fh-bline">
            <span>Spent</span>
            <strong>$20K</strong>
          </div>
          <div className="fh-bline">
            <span>Spent</span>
            <strong>$1M</strong>
          </div>
          <div className="fh-bline">
            <span>Spent</span>
            <strong>$3M</strong>
          </div>
        </article>
        <article className="fh-bcard finance">
          <header>
            <h4>Finance</h4>
            <Donut pct={22} color="#5b9cf6" />
          </header>
          <div className="fh-bline">
            <span>Budget</span>
            <strong>$400k</strong>
          </div>
          <div className="fh-bdiv" />
          <div className="fh-spent">
            <i className="dark" />
            <span>Spent</span>
            <b>$30K</b>
          </div>
          <div className="fh-spent">
            <i className="light" />
            <span>Spent</span>
            <b>$250K</b>
          </div>
        </article>
      </div>
    );
  }

  if (name === 'invoice') {
    return (
      <div>
        <div className="fh-toast">
          <Check size={14} /> Invoice scanned successfully
        </div>
        <div className="fh-invoice">
          <span className="fh-muted">Invoice</span>
          <h4>INV-2048</h4>
          <p className="fh-muted">Acme Supplies · Due 12 Jun</p>
          <div className="fh-lines">
            <i style={{ width: '92%' }} />
            <i style={{ width: '74%' }} />
            <i style={{ width: '84%' }} />
            <i style={{ width: '48%' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fh-visual fh-orbit-stage" aria-hidden="true">
      <div className="fh-rings">
        <span />
      </div>
      <div className="fh-core">
        <svg viewBox="0 0 32 32" width="28" height="28">
          <path fill="#111318" d="M6.1 7.1h4.15L16 13.35 21.75 7.1H25.9L18.15 16l7.75 8.9h-4.15L16 18.65 10.25 24.9H6.1L13.85 16 6.1 7.1Z" />
        </svg>
      </div>
      <div className="fh-node hex">
        <svg viewBox="0 0 36 36" width="34" height="34">
          <path d="M18 4.2 30.8 11.1v13.8L18 31.8 5.2 24.9V11.1Z" fill="#16181d" />
          <path d="M15 14.4 22.4 18 15 21.6" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="fh-node wave">
        <svg viewBox="0 0 36 36" width="34" height="34">
          <circle cx="18" cy="18" r="13" fill="#16181d" />
          <path d="M8 13.6c1.55 0 1.55-1.5 3.15-1.5S14.3 13.6 15.9 13.6s1.6-1.5 3.15-1.5 1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5" fill="none" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M8 17.5c1.55 0 1.55-1.5 3.15-1.5s1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5 1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5" fill="none" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M8 21.4c1.55 0 1.55-1.5 3.15-1.5s1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5 1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5" fill="none" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M8 25.3c1.55 0 1.55-1.5 3.15-1.5s1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5 1.55 1.5 3.15 1.5 1.6-1.5 3.15-1.5" fill="none" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      </div>
      <div className="fh-node cube">
        <svg viewBox="0 0 36 36" width="32" height="32">
          <path d="M18 5.2 31 12.1 18 19 5 12.1Z" fill="#22262e" />
          <path d="M5 12.1 18 19v12.2L5 24.3Z" fill="#101216" />
          <path d="M31 12.1 18 19v12.2l13-6.9Z" fill="#343842" />
        </svg>
      </div>
      <div className="fh-stat hrs">
        <span className="fh-pip orange">
          <Clock size={13} strokeWidth={2.4} />
        </span>
        410 hrs saved monthly
      </div>
      <div className="fh-stat sync">
        <span className="fh-pip green">
          <Check size={14} strokeWidth={2.8} />
        </span>
        2,100 entries synced
      </div>
    </div>
  );
}

function DetailVisual({ name }) {
  if (name === 'feed') {
    const items = [
      ['Duplicate caught', 'The same invoice number arrived from email and Slack.'],
      ['Budget alert', 'Marketing spend is at 92% of the monthly limit.'],
      ['Needs review', '3 documents are waiting on an approver.'],
      ['New vendor', 'A supplier showed up that is not on the master list.'],
    ];
    return (
      <div className="fh-feed">
        {items.map(([title, body]) => (
          <article key={title}>
            <div>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (name === 'policy') {
    return (
      <div className="fh-policy">
        <h3>Rulebook</h3>
        {['Budget available', 'Approval matrix matched', 'Tax and due date checked', 'Duplicate invoice clear'].map((item) => (
          <div className="fh-checkline" key={item}>
            <Check size={16} /> {item}
          </div>
        ))}
      </div>
    );
  }

  const activity = [
    ['Document read', 'Commercial invoice classified and line items extracted.'],
    ['Coding suggested', 'Ledger and sub-ledger matched from prior postings.'],
    ['Draft created', 'Entry is waiting in the accounting system.'],
    ['Filed', 'Supporting documents stored with the shipment.'],
  ];
  return (
    <div className="fh-activity">
      {activity.map(([title, body]) => (
        <article key={title}>
          <span className="fh-ico">
            <Sparkles size={14} />
          </span>
          <div>
            <strong>{title}</strong>
            <p>{body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

const stepOrbit = [
  ['top', '/integrations/xero.svg'],
  ['right', '/integrations/quickbooks.svg'],
  ['bottom', '/integrations/stripe.svg'],
  ['left', '/integrations/slack.svg'],
];

const stepTeam = [
  ['AR', 12, 30, '#f9a8d4'],
  ['JK', 30, 32, '#93c5fd'],
  ['MS', 52, 18, '#fcd34d'],
  ['PL', 70, 34, '#86efac'],
  ['DN', 84, 22, '#c4b5fd'],
  ['TW', 24, 56, '#fdba74'],
  ['EV', 42, 50, '#5eead4'],
  ['RB', 60, 46, '#fca5a5'],
  ['KO', 90, 52, '#a5b4fc'],
  ['LS', 74, 64, '#f0abfc'],
];

function StepVisual({ n }) {
  if (n === '01') {
    return (
      <div className="fh-sv fh-sv-orbit" aria-hidden="true">
        <span className="fh-sv-ring" />
        <span className="fh-sv-core">
          <img src="/ledgerlink-favicon.png" alt="" />
        </span>
        {stepOrbit.map(([pos, src]) => (
          <span className={`fh-sv-node is-${pos}`} key={pos}>
            <img src={src} alt="" />
          </span>
        ))}
      </div>
    );
  }

  if (n === '02') {
    return (
      <div className="fh-sv fh-sv-policy" aria-hidden="true">
        <div className="fh-sv-table">
          {[0, 1, 2].map((row) => (
            <div className="fh-sv-row" key={row}>
              <i className="dot" />
              <i className="box" />
              <i className="bar long" />
              <i className="bar" />
              <i className="bar" />
            </div>
          ))}
        </div>
        <span className="fh-sv-pill">Policy Rules</span>
        <span className="fh-sv-apply">Apply Rules</span>
      </div>
    );
  }

  return (
    <div className="fh-sv fh-sv-team" aria-hidden="true">
      {[1, 2, 3, 4].map((ring) => (
        <span className={`fh-sv-arc r${ring}`} key={ring} />
      ))}
      {stepTeam.map(([initials, x, y, color]) => (
        <span className="fh-sv-avatar" key={initials} style={{ left: `${x}%`, top: `${y}%`, background: color }}>
          {initials}
        </span>
      ))}
      <span className="fh-sv-mark">
        <img src="/ledgerlink-favicon.png" alt="" />
      </span>
    </div>
  );
}

function FlagUK({ mark }) {
  const id = `fh-uk-${mark}`;
  return (
    <svg className="fh-flag" viewBox="0 0 60 30" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <rect width="60" height="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" strokeWidth="3.2" />
        <path d="M30 0 V30 M0 15 H60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0 V30 M0 15 H60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function FlagEU() {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return <circle key={i} cx={30 + Math.cos(angle) * 11} cy={20 + Math.sin(angle) * 9} r="1.35" fill="#FC0" />;
  });
  return (
    <svg className="fh-flag" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#003399" />
      {stars}
    </svg>
  );
}

function FlagUS() {
  return (
    <svg className="fh-flag" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#bf0a30" />
      {[1, 3, 5, 7, 9, 11].map((i) => (
        <rect key={i} y={(i * 40) / 13} width="60" height={40 / 13} fill="#fff" />
      ))}
      <rect width="26" height={(7 * 40) / 13} fill="#002868" />
      <circle cx="6" cy="4.2" r="0.9" fill="#fff" />
      <circle cx="12" cy="4.2" r="0.9" fill="#fff" />
      <circle cx="18" cy="4.2" r="0.9" fill="#fff" />
      <circle cx="9" cy="8" r="0.9" fill="#fff" />
      <circle cx="15" cy="8" r="0.9" fill="#fff" />
      <circle cx="6" cy="11.8" r="0.9" fill="#fff" />
      <circle cx="12" cy="11.8" r="0.9" fill="#fff" />
      <circle cx="18" cy="11.8" r="0.9" fill="#fff" />
      <circle cx="9" cy="15.6" r="0.9" fill="#fff" />
      <circle cx="15" cy="15.6" r="0.9" fill="#fff" />
    </svg>
  );
}

function FlagIN() {
  return (
    <svg className="fh-flag" viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="13.4" fill="#FF9933" />
      <rect y="13.3" width="60" height="13.4" fill="#fff" />
      <rect y="26.6" width="60" height="13.4" fill="#138808" />
      <circle cx="30" cy="20" r="4.2" fill="none" stroke="#000080" strokeWidth="1.1" />
      <circle cx="30" cy="20" r="0.8" fill="#000080" />
    </svg>
  );
}

const approvalRows = [
  ['Apex Studio', 'Due: 12 Sep 2026', '$2,180'],
  ['Harbor Co', 'Due: 9 Sep 2026', '$960', 'ok'],
  ['Lumen Travel', 'Due: 18 Sep 2026', '$640', 'deny'],
  ['Pixel Studio', 'Due: 21 Sep 2026', '$240'],
];

function ApprovalVisual() {
  return (
    <div className="fh-approve" aria-hidden="true">
      {approvalRows.map(([name, due, amount, tone]) => (
        <div className="fh-approve-row" key={name}>
          {tone === 'deny' ? (
            <span className="fh-act fh-act-deny">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8.2 8.2l7.6 7.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span>Deny</span>
            </span>
          ) : null}
          <div>
            <b>{name}</b>
            <span>{due}</span>
          </div>
          <strong>{amount}</strong>
          {tone === 'ok' ? (
            <span className="fh-act fh-act-ok">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8.4 12.2 11 14.7 15.8 9.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Approve</span>
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Chevron() {
  return (
    <svg className="fh-chev" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 6.2 8 10.4l4.5-4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CurrencyVisual() {
  return (
    <div className="fh-fx" aria-hidden="true">
      <div className="fh-fx-stack">
        <div className="fh-fx-flags">
          <FlagUK mark="row" />
          <FlagEU />
          <FlagUS />
          <FlagIN />
          <b>+70</b>
        </div>
        <div className="fh-fx-row">
          <div className="fh-fx-chip">
            <FlagUK mark="gbp" />
            <b>GBP</b>
            <Chevron />
          </div>
          <span className="fh-fx-swap">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4.5 8.2h12.2M13.2 5.2l3.8 3-3.8 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M19.5 15.8H7.3M10.8 12.8l-3.8 3 3.8 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="fh-fx-chip">
            <FlagUS />
            <b>USD</b>
            <Chevron />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FuseHomePage() {
  const [storyIndex, setStoryIndex] = useState(0);
  const [openVideo, setOpenVideo] = useState(null);
  const story = stories[storyIndex];
  const [detailPage, setDetailPage] = useState(0);

  useEffect(() => {
    const showDetail = () => {
      const id = window.location.hash.replace('#', '');
      const index = details.findIndex((detail) => detail.id === id);
      if (index >= 0) setDetailPage(index);
    };
    showDetail();
    window.addEventListener('hashchange', showDetail);
    return () => window.removeEventListener('hashchange', showDetail);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      setDetailPage((current) => (current + 1) % details.length);
    }, DETAIL_AUTO_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="fuse-page">
      <Header />
      <main className="fuse">
        <section className="fh-hero" id="hero">
          <div className="fh-wrap fh-hero-copy">
            <h1>The bookkeeping system for modern finance teams</h1>
            <p className="fh-lead">
              One intelligent system that runs finance work<br />
              from capture to payment to audit.
            </p>
            <div className="fh-hero-actions">
              <Link className="fh-btn" to={`${bookDemoPath}?calendar=1`}>
                Book a demo
              </Link>
              <a className="fh-hero-link" href={externalLinks.getStarted} target="_blank" rel="noopener noreferrer">
                Get started
              </a>
            </div>
          </div>
          <HeroProductStage />
        </section>

        <section className="fh-proof" aria-label="Integrations preview">
          <div className="fh-wrap">
            <p>Bookkeeping in 3 clicks, from capture to payment to audit.</p>
            <div className="fh-marquee">
              <div className="fh-track">
                {[...logos, ...logos].map(([name, src], index) => (
                  <span className="fh-logo" key={`${name}-${index}`}>
                    <img src={src} alt="" />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="fh-features" id="product">
          <div className="fh-wrap">
            <p className="fh-kicker fh-center">Everything your finance team needs</p>
            <h2 className="fh-h2 fh-center">One platform. Every financial workflow.</h2>
            <p className="fh-lead">One system for invoices, expenses, approvals, and the books. Built for teams who are tired of re-keying.</p>
            <div className="fh-pcards">
              {features.map((feature) => (
                <article className="fh-pcard" id={feature.id} key={feature.id}>
                  <div className="fh-pcard-media">
                    {feature.image ? <img src={feature.image} alt={feature.imageAlt} /> : null}
                    {feature.visual === 'approval' ? <ApprovalVisual /> : null}
                    {feature.visual === 'fx' ? <CurrencyVisual /> : null}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                  <Link className="fh-pcard-cta" to={`${bookDemoPath}?calendar=1`}>
                    Learn more
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fh-details">
          <div className="fh-wrap">
            <div className="fh-detail-viewport">
              <div className="fh-detail-track" style={{ transform: `translateX(-${detailPage * 100}%)` }}>
                {details.map((detail) => (
                  <article className="fh-mcard fh-detail" id={detail.id} key={detail.title}>
                    <div>
                      <p className="fh-kicker">{detail.kicker}</p>
                      <h2 className="fh-h2">{detail.title}</h2>
                      <p className="fh-lead">{detail.body}</p>
                      <ul>
                        {detail.points.map((point) => (
                          <li key={point}>
                            <Check size={16} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={`fh-detail-stage is-${detail.tone}`}>
                      <div className="fh-detail-phone" aria-hidden="true">
                        <div className="fh-detail-screen">
                          <img src={detail.screen} alt="" />
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="fh-detail-dots" role="tablist" aria-label="Product details">
              {details.map((detail, index) => (
                <button
                  key={detail.title}
                  type="button"
                  role="tab"
                  aria-selected={index === detailPage}
                  aria-label={detail.kicker}
                  className={index === detailPage ? 'is-on' : ''}
                  onClick={() => setDetailPage(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="fh-metrics" aria-label="Results">
          <div className="fh-wrap fh-metrics-grid">
            {metrics.map(([value, label]) => (
              <article key={label}>
                <span className="fh-metric-ghost" aria-hidden="true">
                  {value}
                </span>
                <strong>{value}</strong>
                <p>{label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fh-videos" aria-label="Product videos">
          <div className="fh-wrap">
            <p className="fh-kicker">Product videos</p>
            <h2 className="fh-h2">See the workflows in a few minutes</h2>
            <div className="fh-video-row">
              {homeVideos.map((video) => (
                <button
                  className={`fh-video-card${openVideo?.slug === video.slug ? ' is-on' : ''}`}
                  key={video.slug}
                  type="button"
                  onClick={() => setOpenVideo(video)}
                >
                  <span className="fh-video-thumb">
                    <img src={video.image} alt={video.alt} />
                    <span className="fh-video-play" aria-hidden="true">
                      <Play size={14} fill="currentColor" strokeWidth={0} />
                    </span>
                  </span>
                  <h3>{video.title}</h3>
                  <p>{video.info}</p>
                </button>
              ))}
              <figure className="fh-video-quote">
                <blockquote>
                  “The quarterly review that used to take six to seven hours now takes about one hour. Consultancy fees for the work dropped by half.”
                </blockquote>
                <figcaption>
                  <strong>Pactify</strong>
                  <span>Accounting consultancy · Invoice to Pay</span>
                </figcaption>
              </figure>
            </div>
            <Link className="fh-videos-more" to="/videos">
              Explore more videos
            </Link>
            {openVideo ? (
              <div className="fh-video-stage">
                <iframe
                  key={openVideo.embed}
                  src={openVideo.embed}
                  title={openVideo.title}
                  allow="clipboard-write; fullscreen; autoplay"
                  allowFullScreen
                />
              </div>
            ) : null}
          </div>
        </section>

        <section className="fh-band" id="integrations">
          <div className="fh-wrap fh-int">
            <div className="fh-int-copy">
              <p className="fh-kicker">Integrations</p>
              <h2 className="fh-h2">Works with the tools your team already uses</h2>
              <p className="fh-lead">
                Ledgerline connects to the accounting system, chat, and email you already run. No migration. No new place to store the file.
              </p>
              <a className="fh-int-btn" href="#integrations">
                See all integrations
              </a>
            </div>
            <div className="fh-int-board" aria-label="Integration logos">
              {logos.map(([name, src]) => (
                <div className="fh-int-cell" key={name}>
                  <img src={src} alt={name} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fh-band fh-sec-section" id="security">
          <div className="fh-wrap">
            <div className="fh-sec-card">
              <div className="fh-sec-copy">
                <p className="fh-kicker">Security &amp; Compliance</p>
                <h2 className="fh-h2">Built to the standard your CFO demands</h2>
                <div className="fh-sec-badges" aria-label="Compliance certifications">
                  <span className="fh-cert">SOC2</span>
                  <span className="fh-cert">
                    <b>PCI</b>
                    <small>DSS</small>
                  </span>
                  <span className="fh-cert">
                    <b>ISO</b>
                    <small>27001</small>
                  </span>
                  <span className="fh-cert">
                    <small>★ ★ ★</small>
                    <b>GDPR</b>
                    <small>★ ★ ★</small>
                  </span>
                </div>
                <Link className="fh-sec-doc" to={resourcesPath}>
                  Read our full security documentation <ChevronRight size={14} />
                </Link>
              </div>
              <motion.div
                className="fh-security"
                variants={securityList}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-12% 0px' }}
              >
                {securityPoints.map((point) => (
                  <motion.article key={point.title} variants={securityItem}>
                    <span className="fh-sec-num">{point.n}</span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.line}</p>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="fh-band" id="team" style={{ paddingTop: 20 }}>
          <div className="fh-wrap">
            <p className="fh-kicker">How it works</p>
            <h2 className="fh-h2">Up and running in three steps</h2>
            <p className="fh-lead">
              Most teams start with a short onboarding call. The first documents can move the same day. The team behind it is founder-led: IITians, Chartered Accountants, and process-automation people in the USA, Australia, Singapore, and India.
            </p>
            <div className="fh-steps">
              {steps.map(([n, title, body]) => (
                <article className="fh-step" key={n}>
                  <em>{n}</em>
                  <StepVisual n={n} />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fh-band" id="industries" style={{ paddingTop: 10 }}>
          <div className="fh-wrap">
            <div className="fh-stories-head">
              <div>
                <p className="fh-kicker">Customer stories</p>
                <h2 className="fh-h2">Finance teams that stopped re-keying</h2>
              </div>
              <Link className="fh-story-all" to={story.href}>
                Read all customer stories
              </Link>
            </div>
            <article className="fh-story-stage" style={{ backgroundImage: `url(${story.image})` }}>
              <p className="fh-story-brand">{story.company}</p>
              <div className="fh-story-copy">
                <p className="fh-story-result">{story.result}</p>
                <blockquote>“{story.quote}”</blockquote>
                <Link className="fh-story-read" to={story.href}>
                  Read stories <ChevronRight size={16} />
                </Link>
              </div>
              <div className="fh-story-dots" role="tablist" aria-label="Customer stories">
                {stories.map((item, index) => (
                  <button
                    key={item.href}
                    type="button"
                    role="tab"
                    aria-selected={index === storyIndex}
                    aria-label={item.company}
                    className={index === storyIndex ? 'is-on' : ''}
                    onClick={() => setStoryIndex(index)}
                  />
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="fh-pricing" id="pricing">
          <div className="fh-wrap">
            <p className="fh-kicker fh-center">Pricing</p>
            <h2 className="fh-h2 fh-center">Start with a trial. Scale as you grow.</h2>
            <p className="fh-lead">Transparent monthly pricing. A 14-day trial on the business plans.</p>
            <div className="fh-price-grid">
              {plans.map((plan, index) => {
                const PlanIcon = [Sparkles, BarChart3, ShieldCheck][index] || Sparkles;
                return (
                  <article className={`fh-price${plan.popular ? ' is-pop' : ''}`} key={plan.name}>
                    {plan.popular ? <span className="badge">Most popular</span> : null}
                    <div className="fh-price-head">
                      <div className="fh-price-title">
                        <span className={`fh-price-icon t${index}`}>
                          <PlanIcon size={16} />
                        </span>
                        <h3>{plan.name}</h3>
                      </div>
                      <p className="desc">{plan.desc}</p>
                    </div>
                    <div className="fh-price-body">
                      <p className="amt">
                        {plan.price}
                        {plan.suffix ? <small>{plan.suffix}</small> : null}
                      </p>
                      <ul>
                        {plan.features.map((feature) => (
                          <li key={feature}>
                            <Check size={14} /> {feature}
                          </li>
                        ))}
                      </ul>
                      <a className="fh-btn-ghost" href={plan.href} {...(plan.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {plan.cta}
                      </a>
                      {plan.email ? (
                        <a className="fh-mail" href={`mailto:${plan.email}`}>
                          {plan.email}
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="fh-cta-section">
          <div className="fh-wrap">
            <div className="fh-cta">
              <h2 className="fh-h2">Take the re-keying out of company spend and close</h2>
              <p className="fh-lead">See Ledgerline on your own invoices. Setup takes less than 15 minutes. No credit card required.</p>
              <form
                className="fh-email"
                onSubmit={(event) => {
                  event.preventDefault();
                  window.open(externalLinks.getStarted, '_blank', 'noopener,noreferrer');
                }}
              >
                <input type="email" placeholder="Enter your email" aria-label="Work email" required />
                <button type="submit">Get started free</button>
              </form>
              <p className="fh-fine">No credit card required · Cancel anytime</p>
            </div>
          </div>
        </section>

        <footer className="fh-foot">
          <div className="fh-wrap">
            <div className="fh-foot-grid">
              <div>
                <Logo className="h-8 w-auto" />
                <p>The finance workflow that captures a document, checks it, and drafts the ledger entry.</p>
              </div>
              <div>
                <h4>Products</h4>
                {productNav.map((item) => (
                  <Link key={item.slug} to={{ pathname: '/', hash: item.slug === 'document-approval' ? 'controls' : item.slug }}>
                    {item.label}
                  </Link>
                ))}
                <Link to="/#pricing">Pricing</Link>
              </div>
              <div>
                <h4>Company</h4>
                <Link to="/#industries">Customer stories</Link>
                <Link to={resourcesPath}>Resources</Link>
                <Link to="/videos">Videos</Link>
                <Link to={`${bookDemoPath}?calendar=1`}>Book a demo</Link>
                <a href="https://highvolt.tech" target="_blank" rel="noopener noreferrer">
                  High Volt
                </a>
                <a href={externalLinks.signin}>Sign in</a>
              </div>
              <div>
                <h4>Offices</h4>
                <a href="mailto:sales@highvolt.tech">sales@highvolt.tech</a>
                <p>USA · Australia · Singapore · India</p>
              </div>
            </div>
            <div className="fh-foot-base">
              <span>© {new Date().getFullYear()} High Volt Analytics. All rights reserved.</span>
              <div className="fh-badges">
                <span>Secured by Microsoft</span>
                <span>Data residency in your country</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
