import { View, Text, Image, FlatList, StyleSheet } from 'react-native';

// Lista de produtos Samsung
const products = [
  {
    id: '1',
    name: 'Galaxy S24 Ultra',
    description:
      'O smartphone mais avançado da Samsung com câmera de 200MP, tela Dynamic AMOLED 2X e processador Snapdragon 8 Gen 3 para desempenho máximo.',
    price: 'R$ 8.999,00',
    image: require('../assets/images/s24-ultra.jpg'),
  },
  {
    id: '2',
    name: 'Galaxy Z Fold 6',
    description:
      'Design dobrável, tela expansiva e desempenho premium para produtividade e entretenimento em qualquer lugar.',
    price: 'R$ 12.999,00',
    image: require('../assets/images/zfold6.jpg'),
  },
  {
    id: '3',
    name: 'Galaxy Watch 7',
    description:
      'O smartwatch que une saúde, estilo e tecnologia de ponta. Monitore treinos, sono e muito mais no seu pulso.',
    price: 'R$ 2.499,00',
    image: require('../assets/images/watch7.jpg'),
  },
  {
    id: '4',
    name: 'Galaxy Buds 3',
    description:
      'Fones sem fio com cancelamento ativo de ruído, áudio nítido e design confortável para o dia a dia.',
    price: 'R$ 899,00',
    image: require('../assets/images/buds3.jpg'),
  },
  {
    id: '5',
    name: 'Galaxy Tab S9 Ultra',
    description:
      'Tablet premium com tela de 14.6" AMOLED, suporte à S Pen e desempenho para estudo, trabalho e entretenimento.',
    price: 'R$ 11.999,00',
    image: require('../assets/images/tab-s9.jpg'),
  },
];

const ProductsScreen = () => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/banner.jpg')}
        style={styles.banner}
        resizeMode="cover"
      />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productDescription}>{item.description}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  banner: {
    width: '100%',
    height: 130,
    borderRadius: 3,
  },
  listContent: {
    padding: 20,
  },
  productCard: {
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 300,
  },
  productInfo: {
    padding: 15,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1428A0', // Azul Samsung
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 5,
  },
  productDescription: {
    color: '#111',
    fontSize: 12,
    marginBottom: 10,
    textAlign: 'justify',
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default ProductsScreen;
