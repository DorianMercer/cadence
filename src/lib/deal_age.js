'use strict';
function days(createdIso, today) { return Math.floor((Date.parse(today) - Date.parse(createdIso)) / 86400000); }
module.exports = { days };
