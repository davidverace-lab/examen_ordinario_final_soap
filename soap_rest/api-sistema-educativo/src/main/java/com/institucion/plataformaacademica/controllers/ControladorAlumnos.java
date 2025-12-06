package com.institucion.plataformaacademica.controllers;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.institucion.plataformaacademica.models.EntidadAlumno;
import com.institucion.plataformaacademica.services.ServicioAdministracionAlumnos;

@RestController
@RequestMapping("/api/alumnos")
public class ControladorAlumnos {

    @Autowired
    private ServicioAdministracionAlumnos servicio;

    @GetMapping
    public List<EntidadAlumno> obtenerTodos() {
        return servicio.listarTodosAlumnos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EntidadAlumno> obtenerPorId(@PathVariable Long id) {
        Optional<EntidadAlumno> alumno = servicio.buscarAlumnoPorId(id);
        return alumno.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<EntidadAlumno> obtenerPorEmail(@PathVariable String email) {
        Optional<EntidadAlumno> alumno = servicio.buscarAlumnoPorEmail(email);
        return alumno.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public EntidadAlumno crear(@RequestBody EntidadAlumno alumno) {
        return servicio.almacenarAlumno(alumno);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EntidadAlumno> actualizar(@PathVariable Long id,
            @RequestBody EntidadAlumno detalles) {
        Optional<EntidadAlumno> alumnoExistente = servicio.buscarAlumnoPorId(id);
        if (alumnoExistente.isPresent()) {
            EntidadAlumno alumnoActualizar = alumnoExistente.get();
            alumnoActualizar.setNombre(detalles.getNombre());
            alumnoActualizar.setApellido(detalles.getApellido());
            alumnoActualizar.setEmail(detalles.getEmail());
            alumnoActualizar.setFechaNacimiento(detalles.getFechaNacimiento());
            alumnoActualizar.setIdCarrera(detalles.getIdCarrera());
            alumnoActualizar.setRolUsuario(detalles.getRolUsuario());
            EntidadAlumno actualizado = servicio.almacenarAlumno(alumnoActualizar);
            return ResponseEntity.ok(actualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        Optional<EntidadAlumno> alumno = servicio.buscarAlumnoPorId(id);
        if (alumno.isPresent()) {
            servicio.eliminarAlumno(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
