'use strict';
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    history.replaceState(null, '', link.getAttribute('href'));
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({preventScroll:true});
  });
});


const copyEmail = document.querySelector('.copy-email');
const address = document.querySelector('.email-address');
const result = document.querySelector('.copy-result');
let clearMessage;
function resetMessage() {
  clearTimeout(clearMessage);
  result.textContent = '';
}
document.addEventListener('portfoliolanguage',resetMessage);
copyEmail.addEventListener('click', async () => {
  resetMessage();
  const vi = document.documentElement.lang === 'vi';
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    result.textContent = vi ? 'Đã sao chép!' : 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    result.textContent = vi ? 'Chọn Sao chép để lưu địa chỉ email.' : 'Select Copy to save the email address.';
  }
  clearMessage = setTimeout(resetMessage,4000);
});
