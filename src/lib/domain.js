'use strict';
function domainOf(email) { const m = String(email).split('@'); return m.length === 2 ? m[1].toLowerCase() : null; }
module.exports = { domainOf };
