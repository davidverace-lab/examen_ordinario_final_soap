package com.institucion.plataformaacademica.services;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.institucion.plataformaacademica.models.EntidadAlumno;
import com.institucion.plataformaacademica.repositories.RepositorioAlumnos;

@Service
public class ServicioAdministracionAlumnos {

    @Autowired
    private RepositorioAlumnos repositorio;

    public List<EntidadAlumno> listarTodosAlumnos() {
        return repositorio.findAll();
    }

    public Optional<EntidadAlumno> buscarAlumnoPorId(Long id) {
        return repositorio.findById(id);
    }

    public Optional<EntidadAlumno> buscarAlumnoPorEmail(String email) {
        return repositorio.findByEmail(email);
    }

    public EntidadAlumno almacenarAlumno(EntidadAlumno alumno) {
        return repositorio.save(alumno);
    }

    public void eliminarAlumno(Long id) {
        repositorio.deleteById(id);
    }
}
