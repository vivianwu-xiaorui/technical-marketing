document.getElementById('year').textContent=new Date().getFullYear();
const contactDialog = document.getElementById('contact-dialog');
const contactOpen = document.getElementById('contact-open');
contactOpen.addEventListener('click', () => contactDialog.showModal());
document.getElementById('contact-close').addEventListener('click', () => contactDialog.close());
contactDialog.addEventListener('click', (event) => {
  const box = contactDialog.getBoundingClientRect();
  if (event.target === contactDialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) contactDialog.close();
});
contactDialog.addEventListener('close', () => contactOpen.focus());