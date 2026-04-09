// Affiche toutes les informations detaillees d'une SAE.
import { View, Text, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './SaeDetailScreen.styles';

// Ecran de detail d'une SAE avec ses informations principales et sa galerie.
const SaeDetailScreen = ({ route, navigation }: any) => {
  const { sae } = route.params;

  const allImages = sae.saeGroupes 
    ? sae.saeGroupes.flatMap((grp: any) => grp.galeries || []) 
    : [];

  const openExternalLink = async (url?: string) => {
    if (!url) {
      return;
    }

    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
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
        <Text style={styles.headerTitle}>{sae.nom}</Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <View style={styles.smallCard}>
            <Text style={styles.smallLabel}>Année</Text>
            <Text style={styles.smallValue}>MMI {sae.annee}</Text>
          </View>
          <View style={styles.smallCard}>
            <Text style={styles.smallLabel}>Semestre</Text>
            <Text style={styles.smallValue}>S{sae.semestre}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Domaine</Text>
          <Text style={styles.text}>{sae.domaine || 'Non renseigné'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contexte & Compétences</Text>
          <Text style={styles.text}>{sae.contexte || 'Non renseigné'}</Text>
          {sae.apprentissagesCritiques?.length > 0 && (
            <Text style={[styles.text, styles.infoTextStrong]}>
              {'ACs :\n' + sae.apprentissagesCritiques.map((ac: any) => `- ${ac.nom}`).join('\n')}
            </Text>
          )}
          {sae.ues?.length > 0 && (
            <Text style={[styles.text, styles.infoTextSecondary]}>
              UEs: {sae.ues.map((ue: any) => ue.nom).join(', ')}
            </Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dates & Infos</Text>
          <Text style={styles.text}>Du {sae.dateDebut || '?'} au {sae.dateFin || '?'}</Text>
          {sae.tauxReussite ? (
            <Text style={styles.text}>Taux de réussite : {sae.tauxReussite}</Text>
          ) : null}
          <Text style={styles.text}>Référent : {sae.referent || '?'}</Text>
        </View>

        {sae.saeGroupes?.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rendus des groupes</Text>
            {sae.saeGroupes.map((saeGrp: any, index: number) => {
              const auteur = [saeGrp.groupe?.prenom, saeGrp.groupe?.nom]
                .filter(Boolean)
                .join(' ');
              const membres = saeGrp.groupe?.membres;
              const numeroGroupe = saeGrp.groupe?.numeroGroupe || index + 1;

              return (
                <View key={index} style={styles.groupCard}>
                  <Text style={styles.groupTitle}>
                    Groupe {numeroGroupe}
                  </Text>
                  <Text style={styles.groupMeta}>
                    Chef de groupe : {auteur || 'Non renseigné'}
                  </Text>
                  {membres ? (
                    <Text style={styles.groupMeta}>Membres : {membres}</Text>
                  ) : null}
                  <Text style={styles.groupMeta}>
                    Note : {saeGrp.groupe?.note ?? 'Non renseignée'}
                  </Text>

                  <View style={styles.linkRow}>
                    {saeGrp.lienSite ? (
                      <TouchableOpacity
                        style={styles.linkButton}
                        onPress={() => openExternalLink(saeGrp.lienSite)}
                      >
                        <Text style={styles.linkButtonText}>Ouvrir le site</Text>
                      </TouchableOpacity>
                    ) : null}

                    {saeGrp.lienCode ? (
                      <TouchableOpacity
                        style={styles.linkButton}
                        onPress={() => openExternalLink(saeGrp.lienCode)}
                      >
                        <Text style={styles.linkButtonText}>Voir le code</Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {allImages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Galerie des Groupes</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {allImages.map((img: any, index: number) => (
                <View key={index} style={styles.galleryItem}>
                  <Image source={{ uri: img.lien }} style={styles.galleryImage} resizeMode="cover" />
                  {img.description && <Text style={styles.galleryCaption}>{img.description}</Text>}
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SaeDetailScreen;