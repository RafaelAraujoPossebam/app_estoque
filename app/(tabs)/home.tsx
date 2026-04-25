import React from 'react';
import { View, StyleSheet, Dimensions, ScrollView } from 'react-native';
// ADICIONADO: Avatar nas importações
import { Text, Card, useTheme, List, Avatar } from 'react-native-paper';
import { BarChart } from 'react-native-chart-kit';

export default function Home() {
  const theme = useTheme();
  const screenWidth = Dimensions.get('window').width;

  const data = {
    labels: ['Camisetas', 'Calças', 'Bonés', 'Meias', 'Tênis'],
    datasets: [{ data: [45, 32, 28, 15, 10] }],
  };

  const topProdutos = [
    { id: '1', nome: 'Camiseta Oversized Black', vendas: 150 },
    { id: '2', nome: 'Calça Cargo Street', vendas: 120 },
    { id: '3', nome: 'Boné Snapback Aba Reta', vendas: 98 },
    { id: '4', nome: 'Meia Cano Alto Branca', vendas: 85 },
    { id: '5', nome: 'Jaqueta Corta Vento', vendas: 70 },
    { id: '6', nome: 'Tênis Running Sport', vendas: 65 },
    { id: '7', nome: 'Moletom Canguru Cinza', vendas: 58 },
    { id: '8', nome: 'Bermuda Tactel Blue', vendas: 42 },
    { id: '9', nome: 'Carteira de Couro Slim', vendas: 30 },
    { id: '10', nome: 'Cinto de Lona Militar', vendas: 25 },
  ];

  const chartConfig = {
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    color: (opacity = 1) => `rgba(98, 0, 238, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.7,
    decimalPlaces: 0,
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineSmall" style={styles.title}>
          Giro de Estoque (Mês Atual)
        </Text>
        
        <Text variant="bodyMedium" style={styles.subtitle}>
          Produtos com maior volume de saídas
        </Text>

        <Card style={styles.card}>
          <Card.Content>
            <BarChart
              data={data}
              width={screenWidth - 60}
              height={300}
              yAxisLabel=""
              yAxisSuffix=" un"
              chartConfig={chartConfig}
              verticalLabelRotation={30}
              fromZero={true}
              flatColor={true}
              showValuesOnTopOfBars={true}
            />
          </Card.Content>
        </Card>

        <View style={styles.row}>
          <Card style={[styles.miniCard, { backgroundColor: '#9b6fe0' }]}>
            <Card.Content>
              <Text variant="labelLarge" style={{color: '#fff'}}>Mais Vendido</Text>
              <Text variant="titleLarge" style={{color: '#fff'}}>Camisetas</Text>
            </Card.Content>
          </Card>
          
          <Card style={[styles.miniCard, { backgroundColor: '#9b6fe0' }]}>
            <Card.Content>
              <Text variant="labelLarge" style={{color: '#fff'}}>Total Saídas</Text>
              <Text variant="titleLarge" style={{color: '#fff'}}>130 itens</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Top 10 Card agora dentro do content */}
        <Card style={styles.topCard}>
          <Card.Title 
            title="Top 10 Produtos do Mês" 
            subtitle="Baseado no volume de saídas"
            left={(props) => <Avatar.Icon {...props} icon="trophy" backgroundColor="#FFD700" />}
            titleStyle={{ 
              fontSize: 18, 
              fontWeight: 'bold', 
              color: '#1a1a1a', 
            }}
            subtitleStyle={{ 
              color: '#4a4a4a', // Cinza mais nítido que o padrão
              fontSize: 13 
            }}
          />
          <Card.Content>
            {topProdutos.map((item, index) => (
              <List.Item
                key={item.id}
                title={item.nome}
                titleStyle={{ 
                  color: '#1a1a1a', 
                  fontWeight: '600', 
                }}
                description={`${item.vendas} unidades vendidas`}
                descriptionStyle={{ 
                  color: '#4a4a4a', 
                  fontSize: 14 
                }}
                left={() => (
                  <View style={styles.rankBadge}>
                    <Text style={styles.rankText}>{index + 1}º</Text>
                  </View>
                )}
                right={(props) => (
                  <Text {...props} style={styles.vendasDestaque}>
                    +{Math.round((item.vendas / 743) * 100)}%
                  </Text>
                )}
                style={index < topProdutos.length - 1 ? styles.listItemBorder : null}
              />
            ))}
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    // Reduzi o paddingBottom para 40 para não ficar um buraco tão grande
    paddingBottom: 40, 
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontSize: 18,
    color: 'rgb(56, 56, 56)',
  },
  subtitle: {
    color: 'rgb(56, 56, 56)',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 3,
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  miniCard: {
    width: '48%',
    borderRadius: 12,
  },
  topCard: {
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 4,
  },
  rankBadge: {
    backgroundColor: '#f0f0f0',
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginRight: 10,
  },
  rankText: {
    fontWeight: 'bold',
    color: '#6200ee',
  },
  vendasDestaque: {
    alignSelf: 'center',
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  listItemBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  }
});