package com.institucion.plataformaacademica.services;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.institucion.plataformaacademica.models.EntidadPersona;
import com.institucion.plataformaacademica.repositories.RepositorioPersonas;

@Service
public class ServicioAdministracionPersonas {

    @Autowired
    private RepositorioPersonas repositorio;

    public List<EntidadPersona> listarTodasPersonas() {
        return repositorio.findAll();
    }

    public Optional<EntidadPersona> buscarPersonaPorId(Long id) {
        return repositorio.findById(id);
    }

    public EntidadPersona almacenarPersona(EntidadPersona persona) {
        return repositorio.save(persona);
    }

    public void eliminarPersona(Long id) {
        repositorio.deleteById(id);
    }
}
