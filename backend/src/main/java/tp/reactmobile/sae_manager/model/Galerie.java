// Represente une image associee a un groupe de SAE.
package tp.reactmobile.sae_manager.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Table(name = "galerie")
// Image rattachee au rendu d'un groupe pour une SAE.
public class Galerie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idGalerie;

    private String lien;
    private String description;

    @ManyToOne
    @JoinColumns({
            @JoinColumn(name = "id_sae", referencedColumnName = "id_sae"),
            @JoinColumn(name = "id_grp", referencedColumnName = "id_grp")
    })
    @JsonBackReference
    private SaeGrp saeGrp;

    public Long getIdGalerie() {
        return idGalerie;
    }

    public void setIdGalerie(Long idGalerie) {
        this.idGalerie = idGalerie;
    }

    public String getLien() {
        return lien;
    }

    public void setLien(String lien) {
        this.lien = lien;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public SaeGrp getSaeGrp() {
        return saeGrp;
    }

    public void setSaeGrp(SaeGrp saeGrp) {
        this.saeGrp = saeGrp;
    }
}
