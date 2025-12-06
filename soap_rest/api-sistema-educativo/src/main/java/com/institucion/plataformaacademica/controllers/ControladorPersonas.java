package com.institucion.plataformaacademica.controllers;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.institucion.plataformaacademica.models.EntidadPersona;
import com.institucion.plataformaacademica.services.ServicioAdministracionPersonas;

@RestController
@RequestMapping("/api/personas")
public class ControladorPersonas {

    @Autowired
    private ServicioAdministracionPersonas servicio;

    @GetMapping
    public List<EntidadPersona> obtenerTodas() {
        return servicio.listarTodasPersonas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EntidadPersona> obtenerPorId(@PathVariable Long id) {
        Optional<EntidadPersona> persona = servicio.buscarPersonaPorId(id);
        return persona.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public EntidadPersona crear(@RequestBody EntidadPersona persona) {
        return servicio.almacenarPersona(persona);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EntidadPersona> actualizar(@PathVariable Long id, @RequestBody EntidadPersona detalles) {
        Optional<EntidadPersona> personaExistente = servicio.buscarPersonaPorId(id);
        if (personaExistente.isPresent()) {
            EntidadPersona personaActualizar = personaExistente.get();
            personaActualizar.setNombreCompleto(detalles.getNombreCompleto());
            personaActualizar.setApellidos(detalles.getApellidos());
            personaActualizar.setCorreoInstitucional(detalles.getCorreoInstitucional());
            personaActualizar.setFechaNacimiento(detalles.getFechaNacimiento());
            personaActualizar.setCarreraAsignada(detalles.getCarreraAsignada());
            personaActualizar.setCategoriaAsignada(detalles.getCategoriaAsignada());
            EntidadPersona actualizada = servicio.almacenarPersona(personaActualizar);
            return ResponseEntity.ok(actualizada);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        Optional<EntidadPersona> persona = servicio.buscarPersonaPorId(id);
        if (persona.isPresent()) {
            servicio.eliminarPersona(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
