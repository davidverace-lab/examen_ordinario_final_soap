package com.institucion.plataformaacademica.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "roles")
public class EntidadCategoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_rol")
    private Long idCategoria;

    @Enumerated(EnumType.STRING)
    @Column(name = "nombre_rol", nullable = false, unique = true)
    private CategoriaUsuario nombreCategoria;

    // Constructores
    public EntidadCategoria() {
    }

    public EntidadCategoria(CategoriaUsuario nombreCategoria) {
        this.nombreCategoria = nombreCategoria;
    }

    // Getters y Setters
    public Long getIdCategoria() {
        return idCategoria;
    }

    public void setIdCategoria(Long idCategoria) {
        this.idCategoria = idCategoria;
    }

    public CategoriaUsuario getNombreCategoria() {
        return nombreCategoria;
    }

    public void setNombreCategoria(CategoriaUsuario nombreCategoria) {
        this.nombreCategoria = nombreCategoria;
    }
}
