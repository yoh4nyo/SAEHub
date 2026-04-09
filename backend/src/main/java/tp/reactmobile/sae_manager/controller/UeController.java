// Expose l'API REST qui renvoie la liste des UE.
package tp.reactmobile.sae_manager.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tp.reactmobile.sae_manager.model.Ue;
import tp.reactmobile.sae_manager.repository.UeRepository;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/ues")
@CrossOrigin(origins = "*")
public class UeController {

    private final UeRepository ueRepository;

    @Autowired
    public UeController(UeRepository ueRepository) {
        this.ueRepository = ueRepository;
    }

    @GetMapping
    public ResponseEntity<List<Ue>> getAllUes() {
        List<Ue> ues = ueRepository.findAll();
        List<Ue> uesSansDoublon = new ArrayList<>();
        Set<String> nomsVus = new HashSet<>();

        for (Ue ue : ues) {
            if (ue.getNom() == null) {
                continue;
            }

            String cle = ue.getNom().trim().toLowerCase();
            if (nomsVus.contains(cle)) {
                continue;
            }

            nomsVus.add(cle);
            uesSansDoublon.add(ue);
        }

        return new ResponseEntity<>(uesSansDoublon, HttpStatus.OK);
    }
}
