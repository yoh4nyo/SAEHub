// Expose l'API REST qui renvoie la liste des AC.
package tp.reactmobile.sae_manager.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tp.reactmobile.sae_manager.config.AcCatalog;
import tp.reactmobile.sae_manager.model.Ac;
import tp.reactmobile.sae_manager.repository.AcRepository;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/acs")
@CrossOrigin(origins = "*")
public class AcController {

    private final AcRepository acRepository;

    @Autowired
    public AcController(AcRepository acRepository) {
        this.acRepository = acRepository;
    }

    @GetMapping
    public ResponseEntity<List<Ac>> getAllAcs() {
        List<Ac> acsEnBase = acRepository.findAll();
        List<Ac> acs = new ArrayList<>();

        for (String nomAttendu : AcCatalog.DEFAULT_ACS) {
            Ac acTrouve = null;

            for (Ac ac : acsEnBase) {
                if (ac.getNom() != null && ac.getNom().trim().equalsIgnoreCase(nomAttendu)) {
                    acTrouve = ac;
                    break;
                }
            }

            if (acTrouve != null) {
                acs.add(acTrouve);
                continue;
            }

            Ac acTemporaire = new Ac();
            acTemporaire.setNom(nomAttendu);
            acs.add(acTemporaire);
        }

        return new ResponseEntity<>(acs, HttpStatus.OK);
    }
}