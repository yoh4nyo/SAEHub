// Affiche le classement des SAE a partir des notes recuperees sur l'API.
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSaes, getSaeNoteStats } from '../../api/saeApi';
import { COLORS } from '../../theme/colors';
import styles from './ClassementScreen.styles';

// Classement des SAE selon la meilleure note remontee par les groupes.
type SaeRanked = {
  idSae: number;
  nom: string;
  annee: number;
  semestre: number;
  referent?: string;
  minNote: number | null;
  maxNote: number | null;
  bestNote: number;
};

const ClassementScreen = ({ navigation }: any) => {
  const [ranking, setRanking] = useState<SaeRanked[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadRanking = async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError('');

    try {
      const saes = await getSaes();
      const saesWithStats = await Promise.all(
        saes.map(async (sae: any) => {
          const stats = await getSaeNoteStats(sae.idSae).catch(() => ({
            minNote: null,
            maxNote: null,
          }));

          const bestNote = typeof stats?.maxNote === 'number' ? stats.maxNote : -1;

          return {
            ...sae,
            minNote: stats?.minNote ?? null,
            maxNote: stats?.maxNote ?? null,
            bestNote,
          } as SaeRanked;
        })
      );

      saesWithStats.sort((a, b) => {
        if (b.bestNote !== a.bestNote) {
          return b.bestNote - a.bestNote;
        }
        return a.nom.localeCompare(b.nom);
      });

      setRanking(saesWithStats);
    } catch (e) {
      console.error(e);
      setError('Impossible de charger le classement.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadRanking();
  }, []);

  const rankBadgeStyle = (index: number) => {
    if (index === 0) return styles.rankGold;
    if (index === 1) return styles.rankSilver;
    if (index === 2) return styles.rankBronze;
    return styles.rankClassic;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.shapeTop} />
      <View style={styles.shapeBottom} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>{'<'}</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Classement SAE</Text>
          <Text style={styles.headerSub}>Calcul provisoire du classement</Text>
        </View>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.black} style={styles.loadingIndicator} />
      ) : (
        <FlatList
          data={ranking}
          keyExtractor={(item) => item.idSae.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadRanking(true)} />}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.infoBox}>
              <View style={styles.infoIconWrap}>
                <Text style={styles.infoIcon}>i</Text>
              </View>
              <Text style={styles.infoText}>
                Normalement, le classement devrait utiliser le taux de réussite de chaque SAE.
                Comme cette donnée est encore peu renseignée dans le projet, l'écran se base
                pour l'instant sur la meilleure note de groupe disponible.
              </Text>
            </View>
          }
          ListEmptyComponent={<Text style={styles.emptyText}>Aucune SAE trouvee.</Text>}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('SaeDetail', { sae: item })}
            >
              <View style={styles.rowTop}>
                <View style={[styles.rankBadge, rankBadgeStyle(index)]}>
                  <Text style={styles.rankText}>#{index + 1}</Text>
                </View>
                <Text style={styles.yearTag}>MMI{item.annee} - S{item.semestre}</Text>
              </View>

              <Text style={styles.name}>{item.nom}</Text>
              <Text style={styles.referent}>{item.referent || 'Referent non renseigne'}</Text>

              <View style={styles.notesRow}>
                <View style={styles.notePill}>
                  <Text style={styles.noteLabel}>Min</Text>
                  <Text style={styles.noteValue}>
                    {item.minNote !== null ? item.minNote : '-'}
                  </Text>
                </View>
                <View style={styles.notePillStrong}>
                  <Text style={styles.noteLabelStrong}>Max</Text>
                  <Text style={styles.noteValueStrong}>
                    {item.maxNote !== null ? item.maxNote : '-'}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default ClassementScreen;