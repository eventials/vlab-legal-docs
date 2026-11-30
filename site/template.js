export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** "2026-11-16" -> "16 de novembro de 2026" (sem passar por Date, para não sofrer com fuso). */
export function formatDate(iso) {
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return escapeHtml(iso);
  return `${Number(m[3])} de ${MONTHS[Number(m[2]) - 1]} de ${m[1]}`;
}

export function layout({ base, siteUrl, preview = false, assets, title, description, crumbs, main }) {
  const breadcrumb = crumbs.length
    ? `<nav class="breadcrumb" aria-label="Navegação estrutural"><ol>${crumbs
        .map((c, i) =>
          i === crumbs.length - 1
            ? `<li aria-current="page">${escapeHtml(c.label)}</li>`
            : `<li><a href="${c.url}">${escapeHtml(c.label)}</a></li>`
        )
        .join('')}</ol></nav>`
    : '';

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} · V-Lab</title>
${description ? `<meta name="description" content="${escapeHtml(description)}">` : ''}
${preview ? '<meta name="robots" content="noindex, nofollow">' : ''}
<script>try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="icon" type="image/svg+xml" href="${assets['favicon.svg']}">
<link rel="stylesheet" href="${assets['style.css']}">
<script src="${assets['site.js']}" defer></script>
</head>
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
${preview ? '<div class="preview-bar">Prévia para revisão — não é a versão publicada</div>' : ''}
<header class="site-header">
  <div class="container">
    <a class="brand" href="${base}/">
      <img class="logo logo-light" src="${assets['logo-vlab-light.svg']}" alt="V-Lab" width="77" height="29">
      <img class="logo logo-dark" src="${assets['logo-vlab-dark.svg']}" alt="V-Lab" width="77" height="29">
      <span>Documentos jurídicos</span>
    </a>
    <div class="header-actions">
      <button type="button" class="theme-toggle" data-theme-toggle hidden>
        <svg data-icon="dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg data-icon="light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a class="back" href="${escapeHtml(siteUrl)}">Voltar ao site</a>
    </div>
  </div>
</header>
<main id="conteudo" class="container">
${breadcrumb}
${main}
</main>
<footer class="site-footer">
  <div class="container">© ${new Date().getFullYear()} V-Lab. Todos os direitos reservados.</div>
</footer>
</body>
</html>
`;
}
