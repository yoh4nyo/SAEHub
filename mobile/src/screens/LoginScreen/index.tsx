// Gere l'ecran de connexion de l'administrateur.
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import styles from './LoginScreen.styles';

const LoginScreen = ({ navigation, route }: any) => {
  const { loginUser } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = route?.params?.redirectTo;

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      Alert.alert('Erreur', 'Renseigne un identifiant et un mot de passe.');
      return;
    }

    try {
      setSubmitting(true);
      await loginUser(username, password);

      if (redirectTo === 'AddSae') {
        navigation.replace('AddSae');
        return;
      }

      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Connexion impossible', 'Identifiants invalides.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.shapeTop} />
      <View style={styles.shapeBottom} />

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.kicker}>Connexion</Text>
          <Text style={styles.title}>Acces a l'ajout</Text>
          <Text style={styles.subtitle}>
            Connecte-toi pour acceder au formulaire d'ajout des SAE.
          </Text>
          <Text style={styles.demoHint}>Compte demo : admin / 1234</Text>

          <Text style={styles.label}>Identifiant</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            placeholder="Identifiant"
            placeholderTextColor={COLORS.gray}
          />

          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Mot de passe"
            placeholderTextColor={COLORS.gray}
          />

          <TouchableOpacity
            style={[styles.primaryButton, (!username.trim() || !password || submitting) && styles.disabled]}
            onPress={handleLogin}
            disabled={!username.trim() || !password || submitting}
          >
            {submitting ? (
              <ActivityIndicator color={COLORS.lightGray} />
            ) : (
              <Text style={styles.primaryButtonText}>Se connecter</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.goBack()}>
            <Text style={styles.secondaryButtonText}>Retour</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;