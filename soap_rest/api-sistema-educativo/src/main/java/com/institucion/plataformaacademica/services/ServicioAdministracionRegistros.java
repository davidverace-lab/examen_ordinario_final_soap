package com.institucion.plataformaacademica.services;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.institucion.plataformaacademica.models.EntidadRegistroAcademico;
import com.institucion.plataformaacademica.repositories.RepositorioRegistrosAcademicos;

@Service
public class ServicioAdministracionRegistros {

    @Autowired
    private RepositorioRegistrosAcademicos repositorio;

    public List<EntidadRegistroAcademico> listarTodosRegistros() {
        return repositorio.findAll();
    }

    public Optional<EntidadRegistroAcademico> buscarRegistroPorId(Long id) {
        return repositorio.findById(id);
    }

    public EntidadRegistroAcademico almacenarRegistro(EntidadRegistroAcademico registro) {
        return repositorio.save(registro);
    }

    public void eliminarRegistro(Long id) {
        repositorio.deleteById(id);
    }
}
