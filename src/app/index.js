import { StyleSheet, Text, View } from 'react-native';

export default function Inicio() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>WebView segura</Text>
      <Text style={styles.texto}>Abra o menu lateral e escolha uma das páginas.</Text>
      <Text style={styles.texto}>
        Cada página só navega dentro do próprio domínio. Link para outro site abre no navegador do celular.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  texto: { fontSize: 16, marginBottom: 8 },
});
