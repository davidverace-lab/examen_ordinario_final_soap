const SOAP_CONFIG = {
    url: 'http://localhost:8000/soap',
    namespace: 'spyne.examples.matriculas',
    contentType: 'text/xml; charset=utf-8'
};

function crearEnvelopeSOAP(methodName, bodyContent) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope 
    xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" 
    xmlns:mat="${SOAP_CONFIG.namespace}">
    <soapenv:Header/>
    <soapenv:Body>
        <mat:${methodName}>
            ${bodyContent}
        </mat:${methodName}>
    </soapenv:Body>
</soapenv:Envelope>`;
}

async function enviarPeticionSOAP(soapEnvelope) {
    console.log(' Enviando petición SOAP:', soapEnvelope);
    
    try {
        const response = await fetch(SOAP_CONFIG.url, {
            method: 'POST',
            headers: {
                'Content-Type': SOAP_CONFIG.contentType,
                'SOAPAction': ''
            },
            body: soapEnvelope
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }

        const responseText = await response.text();
        console.log(' Respuesta SOAP recibida:', responseText);

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(responseText, 'text/xml');

        const parserError = xmlDoc.querySelector('parsererror');
        if (parserError) {
            throw new Error('Error al parsear respuesta XML: ' + parserError.textContent);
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

function extraerValorXML(xmlDoc, tagName) {
    const element = xmlDoc.querySelector(tagName);
    return element ? element.textContent : null;
}

async function registrarAlumno() {
    console.log(' Iniciando registro de matrícula...');
    
    const codigoEstudiante = document.getElementById('codigo_estudiante').value;
    const codigoPrograma = document.getElementById('codigo_programa').value;

    if (!codigoEstudiante || !codigoPrograma) {
        mostrarMensaje('alumnos', 'Por favor, complete Código Estudiante y Código Programa', 'error');
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {

        const bodyContent = `
            <mat:codigo_estudiante>${codigoEstudiante}</mat:codigo_estudiante>
            <mat:codigo_programa>${codigoPrograma}</mat:codigo_programa>
        `;
        const soapEnvelope = crearEnvelopeSOAP('RegistrarNuevaMatricula', bodyContent);

        const xmlDoc = await enviarPeticionSOAP(soapEnvelope);

        const idMatricula = extraerValorXML(xmlDoc, 'identificador_matricula');
        const timestamp = extraerValorXML(xmlDoc, 'timestamp_registro');

        if (idMatricula) {
            mostrarMensaje('alumnos', 
                ` Matrícula registrada exitosamente. ID: ${idMatricula}`, 
                'success'
            );

            mostrarResultadoAlumno({
                identificador_matricula: idMatricula,
                codigo_estudiante: codigoEstudiante,
                codigo_programa: codigoPrograma,
                timestamp_registro: timestamp
            });

            limpiarFormulario('form-alumno');
        } else {
            throw new Error('No se recibió ID de matrícula en la respuesta');
        }

    } catch (error) {
        console.error('Error al registrar matrícula:', error);
        mostrarMensaje('alumnos', 
            ` Error al registrar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos', false);
    }
}

