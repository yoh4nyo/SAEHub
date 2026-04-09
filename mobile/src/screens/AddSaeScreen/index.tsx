// Gere le formulaire d'ajout d'une nouvelle SAE.
import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
  Image,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { addSae, getAcs, getUes, uploadImage } from '../../api/saeApi';
import { useAuth } from '../../context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../theme/colors';
import styles from './AddSaeScreen.styles';

type GalleryDraft = {
  lien: string;
  description: string;
};

type GroupeDraft = {
  membres: string;
  nomAuteur: string;
  prenomAuteur: string;
  noteGroupe: string;
  lienSite: string;
  lienCode: string;
  galleryItems: GalleryDraft[];
};

type AcItem = {
  idAc?: number | null;
  nom: string;
};

type UeItem = {
  idUe: number;
  nom: string;
};

const creerGalerieVide = (): GalleryDraft => ({
  lien: '',
  description: '',
});

const creerGroupeVide = (): GroupeDraft => ({
  membres: '',
  nomAuteur: '',
  prenomAuteur: '',
  noteGroupe: '',
  lienSite: '',
  lienCode: '',
  galleryItems: [creerGalerieVide()],
});

const ANNEE_OPTIONS = [
  { label: 'MMI 2', value: '2', semestres: ['3', '4'] },
  { label: 'MMI 3', value: '3', semestres: ['5'] },
];

const SEMESTRE_OPTIONS = ['3', '4', '5'];

const DOMAINE_OPTIONS = [
  'Front-end',
  'Back-end',
  '3D',
  'Anglais',
  'Gestion de projet',
  'Expression et communication',
  'UI/UX',
  'Conduite de projets',
  'Hébergement',
];

const formatDate = (date: Date) => {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, '0');
  const jour = String(date.getDate()).padStart(2, '0');
  return `${annee}-${mois}-${jour}`;
};

