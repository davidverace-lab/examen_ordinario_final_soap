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
@Table(name = "usuarios")
public class EntidadPersona {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_usuario")
    private Long idPersona;

    @ManyToOne
    @JoinColumn(name = "id_carrera")
    private EntidadCarreraAcademica carreraAsignada;

    @ManyToOne
    @JoinColumn(name = "rol_usuario", nullable = false)
    private EntidadCategoria categoriaAsignada;

    @Column(name = "nombre", nullable = false, unique = true)
    private String nombreCompleto;

    @Column(name = "apellido", nullable = false)
    private String apellidos;

    @Column(name = "email", nullable = false, unique = true)
    private String correoInstitucional;

    @Column(name = "fecha_nacimiento", nullable = false)
    private Date fechaNacimiento;

    // Constructores
    public EntidadPersona() {
    }

    // Getters y Setters
    public Long getIdPersona() {
        return idPersona;
    }

    public void setIdPersona(Long idPersona) {
        this.idPersona = idPersona;
    }

    public EntidadCarreraAcademica getCarreraAsignada() {
        return carreraAsignada;
    }

    public void setCarreraAsignada(EntidadCarreraAcademica carreraAsignada) {
        this.carreraAsignada = carreraAsignada;
    }

    public EntidadCategoria getCategoriaAsignada() {
        return categoriaAsignada;
    }

    public void setCategoriaAsignada(EntidadCategoria categoriaAsignada) {
        this.categoriaAsignada = categoriaAsignada;
    }

    public String getNombreCompleto() {
        return nombreCompleto;
    }

    public void setNombreCompleto(String nombreCompleto) {
        this.nombreCompleto = nombreCompleto;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public String getCorreoInstitucional() {
        return correoInstitucional;
    }

    public void setCorreoInstitucional(String correoInstitucional) {
        this.correoInstitucional = correoInstitucional;
    }

    public Date getFechaNacimiento() {
        return fechaNacimiento;
    }

    public void setFechaNacimiento(Date fechaNacimiento) {
        this.fechaNacimiento = fechaNacimiento;
    }
}
