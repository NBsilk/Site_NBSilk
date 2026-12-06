// Preferência local: nenhuma coleta analítica antes de aceitar.
(() => {
  'use strict';
  const key = 'nbsilk-analytics-consent-v1';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const panel = document.createElement('section');
  panel.className = 'nb-consent';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'nb-consent-title');
  panel.innerHTML = `<h2 id="nb-consent-title">Sua privacidade é importante</h2><p>Usamos cookies analíticos opcionais para entender as visitas e melhorar o site. Você pode aceitar ou recusar sem perder acesso. <a href="/privacidade.html">Política de privacidade</a>.</p><div class="nb-consent-actions"><button type="button" data-choice="denied">Recusar opcionais</button><button type="button" data-choice="granted">Aceitar opcionais</button></div>`;
  document.body.append(panel);
  const footer = document.createElement('div');
  footer.className = 'nb-privacy-links';
  footer.innerHTML = '<a href="/privacidade.html">Política de privacidade</a><button type="button">Preferências de cookies</button>';
  document.body.append(footer);
  const preferences = footer.querySelector('button');
  preferences.addEventListener('click', () => { panel.hidden = false; panel.querySelector('button').focus(); });
  panel.addEventListener('click', e => {
    const value = e.target.dataset.choice;
    if (!['granted','denied'].includes(value)) return;
    try { localStorage.setItem(key, value); } catch (_) {}
    choice = value;
    panel.hidden = true;
    preferences.focus({preventScroll: true});
    if (value === 'granted') window.NBAnalytics.start();
    else window.NBAnalytics.stop();
  });
  if (choice === 'granted') window.NBAnalytics.start();
  else if (choice !== 'denied') panel.hidden = false;
})();
