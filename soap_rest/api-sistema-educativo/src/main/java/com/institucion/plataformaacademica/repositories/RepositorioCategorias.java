package com.institucion.plataformaacademica.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.institucion.plataformaacademica.models.EntidadCategoria;

@Repository
public interface RepositorioCategorias extends JpaRepository<EntidadCategoria, Long> {

}
