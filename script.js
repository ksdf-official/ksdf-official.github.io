const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// 公式SNS・加入フォームのリンクを設定ファイルから反映
const cfg = window.KSDF_CONFIG || {};
document.querySelectorAll('[data-social="instagram"]').forEach(a => {
  if (cfg.instagramUrl) a.href = cfg.instagramUrl;
  else { a.href = '#join'; a.addEventListener('click', e => { e.preventDefault(); alert('config.js にInstagramのURLを設定してください。'); }); }
});
document.querySelectorAll('[data-social="x"]').forEach(a => {
  if (cfg.xUrl) a.href = cfg.xUrl;
  else { a.href = '#join'; a.addEventListener('click', e => { e.preventDefault(); alert('config.js にXのURLを設定してください。'); }); }
});
document.querySelectorAll('[data-join-form]').forEach(a => {
  if (cfg.joinFormUrl) a.href = cfg.joinFormUrl;
  else { a.href = '#join'; a.addEventListener('click', e => { e.preventDefault(); alert('config.js にGoogleフォームのURLを設定してください。'); }); }
});
