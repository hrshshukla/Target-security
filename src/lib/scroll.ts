export function scrollToForm() {
  const el = document.getElementById('cta-form');
  if (!el) return;

  el.scrollIntoView({
    behavior: 'smooth',
    block: 'center', // center the form in the viewport
    inline: 'nearest',
  });
}
