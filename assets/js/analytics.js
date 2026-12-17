const root = document.querySelector('[data-ga-id]');
const id = root?.dataset.gaId;
if (/^G-[A-Z0-9]+$/.test(id) && location.hostname === 'kanppz.github.io') {
  const key = 'marcus-lima:metrics:v1';
  const panel = root.querySelector('aside');
  const settings = root.querySelector('button');
  const yes = panel.querySelector('[data-yes]');
  const no = panel.querySelector('[data-no]');
  const english = () => document.documentElement.lang.startsWith('en');
  function translate() {
    const en = english();
    settings.textContent = en ? 'Privacy' : 'Privacidade';
    panel.querySelector('p').textContent = en
      ? 'May I use Google Analytics cookies to measure visits and clicks? You can change your choice in the footer.'
      : 'Posso usar cookies do Google Analytics para medir visitas e cliques? Você pode mudar sua escolha no rodapé.';
    no.textContent = en ? 'Decline' : 'Recusar';
    yes.textContent = en ? 'Accept' : 'Aceitar';
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  let active = false;
  function tag() { window.dataLayer.push(arguments); }
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    tag('js', new Date());
    tag('config', id, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:'none', cookie_path:'/marcus-lima-portfolio', cookie_prefix:'mlportfolio',
      cookie_expires:15552000, cookie_update:false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', event => {
      if (!active) return;
      const a = event.target.closest('a[href]');
      if (!a) return;
      const host = a.hostname.replace(/^www\./, '');
      const method = ['mailto:', 'tel:'].includes(a.protocol) ? a.protocol.slice(0,-1)
        : ['linkedin.com','wa.me','github.com'].includes(host) ? host : null;
      if (method) tag('event','portfolio_link',{method, page_type:document.body.dataset.page});
      if (a.origin === location.origin && a.pathname.includes('/projects/') && a.pathname.endsWith('.html'))
        tag('event','project_open',{project:a.pathname.split('/').pop().replace('.html','')});
    },true);
  }
  function choose(value) {
    try { localStorage.setItem(key,value); } catch {}
    panel.hidden = true;
    settings.setAttribute('aria-expanded','false');
    if (value === 'yes') start();
    else {
      document.cookie.split(';').forEach(item => {
        const name = item.trim().split('=')[0];
        if (name.startsWith('mlportfolio')) document.cookie = name + '=; Max-Age=0; Path=/marcus-lima-portfolio';
      });
      if (active) {
        active = false;
        window['ga-disable-' + id] = true;
        location.reload();
      }
    }
  }
  settings.onclick = () => {
    panel.hidden = !panel.hidden;
    settings.setAttribute('aria-expanded',String(!panel.hidden));
    if (!panel.hidden) no.focus();
  };
  yes.onclick = () => choose('yes');
  no.onclick = () => choose('no');
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) location.reload(); });
  root.hidden = false;
  panel.hidden = Boolean(choice) || navigator.globalPrivacyControl === true;
  settings.setAttribute('aria-expanded', String(!panel.hidden));
  if (choice === 'yes' && !navigator.globalPrivacyControl) start();
}
