const giftBox = document.getElementById('giftBox');
const hint = document.querySelector('.hint');

giftBox.addEventListener('click', () => {
  giftBox.classList.toggle('open');
  
  if (giftBox.classList.contains('open')) {
    hint.textContent = 'আবার বন্ধ করতে ক্লিক করো ✨';
  } else {
    hint.textContent = 'বক্সটি খুলতে ক্লিক করো 👆';
  }
});
