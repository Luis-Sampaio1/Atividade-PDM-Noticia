import { useLocalSearchParams } from 'expo-router';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import * as Linking from 'expo-linking';
import Article from '../model/entities/Article';

export default function Details() {
  const { article } = useLocalSearchParams();
  const parsedArticle: Article = JSON.parse(article as string);

  const openFullArticle = () => {
    Linking.openURL(parsedArticle.url);
  };

  return (
    <ScrollView style={styles.container}>
      {parsedArticle.urlToImage && <Image source={{ uri: parsedArticle.urlToImage }} style={styles.image} />}
      <Text style={styles.title}>{parsedArticle.title}</Text>
      <Text style={styles.source}>{parsedArticle.source.name} - {new Date(parsedArticle.publishedAt).toLocaleDateString()}</Text>
      <Text style={styles.content}>{parsedArticle.description || parsedArticle.content || 'Conteúdo não disponível.'}</Text>
      <TouchableOpacity style={styles.button} onPress={openFullArticle}>
        <Text style={styles.buttonText}>Ler Matéria Completa</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#658C58' },
  image: { width: '100%', height: 250, borderRadius: 12, marginBottom: 15 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginVertical: 10, color: '#222' },
  source: { fontSize: 14, color: '#090909ff', textAlign: 'center', marginBottom: 15, fontStyle: 'italic' },
  content: { fontSize: 16, lineHeight: 24, color: '#080808ff', textAlign: 'justify', marginBottom: 20 },
  button: { backgroundColor: '#343434ff', padding: 15, borderRadius: 8, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, elevation: 2 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});