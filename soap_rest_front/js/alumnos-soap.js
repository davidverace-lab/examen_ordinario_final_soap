const SOAP_ALUMNOS_CONFIG = {
    url: 'http://localhost:8000/soap',
    namespace: 'urn:universidadvirtual.matriculas.webservice',
    contentType: 'text/xml; charset=utf-8'
};

function crearEnvelopeSOAPAlumnos(methodName, bodyContent) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope 
    xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" 
    xmlns:web="${SOAP_ALUMNOS_CONFIG.namespace}">
    <soapenv:Header/>
    <soapenv:Body>
        <web:${methodName}>
            ${bodyContent}
        </web:${methodName}>
    </soapenv:Body>
</soapenv:Envelope>`;
}

async function enviarPeticionSOAPAlumnos(soapEnvelope) {
    console.log(' Enviando petición SOAP Alumnos:', soapEnvelope);
    
    try {
        const response = await fetch(SOAP_ALUMNOS_CONFIG.url, {
            method: 'POST',
            headers: {
                'Content-Type': SOAP_ALUMNOS_CONFIG.contentType,
                'SOAPAction': ''
            },
            body: soapEnvelope
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP Error ${response.status}: ${errorText || response.statusText}`);
        }

        const responseText = await response.text();
        console.log(' Respuesta SOAP recibida:', responseText);

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(responseText, 'text/xml');

        const parserError = xmlDoc.querySelector('parsererror');
        if (parserError) {
            throw new Error('Error al parsear XML: ' + parserError.textContent);
        }

        const soapFault = xmlDoc.querySelector('Fault, faultstring');
        if (soapFault) {
            const faultString = xmlDoc.querySelector('faultstring')?.textContent || 'Error desconocido';
            throw new Error('SOAP Fault: ' + faultString);
        }

        return xmlDoc;
    } catch (error) {
        console.error(' Error en petición SOAP:', error);
        throw error;
    }
}

function extraerValorXMLAlumnos(xmlDoc, tagName) {
    const element = xmlDoc.querySelector(tagName);
    return element ? element.textContent : null;
}

async function registrarAlumnoSOAP() {
    console.log(' Registrando alumno via SOAP...');
    
    const nombre = document.getElementById('nombre_alumno_soap').value.trim();
    const apellido = document.getElementById('apellido_alumno_soap').value.trim();
    const email = document.getElementById('email_alumno_soap').value.trim();
    const fechaNacimiento = document.getElementById('fecha_nacimiento_soap').value;
    const idCarrera = document.getElementById('id_carrera_alumno_soap').value;
    const rolUsuario = 2; // Siempre será Alumno (rol 2)

    if (!nombre || !apellido || !email || !fechaNacimiento) {
        mostrarMensaje('alumnos', 'Por favor, complete todos los campos requeridos (*)', 'warning');
        return;
    }

    const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!fechaRegex.test(fechaNacimiento)) {
        mostrarMensaje('alumnos', 'Formato de fecha inválido. Use YYYY-MM-DD', 'error');
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {

        const bodyContent = `
            <web:nombre>${nombre}</web:nombre>
            <web:apellido>${apellido}</web:apellido>
            <web:email>${email}</web:email>
            <web:fecha_nacimiento>${fechaNacimiento}</web:fecha_nacimiento>
            <web:id_carrera>${idCarrera || ''}</web:id_carrera>
            <web:rol_usuario>${rolUsuario}</web:rol_usuario>
        `;

        const envelope = crearEnvelopeSOAPAlumnos('RegistrarAlumno', bodyContent);
        const xmlDoc = await enviarPeticionSOAPAlumnos(envelope);

        const idUsuario = extraerValorXMLAlumnos(xmlDoc, 'id_usuario');
        const nombreResp = extraerValorXMLAlumnos(xmlDoc, 'nombre');
        const apellidoResp = extraerValorXMLAlumnos(xmlDoc, 'apellido');

        mostrarMensaje('alumnos', 
            ` Alumno "${nombreResp} ${apellidoResp}" registrado exitosamente. Matrícula: ${idUsuario}`, 
            'success'
        );

        mostrarResultadoAlumnoSOAP({
            id_usuario: idUsuario,
            nombre: nombreResp,
            apellido: apellidoResp,
            email: extraerValorXMLAlumnos(xmlDoc, 'email'),
            fecha_nacimiento: extraerValorXMLAlumnos(xmlDoc, 'fecha_nacimiento'),
            id_carrera: extraerValorXMLAlumnos(xmlDoc, 'id_carrera'),
            rol_usuario: extraerValorXMLAlumnos(xmlDoc, 'rol_usuario')
        });

        limpiarFormulario('form-alumno-soap');

    } catch (error) {
        console.error(' Error al registrar alumno:', error);
        mostrarMensaje('alumnos', ` Error: ${error.message}`, 'error');
    } finally {
        mostrarLoading('alumnos', false);
    }
}

