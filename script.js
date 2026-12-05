document.querySelectorAll('.project-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const row = trigger.closest('.project-row');
    const detail = row.querySelector('.project-detail');
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

    trigger.setAttribute('aria-expanded', String(!isExpanded));
    detail.hidden = isExpanded;
  });
});
