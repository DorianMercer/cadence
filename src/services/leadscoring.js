'use strict';

const leads = require('../repos/leads');

// Score a lead 0..100 from firmographic FIT (size + budget) plus ENGAGEMENT, then
// grade it. A/B are sales-ready; C/D nurture.
function scoreLead(lead) {
  let fit = 0;
  const size = Number(lead.company_size);
  if (size >= 500) fit += 30;
  else if (size >= 50) fit += 20;
  else fit += 10;
  const budget = Number(lead.budget_cents);
  if (budget >= 5000000) fit += 25;
  else if (budget >= 1000000) fit += 15;
  else fit += 5;
  const engagement = Math.min(45, Math.max(0, Number(lead.engagement) || 0));
  const score = fit + engagement;
  const grade = score >= 80 ? 'A' : score >= 60 ? 'B' : score >= 40 ? 'C' : 'D';
  return { score, grade, salesReady: grade === 'A' || grade === 'B' };
}

// Score and persist a lead's status (qualified when sales-ready).
function qualify(store, lead) {
  const r = scoreLead(lead);
  leads.update(store, lead.id, { status: r.salesReady ? 'qualified' : 'nurture' });
  return r;
}

module.exports = { scoreLead, qualify };
