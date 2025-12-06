package com.institucion.plataformaacademica.repositories;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.institucion.plataformaacademica.models.EntidadAlumno;

@Repository
public interface RepositorioAlumnos extends JpaRepository<EntidadAlumno, Long> {

    Optional<EntidadAlumno> findByEmail(String email);
}
