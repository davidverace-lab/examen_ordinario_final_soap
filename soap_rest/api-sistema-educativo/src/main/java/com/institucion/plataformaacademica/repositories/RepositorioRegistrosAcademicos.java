package com.institucion.plataformaacademica.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.institucion.plataformaacademica.models.EntidadRegistroAcademico;

@Repository
public interface RepositorioRegistrosAcademicos extends JpaRepository<EntidadRegistroAcademico, Long> {

}
