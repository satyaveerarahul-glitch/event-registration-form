(() => {
  const form = document.querySelector('#registration-form');
  const formSection = document.querySelector('.form-section');
  const successPanel = document.querySelector('#success-panel');
  const fields = {
    name: { control: document.querySelector('#full-name'), error: document.querySelector('#name-error'), message: 'Enter your name.' },
    email: { control: document.querySelector('#email'), error: document.querySelector('#email-error'), message: 'Enter a valid email address, such as name@example.com.' },
    phone: { control: document.querySelector('#phone'), error: document.querySelector('#phone-error'), message: 'Enter a 10-digit phone number.' },
    year: { control: document.querySelector('#year'), error: document.querySelector('#year-error'), message: 'Choose your year of study.' },
    workshop: { control: [...document.querySelectorAll('input[name="workshop"]')], error: document.querySelector('#workshop-error'), message: 'Choose one workshop.' },
    terms: { control: document.querySelector('#terms'), error: document.querySelector('#terms-error'), message: 'Agree to the event terms to continue.' },
  };
  let hasSubmitted = false;

  function isValid(key) {
    const field = fields[key];
    switch (key) {
      case 'name': return field.control.value.trim().length > 0;
      case 'email': return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.control.value.trim());
      case 'phone': return /^\d{10}$/.test(field.control.value.trim());
      case 'year': return field.control.value !== '';
      case 'workshop': return field.control.some((radio) => radio.checked);
      case 'terms': return field.control.checked;
      default: return false;
    }
  }

  function setError(key, show) {
    const field = fields[key];
    field.error.textContent = show ? field.message : '';
    const controls = Array.isArray(field.control) ? field.control : [field.control];
    controls.forEach((control) => control.setAttribute('aria-invalid', String(show)));
  }

  function validateField(key) {
    const valid = isValid(key);
    setError(key, !valid);
    return valid;
  }

  Object.keys(fields).forEach((key) => {
    const controls = Array.isArray(fields[key].control) ? fields[key].control : [fields[key].control];
    controls.forEach((control) => {
      const eventName = control.tagName === 'SELECT' || ['checkbox', 'radio'].includes(control.type) ? 'change' : 'input';
      control.addEventListener(eventName, () => {
        if (hasSubmitted) validateField(key);
      });
      control.addEventListener('blur', () => {
        if (hasSubmitted) validateField(key);
      });
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    hasSubmitted = true;
    const keys = Object.keys(fields);
    const results = keys.map((key) => validateField(key));
    const firstInvalidIndex = results.indexOf(false);
    if (firstInvalidIndex !== -1) {
      const first = fields[keys[firstInvalidIndex]].control;
      (Array.isArray(first) ? first[0] : first).focus();
      return;
    }

    const selectedWorkshop = fields.workshop.control.find((radio) => radio.checked);
    document.querySelector('#summary-name').textContent = fields.name.control.value.trim();
    document.querySelector('#summary-email').textContent = fields.email.control.value.trim();
    document.querySelector('#summary-phone').textContent = fields.phone.control.value.trim();
    document.querySelector('#summary-year').textContent = fields.year.control.value;
    document.querySelector('#summary-workshop').textContent = selectedWorkshop.value;
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus();
    formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
