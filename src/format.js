// chalk 6 is ESM-only; requiring it from CommonJS yields the module namespace,
// so the default export is the Chalk instance.
const chalk = require('chalk').default;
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
