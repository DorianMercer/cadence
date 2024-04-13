#!/usr/bin/env node
'use strict';
const { Store } = require('../src/store');
const { attainment } = require('../src/services/quota');
function main(argv) {
  if (argv[0] === 'attainment' && argv[1]) console.log(JSON.stringify(attainment(new Store(), Number(argv[1]), argv[2] || '2024-06', Number(argv[3]) || 0)));
  else console.log('usage: cadence attainment <userId> <month> <quotaCents>');
}
main(process.argv.slice(2));
