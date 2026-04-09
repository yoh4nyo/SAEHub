// Centralise la logique metier autour des SAE.
package tp.reactmobile.sae_manager.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tp.reactmobile.sae_manager.dto.NoteStatsResponse;
import tp.reactmobile.sae_manager.model.Ac;
import tp.reactmobile.sae_manager.model.Galerie;
import tp.reactmobile.sae_manager.model.Groupe;
import tp.reactmobile.sae_manager.model.Sae;
import tp.reactmobile.sae_manager.model.SaeGrp;
import tp.reactmobile.sae_manager.model.SaeGrpId;
import tp.reactmobile.sae_manager.model.Ue;
import tp.reactmobile.sae_manager.repository.AcRepository;
import tp.reactmobile.sae_manager.repository.GroupeRepository;
import tp.reactmobile.sae_manager.repository.SaeGrpRepository;
import tp.reactmobile.sae_manager.repository.SaeRepository;
import tp.reactmobile.sae_manager.repository.UeRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
// Service metier utilise par l'API pour interroger et enregistrer les SAE.
public class SaeService {

    private final SaeRepository saeRepository;
    private final UeRepository ueRepository;
    private final AcRepository acRepository;
    private final SaeGrpRepository saeGrpRepository;
    private final GroupeRepository groupeRepository;

    @Autowired
    public SaeService(
            SaeRepository saeRepository,
            UeRepository ueRepository,
            AcRepository acRepository,
            SaeGrpRepository saeGrpRepository,
            GroupeRepository groupeRepository) {
        this.saeRepository = saeRepository;
        this.ueRepository = ueRepository;
        this.acRepository = acRepository;
        this.saeGrpRepository = saeGrpRepository;
        this.groupeRepository = groupeRepository;
    }

    public List<Sae> getAllSaes() {
        return saeRepository.findAll();
    }

    public List<Sae> getSaesByAnnee(Integer annee) {
        return saeRepository.findByAnnee(annee);
    }

    public Optional<Sae> getSaeById(Long id) {
        return saeRepository.findById(id);
    }

    public Optional<NoteStatsResponse> getNoteStatsBySaeId(Long id) {
        if (!saeRepository.existsById(id)) {
            return Optional.empty();
        }

        return Optional.ofNullable(saeGrpRepository.findNoteStatsBySaeId(id));
    }

    @Transactional
    public Sae addSae(Sae sae) {
        validateSaeForCreation(sae);

        if (sae.getUes() != null && !sae.getUes().isEmpty()) {
            List<Long> ueIds = sae.getUes().stream()
                    .map(Ue::getIdUe)
                    .toList();
            List<Ue> managedUes = ueRepository.findAllById(ueIds);
            sae.setUes(managedUes);
        }

        if (sae.getApprentissagesCritiques() != null && !sae.getApprentissagesCritiques().isEmpty()) {
            List<Ac> managedAcs = new ArrayList<>();

            for (Ac ac : sae.getApprentissagesCritiques()) {
                if (ac == null) {
                    continue;
                }

                if (ac.getIdAc() != null) {
                    Optional<Ac> acExistant = acRepository.findById(ac.getIdAc());
                    acExistant.ifPresent(managedAcs::add);
                    continue;
                }

                if (isBlank(ac.getNom())) {
                    continue;
                }

                Optional<Ac> acExistant = acRepository.findByNomIgnoreCase(ac.getNom().trim());
                if (acExistant.isPresent()) {
                    managedAcs.add(acExistant.get());
                    continue;
                }

                Ac nouvelAc = new Ac();
                nouvelAc.setNom(ac.getNom().trim());
                managedAcs.add(acRepository.save(nouvelAc));
            }

            sae.setApprentissagesCritiques(managedAcs);
        }

        sae.setSaeGroupes(prepareSaeGroupes(sae));

        return saeRepository.save(sae);
    }

