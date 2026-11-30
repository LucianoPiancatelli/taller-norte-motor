// ---------- Mobile menu ----------
const menuButton = document.querySelector('[data-menu-button]');
const mobileMenu = document.getElementById('mobile-menu');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
  mobileMenu.hidden = !open;
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

// Close after choosing a link, so the menu does not cover the section.
mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

// ---------- Appointment form ----------
const form = document.getElementById('turno-form');
const statusMessage = document.getElementById('form-status');
const submitButton = form.querySelector('[type="submit"]');

// Each rule returns true when valid, or the error message to show.
const rules = {
  name: (value) => value.trim().length >= 2 || 'Escribí tu nombre.',
  phone: (value) => {
    // Allow the usual phone separators, but not letters; 8 to 15 digits (E.164 max).
    const allowedChars = /^[\d\s()+-]+$/.test(value.trim());
    const digits = value.replace(/\D/g, '').length;
    return (allowedChars && digits >= 8 && digits <= 15) ||
      'Escribí un teléfono con código de área, solo con números. Por ejemplo: 11 2345 6789.';
  },
  vehicle: (value) => value.trim().length >= 2 || 'Escribí la marca y el modelo del auto.',
  service: (value) => value !== '' || 'Elegí un servicio.',
};

function validateField(field) {
  const rule = rules[field.name];
  if (!rule) return true;

  const result = rule(field.value);
  const error = document.getElementById(`${field.id}-error`);

  if (result === true) {
    field.removeAttribute('aria-invalid');
    error.textContent = '';
    return true;
  }

  field.setAttribute('aria-invalid', 'true');
  error.textContent = result;
  return false;
}

// Re-validate while typing only after a field was marked invalid, so we don't nag on first input.
form.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true') validateField(event.target);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const fields = Object.keys(rules).map((name) => form.elements[name]);
  const invalid = fields.filter((field) => !validateField(field));

  if (invalid.length > 0) {
    invalid[0].focus();
    statusMessage.textContent = '';
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Enviando…';
  statusMessage.className = 'font-medium';
  statusMessage.textContent = '';

  try {
    // Netlify Forms expects a URL-encoded POST to any path of the site.
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    form.reset();
    statusMessage.className = 'font-medium text-green-800';
    statusMessage.textContent = 'Recibimos tu pedido. Te escribimos por WhatsApp para confirmar el turno.';
  } catch {
    statusMessage.className = 'font-medium text-red-700';
    statusMessage.textContent = 'No se pudo enviar el pedido. Probá de nuevo o escribinos por WhatsApp.';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Enviar pedido de turno';
  }
});

// ---------- Footer year ----------
document.querySelector('[data-year]').textContent = new Date().getFullYear();
