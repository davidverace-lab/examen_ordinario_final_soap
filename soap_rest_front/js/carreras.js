const REST_CONFIG = {
    baseUrl: 'http://localhost:9090/api/carreras',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

async function registrarCarrera() {
    console.log(' Iniciando registro de carrera...');
    
    const nombreCarrera = document.getElementById('nombre_carrera').value.trim();
    const fechaInicio = document.getElementById('fecha_inicio_carrera').value;

    if (!nombreCarrera) {
        mostrarMensaje('carreras', 'Por favor, ingrese el nombre de la carrera', 'warning');
        return;
    }

    mostrarLoading('carreras', true);
    limpiarMensaje('carreras');

    try {

        const payload = {
            nombreCarrera: nombreCarrera
        };

        if (fechaInicio) {
            payload.fechaInicio = fechaInicio;
        }

        console.log(' Enviando POST:', payload);

        const response = await fetch(REST_CONFIG.baseUrl, {
            method: 'POST',
            headers: REST_CONFIG.headers,
            body: JSON.stringify(payload)
        });

        console.log(' Status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const resultado = await response.json();
        console.log(' Respuesta:', resultado);

        mostrarMensaje('carreras', 
            ` Carrera "${resultado.nombreCarrera}" registrada exitosamente. ID: ${resultado.idCarrera}`, 
            'success'
        );

        mostrarResultadoCarrera(resultado);

        limpiarFormulario('form-carrera');

    } catch (error) {
        console.error(' Error al registrar carrera:', error);
        mostrarMensaje('carreras', 
            ` Error al registrar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('carreras', false);
    }
}

async function consultarCarrera() {
    console.log(' Consultando carrera por ID...');
    
    const idCarrera = document.getElementById('id_carrera').value;

    if (!idCarrera) {
        mostrarMensaje('carreras', 'Por favor, ingrese el ID de la carrera para consultar', 'warning');
        return;
    }

    mostrarLoading('carreras', true);
    limpiarMensaje('carreras');

    try {
        const url = `${REST_CONFIG.baseUrl}/${idCarrera}`;
        console.log(' Enviando GET a:', url);

        const response = await fetch(url, {
            method: 'GET',
            headers: REST_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró carrera con ID ${idCarrera}`);
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const resultado = await response.json();
        console.log(' Respuesta:', resultado);

        mostrarMensaje('carreras', ' Carrera encontrada', 'success');
        mostrarResultadoCarrera(resultado);

        document.getElementById('nombre_carrera').value = resultado.nombreCarrera;

    } catch (error) {
        console.error(' Error al consultar carrera:', error);
        mostrarMensaje('carreras', 
            ` Error al consultar: ${error.message}`, 
            'error'
        );
        document.getElementById('resultado-carrera').innerHTML = 
            '<p class="text-muted">No se encontró la carrera solicitada</p>';
    } finally {
        mostrarLoading('carreras', false);
    }
}

async function listarTodasCarreras() {
    console.log(' Listando todas las carreras...');

    mostrarLoading('carreras', true);
    limpiarMensaje('carreras');

    try {
        console.log(' Enviando GET a:', REST_CONFIG.baseUrl);

        const response = await fetch(REST_CONFIG.baseUrl, {
            method: 'GET',
            headers: REST_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const carreras = await response.json();
        console.log(' Respuesta:', carreras);

        if (carreras.length === 0) {
            mostrarMensaje('carreras', 'ℹ No hay carreras registradas', 'info');
            document.getElementById('resultado-carrera').innerHTML = 
                '<p class="text-muted">No hay carreras registradas en el sistema</p>';
            return;
        }

        mostrarMensaje('carreras', ` Se encontraron ${carreras.length} carrera(s)`, 'success');
        mostrarListaCarreras(carreras);

    } catch (error) {
        console.error(' Error al listar carreras:', error);
        mostrarMensaje('carreras', 
            ` Error al listar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('carreras', false);
    }
}

async function eliminarCarreraPorId() {
    console.log(' Eliminando carrera por ID...');
    
    const idCarrera = document.getElementById('id_carrera').value;

    if (!idCarrera) {
        mostrarMensaje('carreras', 'Por favor, ingrese el ID de la carrera para eliminar', 'warning');
        return;
    }

    if (!confirm(`¿Está seguro de que desea eliminar la carrera con ID ${idCarrera}?`)) {
        return;
    }

    mostrarLoading('carreras', true);
    limpiarMensaje('carreras');

    try {
        const url = `${REST_CONFIG.baseUrl}/${idCarrera}`;
        console.log(' Enviando DELETE a:', url);

        const response = await fetch(url, {
            method: 'DELETE',
            headers: REST_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró carrera con ID ${idCarrera}`);
        }

        if (response.status === 204 || response.status === 200) {
            mostrarMensaje('carreras', 
                ` Carrera con ID ${idCarrera} eliminada exitosamente`, 
                'success'
            );

            limpiarFormulario('form-carrera');
            document.getElementById('resultado-carrera').innerHTML = 
                '<p class="text-muted">Los datos de la carrera consultada aparecerán aquí</p>';
        } else {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

    } catch (error) {
        console.error(' Error al eliminar carrera:', error);
        mostrarMensaje('carreras', 
            ` Error al eliminar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('carreras', false);
    }
}

async function eliminarCarreraPorNombre() {
    console.log(' Eliminando carrera por nombre...');
    
    const nombreCarrera = document.getElementById('nombre_carrera').value.trim();

    if (!nombreCarrera) {
        mostrarMensaje('carreras', 'Por favor, ingrese el nombre de la carrera para eliminar', 'warning');
        return;
    }

    if (!confirm(`¿Está seguro de que desea eliminar la carrera "${nombreCarrera}"?`)) {
        return;
    }

    mostrarLoading('carreras', true);
    limpiarMensaje('carreras');

    try {

        const url = `${REST_CONFIG.baseUrl}/nombre/${encodeURIComponent(nombreCarrera)}`;
        console.log(' Enviando DELETE a:', url);

        const response = await fetch(url, {
            method: 'DELETE',
            headers: REST_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró carrera con nombre "${nombreCarrera}"`);
        }

        if (response.status === 204 || response.status === 200) {
            mostrarMensaje('carreras', 
                ` Carrera "${nombreCarrera}" eliminada exitosamente`, 
                'success'
            );

            limpiarFormulario('form-carrera');
            document.getElementById('resultado-carrera').innerHTML = 
                '<p class="text-muted">Los datos de la carrera consultada aparecerán aquí</p>';
        } else if (response.status === 501 || response.status === 405) {
            throw new Error('Esta funcionalidad aún no está implementada en el backend. Use "Eliminar por ID" en su lugar.');
        } else {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

    } catch (error) {
        console.error(' Error al eliminar carrera por nombre:', error);
        mostrarMensaje('carreras', 
            ` Error al eliminar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('carreras', false);
    }
}

async function eliminarCarreraPorFecha() {
    console.log(' Eliminando carrera por fecha de inicio...');
    
    const fechaInicio = document.getElementById('fecha_inicio_carrera').value;

    if (!fechaInicio) {
        mostrarMensaje('carreras', 'Por favor, ingrese la fecha de inicio para eliminar', 'warning');
        return;
    }

    if (!confirm(`¿Está seguro de que desea eliminar la carrera con fecha de inicio ${fechaInicio}?`)) {
        return;
    }

    mostrarLoading('carreras', true);
    limpiarMensaje('carreras');

    try {
        const url = `${REST_CONFIG.baseUrl}/fecha/${fechaInicio}`;
        console.log(' Enviando DELETE a:', url);

        const response = await fetch(url, {
            method: 'DELETE',
            headers: REST_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró carrera con fecha de inicio ${fechaInicio}`);
        }

        if (response.status === 204 || response.status === 200) {
            mostrarMensaje('carreras', 
                ` Carrera con fecha de inicio ${fechaInicio} eliminada exitosamente`, 
                'success'
            );

            limpiarFormulario('form-carrera');
            document.getElementById('resultado-carrera').innerHTML = 
                '<p class="text-muted">Los datos de la carrera consultada aparecerán aquí</p>';
        } else {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

    } catch (error) {
        console.error(' Error al eliminar carrera por fecha:', error);
        mostrarMensaje('carreras', 
            ` Error al eliminar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('carreras', false);
    }
}

function mostrarResultadoCarrera(carrera) {
    const container = document.getElementById('resultado-carrera');
    
    container.innerHTML = `
        <div class="result-card">
            <div class="result-item">
                <span class="result-label">ID Carrera:</span>
                <span class="result-value">${carrera.idCarrera || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Nombre de Carrera:</span>
                <span class="result-value">${carrera.nombreCarrera || 'N/A'}</span>
            </div>
            ${carrera.fechaInicio ? `
            <div class="result-item">
                <span class="result-label">Fecha de Inicio:</span>
                <span class="result-value">${carrera.fechaInicio}</span>
            </div>
            ` : ''}
        </div>
    `;
}

function mostrarListaCarreras(carreras) {
    const container = document.getElementById('resultado-carrera');
    
    let html = `
        <table class="result-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre de Carrera</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    carreras.forEach(carrera => {
        html += `
            <tr>
                <td>${carrera.idCarrera}</td>
                <td>${carrera.nombreCarrera}</td>
                <td>
                    <button class="btn btn-sm btn-secondary" 
                            onclick="seleccionarCarrera(${carrera.idCarrera}, '${carrera.nombreCarrera.replace(/'/g, "\\'")}')">
                        Seleccionar
                    </button>
                </td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    container.innerHTML = html;
}

function seleccionarCarrera(id, nombre) {
    document.getElementById('id_carrera').value = id;
    document.getElementById('nombre_carrera').value = nombre;
    mostrarMensaje('carreras', ` Carrera seleccionada: ${nombre}`, 'info');

    document.getElementById('form-carrera').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

console.log(' Módulo carreras.js cargado correctamente');
