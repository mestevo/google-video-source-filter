const cards = document.querySelectorAll('.option-card');
const radios = document.querySelectorAll('input[type="radio"]');

function updateCards() {
  cards.forEach(card => {
    const radio = card.querySelector('input[type="radio"]');
    card.classList.toggle('selected', radio.checked);
  });
}

chrome.storage.sync.get({ style: 'pill' }, (prefs) => {
  const radio = document.querySelector(`input[value="${prefs.style}"]`);
  if (radio) { radio.checked = true; updateCards(); }
});

radios.forEach(r => r.addEventListener('change', updateCards));

cards.forEach(card => {
  card.addEventListener('click', () => {
    const radio = card.querySelector('input[type="radio"]');
    radio.checked = true;
    updateCards();
  });
});

document.getElementById('save').addEventListener('click', () => {
  const selected = document.querySelector('input[name="style"]:checked').value;
  chrome.storage.sync.set({ style: selected }, () => {
    const msg = document.getElementById('saved-msg');
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 2000);
  });
});
