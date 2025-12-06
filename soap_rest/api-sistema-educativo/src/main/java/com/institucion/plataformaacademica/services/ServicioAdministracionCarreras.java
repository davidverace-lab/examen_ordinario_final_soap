package com.institucion.plataformaacademica.services;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.institucion.plataformaacademica.models.EntidadCarreraAcademica;
import com.institucion.plataformaacademica.repositories.RepositorioCarreras;

@Service
public class ServicioAdministracionCarreras {

    @Autowired
    private RepositorioCarreras repositorio;

    public List<EntidadCarreraAcademica> listarTodasCarreras() {
        return repositorio.findAll();
    }

    public Optional<EntidadCarreraAcademica> buscarCarreraPorId(Long id) {
        return repositorio.findById(id);
    }

    public Optional<EntidadCarreraAcademica> buscarCarreraPorNombre(String nombre) {
        return repositorio.findByNombreCarrera(nombre);
    }

    public Optional<EntidadCarreraAcademica> buscarCarreraPorFecha(String fecha) {
        return repositorio.findByFechaInicio(java.time.LocalDate.parse(fecha));
    }

    public EntidadCarreraAcademica almacenarCarrera(EntidadCarreraAcademica carrera) {
        return repositorio.save(carrera);
    }

    public void eliminarCarrera(Long id) {
        repositorio.deleteById(id);
    }
}
