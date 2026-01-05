#!/usr/bin/env node
const urls = [
  { url: 'http://127.0.0.1:8080/', name: 'home', marker: '<section id="about"' },
  { url: 'http://127.0.0.1:8080/cybersecurity/', name: 'cybersecurity', marker: 'Cybersecurity' },
  { url: 'http://127.0.0.1:8080/health-safety/', name: 'health-safety', marker: 'Health & Safety' },
  { url: 'http://127.0.0.1:8080/posts/2026-01-05-sample-post/', name: 'sample-post', marker: 'sample-post' },
  { url: 'http://127.0.0.1:8080/admin/', name: 'admin', marker: 'Netlify CMS' },
  { url: 'http://127.0.0.1:8080/assets/js/carousel.js', name: 'carousel.js', marker: 'document.getElementById' }
];

const waitFor = ms => new Promise(r => setTimeout(r, ms));
const fetchWithTimeout = async (u, ms = 5000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(u, { signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (e) {
    clearTimeout(id);
    throw e;
  }
};

async function waitForServer(timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const r = await fetchWithTimeout('http://127.0.0.1:8080/', 3000);
      if (r.status === 200) return true;
    } catch (e) {
      // ignore
    }
    await waitFor(1000);
  }
  return false;
}

async function checkAll() {
  const ok = [];
  const failed = [];
  for (const u of urls) {
    try {
      const r = await fetchWithTimeout(u.url, 5000);
      const text = await r.text();
      if (r.status === 200 && (!u.marker || text.includes(u.marker))) {
        ok.push(u.name);
        console.log(`OK: ${u.name} (${u.url})`);
      } else {
        console.error(`FAIL: ${u.name} - status ${r.status}`);
        failed.push(u.name);
      }
    } catch (e) {
      console.error(`ERROR: ${u.name} - ${e.message}`);
      failed.push(u.name);
    }
  }
  return { ok, failed };
}

(async function main(){
  console.log('Health check: waiting for http://127.0.0.1:8080 to be available...');
  const up = await waitForServer(30000);
  if (!up) {
    console.error('Server did not become available within 30s');
    process.exit(2);
  }
  console.log('Server up — checking endpoints...');
  const { ok, failed } = await checkAll();
  console.log('\nSummary:');
  console.log(`  OK: ${ok.length}`);
  console.log(`  Failed: ${failed.length}`);
  if (failed.length) {
    console.error('Failed endpoints:', failed.join(', '));
    process.exit(1);
  }
  console.log('All checks passed.');
  process.exit(0);
})();
