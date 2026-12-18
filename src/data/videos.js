export const videos = [
  {
    slug: 'invoice-to-pay',
    title: 'Invoice to Pay',
    info: 'Invoices from email, WhatsApp, and Slack, read and drafted before anyone re-keys them.',
    href: 'https://app.trupeer.ai/view/g747RfGIx/email-to-payment-invoice-automation',
    embed: 'https://app.trupeer.ai/embed/g747RfGIx',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=960&h=600&q=80',
    alt: 'Calculator, pen, and invoices arranged on a clean desk',
    feature: true,
  },
  {
    slug: 'invoice-to-cash',
    title: 'Invoice to Cash',
    info: 'Billing matched to the customer, then reconciled when the payment lands.',
    href: 'https://app.trupeer.ai/view/sZrNVLsaC/invoice-to-cash-reconciliation',
    embed: 'https://app.trupeer.ai/embed/sZrNVLsaC',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=960&h=600&q=80',
    alt: 'Laptop showing charts on a bright, uncluttered desk',
    feature: true,
  },
  {
    slug: 'team-expenses',
    title: 'Team Expenses',
    info: 'Advances and claims checked against the budget before money moves.',
    href: 'https://app.trupeer.ai/view/hqRFhhlkK/employee-expense-reimbursement-workflow',
    embed: 'https://app.trupeer.ai/embed/hqRFhhlkK',
    image:
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=960&h=600&q=80',
    alt: 'Two colleagues reviewing work together at a table',
    feature: true,
  },
  {
    slug: 'bank-to-books',
    title: 'Bank to Books',
    info: 'Bank lines suggested into the right ledger and description in minutes.',
    href: 'https://app.trupeer.ai/view/BbgCgp3XZ/bank-statements-to-financial-reports',
    embed: 'https://app.trupeer.ai/embed/BbgCgp3XZ',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=960&h=600&q=80',
    alt: 'Glass office towers in clear daylight',
  },
  {
    slug: 'document-approval',
    title: 'Document Approval',
    info: 'Duplicate invoices and out-of-policy spend flagged before they are posted.',
    href: 'https://app.trupeer.ai/view/LpR8NSQWD/duplicate-invoice-and-expense-budget-controls',
    embed: 'https://app.trupeer.ai/embed/LpR8NSQWD',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=960&h=600&q=80',
    alt: 'A contract and pen on a clean white desk',
  },
  {
    slug: 'overview',
    title: 'Ledgerline in 60 seconds',
    info: 'A short look at capture, controls, and the drafted ledger entry.',
    href: 'https://youtu.be/SElwFjDrqLI',
    embed: 'https://www.youtube-nocookie.com/embed/SElwFjDrqLI?rel=0',
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=960&h=600&q=80',
    alt: 'A small team around a laptop in a bright meeting room',
  },
];

export const homeVideos = videos.filter((video) => video.feature);

export const interactiveDemos = [
  {
    slug: 'product-overview',
    title: 'Product overview',
    info: 'Click through the product from capture to the drafted entry.',
    id: 'cmufk4uzg1d6jqmg16tatl9ll',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=960&h=600&q=80',
  },
  {
    slug: 'invoice-to-pay',
    title: 'Invoice to Pay',
    info: 'Follow an invoice from the inbox through coding and the draft.',
    id: 'cmw0z86dt00t2qmx65nceofxy',
  },
  {
    slug: 'invoice-to-cash',
    title: 'Invoice to Cash',
    info: 'Raise the receivable and match the payment when it arrives.',
    id: 'cmwt3lzsu1az5qm24wvmqglm8',
  },
  {
    slug: 'invoice-approval',
    title: 'Invoice Approval',
    info: 'Walk an invoice through the approval route.',
    id: 'cmwn9qis40c04qmk16e8hc99g',
  },
  {
    slug: 'employee-expense-claim',
    title: 'Employee Expense Claim',
    info: 'Submit a claim and see the budget check before it is paid.',
    id: 'cmwnf96tb0joxqmk1h8bpdmo2',
  },
  {
    slug: 'duplicate-invoice-check',
    title: 'Duplicate Invoice check',
    info: 'See a repeat invoice get caught before it is posted.',
    id: 'cmwnqiagu000c2w0jbrzczfgf',
  },
  {
    slug: 'bank-to-books',
    title: 'Bank to Books',
    info: 'Code a bank line into the ledger from your history.',
    id: 'cmwnsve6213bsqmk14j9jmpmw',
  },
  {
    slug: 'document-mgt',
    title: 'Document Mgt',
    info: 'File the supporting documents with the entry.',
    id: 'cmwqrev3t0ddlqm24dh8bwkam',
  },
];

export function demoEmbed(id) {
  return `https://app.supademo.com/embed/${id}?embed_v=2&utm_source=embed`;
}

export function demoPoster(id) {
  return `https://app.supademo.com/api/demo/${id}/image`;
}
