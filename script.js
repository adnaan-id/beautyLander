(() => {
  // Set a real destination URL here to redirect visitors directly on CTA click:
  // e.g. const OFFER_URL = 'https://your-checkout-or-partner-link.com';
  const OFFER_URL = 'https://giftclick.org/?offer_id=319&aff_id=188020';

  const claimBtn = document.getElementById('claim-cta');
  const modal = document.getElementById('claim-modal');
  const closeModalBtn = document.getElementById('close-modal');

  function openModal() {
    modal.hidden = false;
    closeModalBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    claimBtn.focus();
  }

  claimBtn.addEventListener('click', () => {
    if (OFFER_URL) {
      window.location.href = OFFER_URL;
      return;
    }
    openModal();
  });

  closeModalBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
