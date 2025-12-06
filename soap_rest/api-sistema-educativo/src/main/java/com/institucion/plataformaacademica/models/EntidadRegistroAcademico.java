package com.institucion.plataformaacademica.models;

import java.util.Date;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "inscripciones")
public class EntidadRegistroAcademico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_inscripcion")
    private Long idRegistro;

    @ManyToOne
    @JoinColumn(name = "id_usuario", nullable = false)
    private EntidadPersona personaRegistrada;

    @ManyToOne
    @JoinColumn(name = "id_carrera", nullable = false)
    private EntidadCarreraAcademica carreraSeleccionada;

    @Column(name = "fecha_inscripcion", nullable = false)
    private Date fechaRegistro;

    // Constructores
    public EntidadRegistroAcademico() {
    }

    // Getters y Setters
    public Long getIdRegistro() {
        return idRegistro;
    }

    public void setIdRegistro(Long idRegistro) {
        this.idRegistro = idRegistro;
    }

    public EntidadPersona getPersonaRegistrada() {
        return personaRegistrada;
    }

    public void setPersonaRegistrada(EntidadPersona personaRegistrada) {
        this.personaRegistrada = personaRegistrada;
    }

    public EntidadCarreraAcademica getCarreraSeleccionada() {
        return carreraSeleccionada;
    }

    public void setCarreraSeleccionada(EntidadCarreraAcademica carreraSeleccionada) {
        this.carreraSeleccionada = carreraSeleccionada;
    }

    public Date getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(Date fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }
}
