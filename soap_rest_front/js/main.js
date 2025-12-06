document.addEventListener('DOMContentLoaded', function() {
    console.log(' Inicializando Sistema de Gestión Académica UCC...');
    
    inicializarTabs();
    verificarConexionServicios();
    
    console.log(' Sistema inicializado correctamente');
});

function inicializarTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            cambiarTab(targetTab);
        });
    });
}

function cambiarTab(tabName) {
    console.log(` Cambiando a tab: ${tabName}`);

    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        if (button.getAttribute('data-tab') === tabName) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        if (section.id === `${tabName}-section`) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    limpiarMensaje(tabName);
}

function validarCampoRequerido(valor, nombreCampo) {
    if (!valor || valor.trim() === '') {
        return {
            valido: false,
            mensaje: `El campo ${nombreCampo} es requerido`
        };
    }
    return { valido: true };
}

function validarNumero(valor, nombreCampo) {
    if (isNaN(valor) || valor <= 0) {
        return {
            valido: false,
            mensaje: `${nombreCampo} debe ser un número válido mayor que 0`
        };
    }
    return { valido: true };
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
        return {
            valido: false,
            mensaje: 'El email no tiene un formato válido'
        };
    }
    return { valido: true };
}

function limpiarFormulario(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
        console.log(` Formulario ${formId} limpiado`);
    }
}

function mostrarMensaje(seccion, texto, tipo = 'info') {
    const mensajeDiv = document.getElementById(`mensaje-${seccion}`);
    
    if (!mensajeDiv) {
        console.error(`No se encontró elemento mensaje-${seccion}`);
        return;
    }

    mensajeDiv.className = 'message';

    mensajeDiv.classList.add(tipo);

    let icono = '';
    switch(tipo) {
        case 'success':
            icono = '';
            break;
        case 'error':
            icono = '';
            break;
        case 'warning':
            icono = '';
            break;
        case 'info':
            icono = 'ℹ';
            break;
    }
    
    mensajeDiv.innerHTML = `${icono} ${texto}`;
    mensajeDiv.style.display = 'flex';
    
    console.log(` Mensaje [${tipo}]: ${texto}`);

    if (tipo !== 'error') {
        setTimeout(() => {
            limpiarMensaje(seccion);
        }, 8000);
    }
}

function limpiarMensaje(seccion) {
    const mensajeDiv = document.getElementById(`mensaje-${seccion}`);
    if (mensajeDiv) {
        mensajeDiv.style.display = 'none';
        mensajeDiv.innerHTML = '';
    }
}

function mostrarLoading(seccion, mostrar) {
    const loadingDiv = document.getElementById(`loading-${seccion}`);
    
    if (!loadingDiv) {
        console.error(`No se encontró elemento loading-${seccion}`);
        return;
    }
    
    loadingDiv.style.display = mostrar ? 'flex' : 'none';

    const section = document.getElementById(`${seccion}-section`);
    if (section) {
        const botones = section.querySelectorAll('.btn');
        botones.forEach(btn => {
            btn.disabled = mostrar;
            if (mostrar) {
                btn.style.opacity = '0.6';
                btn.style.cursor = 'not-allowed';
            } else {
                btn.style.opacity = '1';
                btn.style.cursor = 'pointer';
            }
        });
    }
}

async function verificarConexionServicios() {
    console.log(' Verificando conexión con servicios backend...');

    try {
        const responseREST = await fetch('http://localhost:9090/api/carreras', {
            method: 'GET',
            headers: { 'Accept': 'application/json' }
        });
        
        if (responseREST.ok) {
            console.log(' Servicio REST (puerto 9090) - CONECTADO');
        } else {
            console.warn(' Servicio REST (puerto 9090) - Respuesta inesperada:', responseREST.status);
        }
    } catch (error) {
        console.error(' Servicio REST (puerto 9090) - NO DISPONIBLE');
        console.error('   Asegúrese de que el servidor Spring Boot esté ejecutándose');
    }

    try {
        const responseSOAP = await fetch('http://localhost:8000/soap?wsdl', {
            method: 'GET'
        });
        
        if (responseSOAP.ok) {
            console.log(' Servicio SOAP (puerto 8000) - CONECTADO');
        } else {
            console.warn(' Servicio SOAP (puerto 8000) - Respuesta inesperada:', responseSOAP.status);
        }
    } catch (error) {
        console.error(' Servicio SOAP (puerto 8000) - NO DISPONIBLE');
        console.error('   Asegúrese de que el servidor Python/Spyne esté ejecutándose');
    }
}

function formatearFecha(fecha) {
    if (!fecha) return 'N/A';
    
    try {
        const date = new Date(fecha);
        return date.toLocaleString('es-MX', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (e) {
        return fecha;
    }
}

function sanitizarTexto(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

async function copiarAlPortapapeles(texto) {
    try {
        await navigator.clipboard.writeText(texto);
        console.log(' Texto copiado al portapapeles');
        return true;
    } catch (err) {
        console.error('Error al copiar al portapapeles:', err);
        return false;
    }
}

window.addEventListener('error', function(event) {
    console.error(' Error no capturado:', event.error);
});

window.addEventListener('unhandledrejection', function(event) {
    console.error(' Promise rechazada no manejada:', event.reason);
});

function mostrarInfoCORS() {
    console.log('');
    console.log('');
    console.log('  INFORMACIÓN DE CONFIGURACIÓN CORS');
    console.log('');
    console.log('');
    console.log('Si experimenta errores de CORS, asegúrese de:');
    console.log('');
    console.log(' SERVICIO SOAP (Python/Spyne):');
    console.log('   - Agregar headers CORS en App.py');
    console.log('   - Ejemplo: wsgi_app = TwistedWebResource(app)');
    console.log('   - Debe permitir: Access-Control-Allow-Origin: *');
    console.log('');
    console.log(' SERVICIO REST (Java/Spring Boot):');
    console.log('   - Agregar anotación @CrossOrigin en controllers');
    console.log('   - O configurar CORS global en WebMvcConfigurer');
    console.log('   - Permitir métodos: GET, POST, PUT, DELETE, OPTIONS');
    console.log('');
    console.log(' ALTERNATIVA (Desarrollo):');
    console.log('   - Usar extensión de navegador para deshabilitar CORS');
    console.log('   - O iniciar Chrome con: --disable-web-security');
    console.log('');
    console.log('');
    console.log('');
}

setTimeout(mostrarInfoCORS, 2000);

document.addEventListener('keydown', function(event) {

    if (event.altKey && event.key === '1') {
        event.preventDefault();
        cambiarTab('alumnos');
    }

    if (event.altKey && event.key === '2') {
        event.preventDefault();
        cambiarTab('alumnos-rest');
    }

    if (event.altKey && event.key === '3') {
        event.preventDefault();
        cambiarTab('carreras');
    }

    if (event.key === 'Escape') {
        limpiarMensaje('alumnos');
        limpiarMensaje('alumnos-rest');
        limpiarMensaje('carreras');
    }
});

console.log(' Módulo main.js cargado correctamente');
console.log(' Atajos: Alt+1 (Alumnos SOAP), Alt+2 (Alumnos REST), Alt+3 (Carreras REST), Esc (Limpiar)');
