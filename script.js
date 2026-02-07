(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  // Año en footer
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Fecha mínima (hoy)
  const fecha = $('#fecha');
  if (fecha) fecha.min = new Date().toISOString().slice(0,10);

  // Validación Bootstrap + validaciones extra
  const form = $('#bookingForm');
  const status = $('#formStatus');

  const setStatus = (msg, kind = '') => {
    if (!status) return;
    status.textContent = msg;
    status.className = `fw-bold mb-0 ${kind}`.trim();
  };

  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isPhone = (v) => /[0-9]{7,}/.test(String(v).replace(/\D/g, ''));

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      // Validación nativa
      let ok = form.checkValidity();

      // Extra checks
      const tel = $('#telefono')?.value || '';
      const mail = $('#correo')?.value || '';
      if (!isPhone(tel)) ok = false;
      if (!isEmail(mail)) ok = false;

      form.classList.add('was-validated');

      if (!ok) {
        setStatus('Revisa los campos marcados e inténtalo de nuevo.', 'text-danger');
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());

      // Demo: mailto (frontend). En producción: endpoint / Google Sheets.
      const to = 'agregar@correo.com';
      const subject = encodeURIComponent(`[Reservación] ${data.taller} - ${data.nombre}`);
      const body = encodeURIComponent(
        `Nombre: ${data.nombre}
` +
        `Teléfono: ${data.telefono}
` +
        `Correo: ${data.correo}
` +
        `Taller: ${data.taller}
` +
        `Fecha preferida: ${data.fecha}

` +
        `Mensaje:
${data.mensaje}
`
      );

      setStatus('¡Listo! Se abrirá tu correo para enviar la reservación.', 'text-success');
      setTimeout(() => {
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      }, 350);
    });

    form.addEventListener('reset', () => {
      form.classList.remove('was-validated');
      setStatus('');
    });
  }
})();
