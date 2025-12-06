package com.institucion.plataformaacademica.repositories;

import java.time.LocalDate;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.institucion.plataformaacademica.models.EntidadCarreraAcademica;

@Repository
public interface RepositorioCarreras extends JpaRepository<EntidadCarreraAcademica, Long> {

    Optional<EntidadCarreraAcademica> findByNombreCarrera(String nombreCarrera);

    Optional<EntidadCarreraAcademica> findByFechaInicio(LocalDate fechaInicio);

}
