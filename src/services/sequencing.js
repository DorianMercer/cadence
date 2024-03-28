'use strict';

const steps = require('../repos/sequence_steps');

// The next step after an enrollment's current day, or null when finished.
function nextStep(store, enrollment) {
  const all = steps.bySequence(store, enrollment.sequence_id);
  return all.find((s) => Number(s.day) > Number(enrollment.current_day)) || null;
}

// Whether the enrollment's next step is due given days since enrolment.
function isDue(store, enrollment, daysElapsed) {
  const next = nextStep(store, enrollment);
  return next ? daysElapsed >= Number(next.day) : false;
}

module.exports = { nextStep, isDue };
