'use strict';
const express = require('express');
const { categories } = require('../../services/forecasting');
module.exports = function (store) {
  const router = express.Router();
  router.get('/:userId/:month', (req, res) => {
    res.json(categories(store, Number(req.params.userId), req.params.month));
  });
  return router;
};
