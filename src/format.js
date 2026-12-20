// chalk 6 is ESM-only; Node's require(esm) returns the module namespace.
const { default: chalk } = require('chalk');
// date-fns v4 ships named exports only (no default export).
const { format } = require('date-fns/format');

function statusBadge(invoice) {
  return invoice.paid ? chalk.green('PAID') : chalk.red.bold('DUE');
}

function dueDate(invoice) {
  return format(invoice.dueAt, 'yyyy-MM-dd');
}

function line(invoice) {
  return `${invoice.id}  ${dueDate(invoice)}  ${invoice.currency} ${invoice.amount.toFixed(2)}  ${statusBadge(invoice)}`;
}

module.exports = { statusBadge, dueDate, line };
