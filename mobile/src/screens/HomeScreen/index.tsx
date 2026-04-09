// Affiche l'accueil et les actions principales apres connexion.
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import styles from './HomeScreen.styles';

// Ecran d'accueil avec les trois entrees principales du TP.
const HomeScreen = ({ navigation }: any) => {
  const { isAuthenticated } = useAuth();

  const handleAddPress = () => {
    if (isAuthenticated) {
      navigation.navigate('AddSae');
      return;
    }

    navigation.navigate('Login', { redirectTo: 'AddSae' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.shapeTop} />
      <View style={styles.shapeCenter} />
      <View style={styles.shapeBottom} />

      <View style={styles.content}>
        <View style={styles.heroCard}>
          <Text style={styles.kicker}>MMI Meaux</Text>
          <Text style={styles.title}>SAEHub</Text>
          <Text style={styles.subtitle}>Consulter et ajouter les SAE de MMI2 et MMI3</Text>
        </View>

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => navigation.navigate('SaeList')}
        >
          <Text style={styles.btnPrimaryText}>Consulter les SAE</Text>
          <Text style={styles.btnPrimaryHint}>Voir la liste complete</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnSecondary}
          onPress={handleAddPress}
        >
          <Text style={styles.btnSecondaryText}>
            {isAuthenticated ? 'Ajouter une SAE' : 'Se connecter pour ajouter'}
          </Text>
          <Text style={styles.btnSecondaryHint}>
            {isAuthenticated ? 'Creer une nouvelle entree' : 'Acces reserve a un utilisateur connecte'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnTertiary}
          onPress={() => navigation.navigate('Classement')}
        >
          <Text style={styles.btnTertiaryText}>Voir le classement</Text>
          <Text style={styles.btnTertiaryHint}>Classer les SAE par note</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Yohan S et Alexandre L - TP Developpement Mobile</Text>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;