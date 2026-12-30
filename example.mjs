// ΛXÏS x402 example — probe exact terms before signing (no payment in probe)
const services = {
  verify:  { url: "https://axis-x402-verify.burnesatelier.workers.dev/verify",  price: "0.05" },
  report:  { url: "https://axis-edgar-qual.burnesatelier.workers.dev/report",  price: "0.25" },
  evidence:{ url: "https://axis-edgar-qual.burnesatelier.workers.dev/evidence",price: "1.00" },
  digest:  { url: "https://axis-edgar-qual.burnesatelier.workers.dev/digest",  price: "2.00" }, // raise client spend cap to $2
};
for (const [name, s] of Object.entries(services)) {
  const r = await fetch(s.url, { method: "POST", headers: {"content-type":"application/json"}, body: "{}" });
  const terms = await r.json();
  console.log(name, r.status, "expected $" + s.price, JSON.stringify(terms.accepts?.[0] ?? terms).slice(0, 200));
  // Then sign exact terms with your x402 client (e.g. @x402/fetch wrapFetchWithPayment)
  // after asserting amount/network/payTo match the catalog. Never sign mismatched terms.
}
