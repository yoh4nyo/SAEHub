// Represente un groupe d'etudiants avec sa note et ses images.
package tp.reactmobile.sae_manager.model;

import jakarta.persistence.*;

@Entity
public class Groupe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idGrp;

    private Integer numeroGroupe;
    private String nom;
    private String prenom;
    @Column(columnDefinition = "TEXT")
    private String membres;
    private Integer note;

    public Long getIdGrp() {
        return idGrp;
    }

    public void setIdGrp(Long idGrp) {
        this.idGrp = idGrp;
    }

    public Integer getNumeroGroupe() {
        return numeroGroupe;
    }

    public void setNumeroGroupe(Integer numeroGroupe) {
        this.numeroGroupe = numeroGroupe;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public String getMembres() {
        return membres;
    }

    public void setMembres(String membres) {
        this.membres = membres;
    }

    public Integer getNote() {
        return note;
    }

    public void setNote(Integer note) {
        this.note = note;
    }
}
