// Botão de tema claro/escuro. Sem escolha salva, o site segue o tema do sistema.
(() => {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (media.matches ? 'dark' : 'light');
  const buttons = document.querySelectorAll('[data-theme-toggle]');

  const render = () => {
    const theme = current();
    buttons.forEach((btn) => {
      btn.hidden = false;
      // mostra o ícone do tema para o qual o clique leva
      btn.querySelector('[data-icon="dark"]').style.display = theme === 'dark' ? 'none' : '';
      btn.querySelector('[data-icon="light"]').style.display = theme === 'dark' ? '' : 'none';
      const label = theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
  };

  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* navegador sem armazenamento: vale só para esta página */
      }
      render();
    })
  );
  media.addEventListener?.('change', render);
  render();
})();

// Prévia de revisão: alterna entre ver as alterações e o texto final limpo.
document.querySelectorAll('[data-toggle-diff]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const hidden = document.body.classList.toggle('hide-diff');
    document.querySelectorAll('[data-toggle-diff]').forEach((b) => {
      b.textContent = hidden ? 'Mostrar alterações' : 'Ocultar alterações';
    });
  });
});
