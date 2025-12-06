package com.institucion.plataformaacademica.models;

import java.time.LocalDate;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "carrera")
public class EntidadCarreraAcademica {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_carrera")
    private Long idCarrera;

    @Column(name = "nombre_carrera", nullable = false, unique = true)
    private String nombreCarrera;

    @Column(name = "fecha_inicio")
    private LocalDate fechaInicio;

    // Constructores
    public EntidadCarreraAcademica() {
    }

    public EntidadCarreraAcademica(String nombreCarrera) {
        this.nombreCarrera = nombreCarrera;
    }

    public EntidadCarreraAcademica(String nombreCarrera, LocalDate fechaInicio) {
        this.nombreCarrera = nombreCarrera;
        this.fechaInicio = fechaInicio;
    }

    // Getters y Setters
    public Long getIdCarrera() {
        return idCarrera;
    }

    public void setIdCarrera(Long idCarrera) {
        this.idCarrera = idCarrera;
    }

    public String getNombreCarrera() {
        return nombreCarrera;
    }

    public void setNombreCarrera(String nombreCarrera) {
        this.nombreCarrera = nombreCarrera;
    }

    public LocalDate getFechaInicio() {
        return fechaInicio;
    }

    public void setFechaInicio(LocalDate fechaInicio) {
        this.fechaInicio = fechaInicio;
    }
}
