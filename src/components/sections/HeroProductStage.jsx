import { useState } from 'react';
import { motion } from 'framer-motion';

import { ChatScene, InvoiceScene, NumbersScene, QuickBooksScene, ShopifyScene } from './HeroMacWindow';

const TABS = [
  { id: 'cash', label: 'Invoice to Cash', left: InvoiceScene, right: ShopifyScene },
  { id: 'pay', label: 'Invoice to Pay', left: ChatScene, right: QuickBooksScene },
  { id: 'expenses', label: 'Team Expenses', left: ClaimsSide, right: BudgetSide },
  { id: 'books', label: 'Bank to Books', left: NumbersScene, right: QuickBooksScene },
];

function ClaimsSide() {
  const rows = [
    ['Northline', 'Travel', '$320.00'],
    ['Slack', 'Software', '$12.50'],
    ['Canva', 'Design', '$12.75'],
  ];
  return (
    <div className="fh-float">
      {rows.map(([name, kind, amount], index) => (
        <motion.p key={name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 * index }}>
          <span>{name}<em>{kind}</em></span>
          <b>{amount}</b>
        </motion.p>
      ))}
    </div>
  );
}

function BudgetSide() {
  const rows = [
    ['Design', 72, '#5b8def'],
    ['Sales', 91, '#e07a3d'],
    ['Finance', 38, '#3dae6a'],
  ];
  return (
    <div className="fh-float">
      {rows.map(([name, pct, color]) => (
        <p key={name}>
          <span>{name}<em>{pct}%</em></span>
          <span className="fh-float__bar"><motion.i initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7 }} style={{ background: color }} /></span>
        </p>
      ))}
    </div>
  );
}

function SideSlot({ side, Scene }) {
  return (
    <div className={`fh-side fh-side--${side}`}>
      <div className="fh-side__fit">
        <div className="hero-mac__play">
          <Scene />
        </div>
      </div>
    </div>
  );
}

export default function HeroProductStage() {
  const [tab, setTab] = useState(TABS[0].id);
  const current = TABS.find((item) => item.id === tab) || TABS[0];

  return (
    <div className="fh-showcase">
      <div className="fh-glass" role="tablist" aria-label="Products">
        {TABS.map((item) => {
          const on = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={on ? 'is-on' : ''}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="fh-stage">
        <img className="fh-hero-shot" src="/images/hero-collections.png" alt="Collections dashboard" />
        <SideSlot key={`${current.id}-l`} side="left" Scene={current.left} />
        <SideSlot key={`${current.id}-r`} side="right" Scene={current.right} />
      </div>
    </div>
  );
}
