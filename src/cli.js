const { Command } = require('commander');

/** Parse `acme-ledger --port 8080 --currency EUR --verbose` */
function parseCli(argv) {
  const program = new Command();
  program
    .option('-p, --port <port>', 'port to listen on', (v) => parseInt(v, 10), 3000)
    .option('-c, --currency <code>', 'default currency', 'USD')
    .option('-v, --verbose', 'verbose logging')
    .parse(argv);
  const { port, currency, verbose } = program.opts();
  return { port, currency, verbose: !!verbose };
}

module.exports = { parseCli };
