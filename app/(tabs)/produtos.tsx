import React, { useState, useMemo } from 'react';
import { View, StyleSheet, Dimensions, ScrollView, Alert } from 'react-native';
import { 
  DataTable, 
  Searchbar, 
  IconButton, 
  Button, 
  Portal, 
  Modal, 
  TextInput, 
  Text 
} from 'react-native-paper';

const { width: screenWidth } = Dimensions.get('window');

interface Produto {
  id: string;
  nome: string;
  preco: string;
  estoque: string;
}

export default function TelaProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([
    { id: '1', nome: 'Camiseta Oversized Black', preco: '129.90', estoque: '15' },
    { id: '2', nome: 'Calça Cargo Street', preco: '199.00', estoque: '8' },
    { id: '3', nome: 'Boné Snapback Aba Reta', preco: '89.90', estoque: '20' },
    { id: '4', nome: 'Tênis Sport Run', preco: '349.90', estoque: '10' },
    { id: '5', nome: 'Moletom Minimalist', preco: '159.00', estoque: '12' },
  ]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [modalVisible, setModalVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ nome: '', preco: '', estoque: '' });

  const produtosFiltrados = useMemo(() => {
    return produtos.filter(p => p.nome.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [produtos, searchQuery]);

  const from = page * itemsPerPage;
  const to = Math.min((page + 1) * itemsPerPage, produtosFiltrados.length);

  const salvar = () => {
    if (!form.nome || !form.preco) return Alert.alert("Atenção", "Preencha os campos obrigatórios.");
    if (editId) {
      setProdutos(prev => prev.map(p => p.id === editId ? { ...p, ...form } : p));
    } else {
      setProdutos(prev => [{ id: Date.now().toString(), ...form }, ...prev]);
    }
    setModalVisible(false);
  };

  const formatarMoeda = (valor: string) => {
    // Remove tudo que não for dígito
    const apenasNumeros = valor.replace(/\D/g, "");
    
    // Converte para centavos (ex: 1500 vira 15.00)
    const valorNumérico = (Number(apenasNumeros) / 100).toFixed(2);
    
    // Formata para o padrão brasileiro
    return valorNumérico
      .replace(".", ",")
      .replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
  };

  const excluirProduto = (id: string) => {
    Alert.alert(
      "Confirmar Exclusão", // Título
      "Tem certeza que deseja remover este produto do inventário?", // Mensagem
      [
        {
          text: "Cancelar",
          style: "cancel" // Estilo cinza (padrão)
        },
        { 
          text: "Excluir", 
          onPress: () => {
            setProdutos(prev => prev.filter(p => p.id !== id));
          },
          style: 'destructive' // Estilo vermelho (iOS)
        }
      ]
    );
  };

  const handlePrecoChange = (texto: string) => {
    const valorFormatado = formatarMoeda(texto);
    setForm({ ...form, preco: valorFormatado });
  };

  return (
    <View style={styles.container}>
      {/* PAINEL SUPERIOR FIXO */}
      <View style={styles.topPanel}>
        <View style={styles.headerRow}>
          <Text variant="headlineSmall" style={styles.titulo}>Produtos</Text>
          <Button 
            mode="contained" 
            icon="plus" 
            onPress={() => { setEditId(null); setForm({nome:'', preco:'', estoque:''}); setModalVisible(true); }}
            style={styles.btnAdicionar}
            labelStyle={{ color: '#fff', fontWeight: 'bold' }}
          >
            Novo Produto
          </Button>
        </View>

        <Searchbar
          placeholder="Pesquisar no estoque..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.textInputColor}
        />
      </View>

      {/* CABEÇALHO FIXO DA TABELA (Fora do ScrollView) */}
      <View style={styles.tableContainer}>
        <DataTable>
          <DataTable.Header style={styles.tabelaHeader}>
            <DataTable.Title textStyle={styles.headerText}>Item</DataTable.Title>
            <DataTable.Title numeric textStyle={styles.headerText}>Preço</DataTable.Title>
            <DataTable.Title numeric textStyle={styles.headerText}>Ações</DataTable.Title>
          </DataTable.Header>
        </DataTable>

        {/* CORPO DA LISTA COM SCROLL */}
        <ScrollView style={styles.flex1} showsVerticalScrollIndicator={false}>
          <DataTable>
            {produtosFiltrados.length === 0 ? (
              <View style={styles.vazioContainer}>
                <Text style={styles.vazioTexto}>Nenhum produto encontrado.</Text>
              </View>
            ) : (
              produtosFiltrados.slice(from, to).map((item) => (
                <DataTable.Row key={item.id} style={styles.linha}>
                  <DataTable.Cell textStyle={styles.celulaTexto}>{item.nome}</DataTable.Cell>
                  <DataTable.Cell numeric textStyle={styles.celulaTexto}>R$ {item.preco}</DataTable.Cell>
                  <DataTable.Cell numeric>
                    <View style={styles.acoes}>
                      <IconButton icon="pencil-outline" size={20} iconColor="#6200ee" onPress={() => { setEditId(item.id); setForm(item); setModalVisible(true); }} />
                      <IconButton 
                        icon="delete-outline" 
                        size={20} 
                        iconColor="#d32f2f" 
                        // CHAMADA DA FUNÇÃO DE EXCLUSÃO AQUI:
                        onPress={() => excluirProduto(item.id)} 
                      />
                    </View>
                  </DataTable.Cell>
                </DataTable.Row>
              ))
            )}
          </DataTable>
        </ScrollView>
      </View>

      {/* PAGINAÇÃO FIXA NO RODAPÉ ALINHADA À ESQUERDA */}
      <View style={styles.paginationWrapper}>
        <DataTable.Pagination
          page={page}
          numberOfPages={Math.ceil(produtosFiltrados.length / itemsPerPage)}
          onPageChange={setPage}
          label={`${from + 1}-${to} de ${produtosFiltrados.length}`}
          numberOfItemsPerPageList={[10, 20, 30]}
          numberOfItemsPerPage={itemsPerPage}
          onItemsPerPageChange={setItemsPerPage}
          selectPageDropdownLabel={'Exibir:'}
          style={styles.paginationLeft}
        />
      </View>

      {/* MODAL DE FORMULÁRIO */}
      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text variant="titleLarge" style={styles.modalTitulo}>{editId ? 'Editar Produto' : 'Cadastrar Produto'}</Text>
          <TextInput label="Nome" value={form.nome} onChangeText={t => setForm({...form, nome: t})} mode="outlined" style={styles.inputModal} outlineColor="#333" />
          <View style={styles.formRow}>
            <TextInput 
              label="Preço" 
              value={form.preco.startsWith('R$') ? form.preco : `R$ ${form.preco}`} 
              onChangeText={handlePrecoChange} 
              mode="outlined" 
              keyboardType="numeric" // Abre o teclado numérico
              style={[styles.inputModal, { flex: 1, marginRight: 8 }]}
              outlineColor="#333"
              activeOutlineColor="#6200ee"
              left={<TextInput.Affix />} // Adiciona o R$ fixo no início
            />
            <TextInput label="Estoque minímo" value={form.estoque} onChangeText={t => setForm({...form, estoque: t})} mode="outlined" keyboardType="numeric" style={[styles.inputModal, { flex: 1 }]} outlineColor="#333" />
          </View>
          <Button mode="contained" onPress={salvar} style={styles.btnSalvar}>Confirmar</Button>
          <Button onPress={() => setModalVisible(false)} textColor="#d32f2f">Sair</Button>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  flex1: { flex: 1 },
  
  // Painel Superior
  topPanel: { backgroundColor: '#fff', padding: 15, elevation: 4, zIndex: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  titulo: { fontWeight: 'bold', color: '#1a1a1a' },
  btnAdicionar: { backgroundColor: '#6200ee', borderRadius: 8 },
  searchBar: { backgroundColor: '#f1f3f4', elevation: 0, borderRadius: 8, borderWidth: 1, borderColor: '#dcdfe6' },
  textInputColor: { color: '#000' },

  // Tabela com Cabeçalho Fixo
  tableContainer: { flex: 1, margin: 15, backgroundColor: '#fff', borderRadius: 12, elevation: 2, overflow: 'hidden' },
  tabelaHeader: { backgroundColor: '#fafafa', borderBottomWidth: 2, borderColor: '#eee' },
  headerText: { color: '#000', fontWeight: 'bold' },
  linha: { borderBottomWidth: 0.5, borderColor: '#f5f5f5' },
  celulaTexto: { color: '#333' },
  acoes: { flexDirection: 'row' },
  vazioContainer: { padding: 40, alignItems: 'center' },
  vazioTexto: { color: '#999' },

  // Rodapé e Paginação
  paginationWrapper: { backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee', paddingHorizontal: 10 },
  paginationLeft: { justifyContent: 'flex-start', width: '100%' },

  // Modal
  modal: { backgroundColor: 'white', padding: 25, margin: 20, borderRadius: 16 },
  modalTitulo: { marginBottom: 20, fontWeight: 'bold', color: '#000', textAlign: 'center' },
  inputModal: { marginBottom: 12, backgroundColor: '#fff' },
  formRow: { flexDirection: 'row' },
  btnSalvar: { marginTop: 10, paddingVertical: 5, backgroundColor: '#6200ee' },
});