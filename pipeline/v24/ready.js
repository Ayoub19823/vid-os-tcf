module.exports = async (p, url) => {
  await p.goto(url, { waitUntil: 'load', timeout: 90000 });
  for (let a = 0; a < 8; a++) {
    const ok = await p.waitForFunction(() => { const b = [...document.querySelectorAll('button')].find(e => /^Partie \d+/.test(e.textContent.trim())); return b && Object.keys(b).some(k => k.startsWith('__reactProps')); }, null, { timeout: 25000 }).then(() => true).catch(() => false);
    if (ok) break; console.error('page pas prête, rechargement', a); await p.reload({ waitUntil: 'load', timeout: 90000 }).catch(() => {});
  }
  await p.waitForTimeout(6000);
  for (let i = 0; i < 4; i++) { if (await p.getByText('Nouvelle série disponible').filter({ visible: true }).count()) { await p.keyboard.press('Escape'); await p.waitForTimeout(800); } else if (i > 0) break; else { await p.keyboard.press('Escape'); await p.waitForTimeout(1500); } }
  await p.getByRole('button', { name: 'Tout refuser' }).click({ timeout: 3000 }).catch(() => {});
};