const parseOptionalInt = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }

  const parsed = parseInt(trimmed, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

const buildDomaineValue = (domaines: string[], domainesProfesseurs: Record<string, string>) =>
  domaines
    .map((domaine) => {
      const professeur = domainesProfesseurs[domaine]?.trim();
      return professeur ? `${domaine} : ${professeur}` : domaine;
    })
    .join(', ');

const groupeAUnContenu = (groupe: GroupeDraft) => {
  return (
    !!groupe.membres.trim() ||
    !!groupe.nomAuteur.trim() ||
    !!groupe.prenomAuteur.trim() ||
    !!groupe.noteGroupe.trim() ||
    !!groupe.lienSite.trim() ||
    !!groupe.lienCode.trim() ||
    groupe.galleryItems.some((item) => item.lien.trim())
  );
};

// Formulaire d'ajout simplifie pour rester adapte au niveau attendu dans le TP.
const AddSaeScreen = ({ navigation }: any) => {
  const { isAuthenticated } = useAuth();
  const submittingRef = useRef(false);
  const [nom, setNom] = useState('');
  const [contexte, setContexte] = useState('');
  const [annee, setAnnee] = useState('2');
  const [semestre, setSemestre] = useState('3');
  const [referent, setReferent] = useState('');
  const [dateDebut, setDateDebut] = useState<Date | null>(null);
  const [dateFin, setDateFin] = useState<Date | null>(null);
  const [showPickerDebut, setShowPickerDebut] = useState(false);
  const [showPickerFin, setShowPickerFin] = useState(false);
  const [domaines, setDomaines] = useState<string[]>([]);
  const [domainesProfesseurs, setDomainesProfesseurs] = useState<Record<string, string>>({});
  const [groupes, setGroupes] = useState<GroupeDraft[]>([creerGroupeVide()]);
  const [submitting, setSubmitting] = useState(false);

  const [ues, setUes] = useState<UeItem[]>([]);
  const [selectedUeIds, setSelectedUeIds] = useState<number[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [acs, setAcs] = useState<AcItem[]>([]);
  const [selectedAcNames, setSelectedAcNames] = useState<string[]>([]);
  const [acDropdownOpen, setAcDropdownOpen] = useState(false);
  const [uploadingImageKey, setUploadingImageKey] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.replace('Login', { redirectTo: 'AddSae' });
    }
  }, [isAuthenticated, navigation]);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    getUes()
      .then((data: UeItem[]) => setUes(data.filter((ue) => ue?.idUe != null && !!ue?.nom)))
      .catch(() => console.error('Erreur chargement UE'));

    getAcs()
      .then((data) => setAcs(data.filter((ac: AcItem) => !!ac?.nom)))
      .catch(() => console.error('Erreur chargement AC'));
  }, [isAuthenticated]);

  const toggleUe = (id: number) => {
    if (selectedUeIds.includes(id)) {
      setSelectedUeIds(selectedUeIds.filter((x) => x !== id));
    } else {
      setSelectedUeIds([...selectedUeIds, id]);
    }
  };

  const toggleAc = (nom: string) => {
    if (selectedAcNames.includes(nom)) {
      setSelectedAcNames(selectedAcNames.filter((value) => value !== nom));
    } else {
      setSelectedAcNames([...selectedAcNames, nom]);
    }
  };

  const selectAnnee = (value: string) => {
    setAnnee(value);

    const allowedSemestres =
      ANNEE_OPTIONS.find((option) => option.value === value)?.semestres || [];

    if (!allowedSemestres.includes(semestre)) {
      setSemestre(allowedSemestres[0] || '3');
    }
  };

  const selectSemestre = (value: string) => {
    setSemestre(value);
    setAnnee(value === '5' ? '3' : '2');
  };

  const toggleDomaine = (value: string) => {
    setDomaines((current) => {
      if (current.includes(value)) {
        setDomainesProfesseurs((previous) => {
          const next = { ...previous };
          delete next[value];
          return next;
        });

        return current.filter((item) => item !== value);
      }

      setDomainesProfesseurs((previous) => ({
        ...previous,
        [value]: previous[value] || '',
      }));

      return [...current, value];
    });
  };

  const updateDomaineProfesseur = (domaine: string, professeur: string) => {
    setDomainesProfesseurs((current) => ({
      ...current,
      [domaine]: professeur,
    }));
  };

  const updateGroupeField = (
    groupIndex: number,
    field: string,
    value: string
  ) => {
    setGroupes((current) =>
      current.map((groupe, index) =>
        index === groupIndex ? { ...groupe, [field]: value } : groupe
      )
    );
  };

  const addGroupe = () => {
    setGroupes((current) => [...current, creerGroupeVide()]);
  };

  const removeGroupe = (groupIndex: number) => {
    setGroupes((current) => {
      if (current.length === 1) {
        return [creerGroupeVide()];
      }

      return current.filter((_, index) => index !== groupIndex);
    });
  };

  const updateGalleryItem = (
    groupIndex: number,
    galleryIndex: number,
    field: string,
    value: string
  ) => {
    setGroupes((current) =>
      current.map((groupe, index) => {
        if (index !== groupIndex) {
          return groupe;
        }

        return {
          ...groupe,
          galleryItems: groupe.galleryItems.map((item, itemIndex) =>
            itemIndex === galleryIndex ? { ...item, [field]: value } : item
          ),
        };
      })
    );
  };

  const addGalleryItem = (groupIndex: number) => {
    setGroupes((current) =>
      current.map((groupe, index) =>
        index === groupIndex
          ? { ...groupe, galleryItems: [...groupe.galleryItems, creerGalerieVide()] }
          : groupe
      )
    );
  };

  const removeGalleryItem = (groupIndex: number, galleryIndex: number) => {
    setGroupes((current) =>
      current.map((groupe, index) => {
        if (index !== groupIndex) {
          return groupe;
        }

        if (groupe.galleryItems.length === 1) {
          return { ...groupe, galleryItems: [creerGalerieVide()] };
        }

        return {
          ...groupe,
          galleryItems: groupe.galleryItems.filter((_, itemIndex) => itemIndex !== galleryIndex),
        };
      })
    );
  };

  const pickGalleryImage = async (groupIndex: number, galleryIndex: number) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Erreur', 'Autorise l acces aux photos pour choisir une image.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: false,
      quality: 0.8,
    });

    if (result.canceled || !result.assets?.length) {
      return;
    }

    const asset = result.assets[0];
    const imageKey = `${groupIndex}-${galleryIndex}`;
    const fileName = asset.fileName || `photo-${Date.now()}.jpg`;
    const mimeType = asset.mimeType || 'image/jpeg';
    const webFile = Platform.OS === 'web' ? asset.file : undefined;

    try {
      setUploadingImageKey(imageKey);
      const response = await uploadImage({
        fileUri: asset.uri,
        fileName,
        mimeType,
        webFile,
      });
      updateGalleryItem(groupIndex, galleryIndex, 'lien', response.url);
    } catch (error: any) {
      console.error(error);
      const message =
        typeof error?.response?.data === 'string'
          ? error.response.data
          : "Impossible d'envoyer la photo.";
      Alert.alert('Erreur', message);
    } finally {
      setUploadingImageKey(null);
    }
  };

  const renderInformations = () => (
    <>
      <Text style={styles.label}>Nom SAE *</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
        placeholder="Ex: SAE 301"
        placeholderTextColor={COLORS.gray}
      />

      <Text style={styles.label}>Contexte</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        value={contexte}
        onChangeText={setContexte}
        multiline
        placeholder="Description du projet"
        placeholderTextColor={COLORS.gray}
      />

      <View style={styles.row}>
        <View style={styles.halfLeft}>
          <Text style={styles.label}>Année *</Text>
          <View style={styles.tagGroup}>
            {ANNEE_OPTIONS.map((option) => {
              const isSelected = annee === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  style={[styles.tagButton, isSelected && styles.tagButtonActive]}
                  onPress={() => selectAnnee(option.value)}
                >
                  <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.halfRight}>
          <Text style={styles.label}>Semestre *</Text>
          <View style={styles.tagGroup}>
            {SEMESTRE_OPTIONS.map((value) => {
              const isSelected = semestre === value;

              return (
                <TouchableOpacity
                  key={value}
                  style={[styles.tagButton, isSelected && styles.tagButtonActive]}
                  onPress={() => selectSemestre(value)}
                >
                  <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>
                    {`S${value}`}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      <Text style={styles.label}>Référent</Text>
      <TextInput
        style={styles.input}
        value={referent}
        onChangeText={setReferent}
        placeholder="Nom du referent"
        placeholderTextColor={COLORS.gray}
      />

      <View style={styles.row}>
        <View style={styles.halfLeft}>
          <Text style={styles.label}>Date début</Text>
          <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPickerDebut(true)}>
            <Text style={[styles.dateBtnText, !dateDebut && { color: COLORS.gray }]}>
              {dateDebut ? formatDate(dateDebut) : 'Choisir'}
            </Text>
          </TouchableOpacity>
          {showPickerDebut && (
            <DateTimePicker
              value={dateDebut || new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event: any, date?: Date) => {
                setShowPickerDebut(Platform.OS === 'ios');
                if (date) {
                  setDateDebut(date);
                }
              }}
            />
          )}
        </View>

        <View style={styles.halfRight}>
          <Text style={styles.label}>Date fin</Text>
          <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPickerFin(true)}>
            <Text style={[styles.dateBtnText, !dateFin && { color: COLORS.gray }]}>
              {dateFin ? formatDate(dateFin) : 'Choisir'}
            </Text>
          </TouchableOpacity>
          {showPickerFin && (
            <DateTimePicker
              value={dateFin || new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event: any, date?: Date) => {
                setShowPickerFin(Platform.OS === 'ios');
                if (date) {
                  setDateFin(date);
                }
              }}
            />
          )}
        </View>
      </View>
    </>
  );

  const renderDomaines = () => (
    <>
      <Text style={styles.label}>Domaines *</Text>
      <View style={styles.tagGroup}>
        {DOMAINE_OPTIONS.map((value) => {
          const isSelected = domaines.includes(value);

          return (
            <TouchableOpacity
              key={value}
              style={[styles.tagButton, isSelected && styles.tagButtonActive]}
              onPress={() => toggleDomaine(value)}
            >
              <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>{value}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {domaines.length > 0 && (
        <View style={styles.domainesDetailsWrap}>
          {domaines.map((domaine) => (
            <View key={domaine} style={styles.domaineProfCard}>
              <Text style={styles.domaineProfTitle}>{domaine}</Text>
              <TextInput
                style={styles.input}
                value={domainesProfesseurs[domaine] || ''}
                onChangeText={(value) => updateDomaineProfesseur(domaine, value)}
                placeholder="Prof associe"
                placeholderTextColor={COLORS.gray}
              />
            </View>
          ))}
        </View>
      )}
    </>
  );

  const renderReferentiels = () => (
    <>
      {ues.length > 0 && (
        <View style={{ marginTop: 4 }}>
          <Text style={styles.label}>UE associées</Text>
          <TouchableOpacity style={styles.dropdownBtn} onPress={() => setDropdownOpen(!dropdownOpen)}>
            <Text style={styles.dropdownBtnText}>
              {selectedUeIds.length > 0
                ? `${selectedUeIds.length} UE selectionnee(s)`
                : 'Selectionner des UE'}
            </Text>
            <Text style={styles.dropdownArrow}>{dropdownOpen ? 'v' : '>'}</Text>
          </TouchableOpacity>

          {dropdownOpen && (
            <View style={styles.dropdownList}>
              {ues.map((ue) => {
                const isSelected = selectedUeIds.includes(ue.idUe);

                return (
                  <TouchableOpacity
                    key={ue.idUe}
                    style={styles.dropdownItem}
                    onPress={() => toggleUe(ue.idUe)}
                  >
                    <View style={[styles.checkbox, isSelected && styles.checkboxChecked]}>
                      {isSelected && <Text style={styles.checkmark}>{'\u2713'}</Text>}
                    </View>
                    <Text style={styles.dropdownItemText}>{ue.nom}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      )}

      {acs.length > 0 && (
        <View style={{ marginTop: 4 }}>
          <Text style={styles.label}>AC associées</Text>
          <TouchableOpacity style={styles.dropdownBtn} onPress={() => setAcDropdownOpen(!acDropdownOpen)}>
            <Text style={styles.dropdownBtnText}>
              {selectedAcNames.length > 0
                ? `${selectedAcNames.length} AC selectionnee(s)`
                : 'Selectionner des AC'}
            </Text>
            <Text style={styles.dropdownArrow}>{acDropdownOpen ? 'v' : '>'}</Text>
          </TouchableOpacity>

          {acDropdownOpen && (
            <View style={styles.dropdownList}>
              {acs.map((ac) => {
                const isSelected = selectedAcNames.includes(ac.nom);

                return (
                  <TouchableOpacity
                    key={ac.idAc ?? ac.nom}
                    style={styles.dropdownItem}
                    onPress={() => toggleAc(ac.nom)}
                  >
                    <View style={[styles.checkbox, isSelected && styles.checkboxChecked]}>
                      {isSelected && <Text style={styles.checkmark}>{'\u2713'}</Text>}
                    </View>
                    <Text style={styles.dropdownItemText}>{ac.nom}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      )}
    </>
  );

  const renderGroupes = () => (
    <>
      <View style={styles.sectionDivider} />

      <View style={styles.groupTopRow}>
        <View style={styles.groupTopText}>
          <Text style={styles.sectionTitle}>Groupes</Text>
          <Text style={styles.sectionHint}>Ajoute autant de groupes que tu veux pour cette SAE.</Text>
        </View>

        <View style={styles.groupCountBadge}>
          <Text style={styles.groupCountText}>{groupes.length}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.secondaryBtn} onPress={addGroupe}>
        <Text style={styles.secondaryBtnText}>Ajouter un groupe</Text>
      </TouchableOpacity>

      {groupes.map((groupe, groupIndex) => (
        <View key={groupIndex} style={styles.groupCard}>
          <View style={styles.groupHeader}>
            <Text style={styles.groupTitle}>Groupe {groupIndex + 1}</Text>
            {groupes.length > 1 ? (
              <TouchableOpacity style={styles.removeBtn} onPress={() => removeGroupe(groupIndex)}>
                <Text style={styles.removeBtnText}>Retirer</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <View style={styles.row}>
            <View style={styles.halfLeft}>
              <Text style={styles.label}>Nom du chef de groupe</Text>
              <TextInput
                style={styles.input}
                value={groupe.nomAuteur}
                onChangeText={(value) => updateGroupeField(groupIndex, 'nomAuteur', value)}
                placeholder="Ex: Dupont"
                placeholderTextColor={COLORS.gray}
              />
            </View>
            <View style={styles.halfRight}>
              <Text style={styles.label}>Prenom du chef de groupe</Text>
              <TextInput
                style={styles.input}
                value={groupe.prenomAuteur}
                onChangeText={(value) => updateGroupeField(groupIndex, 'prenomAuteur', value)}
                placeholder="Ex: Alice"
                placeholderTextColor={COLORS.gray}
              />
            </View>
          </View>

          <Text style={styles.label}>Membres du groupe</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={groupe.membres}
            onChangeText={(value) => updateGroupeField(groupIndex, 'membres', value)}
            multiline
            placeholder="Ex: Alice Dupont, Hugo Martin, Lea Bernard"
            placeholderTextColor={COLORS.gray}
          />

          <Text style={styles.label}>Note du groupe</Text>
          <TextInput
            style={styles.input}
            value={groupe.noteGroupe}
            onChangeText={(value) => updateGroupeField(groupIndex, 'noteGroupe', value)}
            keyboardType="numeric"
            placeholder="Ex: 16"
            placeholderTextColor={COLORS.gray}
          />

          <Text style={styles.label}>Lien du site</Text>
          <TextInput
            style={styles.input}
            value={groupe.lienSite}
            onChangeText={(value) => updateGroupeField(groupIndex, 'lienSite', value)}
            placeholder="https://..."
            placeholderTextColor={COLORS.gray}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Lien du code</Text>
          <TextInput
            style={styles.input}
            value={groupe.lienCode}
            onChangeText={(value) => updateGroupeField(groupIndex, 'lienCode', value)}
            placeholder="https://github.com/..."
            placeholderTextColor={COLORS.gray}
            autoCapitalize="none"
          />

          <View style={styles.galleryHeader}>
            <Text style={styles.groupSubTitle}>Galerie photo</Text>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => addGalleryItem(groupIndex)}>
              <Text style={styles.secondaryBtnText}>Ajouter une image</Text>
            </TouchableOpacity>
          </View>

          {groupe.galleryItems.map((item, galleryIndex) => (
            <View key={`${groupIndex}-${galleryIndex}`} style={styles.galleryCard}>
              <View style={styles.galleryCardHeader}>
                <Text style={styles.galleryCardTitle}>Image {galleryIndex + 1}</Text>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeGalleryItem(groupIndex, galleryIndex)}
                >
                  <Text style={styles.removeBtnText}>Retirer</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Photo</Text>
              <TouchableOpacity
                style={[
                  styles.secondaryBtn,
                  styles.photoButton,
                  uploadingImageKey === `${groupIndex}-${galleryIndex}` && styles.photoButtonDisabled,
                ]}
                onPress={() => pickGalleryImage(groupIndex, galleryIndex)}
                disabled={uploadingImageKey === `${groupIndex}-${galleryIndex}`}
              >
                {uploadingImageKey === `${groupIndex}-${galleryIndex}` ? (
                  <ActivityIndicator size="small" color={COLORS.black} />
                ) : (
                  <Text style={styles.secondaryBtnText}>
                    {item.lien ? 'Changer la photo' : 'Choisir une photo'}
                  </Text>
                )}
              </TouchableOpacity>

              {item.lien ? (
                <Image source={{ uri: item.lien }} style={styles.galleryPreview} resizeMode="cover" />
              ) : (
                <Text style={styles.galleryEmptyText}>Aucune photo choisie</Text>
              )}

              <Text style={styles.label}>Description</Text>
              <TextInput
                style={styles.input}
                value={item.description}
                onChangeText={(value) => updateGalleryItem(groupIndex, galleryIndex, 'description', value)}
                placeholder="Capture d'ecran, maquette, interface..."
                placeholderTextColor={COLORS.gray}
              />
            </View>
          ))}
        </View>
      ))}
    </>
  );

  const handleSubmit = async () => {
    if (submittingRef.current) {
      return;
    }

    if (uploadingImageKey) {
      Alert.alert('Erreur', "Attends la fin de l'envoi de la photo.");
      return;
    }

    if (!nom.trim()) {
      Alert.alert('Erreur', 'Le nom est obligatoire.');
      return;
    }

    const anneeNum = parseInt(annee, 10);
    const semestreNum = parseInt(semestre, 10);

    if (Number.isNaN(anneeNum) || (anneeNum !== 2 && anneeNum !== 3)) {
      Alert.alert('Erreur', 'Annee invalide (2 ou 3).');
      return;
    }

    if (Number.isNaN(semestreNum) || ![3, 4, 5].includes(semestreNum)) {
      Alert.alert('Erreur', 'Semestre invalide (S3, S4 ou S5).');
      return;
    }

    if (domaines.length === 0) {
      Alert.alert('Erreur', 'Selectionne au moins un domaine.');
      return;
    }

    if (dateDebut && dateFin && dateFin < dateDebut) {
      Alert.alert('Erreur', 'La date de fin doit etre apres la date de debut.');
      return;
    }

    const saeGroupes = [];

    for (let index = 0; index < groupes.length; index += 1) {
      const groupe = groupes[index];

      if (!groupeAUnContenu(groupe)) {
        continue;
      }

      const noteGroupeNum = parseOptionalInt(groupe.noteGroupe);

      if (groupe.noteGroupe.trim() && noteGroupeNum === null) {
        Alert.alert('Erreur', `La note du groupe ${index + 1} doit etre un nombre.`);
        return;
      }

      if (noteGroupeNum !== null && (noteGroupeNum < 0 || noteGroupeNum > 20)) {
        Alert.alert('Erreur', `La note du groupe ${index + 1} doit etre comprise entre 0 et 20.`);
        return;
      }

      if (
        !groupe.nomAuteur.trim() &&
        !groupe.prenomAuteur.trim() &&
        !groupe.membres.trim()
      ) {
        Alert.alert(
          'Erreur',
          `Renseigne au moins un chef de groupe ou les membres du groupe ${index + 1}.`
        );
        return;
      }

      const galeries = groupe.galleryItems
        .filter((item) => item.lien.trim())
        .map((item) => ({
          lien: item.lien.trim(),
          description: item.description.trim() || null,
        }));

      saeGroupes.push({
        groupe: {
          numeroGroupe: index + 1,
          nom: groupe.nomAuteur.trim() || null,
          prenom: groupe.prenomAuteur.trim() || null,
          membres: groupe.membres.trim() || null,
          note: noteGroupeNum,
        },
        lienSite: groupe.lienSite.trim() || null,
        lienCode: groupe.lienCode.trim() || null,
        galeries,
      });
    }

    if (saeGroupes.length === 0) {
      Alert.alert('Erreur', 'Ajoute au moins un groupe avec un chef.');
      return;
    }

    const payload = {
      nom: nom.trim(),
      contexte: contexte.trim(),
      semestre: semestreNum,
      annee: anneeNum,
      referent: referent.trim(),
      dateDebut: dateDebut ? formatDate(dateDebut) : null,
      dateFin: dateFin ? formatDate(dateFin) : null,
      domaine: buildDomaineValue(domaines, domainesProfesseurs),
      ues: selectedUeIds.map((id) => ({ idUe: id })),
      apprentissagesCritiques: selectedAcNames.map((acNom) => ({ nom: acNom })),
      saeGroupes,
    };

    try {
      submittingRef.current = true;
      setSubmitting(true);
      await addSae(payload);
      Alert.alert('Succes', `${payload.nom} a bien ete ajoutee.`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e: any) {
      console.error(e);
      const message =
        typeof e?.response?.data === 'string'
          ? e.response.data
          : "Impossible d'ajouter la SAE.";
      Alert.alert('Erreur', message);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.shapeTopRight} />
      <View style={styles.shapeBottomLeft} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>{'<'}</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Ajouter une SAE</Text>
          <Text style={styles.headerSub}>Les champs avec * sont obligatoires</Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content}>
        <View style={styles.formCard}>
          {renderInformations()}
          {renderDomaines()}
          {renderReferentiels()}
          {renderGroupes()}
        </View>

        <TouchableOpacity
          style={[
            styles.submitBtn,
            (!nom.trim() || domaines.length === 0 || !!uploadingImageKey) && { opacity: 0.4 },
          ]}
          onPress={handleSubmit}
          disabled={!nom.trim() || domaines.length === 0 || submitting || !!uploadingImageKey}
        >
          {submitting ? (
            <ActivityIndicator size="small" color={COLORS.lightGray} />
          ) : (
            <Text style={styles.submitText}>Enregistrer</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddSaeScreen;