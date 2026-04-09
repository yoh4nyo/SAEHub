// Affiche la liste des SAE avec la recherche et le filtre par annee.
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { getSaes, getSaesByAnnee } from '../../api/saeApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../theme/colors';
import styles from './SaeListScreen.styles';

// Ecran de consultation avec recherche et filtres simples pour le TP.
const SaeListScreen = ({ navigation }: any) => {
  const [saes, setSaes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const chargerSaes = async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError('');

    try {
      let data = [];
      if (filter === 'ALL') {
        data = await getSaes();
      } else if (filter === 'MMI2') {
        data = await getSaesByAnnee(2);
      } else if (filter === 'MMI3') {
        data = await getSaesByAnnee(3);
      }

      setSaes(data);
    } catch (e) {
      console.error(e);
      setError('Impossible de charger les SAE');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    chargerSaes();
  }, [filter]);

  const saeFiltrees = () => {
    if (!search.trim()) 
      return saes;
    const q = search.toLowerCase();
    return saes.filter(
      (s) =>
        s.nom.toLowerCase().includes(q) ||
        (s.referent || '').toLowerCase().includes(q)
    );
  };

  const formatContexte = (contexte?: string) => {
    if (!contexte?.trim()) {
      return 'Contexte non renseigne';
    }

    const texte = contexte.trim();
    if (texte.length <= 110) {
      return texte;
    }

    return `${texte.slice(0, 107)}...`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.shapeTopRight} />
      <View style={styles.shapeBottomLeft} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>{'<'}</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Liste des SAE</Text>
          <Text style={styles.headerSub}>{saeFiltrees().length} resultat(s)</Text>
        </View>
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterBtn, filter === 'ALL' && styles.filterBtnActive]}
          onPress={() => setFilter('ALL')}
        >
          <Text style={[styles.filterText, filter === 'ALL' && styles.filterTextActive]}>Tous</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === 'MMI2' && styles.filterBtnActive]}
          onPress={() => setFilter('MMI2')}
        >
          <Text style={[styles.filterText, filter === 'MMI2' && styles.filterTextActive]}>MMI 2</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === 'MMI3' && styles.filterBtnActive]}
          onPress={() => setFilter('MMI3')}
        >
          <Text style={[styles.filterText, filter === 'MMI3' && styles.filterTextActive]}>MMI 3</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher..."
          placeholderTextColor={COLORS.gray}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.gray} style={styles.loadingIndicator} />
      ) : (
        <FlatList
          data={saeFiltrees()}
          keyExtractor={(item) => item.idSae.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => chargerSaes(true)} />}
          ListEmptyComponent={<Text style={styles.emptyText}>Aucune SAE trouvee.</Text>}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('SaeDetail', { sae: item })}
            >
              <View style={styles.cardTop}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>MMI{item.annee}</Text>
                </View>
                <Text style={styles.semTag}>S{item.semestre}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.nom}</Text>
              <Text style={styles.cardRef}>{item.referent || 'Referent non renseigne'}</Text>
              <Text style={styles.cardDomain}>{formatContexte(item.contexte)}</Text>
              <View style={styles.cardBottom}>
                <Text style={styles.voirDetail}>Voir le detail</Text>
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

export default SaeListScreen;