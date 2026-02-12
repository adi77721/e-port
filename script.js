document.querySelectorAll('[data-category-tabs]').forEach((tabs) => {
  const buttons = tabs.querySelectorAll('.chip');
  const sections = [...document.querySelectorAll('[data-panel]')];

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.target;
      buttons.forEach((b) => b.classList.remove('active'));
      button.classList.add('active');

      sections.forEach((section) => {
        section.classList.toggle('hidden', section.dataset.panel !== target);
      });
    });
  });
});
