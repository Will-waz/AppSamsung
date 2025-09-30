import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

// Componentes básicos do React Native:
// - View: container para outros componentes
// - Text: exibe textos
// - Image: exibe imagens
// - ScrollView: permite rolagem do conteúdo
// - StyleSheet: para estilização

const HomeScreen = () => {
  // Componente da tela inicial
  return (
    <ScrollView style={styles.container}>

      <Image
        source={require('../assets/images/banner.jpg')}
        style={styles.banner}
        resizeMode="cover"
      />
      {/* Imagem de banner com ajuste para cobrir o espaço */}

      <View style={styles.content}>
        {/* Container para o conteúdo textual */}
        <Text style={styles.title}>Bem-Vindo à Loja Oficial Samsung</Text>
        {/* Texto com estilo de título */}
        <Text style={styles.text}>
          A Samsung é líder mundial em tecnologia e inovação, trazendo
          smartphones, tablets, wearables e eletrônicos que transformam
          a sua rotina. Do design moderno ao desempenho de ponta, cada
          produto é pensado para conectar você ao futuro.
        </Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Descubra os novos lançamentos</Text>

        <Text style={styles.text}>
          Conheça o Galaxy S24 Ultra, o Galaxy Z Fold 6 e toda a linha de
          dispositivos inteligentes Samsung. Clique em Produtos e explore
          tudo o que a inovação pode oferecer para o seu dia a dia.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Objeto de estilos (similar ao CSS)
  container: {
    flex: 1, // Ocupa todo o espaço disponível
    backgroundColor: '#fff', // Fundo branco
  },
  content: {
    padding: 20,
  },
  banner: {
    width: '100%', // Largura total
    height: 130, // Altura fixa
    borderRadius: 3, // arredonda as bordas
  },
  title: {
    fontSize: 20, // Tamanho grande
    fontWeight: 'bold', // Deixa o texto em negrito
    color: '#1428A0', // Azul oficial Samsung
    textTransform: 'uppercase', // Transforma todas as letras em maiúsculas
    letterSpacing: 2, // Espaçamento entre as letras
    textAlign: 'center', // Centraliza o texto dentro da caixa dele
    textShadowColor: 'rgba(0, 0, 0, 0.2)', // Sombra no texto
    textShadowOffset: { width: 2, height: 2 }, // Posição da sombra
    textShadowRadius: 5, // Suavidade da sombra
    marginTop: 15,
  },
  text: {
    color: '#111', // Cor do texto
    textAlign: 'justify', // Justificando o texto
    marginTop: 15, // afastando do que está acima
    padding: 10, // afastando da borda
  },
});

export default HomeScreen;