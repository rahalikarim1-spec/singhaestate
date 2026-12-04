export interface SimInputs {
  opps: number; // monthly eligible search opportunities
  is_: number; // impression share %
  ctr: number; // %
  cpc: number;
  cvr: number; // landing-page conversion %
  qr: number; // lead qualification %
  sale: number; // qualified lead -> sale %
  avg: number; // average property value
  months: number;
  budget: number; // total media budget; 0 = unconstrained
  consult: number;
  creative: number;
  other: number;
}
export interface SimOutputs {
  impressions: number; potentialClicks: number; clicks: number; budgetLimited: boolean; spend: number; leads: number; qualified: number;
  cpl: number | null; cpql: number | null; sales: number; gross: number; programCost: number;
}

const n = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);
const pct = (v: number) => n(v) / 100;

/** Transparent scenario maths. Never divides by zero; fractional sales are statistical scenario values. */
export function simulate(i: SimInputs): SimOutputs {
  const totalOpps = n(i.opps) * n(i.months);
  const impressions = totalOpps * pct(i.is_);
  const potentialClicks = impressions * pct(i.ctr);
  const cpc = n(i.cpc);
  let clicks = potentialClicks;
  let budgetLimited = false;
  if (n(i.budget) > 0 && cpc > 0) {
    const cap = n(i.budget) / cpc;
    if (cap < potentialClicks) { clicks = cap; budgetLimited = true; }
  }
  const spend = clicks * cpc;
  const leads = clicks * pct(i.cvr);
  const qualified = leads * pct(i.qr);
  const sales = qualified * pct(i.sale);
  const gross = sales * n(i.avg);
  return {
    impressions, potentialClicks, clicks, budgetLimited, spend, leads, qualified,
    cpl: leads > 0 ? spend / leads : null,
    cpql: qualified > 0 ? spend / qualified : null,
    sales, gross,
    programCost: spend + n(i.consult) + n(i.creative) + n(i.other),
  };
}
