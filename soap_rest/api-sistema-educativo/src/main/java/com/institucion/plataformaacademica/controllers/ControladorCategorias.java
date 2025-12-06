package com.institucion.plataformaacademica.controllers;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.institucion.plataformaacademica.models.EntidadCategoria;
import com.institucion.plataformaacademica.services.ServicioAdministracionCategorias;

@RestController
@RequestMapping("/api/categorias")
public class ControladorCategorias {

    @Autowired
    private ServicioAdministracionCategorias servicio;

    @GetMapping
    public List<EntidadCategoria> obtenerTodas() {
        return servicio.listarTodasCategorias();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EntidadCategoria> obtenerPorId(@PathVariable Long id) {
        Optional<EntidadCategoria> categoria = servicio.buscarCategoriaPorId(id);
        return categoria.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public EntidadCategoria crear(@RequestBody EntidadCategoria categoria) {
        return servicio.almacenarCategoria(categoria);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EntidadCategoria> actualizar(@PathVariable Long id, @RequestBody EntidadCategoria detalles) {
        Optional<EntidadCategoria> categoriaExistente = servicio.buscarCategoriaPorId(id);
        if (categoriaExistente.isPresent()) {
            EntidadCategoria categoriaActualizar = categoriaExistente.get();
            categoriaActualizar.setNombreCategoria(detalles.getNombreCategoria());
            EntidadCategoria actualizada = servicio.almacenarCategoria(categoriaActualizar);
            return ResponseEntity.ok(actualizada);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        Optional<EntidadCategoria> categoria = servicio.buscarCategoriaPorId(id);
        if (categoria.isPresent()) {
            servicio.eliminarCategoria(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
