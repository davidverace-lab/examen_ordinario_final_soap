const REST_ALUMNOS_CONFIG = {
    baseUrl: 'http://localhost:9090/api/alumnos',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

async function registrarAlumnoRest() {
    console.log(' Iniciando registro de alumno REST...');
    
    const nombre = document.getElementById('nombre_alumno').value.trim();
    const apellido = document.getElementById('apellido_alumno').value.trim();
    const email = document.getElementById('email_alumno').value.trim();
    const fechaNacimiento = document.getElementById('fecha_nacimiento').value;
    const idCarrera = document.getElementById('id_carrera_alumno').value;
    const rolUsuario = document.getElementById('rol_usuario').value;

    if (!nombre || !apellido || !email || !fechaNacimiento || !rolUsuario) {
        mostrarMensaje('alumnos-rest', 'Por favor, complete todos los campos requeridos (*)', 'warning');
        return;
    }

    mostrarLoading('alumnos-rest', true);
    limpiarMensaje('alumnos-rest');

    try {

        const payload = {
            nombre: nombre,
            apellido: apellido,
            email: email,
            fechaNacimiento: fechaNacimiento,
            idCarrera: idCarrera ? parseInt(idCarrera) : null,
            rolUsuario: parseInt(rolUsuario)
        };

        console.log(' Enviando POST:', payload);

        const response = await fetch(REST_ALUMNOS_CONFIG.baseUrl, {
            method: 'POST',
            headers: REST_ALUMNOS_CONFIG.headers,
            body: JSON.stringify(payload)
        });

        console.log(' Status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const resultado = await response.json();
        console.log(' Respuesta:', resultado);

        mostrarMensaje('alumnos-rest', 
            ` Alumno "${resultado.nombre} ${resultado.apellido}" registrado exitosamente. ID: ${resultado.idUsuario}`, 
            'success'
        );

        mostrarResultadoAlumnoRest(resultado);
        limpiarFormulario('form-alumno-rest');

    } catch (error) {
        console.error(' Error al registrar alumno:', error);
        mostrarMensaje('alumnos-rest', 
            ` Error al registrar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos-rest', false);
    }
}

async function consultarAlumnoRest() {
    console.log(' Consultando alumno por ID...');
    
    const idAlumno = document.getElementById('id_alumno_rest').value;

    if (!idAlumno) {
        mostrarMensaje('alumnos-rest', 'Por favor, ingrese el ID del alumno (matrícula)', 'warning');
        return;
    }

    mostrarLoading('alumnos-rest', true);
    limpiarMensaje('alumnos-rest');

    try {
        const url = `${REST_ALUMNOS_CONFIG.baseUrl}/${idAlumno}`;
        console.log(' Enviando GET a:', url);

        const response = await fetch(url, {
            method: 'GET',
            headers: REST_ALUMNOS_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró alumno con ID ${idAlumno}`);
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const resultado = await response.json();
        console.log(' Respuesta:', resultado);

        mostrarMensaje('alumnos-rest', ' Alumno encontrado', 'success');
        mostrarResultadoAlumnoRest(resultado);

        document.getElementById('nombre_alumno').value = resultado.nombre;
        document.getElementById('apellido_alumno').value = resultado.apellido;
        document.getElementById('email_alumno').value = resultado.email;
        document.getElementById('fecha_nacimiento').value = resultado.fechaNacimiento;
        document.getElementById('id_carrera_alumno').value = resultado.idCarrera || '';
        document.getElementById('rol_usuario').value = resultado.rolUsuario;

    } catch (error) {
        console.error(' Error al consultar alumno:', error);
        mostrarMensaje('alumnos-rest', 
            ` Error al consultar: ${error.message}`, 
            'error'
        );
        document.getElementById('resultado-alumno-rest').innerHTML = 
            '<p class="text-muted">No se encontró el alumno solicitado</p>';
    } finally {
        mostrarLoading('alumnos-rest', false);
    }
}

async function editarAlumnoRest() {
    console.log(' Editando alumno...');
    
    const idAlumno = document.getElementById('id_alumno_rest').value;
    const nombre = document.getElementById('nombre_alumno').value.trim();
    const apellido = document.getElementById('apellido_alumno').value.trim();
    const email = document.getElementById('email_alumno').value.trim();
    const fechaNacimiento = document.getElementById('fecha_nacimiento').value;
    const idCarrera = document.getElementById('id_carrera_alumno').value;
    const rolUsuario = document.getElementById('rol_usuario').value;

    if (!idAlumno) {
        mostrarMensaje('alumnos-rest', 'Por favor, primero consulte un alumno por ID para editarlo', 'warning');
        return;
    }

    if (!nombre || !apellido || !email || !fechaNacimiento || !rolUsuario) {
        mostrarMensaje('alumnos-rest', 'Por favor, complete todos los campos requeridos', 'warning');
        return;
    }

    mostrarLoading('alumnos-rest', true);
    limpiarMensaje('alumnos-rest');

    try {
        const payload = {
            nombre: nombre,
            apellido: apellido,
            email: email,
            fechaNacimiento: fechaNacimiento,
            idCarrera: idCarrera ? parseInt(idCarrera) : null,
            rolUsuario: parseInt(rolUsuario)
        };

        const url = `${REST_ALUMNOS_CONFIG.baseUrl}/${idAlumno}`;
        console.log(' Enviando PUT a:', url, payload);

        const response = await fetch(url, {
            method: 'PUT',
            headers: REST_ALUMNOS_CONFIG.headers,
            body: JSON.stringify(payload)
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró alumno con ID ${idAlumno}`);
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const resultado = await response.json();
        console.log(' Respuesta:', resultado);

        mostrarMensaje('alumnos-rest', 
            ` Alumno ${idAlumno} actualizado exitosamente`, 
            'success'
        );
        mostrarResultadoAlumnoRest(resultado);

    } catch (error) {
        console.error(' Error al editar alumno:', error);
        mostrarMensaje('alumnos-rest', 
            ` Error al editar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos-rest', false);
    }
}

async function eliminarAlumnoRest() {
    console.log(' Eliminando alumno...');
    
    const idAlumno = document.getElementById('id_alumno_rest').value;

    if (!idAlumno) {
        mostrarMensaje('alumnos-rest', 'Por favor, ingrese el ID del alumno para eliminar', 'warning');
        return;
    }

    if (!confirm(`¿Está seguro de que desea eliminar el alumno con ID ${idAlumno}?`)) {
        return;
    }

    mostrarLoading('alumnos-rest', true);
    limpiarMensaje('alumnos-rest');

    try {
        const url = `${REST_ALUMNOS_CONFIG.baseUrl}/${idAlumno}`;
        console.log(' Enviando DELETE a:', url);

        const response = await fetch(url, {
            method: 'DELETE',
            headers: REST_ALUMNOS_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (response.status === 404) {
            throw new Error(`No se encontró alumno con ID ${idAlumno}`);
        }

        if (response.status === 204 || response.status === 200) {
            mostrarMensaje('alumnos-rest', 
                ` Alumno con ID ${idAlumno} eliminado exitosamente`, 
                'success'
            );

            limpiarFormulario('form-alumno-rest');
            document.getElementById('resultado-alumno-rest').innerHTML = 
                '<p class="text-muted">Los datos del alumno consultado aparecerán aquí</p>';
        } else {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

    } catch (error) {
        console.error(' Error al eliminar alumno:', error);
        mostrarMensaje('alumnos-rest', 
            ` Error al eliminar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos-rest', false);
    }
}

async function listarTodosAlumnosRest() {
    console.log(' Listando todos los alumnos...');

    mostrarLoading('alumnos-rest', true);
    limpiarMensaje('alumnos-rest');

    try {
        console.log(' Enviando GET a:', REST_ALUMNOS_CONFIG.baseUrl);

        const response = await fetch(REST_ALUMNOS_CONFIG.baseUrl, {
            method: 'GET',
            headers: REST_ALUMNOS_CONFIG.headers
        });

        console.log(' Status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`);
        }

        const alumnos = await response.json();
        console.log(' Respuesta:', alumnos);

        if (alumnos.length === 0) {
            mostrarMensaje('alumnos-rest', 'ℹ No hay alumnos registrados', 'info');
            document.getElementById('resultado-alumno-rest').innerHTML = 
                '<p class="text-muted">No hay alumnos registrados en el sistema</p>';
            return;
        }

        mostrarMensaje('alumnos-rest', ` Se encontraron ${alumnos.length} alumno(s)`, 'success');
        mostrarListaAlumnosRest(alumnos);

    } catch (error) {
        console.error(' Error al listar alumnos:', error);
        mostrarMensaje('alumnos-rest', 
            ` Error al listar: ${error.message}`, 
            'error'
        );
    } finally {
        mostrarLoading('alumnos-rest', false);
    }
}

function mostrarResultadoAlumnoRest(alumno) {
    const container = document.getElementById('resultado-alumno-rest');
    
    const rolNombre = alumno.rolUsuario === 1 ? 'Administrador' : 
                      alumno.rolUsuario === 2 ? 'Alumno' : 
                      alumno.rolUsuario === 3 ? 'Docente' : 'Desconocido';
    
    container.innerHTML = `
        <div class="result-card">
            <div class="result-item">
                <span class="result-label">ID/Matrícula:</span>
                <span class="result-value">${alumno.idUsuario || 'N/A'}</span>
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
                <span class="result-value">${alumno.fechaNacimiento || 'N/A'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">ID Carrera:</span>
                <span class="result-value">${alumno.idCarrera || 'Sin asignar'}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Rol:</span>
                <span class="result-value">${rolNombre}</span>
            </div>
        </div>
    `;
}

function mostrarListaAlumnosRest(alumnos) {
    const container = document.getElementById('resultado-alumno-rest');
    
    let html = `
        <table class="result-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Fecha Nac.</th>
                    <th>Carrera</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    alumnos.forEach(alumno => {
        html += `
            <tr>
                <td>${alumno.idUsuario}</td>
                <td>${alumno.nombre} ${alumno.apellido}</td>
                <td>${alumno.email}</td>
                <td>${alumno.fechaNacimiento}</td>
                <td>${alumno.idCarrera || '-'}</td>
                <td>
                    <button class="btn btn-sm btn-secondary" 
                            onclick="seleccionarAlumnoRest(${alumno.idUsuario})">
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

function seleccionarAlumnoRest(id) {
    document.getElementById('id_alumno_rest').value = id;
    consultarAlumnoRest();
}

console.log(' Módulo alumnos-rest.js cargado correctamente');
