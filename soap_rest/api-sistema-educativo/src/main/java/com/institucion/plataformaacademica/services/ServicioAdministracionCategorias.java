package com.institucion.plataformaacademica.services;

import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.institucion.plataformaacademica.models.EntidadCategoria;
import com.institucion.plataformaacademica.repositories.RepositorioCategorias;

@Service
public class ServicioAdministracionCategorias {

    @Autowired
    private RepositorioCategorias repositorio;

    public List<EntidadCategoria> listarTodasCategorias() {
        return repositorio.findAll();
    }

    public Optional<EntidadCategoria> buscarCategoriaPorId(Long id) {
        return repositorio.findById(id);
    }

    public EntidadCategoria almacenarCategoria(EntidadCategoria categoria) {
        return repositorio.save(categoria);
    }

    public void eliminarCategoria(Long id) {
        repositorio.deleteById(id);
    }
}
