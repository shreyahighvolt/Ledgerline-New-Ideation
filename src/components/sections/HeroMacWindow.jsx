import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bell, Check, Euro, Info, Landmark, RefreshCw, ShoppingBag, TrendingUp, Users } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];
const SCENE_MS = 6400;

const ACCOUNTS = [
  { name: 'Operating', detail: 'USD', kind: 'Checking', bank: 'Meridian Bank', icon: Landmark },
  { name: 'Reserve', detail: 'EUR', kind: 'Savings', bank: 'Harbor Trust', icon: Euro },
  { name: 'Payroll', detail: 'GBP', kind: 'Checking', bank: 'Northline Credit', icon: Users },
  { name: 'Treasury Bills', detail: 'apy', kind: '', bank: 'INVÉRIX Yield', icon: TrendingUp },
];

const NUMBER_FRAMES = [
  {
    rule: '$250,000',
    total: '$4,182,560',
    apy: '4.82%',
    statuses: ['Optimized', 'Hedged', 'Scheduled', 'Earning'],
    tones: ['green', 'blue', 'orange', 'green'],
  },
  {
    rule: '$248,400',
    total: '$4,196,240',
    apy: '4.91%',
    statuses: ['Sweeping', 'Hedged', 'Paid', 'Earning'],
    tones: ['orange', 'blue', 'green', 'green'],
  },
  {
    rule: '$251,280',
    total: '$4,210,880',
    apy: '4.96%',
    statuses: ['Optimized', 'Optimized', 'Scheduled', 'Earning'],
    tones: ['green', 'green', 'orange', 'blue'],
  },
];

const CHAT = [
  { from: 'them', text: 'New invoice from Northline — $84,200' },
  { from: 'us', text: 'Captured. Sending it to Priya for approval.' },
  { from: 'them', text: 'Approved. Pay it from operating?' },
  { from: 'us', text: 'Paid, posted, and reconciled.' },
];

const PAY_CARDS = [
  { name: 'Northline Co.', meta: 'Wire transfer', amount: '+$18,450.00', letter: 'N' },
  { name: 'Stripe', meta: 'Payout', amount: '+$12,400.00', letter: 'S' },
  { name: 'Shopify Inc.', meta: 'ACH Payment', amount: '+$86,000.00', bag: true },
];

function RollDigit({ digit }) {
  return (
    <span className="roll-digit">
      <motion.span
        className="roll-strip"
        initial={false}
        animate={{ y: `-${digit}em` }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n}>{n}</span>
        ))}
      </motion.span>
    </span>
  );
}

function RollValue({ value }) {
  return (
    <span className="roll" aria-label={value}>
      <span aria-hidden="true">
        {String(value).split('').map((char, index) =>
          /\d/.test(char) ? (
            <RollDigit key={index} digit={Number(char)} />
          ) : (
            <span key={index} className="roll-char">
              {char}
            </span>
          )
        )}
      </span>
    </span>
  );
}

