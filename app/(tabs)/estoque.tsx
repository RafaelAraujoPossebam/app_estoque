import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Text, Card, Avatar, IconButton, Menu, FAB, Portal, Modal, TextInput, Button } from 'react-native-paper';

// Dados iniciais de exemplo
const dadosIniciais = [
  { id: '1', nome: 'Loja Matriz', empresa: 'Confecções Silva', local: 'São Paulo - SP' },
  { id: '2', nome: 'Depósito Central', empresa: 'Silva Logística', local: 'Guarulhos - SP' },
];

export default function GestaoEstoques() {
  const [estoques, setEstoques] = useState(dadosIniciais);
  const [visibleMenu, setVisibleMenu] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  
  // Estados para o formulário (Novo/Edição)
  const [editId, setEditId] = useState<string | null>(null);
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');

  // Funções de Gerenciamento
  const abrirModal = (item?: typeof dadosIniciais[0]) => {
    if (item) {
      setEditId(item.id);
      setNome(item.nome);
      setEmpresa(item.empresa);
    } else {
      setEditId(null);
      setNome('');
      setEmpresa('');
    }
    setModalVisible(true);
  };

  const salvarEstoque = () => {
    if (editId) {
      setEstoques(estoques.map(e => e.id === editId ? { ...e, nome, empresa } : e));
    } else {
      const novo = { id: Math.random().toString(), nome, empresa, local: 'Nova Unidade' };
      setEstoques([...estoques, novo]);
    }
    setModalVisible(false);
  };

  const confirmarExclusao = (id: string) => {
    Alert.alert("Excluir Estoque", "Tem certeza que deseja remover esta unidade?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Excluir", onPress: () => setEstoques(estoques.filter(e => e.id !== id)), style: "destructive" }
    ]);
    setVisibleMenu(null);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text variant="titleLarge" style={styles.headerTitle}>Minhas Unidades</Text>
        {estoques.map((item) => (
          <Card key={item.id} style={styles.card} mode="elevated">
            <Card.Title
              title={item.nome}
              titleStyle={styles.cardTitle}
              subtitle={item.empresa}
              left={(props) => (
                <Avatar.Icon 
                  {...props} 
                  icon="warehouse" 
                  backgroundColor="#6f12f1" 
                  color="#FFFFFF" // <-- Isso deixa o ícone branco
                />
              )}
              right={(props) => (
                <Menu
                  visible={visibleMenu === item.id}
                  onDismiss={() => setVisibleMenu(null)}
                  anchor={<IconButton {...props} icon="dots-vertical" onPress={() => setVisibleMenu(item.id)} />}
                >
                  <Menu.Item 
                    onPress={() => { setVisibleMenu(null); abrirModal(item); }} 
                    title="Editar" 
                    leadingIcon="pencil" 
                  />
                  <Menu.Item 
                    onPress={() => confirmarExclusao(item.id)} 
                    title="Excluir" 
                    leadingIcon="delete" 
                    titleStyle={{ color: 'red' }} 
                  />
                </Menu>
              )}
            />
          </Card>
        ))}
      </ScrollView>

      {/* Modal para Cadastro/Edição */}
      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text variant="headlineSmall" style={styles.modalTitle}>
            {editId ? 'Editar Estoque' : 'Novo Estoque'}
          </Text>
          <TextInput 
            label="Nome da Unidade" 
            value={nome} 
            onChangeText={setNome} 
            mode="outlined" 
            // Força o fundo a ser branco (ou a cor do seu card)
            style={[styles.input, { backgroundColor: '#FFFFFF' }]} 
            outlineColor="#e0e0e0"       // Cor da borda quando não focado
            activeOutlineColor="#6200ee" // Cor da borda quando você clica
          />
          <TextInput 
          label="Empresa Responsável" 
          value={empresa} 
          onChangeText={setEmpresa} 
          mode="outlined" 
          style={[styles.input, { backgroundColor: '#FFFFFF' }]}
          outlineColor="#e0e0e0"
          activeOutlineColor="#6200ee"
        />
          <Button mode="contained" onPress={salvarEstoque} style={styles.button}>
              Confirmar
          </Button>
        </Modal>
      </Portal>

      <FAB
        icon="plus"
        label="Cadastrar Unidade"
        style={styles.fab}
        onPress={() => abrirModal()}
        // Esta propriedade define a cor do ícone e do texto ao mesmo tempo
        color="#FFFFFF" 
        // Caso queira garantir um estilo específico para o texto (como negrito)
        labelStyle={{ color: '#FFFFFF', fontWeight: 'bold' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  headerTitle: { marginBottom: 20, fontWeight: 'bold', color: '#333' },
  card: { marginBottom: 12, backgroundColor: '#FFFFFF', borderRadius: 8 },
  cardTitle: { fontWeight: 'bold' },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 10, backgroundColor: '#6200ee', color:'#FFFFFF' },
  modal: { backgroundColor: 'white', padding: 25, margin: 20, borderRadius: 12 },
  modalTitle: { marginBottom: 20, fontWeight: 'bold' },
  input: { marginBottom: 15 },
  button: { marginTop: 10, color:'#FFFFFF', backgroundColor: '#6200ee' }
});