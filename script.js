document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const phone = document.getElementById('phone');
  const talent = document.getElementById('talent');
  const formMsg = document.getElementById('formMsg');

  function showMessage(text, cls='success') {
    formMsg.textContent = text;
    formMsg.className = 'message ' + cls;
    formMsg.classList.remove('hidden');
  }

  function validatePhone(value) {
    const cleaned = value.replace(/\s|-/g,'');
    return /^\+?\d{9,16}$/.test(cleaned);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phoneVal = phone.value.trim();
    const talentVal = talent.value;

    if (!validatePhone(phoneVal)) {
      showMessage('Please enter a valid mobile number including country code.', 'error');
      return;
    }
    if (!talentVal) {
      showMessage('Please select a creative tech area.', 'error');
      return;
    }
    showMessage(`Thank you for registering! Phone: ${phoneVal}, Talent: ${talentVal}`, 'success');
  });
});