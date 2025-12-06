package com.institucion.plataformaacademica.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.institucion.plataformaacademica.models.EntidadPersona;

@Repository
public interface RepositorioPersonas extends JpaRepository<EntidadPersona, Long> {

}