async function consultarAlumnoSOAP() {
    console.log(' Consultando alumno por matrícula via SOAP...');
    
    const idUsuario = document.getElementById('id_alumno_soap').value;

    if (!idUsuario) {
        mostrarMensaje('alumnos', 'Por favor, ingrese la matrícula del alumno', 'warning');
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {
        const bodyContent = `<web:id_usuario>${idUsuario}</web:id_usuario>`;
        const envelope = crearEnvelopeSOAPAlumnos('ConsultarAlumnoPorMatricula', bodyContent);
        const xmlDoc = await enviarPeticionSOAPAlumnos(envelope);

        const alumno = {
            id_usuario: extraerValorXMLAlumnos(xmlDoc, 'id_usuario'),
            nombre: extraerValorXMLAlumnos(xmlDoc, 'nombre'),
            apellido: extraerValorXMLAlumnos(xmlDoc, 'apellido'),
            email: extraerValorXMLAlumnos(xmlDoc, 'email'),
            fecha_nacimiento: extraerValorXMLAlumnos(xmlDoc, 'fecha_nacimiento'),
            id_carrera: extraerValorXMLAlumnos(xmlDoc, 'id_carrera'),
            rol_usuario: extraerValorXMLAlumnos(xmlDoc, 'rol_usuario')
        };

        mostrarMensaje('alumnos', ' Alumno encontrado', 'success');
        mostrarResultadoAlumnoSOAP(alumno);

        document.getElementById('nombre_alumno_soap').value = alumno.nombre;
        document.getElementById('apellido_alumno_soap').value = alumno.apellido;
        document.getElementById('email_alumno_soap').value = alumno.email;
        document.getElementById('fecha_nacimiento_soap').value = alumno.fecha_nacimiento;
        document.getElementById('id_carrera_alumno_soap').value = alumno.id_carrera || '';

    } catch (error) {
        console.error(' Error al consultar alumno:', error);
        mostrarMensaje('alumnos', ` Error: ${error.message}`, 'error');
        document.getElementById('resultado-alumnos').innerHTML = 
            '<p class="text-muted">No se encontró el alumno solicitado</p>';
    } finally {
        mostrarLoading('alumnos', false);
    }
}

async function editarAlumnoSOAP() {
    console.log(' Editando alumno via SOAP...');
    
    const idUsuario = document.getElementById('id_alumno_soap').value;
    const nombre = document.getElementById('nombre_alumno_soap').value.trim();
    const apellido = document.getElementById('apellido_alumno_soap').value.trim();
    const email = document.getElementById('email_alumno_soap').value.trim();
    const fechaNacimiento = document.getElementById('fecha_nacimiento_soap').value;
    const idCarrera = document.getElementById('id_carrera_alumno_soap').value;
    const rolUsuario = 2; // Siempre será Alumno (rol 2)

    if (!idUsuario) {
        mostrarMensaje('alumnos', 'Por favor, primero consulte un alumno por matrícula para editarlo', 'warning');
        return;
    }

    if (!nombre || !apellido || !email || !fechaNacimiento) {
        mostrarMensaje('alumnos', 'Por favor, complete todos los campos requeridos', 'warning');
        return;
    }

    const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!fechaRegex.test(fechaNacimiento)) {
        mostrarMensaje('alumnos', 'Formato de fecha inválido. Use YYYY-MM-DD', 'error');
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {
        const bodyContent = `
            <web:id_usuario>${idUsuario}</web:id_usuario>
            <web:nombre>${nombre}</web:nombre>
            <web:apellido>${apellido}</web:apellido>
            <web:email>${email}</web:email>
            <web:fecha_nacimiento>${fechaNacimiento}</web:fecha_nacimiento>
            <web:id_carrera>${idCarrera || ''}</web:id_carrera>
            <web:rol_usuario>${rolUsuario}</web:rol_usuario>
        `;

        const envelope = crearEnvelopeSOAPAlumnos('EditarAlumno', bodyContent);
        const xmlDoc = await enviarPeticionSOAPAlumnos(envelope);

        const alumno = {
            id_usuario: extraerValorXMLAlumnos(xmlDoc, 'id_usuario'),
            nombre: extraerValorXMLAlumnos(xmlDoc, 'nombre'),
            apellido: extraerValorXMLAlumnos(xmlDoc, 'apellido'),
            email: extraerValorXMLAlumnos(xmlDoc, 'email'),
            fecha_nacimiento: extraerValorXMLAlumnos(xmlDoc, 'fecha_nacimiento'),
            id_carrera: extraerValorXMLAlumnos(xmlDoc, 'id_carrera'),
            rol_usuario: extraerValorXMLAlumnos(xmlDoc, 'rol_usuario')
        };

        mostrarMensaje('alumnos', 
            ` Alumno con matrícula ${idUsuario} actualizado exitosamente`, 
            'success'
        );
        mostrarResultadoAlumnoSOAP(alumno);

    } catch (error) {
        console.error(' Error al editar alumno:', error);
        mostrarMensaje('alumnos', ` Error: ${error.message}`, 'error');
    } finally {
        mostrarLoading('alumnos', false);
    }
}

async function eliminarAlumnoSOAP() {
    console.log(' Eliminando alumno via SOAP...');
    
    const idUsuario = document.getElementById('id_alumno_soap').value;

    if (!idUsuario) {
        mostrarMensaje('alumnos', 'Por favor, ingrese la matrícula del alumno para eliminar', 'warning');
        return;
    }

    if (!confirm(`¿Está seguro de que desea eliminar el alumno con matrícula ${idUsuario}?`)) {
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {
        const bodyContent = `<web:id_usuario>${idUsuario}</web:id_usuario>`;
        const envelope = crearEnvelopeSOAPAlumnos('EliminarAlumno', bodyContent);
        const xmlDoc = await enviarPeticionSOAPAlumnos(envelope);

        const resultado = extraerValorXMLAlumnos(xmlDoc, 'EliminarAlumnoResult');

        if (resultado === 'true') {
            mostrarMensaje('alumnos', 
                ` Alumno con matrícula ${idUsuario} eliminado exitosamente`, 
                'success'
            );

            limpiarFormulario('form-alumno-soap');
            document.getElementById('resultado-alumnos').innerHTML = 
                '<p class="text-muted">Los datos del alumno consultado aparecerán aquí</p>';
        } else {
            throw new Error('No se pudo eliminar el alumno');
        }

    } catch (error) {
        console.error(' Error al eliminar alumno:', error);
        mostrarMensaje('alumnos', ` Error: ${error.message}`, 'error');
    } finally {
        mostrarLoading('alumnos', false);
    }
}

function mostrarResultadoAlumnoSOAP(alumno) {
    const container = document.getElementById('resultado-alumnos');
    
    const rolNombre = alumno.rol_usuario == 1 ? 'Administrador' : 
                      alumno.rol_usuario == 2 ? 'Alumno' : 
                      alumno.rol_usuario == 3 ? 'Docente' : 'Desconocido';
    
    container.innerHTML = `
        <div class="result-card">
            <div class="result-item">
                <span class="result-label">Matrícula (ID):</span>
                <span class="result-value">${alumno.id_usuario || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Nombre Completo:</span>
                <span class="result-value">${alumno.nombre} ${alumno.apellido}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Email:</span>
                <span class="result-value">${alumno.email || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Fecha de Nacimiento:</span>
                <span class="result-value">${alumno.fecha_nacimiento || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">ID Carrera:</span>
                <span class="result-value">${alumno.id_carrera || 'Sin asignar'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Rol:</span>
                <span class="result-value">${rolNombre}</span>
            </div>
        </div>
    `;
}

console.log(' Módulo alumnos-soap.js cargado correctamente');