export function NumbersScene() {
  const [step, setStep] = useState(0);
  const frame = NUMBER_FRAMES[step];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % NUMBER_FRAMES.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <article className="hero-card hero-card--rule">
        <p className="hero-card__kicker">
          <span className="hero-card__live" />
          Treasury rule
        </p>
        <p className="hero-card__label">Operating balance</p>
        <p className="hero-card__pill">
          <Landmark aria-hidden="true" />
          <span>
            Keep <RollValue value={frame.rule} /> in operating
          </span>
        </p>
        <div className="hero-card__row">
          <p className="hero-card__note">
            <RefreshCw className="hero-card__spin" aria-hidden="true" />
            Rebalancing
          </p>
          <span className="hero-card__btn">Run sweep</span>
        </div>
      </article>

      <article className="hero-card hero-card--cash">
        <div className="hero-card__tools">
          <Bell aria-hidden="true" />
          <Info aria-hidden="true" />
          <span>MR</span>
        </div>
        <div className="hero-card__head">
          <div>
            <h2>Cash Positions</h2>
            <p>
              Total balance: <RollValue value={frame.total} /> across 7 accounts
            </p>
          </div>
          <span className="hero-card__btn">Export CSV</span>
        </div>
        <div className="hero-card__table">
          <div className="hero-card__cols hero-card__cols--head">
            <p>Account</p>
            <p>Institution</p>
            <p>Status</p>
          </div>
          {ACCOUNTS.map((account, index) => {
            const Icon = account.icon;
            return (
              <div className="hero-card__cols" key={account.name}>
                <p className="hero-card__account">
                  <span className="hero-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <strong>
                      {account.name}
                      {account.detail !== 'apy' ? ` · ${account.detail}` : ''}
                    </strong>
                    <em>{account.detail === 'apy' ? <><RollValue value={frame.apy} /> APY</> : account.kind}</em>
                  </span>
                </p>
                <p className="hero-card__bank">{account.bank}</p>
                <p className="hero-card__status-cell">
                  <span className={`hero-card__status hero-card__status--${frame.tones[index]}`}>
                    {frame.statuses[index]}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </article>
    </>
  );
}

export function QuickBooksScene() {
  const [phase, setPhase] = useState('swiggy');

  useEffect(() => {
    let cancelled = false;
    const timers = [];
    const cycle = () => {
      if (cancelled) return;
      setPhase('swiggy');
      timers.push(window.setTimeout(() => { if (!cancelled) setPhase('syncing'); }, 1500));
      timers.push(window.setTimeout(() => { if (!cancelled) setPhase('synced'); }, 3400));
      timers.push(window.setTimeout(cycle, 5600));
    };
    cycle();
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div className="sync-stage">
      <motion.article
        className="sync-card sync-card--swiggy"
        animate={phase === 'synced' ? { y: -18, scale: 0.97, opacity: 0.72 } : { y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="sync-card__top">
          <span className="swiggy-mark">Swiggy</span>
          <span className={`sync-state${phase === 'syncing' ? ' is-live' : ''}`}>
            {phase === 'synced' ? 'Sent' : 'Autosyncing'}
            {phase !== 'synced' ? <RefreshCw className="hero-card__spin" aria-hidden="true" /> : null}
          </span>
        </div>
        <p className="sync-card__label">Weekly payout</p>
        <p className="sync-card__amount">
          <RollValue value="₹84,320" />
        </p>
        <p className="sync-card__meta">142 orders · last night</p>
        <div className="sync-bar">
          <motion.span
            animate={{ width: phase === 'swiggy' ? '18%' : '100%' }}
            transition={{ duration: phase === 'syncing' ? 1.6 : 0.4, ease: EASE }}
          />
        </div>
      </motion.article>

      <AnimatePresence>
        {phase === 'synced' ? (
          <motion.article
            className="sync-card sync-card--qb"
            initial={{ y: 36, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="sync-card__top">
              <span className="qb-mark">
                <img src="/integrations/quickbooks.svg" alt="" />
                QuickBooks
              </span>
              <span className="sync-synced">
                <Check aria-hidden="true" />
                Synced
              </span>
            </div>
            <p className="sync-card__label">Journal posted</p>
            <p className="sync-card__amount">
              <RollValue value="₹84,320" />
            </p>
            <p className="sync-card__meta">Swiggy payout · operating account</p>
          </motion.article>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function ChatScene() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCount((current) => (current >= CHAT.length ? 1 : current + 1));
    }, 1200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="chat-screen">
    <div className="chat-panel">
      <p className="chat-panel__title"><i /> Ledgerline</p>
      <div className="chat-panel__thread">
        {CHAT.slice(0, count).map((message) => (
          <motion.p
            key={message.text}
            className={`chat-bubble chat-bubble--${message.from}`}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {message.text}
          </motion.p>
        ))}
        {count < CHAT.length ? (
          <motion.p
            className={`chat-bubble chat-bubble--${CHAT[count].from} chat-bubble--typing`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <i />
            <i />
            <i />
          </motion.p>
        ) : null}
      </div>
    </div>
    </div>
  );
}

export function ShopifyScene() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCount((current) => (current >= PAY_CARDS.length ? 1 : current + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pay-deck">
      {PAY_CARDS.slice(0, count).map((card, index) => {
        const fromFront = count - 1 - index;
        return (
          <motion.article
            key={card.name}
            className="pay-card"
            initial={{ opacity: 0, x: '-50%', y: -52 }}
            animate={{ opacity: 1, x: '-50%', y: fromFront * 18, scale: 1 - fromFront * 0.035 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ zIndex: index + 1 }}
          >
            <span className="pay-card__mark">
              {card.bag ? <ShoppingBag aria-hidden="true" /> : card.letter}
            </span>
            <span className="pay-card__who">
              <strong>{card.name}</strong>
              <em>{card.meta}</em>
            </span>
            <span className="pay-card__amt">{card.amount}</span>
          </motion.article>
        );
      })}
    </div>
  );
}

const EXTRACT_FIELDS = [
  { label: 'Invoice date', value: '2026-11-19', score: '91%' },
  { label: 'Counterparty', value: 'Khushi' },
  { label: 'Subtotal', value: 'A$8.73', score: '93%' },
  { label: 'Tax 9.97%', value: 'A$0.87', score: '93%' },
  { label: 'Total', value: 'A$9.60', score: '93%', emphasis: true },
];

export function InvoiceScene() {
  const reduce = useReducedMotion();
  const [showDetails, setShowDetails] = useState(Boolean(reduce));
  const [revealed, setRevealed] = useState(reduce ? EXTRACT_FIELDS.length : 0);

  useEffect(() => {
    if (reduce) return undefined;
    let cancelled = false;
    const timers = [];
    const cycle = () => {
      if (cancelled) return;
      setShowDetails(false);
      setRevealed(0);
      timers.push(window.setTimeout(() => { if (!cancelled) setShowDetails(true); }, 1400));
      EXTRACT_FIELDS.forEach((_, index) => {
        timers.push(window.setTimeout(() => {
          if (!cancelled) setRevealed(index + 1);
        }, 1650 + index * 380));
      });
      timers.push(window.setTimeout(cycle, 5200));
    };
    cycle();
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [reduce]);

  return (
    <div className="inv-stage">
      <article className="inv-sheet">
        <header className="inv-sheet__head">
          <h2>Salesforce International Trading Company</h2>
        </header>
        <div className="inv-sheet__meta">
          <span>Invoice</span>
          <span>Invoice date</span>
          <span>19</span>
        </div>
        <p className="inv-sheet__amount">$15,400.00</p>
        <div className="inv-sheet__parties">
          <div>
            <p>Bill to</p>
            <strong>John Smith</strong>
            <em>2 Court Square</em>
            <em>New York, NY 12210</em>
          </div>
          <div>
            <p>Bill from</p>
            <strong>Company Address</strong>
            <em>1 Lamberth Grove</em>
            <em>New York, NY 1220</em>
          </div>
        </div>
        <table className="inv-sheet__lines">
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Unit Cost</th>
              <th>Line Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Services</td>
              <td>1</td>
              <td>$1,000.00</td>
              <td>$1,000.00</td>
            </tr>
            <tr>
              <td>Services</td>
              <td>1</td>
              <td>$1,000.00</td>
              <td>$1,000.00</td>
            </tr>
          </tbody>
        </table>
        {!reduce ? (
          <motion.div
            className="inv-scan"
            initial={{ top: '6%' }}
            animate={{ top: ['6%', '96%'] }}
            transition={{ duration: 1.6, ease: 'linear', repeat: Infinity, repeatDelay: 0.35 }}
          />
        ) : null}
      </article>
      {showDetails ? (
        <motion.aside
          className="xdet"
          initial={reduce ? false : { opacity: 0, x: 16, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <p>Details</p>
          {EXTRACT_FIELDS.map((field, index) => {
            const on = index < revealed;
            return (
              <div className="xdet__row" key={field.label}>
                <span>{field.label}</span>
                <motion.b
                  className={field.emphasis ? 'is-total' : ''}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.35 }}
                >
                  {on ? field.value : '—'}
                </motion.b>
                {on && field.score ? <em><i />{field.score}</em> : null}
              </div>
            );
          })}
        </motion.aside>
      ) : null}
    </div>
  );
}

const EMPLOYEE_PAGES = [
  [
    { name: 'Albert Flores', spend: '—', limit: '$25,000', kind: 'Virtual Card', tone: 'rose' },
    { name: 'Kristin Watson', spend: '$280', limit: '$5,000', kind: 'Physical Card', tone: 'sand' },
  ],
  [
    { name: 'Courtney Henry', spend: '$1,240', limit: '$8,000', kind: 'Virtual Card', tone: 'blue' },
    { name: 'Jerome Bell', spend: '—', limit: '$3,500', kind: 'Physical Card', tone: 'stone' },
  ],
  [
    { name: 'Cameron Williamson', spend: '$640', limit: '$6,000', kind: 'Virtual Card', tone: 'rose' },
    { name: 'Brooklyn Simmons', spend: '$90', limit: '$2,000', kind: 'Physical Card', tone: 'sand' },
  ],
];

function EmployeeAvatar({ tone }) {
  const skin = tone === 'blue' ? '#d7e6f6' : tone === 'stone' ? '#e4d8c8' : tone === 'sand' ? '#f0d2b8' : '#f4c7cf';
  const hair = tone === 'blue' ? '#3d342c' : tone === 'stone' ? '#6a5344' : '#4a372c';
  return (
    <svg className="emp-avatar" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={skin} />
      <circle cx="20" cy="17" r="6.2" fill={hair} />
      <path d="M9 36.5c1.8-7.4 6.4-11 11-11s9.2 3.6 11 11" fill={hair} />
    </svg>
  );
}

function EmployeeRow({ person, delay }) {
  const fields = [
    <span key="spend" className="emp-money">{person.spend}</span>,
    <span key="limit" className="emp-money">{person.limit}</span>,
    <span key="kind" className="emp-pill">{person.kind}</span>,
  ];
  return (
    <div className="emp-row">
      <motion.span
        className="emp-person"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.35, ease: EASE }}
      >
        <EmployeeAvatar tone={person.tone} />
        {person.name}
      </motion.span>
      {fields.map((field, index) => (
        <motion.span
          key={field.key}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.22 + index * 0.18, duration: 0.32, ease: EASE }}
        >
          {field}
        </motion.span>
      ))}
    </div>
  );
}

export function EmployeesScene() {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % EMPLOYEE_PAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const rows = EMPLOYEE_PAGES[page];

  return (
    <article className="emp-card" aria-label="Employees">
      <h2>Employees</h2>
      <div className="emp-card__head">
        <span>Employee</span>
        <span>Spend</span>
        <span>Limit</span>
        <span />
      </div>
      {rows.map((person, index) => (
        <EmployeeRow key={`${page}-${person.name}`} person={person} delay={reduce ? 0 : 0.12 + index * 0.45} />
      ))}
      <div className="emp-pager" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <i key={index} className={index === page ? 'is-on' : ''} />
        ))}
      </div>
    </article>
  );
}

const SCENES = [InvoiceScene, NumbersScene, QuickBooksScene, ChatScene, ShopifyScene];

export default function HeroMacWindow() {
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);
  const Scene = SCENES[scene];

  useEffect(() => {
    if (reduce) return undefined;
    const timer = window.setInterval(() => {
      setScene((current) => (current + 1) % SCENES.length);
    }, SCENE_MS);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <motion.div
      className="hero-mac"
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
      role="img"
      aria-label="Ledgerline animations for invoice capture, balances, QuickBooks sync, chat, and Shopify"
    >
      <div className="hero-mac__bar">
        <span className="hero-mac__dot hero-mac__dot--red" />
        <span className="hero-mac__dot hero-mac__dot--yellow" />
        <span className="hero-mac__dot hero-mac__dot--green" />
        <span className="hero-mac__title">Ledgerline</span>
      </div>
      <div className="hero-mac__screen">
        <div className="hero-mac__scene">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              className="hero-mac__play"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Scene />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
