package com.institucion.plataformaacademica.controllers;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.institucion.plataformaacademica.models.EntidadRegistroAcademico;
import com.institucion.plataformaacademica.services.ServicioAdministracionRegistros;

@RestController
@RequestMapping("/api/registros")
public class ControladorRegistros {

    @Autowired
    private ServicioAdministracionRegistros servicio;

    @GetMapping
    public List<EntidadRegistroAcademico> obtenerTodos() {
        return servicio.listarTodosRegistros();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EntidadRegistroAcademico> obtenerPorId(@PathVariable Long id) {
        Optional<EntidadRegistroAcademico> registro = servicio.buscarRegistroPorId(id);
        return registro.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public EntidadRegistroAcademico crear(@RequestBody EntidadRegistroAcademico registro) {
        return servicio.almacenarRegistro(registro);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EntidadRegistroAcademico> actualizar(@PathVariable Long id,
            @RequestBody EntidadRegistroAcademico detalles) {
        Optional<EntidadRegistroAcademico> registroExistente = servicio.buscarRegistroPorId(id);
        if (registroExistente.isPresent()) {
            EntidadRegistroAcademico registroActualizar = registroExistente.get();
            registroActualizar.setPersonaRegistrada(detalles.getPersonaRegistrada());
            registroActualizar.setCarreraSeleccionada(detalles.getCarreraSeleccionada());
            registroActualizar.setFechaRegistro(detalles.getFechaRegistro());
            EntidadRegistroAcademico actualizado = servicio.almacenarRegistro(registroActualizar);
            return ResponseEntity.ok(actualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        Optional<EntidadRegistroAcademico> registro = servicio.buscarRegistroPorId(id);
        if (registro.isPresent()) {
            servicio.eliminarRegistro(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
