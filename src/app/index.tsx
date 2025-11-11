import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { TouchableOpacity, StyleSheet, Text, TextInput, View } from 'react-native';  
import { useLoginViewModel } from '../viewmodel/useLoginViewModel';  

export default function Index() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { userId, loading, error, handleLogin } = useLoginViewModel();

  useEffect(() => {
    if (userId) {
      router.replace('/home');
    } else {
      setEmail('');
      setPassword('');
    }
  }, [userId, error]);

  if (loading) {
    return <Text style={styles.loading}>Carregando...</Text>;
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.loginButton} onPress={() => handleLogin(email, password)}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      {error && <Text style={styles.error}>Erro: {error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#658C58' },
  input: { borderWidth: 1, borderColor: '#ccccccff', padding: 12, marginBottom: 15, borderRadius: 8, backgroundColor: '#fff' },
  loginButton: { backgroundColor: '#4E6688', padding: 15, borderRadius: 8, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, elevation: 2 },  // Cor azul, sombra suave
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  error: { color: 'red', marginTop: 15, textAlign: 'center' },
  loading: { textAlign: 'center', marginTop: 20, fontSize: 16 },
});