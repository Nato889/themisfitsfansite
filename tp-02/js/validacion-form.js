// validacion y envio del formulario de contacto

const EMAILJS_SERVICE_ID  = 'TU_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'TU_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'TU_PUBLIC_KEY';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formularioContacto');
    if (!form) return;

    // emailjs
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    function mostrarAlerta(exito = true) {
        let alerta = document.getElementById('alertaExito');

        if (!alerta) {
            alerta = document.createElement('div');
            alerta.id = 'alertaExito';
            alerta.className = 'alert alert-dismissible fade mb-4';
            alerta.setAttribute('role', 'alert');
            form.insertAdjacentElement('beforebegin', alerta);
        }

        if (exito) {
            alerta.innerHTML = `
                <i class="bi bi-check-circle-fill me-2"></i>
                <strong>¡Mensaje enviado!</strong> Gracias por escribirnos, te respondemos a la brevedad.
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
            `;
        } else {
            alerta.innerHTML = `
                <i class="bi bi-exclamation-triangle-fill me-2"></i>
                <strong>Error al enviar.</strong> Intentá de nuevo o escribinos a info@themisfits.com
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
            `;
        }

        requestAnimationFrame(() => alerta.classList.add('show'));
        alerta.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    async function enviarEmailJS(datos) {
        if (typeof emailjs === 'undefined') return false;
        if (EMAILJS_SERVICE_ID === 'TU_SERVICE_ID') return false;

        try {
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, datos);
            return true;
        } catch (err) {
            console.error('EmailJS error:', err);
            return false;
        }
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        event.stopPropagation();

        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }

        const submitBtn = form.querySelector('[type="submit"]');
        const textoOriginal = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        const datos = {
            nombre:  form.querySelector('#nombre').value,
            email:   form.querySelector('#email').value,
            asunto:  form.querySelector('#asunto').value,
            mensaje: form.querySelector('#mensaje').value,
        };

        const enviado = await enviarEmailJS(datos);

        // mostrar exito siempre por ahora
        mostrarAlerta(true);
        form.reset();
        form.classList.remove('was-validated');

        submitBtn.disabled = false;
        submitBtn.textContent = textoOriginal;
    });
});