async function consultarAlumno() {
    console.log(' Consultando matrícula...');
    
    const idMatricula = document.getElementById('identificador_matricula').value;

    if (!idMatricula) {
        mostrarMensaje('alumnos', 'Por favor, ingrese el ID de Matrícula para consultar', 'warning');
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {

        const bodyContent = `
            <mat:identificador_matricula>${idMatricula}</mat:identificador_matricula>
        `;
        const soapEnvelope = crearEnvelopeSOAP('ConsultarMatriculaPorCodigo', bodyContent);

        const xmlDoc = await enviarPeticionSOAP(soapEnvelope);

        const datos = {
            identificador_matricula: extraerValorXML(xmlDoc, 'identificador_matricula'),
            codigo_estudiante: extraerValorXML(xmlDoc, 'codigo_estudiante'),
            codigo_programa: extraerValorXML(xmlDoc, 'codigo_programa'),
            timestamp_registro: extraerValorXML(xmlDoc, 'timestamp_registro')
        };

        if (datos.identificador_matricula) {
            mostrarMensaje('alumnos', ' Matrícula encontrada', 'success');
            mostrarResultadoAlumno(datos);

            document.getElementById('codigo_estudiante').value = datos.codigo_estudiante;
            document.getElementById('codigo_programa').value = datos.codigo_programa;
        } else {
            throw new Error('No se encontró la matrícula');
        }

    } catch (error) {
        console.error('Error al consultar matrícula:', error);
        mostrarMensaje('alumnos', 
            ` Error al consultar: ${error.message}`, 
            'error'
        );
        document.getElementById('resultado-alumno').innerHTML = 
            '<p class="text-muted">No se encontró la matrícula solicitada</p>';
    } finally {
        mostrarLoading('alumnos', false);
    }
}

async function modificarAlumno() {
    console.log(' Modificando matrícula...');
    
    const idMatricula = document.getElementById('identificador_matricula').value;
    const codigoEstudiante = document.getElementById('codigo_estudiante').value;
    const codigoPrograma = document.getElementById('codigo_programa').value;

    if (!idMatricula || !codigoEstudiante || !codigoPrograma) {
        mostrarMensaje('alumnos', 
            'Por favor, complete todos los campos (ID Matrícula, Código Estudiante y Código Programa)', 
            'warning'
        );
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {

        const bodyContent = `
            <mat:identificador_matricula>${idMatricula}</mat:identificador_matricula>
            <mat:nuevo_codigo_estudiante>${codigoEstudiante}</mat:nuevo_codigo_estudiante>
            <mat:nuevo_codigo_programa>${codigoPrograma}</mat:nuevo_codigo_programa>
        `;
        const soapEnvelope = crearEnvelopeSOAP('ModificarDatosMatricula', bodyContent);

        const xmlDoc = await enviarPeticionSOAP(soapEnvelope);

        const datos = {
            identificador_matricula: extraerValorXML(xmlDoc, 'identificador_matricula'),
            codigo_estudiante: extraerValorXML(xmlDoc, 'codigo_estudiante'),
            codigo_programa: extraerValorXML(xmlDoc, 'codigo_programa'),
            timestamp_registro: extraerValorXML(xmlDoc, 'timestamp_registro')
        };

        if (datos.identificador_matricula) {
            mostrarMensaje('alumnos', 
                ` Matrícula ${idMatricula} modificada exitosamente`, 
                'success'
            );
            mostrarResultadoAlumno(datos);
        } else {
            throw new Error('No se pudo modificar la matrícula');
        }

    } catch (error) {
        console.error('Error al modificar matrícula:', error);
        mostrarMensaje('alumnos', 
            ` Error al modificar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos', false);
    }
}

async function eliminarAlumno() {
    console.log(' Anulando matrícula...');
    
    const idMatricula = document.getElementById('identificador_matricula').value;

    if (!idMatricula) {
        mostrarMensaje('alumnos', 'Por favor, ingrese el ID de Matrícula para eliminar', 'warning');
        return;
    }

    if (!confirm(`¿Está seguro de que desea anular la matrícula ${idMatricula}?`)) {
        return;
    }

    mostrarLoading('alumnos', true);
    limpiarMensaje('alumnos');

    try {

        const bodyContent = `
            <mat:identificador_matricula>${idMatricula}</mat:identificador_matricula>
        `;
        const soapEnvelope = crearEnvelopeSOAP('AnularMatricula', bodyContent);

        const xmlDoc = await enviarPeticionSOAP(soapEnvelope);

        const success = extraerValorXML(xmlDoc, 'AnularMatriculaResult');
        
        if (success !== null) {
            mostrarMensaje('alumnos', 
                ` Matrícula ${idMatricula} anulada exitosamente`, 
                'success'
            );

            limpiarFormulario('form-alumno');
            document.getElementById('resultado-alumno').innerHTML = 
                '<p class="text-muted">Los datos de la matrícula consultada aparecerán aquí</p>';
        } else {
            throw new Error('No se recibió confirmación de eliminación');
        }

    } catch (error) {
        console.error('Error al anular matrícula:', error);
        mostrarMensaje('alumnos', 
            ` Error al anular: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos', false);
    }
}

function mostrarResultadoAlumno(datos) {
    const container = document.getElementById('resultado-alumno');

    let fechaFormateada = 'N/A';
    if (datos.timestamp_registro) {
        try {
            const fecha = new Date(datos.timestamp_registro);
            fechaFormateada = fecha.toLocaleString('es-MX', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (e) {
            fechaFormateada = datos.timestamp_registro;
        }
    }

    container.innerHTML = `
        <div class="result-card">
            <div class="result-item">
                <span class="result-label">ID Matrícula:</span>
                <span class="result-value">${datos.identificador_matricula || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Código Estudiante:</span>
                <span class="result-value">${datos.codigo_estudiante || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Código Programa:</span>
                <span class="result-value">${datos.codigo_programa || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Fecha de Registro:</span>
                <span class="result-value">${fechaFormateada}</span>
            </div>
        </div>
    `;
}

console.log(' Módulo alumnos.js cargado correctamente');
