import { useNewsViewModel } from '../viewmodel/useNewsViewModel';
import { FlatList, TextInput, View, Text, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import NewsCard from '../view/components/NewCard';
import { router } from 'expo-router';
import { useState } from 'react';

export default function Home() {
  const { news, loading, error, query, setQuery, refresh, refreshing } = useNewsViewModel();
  const [search, setSearch] = useState(query);

  const handleSearch = () => {
    setQuery(search.trim());
  };

  if (loading) return <ActivityIndicator size="large" color="#343434ff" style={styles.center} />;
  if (error) return <Text style={styles.error}>Erro: {error}</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchInput} 
          placeholder="Buscar notícias..." 
          value={search} 
          onChangeText={setSearch} 
          onSubmitEditing={handleSearch} 
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Buscar</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={news}
        renderItem={({ item }) => <NewsCard article={item} onPress={() => router.push({ pathname: '/details', params: { article: JSON.stringify(item) } })} />}
        keyExtractor={item => item.url}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma notícia encontrada.</Text>}
        refreshing={refreshing}
        onRefresh={refresh}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#658C58' },
  searchContainer: { flexDirection: 'row', marginBottom: 15 },
  searchInput: { flex: 1, borderWidth: 1, borderColor: '#ccccccff', padding: 12, borderRadius: 8, backgroundColor: '#ffffffff' },
  searchButton: { backgroundColor: '#5f74aaff', padding: 12, borderRadius: 8, marginLeft: 10, alignItems: 'center' },
  searchButtonText: { color: '#fff', fontWeight: 'bold' },
  listContent: { paddingBottom: 20 },
  separator: { height: 10 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  error: { color: 'red', textAlign: 'center', fontSize: 16, marginTop: 20 },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 20 },
});