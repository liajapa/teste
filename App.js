import React, { useState, useRef } from "react";
import { SafeAreaView, ScrollView, View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [endereco, setEndereco] = useState("");
  const [formacao, setFormacao] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [linguas, setLinguas] = useState("");

  // Validar campos
  const validateInputs = () => {
    if (!nome || !nascimento || !endereco || !formacao || !experiencia || !linguas) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return false;
    }
    return true;
  };

  // Função simulada para exportar (adaptada para o Snack)
  const exportar = (tipo) => {
    if (!validateInputs()) return;
    
    const conteudo = `
      Nome: ${nome}
      Nascimento: ${nascimento}
      Endereço: ${endereco}
      
      Formação:
      ${formacao}
      
      Experiência:
      ${experiencia}
      
      Idiomas:
      ${linguas}
    `;
    
    Alert.alert(
      `Currículo ${tipo}`,
      `No app real, isto seria salvo como ${tipo}:\n\n${conteudo}`,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Criador de Currículo (Snack)</Text>

        <TextInput placeholder="Nome" style={styles.input} value={nome} onChangeText={setNome} />
        <TextInput placeholder="Data de Nascimento" style={styles.input} value={nascimento} onChangeText={setNascimento} />
        <TextInput placeholder="Endereço" style={styles.input} value={endereco} onChangeText={setEndereco} />
        <TextInput placeholder="Formação Acadêmica" style={styles.input} value={formacao} onChangeText={setFormacao} multiline />
        <TextInput placeholder="Experiência Profissional" style={styles.input} value={experiencia} onChangeText={setExperiencia} multiline />
        <TextInput placeholder="Idiomas" style={styles.input} value={linguas} onChangeText={setLinguas} />

        <Text style={styles.subtitle}>Prévia do Currículo</Text>
        <View style={styles.preview}>
          <Text style={styles.previewTitle}>{nome || "(Seu Nome)"}</Text>
          <Text>📅 {nascimento || "00/00/0000"}</Text>
          <Text>📍 {endereco || "Seu Endereço"}</Text>
          <Text style={styles.section}>🎓 Formação Acadêmica</Text>
          <Text>{formacao || "Sua formação aqui"}</Text>
          <Text style={styles.section}>💼 Experiência Profissional</Text>
          <Text>{experiencia || "Sua experiência aqui"}</Text>
          <Text style={styles.section}>🌎 Idiomas</Text>
          <Text>{linguas || "Idiomas que você fala"}</Text>
        </View>

        <Button title="Exportar PDF (Simulado)" onPress={() => exportar("PDF")} />
        <View style={{ height: 10 }} />
        <Button title="Exportar Imagem (Simulado)" onPress={() => exportar("Imagem")} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "stretch" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8, marginBottom: 12 },
  subtitle: { fontSize: 20, marginVertical: 12, fontWeight: "bold" },
  preview: { borderWidth: 1, borderColor: "#999", padding: 15, borderRadius: 10, marginBottom: 20 },
  previewTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  section: { fontWeight: "bold", marginTop: 8 }
});