    private void validateSaeForCreation(Sae sae) {
        if (sae == null) {
            throw new IllegalArgumentException("La SAE est obligatoire.");
        }

        if (isBlank(sae.getNom())) {
            throw new IllegalArgumentException("Le nom est obligatoire.");
        }

        if (sae.getAnnee() == null || (sae.getAnnee() != 2 && sae.getAnnee() != 3)) {
            throw new IllegalArgumentException("L'annee doit valoir 2 ou 3.");
        }

        if (sae.getSemestre() == null || !List.of(3, 4, 5).contains(sae.getSemestre())) {
            throw new IllegalArgumentException("Le semestre doit etre compris entre 3 et 5.");
        }

        String nomNormalise = sae.getNom().trim();
        if (saeRepository.existsByNomIgnoreCaseAndAnneeAndSemestre(
                nomNormalise,
                sae.getAnnee(),
                sae.getSemestre())) {
            throw new IllegalArgumentException("Cette SAE existe deja pour cette annee et ce semestre.");
        }
        sae.setNom(nomNormalise);

        if (isBlank(sae.getDomaine())) {
            throw new IllegalArgumentException("Le domaine est obligatoire.");
        }

        if (sae.getDateDebut() != null && sae.getDateFin() != null && sae.getDateFin().isBefore(sae.getDateDebut())) {
            throw new IllegalArgumentException("La date de fin doit etre apres la date de debut.");
        }

        if (sae.getSaeGroupes() == null || sae.getSaeGroupes().isEmpty()) {
            throw new IllegalArgumentException("Ajoute au moins un groupe avec un chef ou des membres.");
        }

        boolean hasNamedGroup = false;

        for (SaeGrp saeGrp : sae.getSaeGroupes()) {
            if (saeGrp == null || saeGrp.getGroupe() == null) {
                continue;
            }

            Groupe groupe = saeGrp.getGroupe();
            if (!isBlank(groupe.getNom()) || !isBlank(groupe.getPrenom()) || !isBlank(groupe.getMembres())) {
                hasNamedGroup = true;
            }

            Integer note = groupe.getNote();
            if (note != null && (note < 0 || note > 20)) {
                throw new IllegalArgumentException("La note d'un groupe doit etre comprise entre 0 et 20.");
            }
        }

        if (!hasNamedGroup) {
            throw new IllegalArgumentException("Ajoute au moins un groupe avec un chef ou des membres.");
        }
    }

    private List<SaeGrp> prepareSaeGroupes(Sae sae) {
        if (sae.getSaeGroupes() == null || sae.getSaeGroupes().isEmpty()) {
            return new ArrayList<>();
        }

        List<SaeGrp> preparedGroupes = new ArrayList<>();
        for (SaeGrp saeGrp : sae.getSaeGroupes()) {
            if (!hasRenderableGroupData(saeGrp)) {
                continue;
            }

            Groupe groupe = saeGrp.getGroupe();
            if (groupe == null) {
                continue;
            }

            Groupe managedGroupe = groupeRepository.save(groupe);

            saeGrp.setId(new SaeGrpId());
            saeGrp.setSae(sae);
            saeGrp.setGroupe(managedGroupe);
            saeGrp.setGaleries(prepareGaleries(saeGrp));

            preparedGroupes.add(saeGrp);
        }

        return preparedGroupes;
    }

    private List<Galerie> prepareGaleries(SaeGrp saeGrp) {
        if (saeGrp.getGaleries() == null || saeGrp.getGaleries().isEmpty()) {
            return new ArrayList<>();
        }

        List<Galerie> galeries = new ArrayList<>();
        for (Galerie galerie : saeGrp.getGaleries()) {
            if (galerie == null || isBlank(galerie.getLien())) {
                continue;
            }

            galerie.setSaeGrp(saeGrp);
            galeries.add(galerie);
        }

        return galeries;
    }

    private boolean hasRenderableGroupData(SaeGrp saeGrp) {
        if (saeGrp == null) {
            return false;
        }

        if (saeGrp.getGroupe() != null) {
            Groupe groupe = saeGrp.getGroupe();
            if (groupe.getNumeroGroupe() != null || groupe.getNote() != null) {
                return true;
            }

            if (!isBlank(groupe.getNom()) || !isBlank(groupe.getPrenom()) || !isBlank(groupe.getMembres())) {
                return true;
            }
        }

        if (!isBlank(saeGrp.getLienSite()) || !isBlank(saeGrp.getLienCode())) {
            return true;
        }

        if (saeGrp.getGaleries() == null) {
            return false;
        }

        for (Galerie galerie : saeGrp.getGaleries()) {
            if (galerie != null && !isBlank(galerie.getLien())) {
                return true;
            }
        }

        return false;
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
