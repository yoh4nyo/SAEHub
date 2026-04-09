// Expose l'API REST principale pour consulter et ajouter des SAE.
package tp.reactmobile.sae_manager.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tp.reactmobile.sae_manager.dto.NoteStatsResponse;
import tp.reactmobile.sae_manager.model.Sae;
import tp.reactmobile.sae_manager.service.AuthService;
import tp.reactmobile.sae_manager.service.SaeService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/saes")
@CrossOrigin(origins = "*")
// Controleur REST principal pour la consultation et l'ajout des SAE.
public class SaeController {

    private final SaeService saeService;
    private final AuthService authService;

    @Autowired
    public SaeController(SaeService saeService, AuthService authService) {
        this.saeService = saeService;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<Sae>> getAllSaes() {
        return new ResponseEntity<>(saeService.getAllSaes(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sae> getSaeById(@PathVariable Long id) {
        Optional<Sae> sae = saeService.getSaeById(id);
        return sae.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/{id}/notes/stats")
    public ResponseEntity<NoteStatsResponse> getSaeNoteStats(@PathVariable Long id) {
        Optional<NoteStatsResponse> stats = saeService.getNoteStatsBySaeId(id);
        return stats.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/annee/{annee}")
    public ResponseEntity<List<Sae>> getSaesByAnnee(@PathVariable Integer annee) {
        return new ResponseEntity<>(saeService.getSaesByAnnee(annee), HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<?> addSae(
            @RequestHeader(value = "X-Auth-Token", required = false) String authToken,
            @RequestBody Sae sae) {
        if (!authService.isAuthenticated(authToken)) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }

        try {
            Sae nouvelleSae = saeService.addSae(sae);
            return new ResponseEntity<>(nouvelleSae, HttpStatus.CREATED);
        } catch (IllegalArgumentException exception) {
            return ResponseEntity.badRequest().body(exception.getMessage());
        }
    }
}
