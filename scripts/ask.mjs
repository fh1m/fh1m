// Asks GitHub politely. Its search refuses anybody who asks quickly (403 or 429), so wait as long as it says and ask again.
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
export async function ask(url, headers, tries = 6) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers });
    if (res.ok) return res.json();
    const said = await res.text(), busy = res.status === 429 || res.status >= 500 || (res.status === 403 && /rate limit/i.test(said));
    if (!busy || i === tries) throw new Error(`GitHub ${res.status}: ${new URL(url).pathname} / ${said.slice(0, 300)}`);
    const after = Number(res.headers.get("retry-after")), reset = res.headers.get("x-ratelimit-remaining") === "0" ? Number(res.headers.get("x-ratelimit-reset")) - Date.now() / 1000 : 0;
    const wait = Math.min(300, Math.max(after || 0, reset || 0, 30 * i));
    console.log(`GitHub said ${res.status}. Asking again in ${Math.round(wait)} s (${i} of ${tries - 1}).`);
    await sleep(wait * 1000);
  }
}
