import React, { useState, useMemo } from 'react';
import { Dimensions } from 'react-native';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  DataTable, 
  Text, 
  IconButton, 
  Searchbar, 
  Portal, 
  Modal, 
  TextInput, 
  Button,
  Menu,
  
} from 'react-native-paper';

// Tipagem para exemplo
interface ItemInventario {
  id: string;
  produtoNome: string;
  estoqueId: string; // ID da empresa/unidade
  quantidade: number;
}
// Mock de empresas/estoques
const ESTOQUES = [
  { id: '1', nome: 'Loja Centro' },
  { id: '2', nome: 'Depósito Norte' },
  { id: '3', nome: 'Showroom Principal' },
  { id: '4', nome: 'E-commerce' },
];

export default function TelaInventario() {

  const [menuVisible, setMenuVisible] = useState(false);
  // 1. Simulação de Dados
  const [estoqueSelecionado, setEstoqueSelecionado] = useState('1'); // ID do estoque escolhido
  const [inventario, setInventario] = useState<ItemInventario[]>([
    { id: '101', produtoNome: 'Camiseta Black', estoqueId: '1', quantidade: 50 },
    { id: '102', produtoNome: 'Calça Cargo', estoqueId: '1', quantidade: 12 },
    { id: '103', produtoNome: 'Camiseta Black', estoqueId: '2', quantidade: 5 }, // Outro estoque
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [itemParaAjuste, setItemParaAjuste] = useState<ItemInventario | null>(null);
  const [quantidadeAjuste, setQuantidadeAjuste] = useState('');

  // 2. Filtragem: Por estoque selecionado E por busca de texto
  const listaFiltrada = useMemo(() => {
    return inventario.filter(item => 
      item.estoqueId === estoqueSelecionado &&
      item.produtoNome.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [estoqueSelecionado, inventario, searchQuery]);

  // 3. Função para Repor/Ajustar
  const abrirAjuste = (item: ItemInventario) => {
    setItemParaAjuste(item);
    setQuantidadeAjuste('');
    setModalVisible(true);
  };

  const confirmarAjuste = () => {
    const valorNum = parseInt(quantidadeAjuste);
    if (isNaN(valorNum) || !itemParaAjuste) return;

    setInventario(prev => prev.map(item => 
      item.id === itemParaAjuste.id 
        ? { ...item, quantidade: item.quantidade + valorNum } 
        : item
    ));
    setModalVisible(false);
  };
  const [estoqueNome, setEstoqueNome] = useState("Selecione");
  const screenWidth = Dimensions.get('window').width;
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.titulo}>Controle de Inventário</Text>
        
        {/* SELETOR DE ESTOQUE (Utilizando SegmentedButtons para escolha rápida) */}
        <Text variant="labelLarge" style={styles.label}>Selecionar Unidade:</Text>
        <View style={styles.dropdownContainer}>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            contentStyle={{ width: screenWidth - 30 }}
            anchor={
                <Button 
                mode="outlined" 
                onPress={() => setMenuVisible(true)}
                icon="chevron-down"
                contentStyle={{ flexDirection: 'row-reverse' }}
                style={styles.dropdownButton}
                labelStyle={{ color: estoqueNome === "Selecione uma unidade" ? "#666" : "#000" }}
                >
                {estoqueNome}
                </Button>
            }
            >
            {ESTOQUES.map((est) => (
                <Menu.Item 
                key={est.id}
                onPress={() => {
                    setEstoqueNome(est.nome); // Apenas troca o texto
                    setMenuVisible(false);
                }} 
                title={est.nome} 
                style={{ width: screenWidth - 30 }}
                />
            ))}
            </Menu>
        </View>

        <Searchbar
          placeholder="Filtrar produtos..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.search}
          inputStyle={{ color: '#000' }}
        />
      </View>

      <DataTable style={styles.table}>
        <DataTable.Header style={styles.tableHeader}>
          <DataTable.Title textStyle={styles.headerText}>Produto</DataTable.Title>
          <DataTable.Title numeric textStyle={styles.headerText}>Qtd Atual</DataTable.Title>
          <DataTable.Title numeric textStyle={styles.headerText}>Ações</DataTable.Title>
        </DataTable.Header>

        <ScrollView>
          {listaFiltrada.map((item) => (
            <DataTable.Row key={item.id} style={styles.row}>
              <DataTable.Cell textStyle={styles.cellText}>{item.produtoNome}</DataTable.Cell>
              <DataTable.Cell numeric>
                <Text style={[styles.cellText, { fontWeight: 'bold', color: item.quantidade < 10 ? 'red' : '#333' }]}>
                  {item.quantidade}
                </Text>
              </DataTable.Cell>
              <DataTable.Cell numeric>
                <IconButton 
                  icon="plus-circle-outline" 
                  iconColor="#6200ee" 
                  size={24} 
                  onPress={() => abrirAjuste(item)} 
                />
              </DataTable.Cell>
            </DataTable.Row>
          ))}
        </ScrollView>
      </DataTable>

      {/* MODAL DE REPOSIÇÃO */}
      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text variant="titleLarge" style={styles.modalTitle}>Repor Estoque</Text>
          <Text variant="bodyMedium" style={{ marginBottom: 10, color: '#444' }}>
            Produto: <Text style={{ fontWeight: 'bold' }}>{itemParaAjuste?.produtoNome}</Text>
          </Text>
          
          <TextInput
            label="Quantidade para adicionar"
            placeholder="Ex: 10 para somar, -5 para tirar"
            value={quantidadeAjuste}
            onChangeText={setQuantidadeAjuste}
            mode="outlined"
            keyboardType="numeric"
            style={styles.input}
            outlineColor="#333"
          />

          <Button mode="contained" onPress={confirmarAjuste} style={styles.btnConfirmar}>
            Atualizar Saldo
          </Button>
          <Button onPress={() => setModalVisible(false)} textColor="red">Cancelar</Button>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { padding: 15, backgroundColor: '#fff', elevation: 2 },
  titulo: { fontWeight: 'bold', color: '#000', marginBottom: 15 },
  label: { marginBottom: 8, color: '#666' },
  selector: { marginBottom: 15 },
  search: { backgroundColor: '#f1f3f4', elevation: 0, borderRadius: 8, borderWidth: 1, borderColor: '#dcdfe6' },
  
  table: { flex: 1, backgroundColor: '#fff', marginTop: 10 },
  tableHeader: { borderBottomWidth: 2, borderColor: '#eee' },
  headerText: { color: '#000', fontWeight: 'bold' },
  row: { borderBottomWidth: 0.5, borderColor: '#f0f0f0' },
  cellText: { color: '#222' },

  modal: { backgroundColor: 'white', padding: 25, margin: 20, borderRadius: 15 },
  modalTitle: { fontWeight: 'bold', color: '#000', marginBottom: 15 },
  input: { backgroundColor: '#fff', marginBottom: 15 },
  btnConfirmar: { backgroundColor: '#6200ee', paddingVertical: 5 },

  dropdownContainer: { marginBottom: 15 },
  label: { marginBottom: 5, color: '#444' },
  dropdownButton: { 
    borderColor: '#333', 
    borderRadius: 8,
    backgroundColor: '#fff'
  },
  dropdownButtonLabel: { color: '#000', fontWeight: '600' },
});