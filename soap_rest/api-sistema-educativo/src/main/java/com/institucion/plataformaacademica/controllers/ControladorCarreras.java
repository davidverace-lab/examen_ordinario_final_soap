package com.institucion.plataformaacademica.controllers;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.institucion.plataformaacademica.models.EntidadCarreraAcademica;
import com.institucion.plataformaacademica.services.ServicioAdministracionCarreras;

@RestController
@RequestMapping("/api/carreras")
public class ControladorCarreras {

    @Autowired
    private ServicioAdministracionCarreras servicio;

    @GetMapping
    public List<EntidadCarreraAcademica> obtenerTodas() {
        return servicio.listarTodasCarreras();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EntidadCarreraAcademica> obtenerPorId(@PathVariable Long id) {
        Optional<EntidadCarreraAcademica> carrera = servicio.buscarCarreraPorId(id);
        return carrera.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public EntidadCarreraAcademica crear(@RequestBody EntidadCarreraAcademica carrera) {
        return servicio.almacenarCarrera(carrera);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EntidadCarreraAcademica> actualizar(@PathVariable Long id,
            @RequestBody EntidadCarreraAcademica detalles) {
        Optional<EntidadCarreraAcademica> carreraExistente = servicio.buscarCarreraPorId(id);
        if (carreraExistente.isPresent()) {
            EntidadCarreraAcademica carreraActualizar = carreraExistente.get();
            carreraActualizar.setNombreCarrera(detalles.getNombreCarrera());
            if (detalles.getFechaInicio() != null) {
                carreraActualizar.setFechaInicio(detalles.getFechaInicio());
            }
            EntidadCarreraAcademica actualizada = servicio.almacenarCarrera(carreraActualizar);
            return ResponseEntity.ok(actualizada);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        Optional<EntidadCarreraAcademica> carrera = servicio.buscarCarreraPorId(id);
        if (carrera.isPresent()) {
            servicio.eliminarCarrera(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/nombre/{nombre}")
    public ResponseEntity<Void> eliminarPorNombre(@PathVariable String nombre) {
        Optional<EntidadCarreraAcademica> carrera = servicio.buscarCarreraPorNombre(nombre);
        if (carrera.isPresent()) {
            servicio.eliminarCarrera(carrera.get().getIdCarrera());
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/fecha/{fecha}")
    public ResponseEntity<Void> eliminarPorFecha(@PathVariable String fecha) {
        Optional<EntidadCarreraAcademica> carrera = servicio.buscarCarreraPorFecha(fecha);
        if (carrera.isPresent()) {
            servicio.eliminarCarrera(carrera.get().getIdCarrera());
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
