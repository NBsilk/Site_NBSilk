// GA4: carregamento somente após consentimento explícito.
(() => {
  'use strict';
  const id = 'G-S6D0FPLG6F';
  let started = false;
  window['ga-disable-' + id] = true;
  window.NBAnalytics = {
    start() {
      if (started) return;
      started = true;
      window['ga-disable-' + id] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      gtag('consent', 'default', {analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});
      gtag('js', new Date());
      gtag('config', id, {allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: document.referrer ? new URL(document.referrer).origin : ''});
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(script);
    },
    stop() {
      window['ga-disable-' + id] = true;
      if (started && window.gtag) gtag('consent', 'update', {analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});
      // Remove cookies analíticos acessíveis neste domínio.
      document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga(?:_|$)/.test(n)).forEach(n => {
        for (const domain of ['', '; Domain=' + location.hostname, '; Domain=nbsilk.com.br']) {
          document.cookie = n + '=; Max-Age=0; Path=/' + domain;
        }
      });
      if (started) location.reload();
    }
  };
  document.addEventListener('click', e => {
    if (!started || window['ga-disable-' + id]) return;
    const link = e.target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href);
    if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname)) {
      // Não enviar telefone, mensagem nem URL de destino.
      gtag('event', 'whatsapp_click', {placement: link.classList.contains('floating-whatsapp') ? 'floating' : 'content'});
    }
  });
})();
