const axios = require('axios');

// node-fetch v3 is ESM-only, so it has to be loaded with a dynamic import.
let fetchPromise;
const getFetch = () => (fetchPromise ??= import('node-fetch').then((m) => m.default));

/** Fetch an FX rate with node-fetch (legacy path). */
async function getRate(baseUrl, from, to) {
  const fetch = await getFetch();
  const res = await fetch(`${baseUrl}/rate?from=${from}&to=${to}`);
  if (!res.ok) throw new Error(`rate service returned ${res.status}`);
  const body = await res.json();
  return body.rate;
}

/** Same thing with axios (newer path). */
async function getRateAxios(baseUrl, from, to) {
  const res = await axios.get(`${baseUrl}/rate`, { params: { from, to } });
  return res.data.rate;
}

module.exports = { getRate, getRateAxios };
