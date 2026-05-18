import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>NEXO</Text>

      <Text style={styles.subtitle}>
        Conecta tu mundo. Organiza tu futuro.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#A78BFA',
    letterSpacing: 3,
  },

  subtitle: {
    marginTop: 15,
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
});