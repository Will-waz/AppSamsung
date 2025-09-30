import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Sobre Nossa Marca</Text>

        <Image
          source={require('../assets/images/banner.jpg')}
          style={styles.image}
          resizeMode="cover"
        />

        <Text style={styles.text}>
          Samsung Electronics. Uma marca global de inovação e tecnologia. 
          Fundada em 1969 na Coreia do Sul, a Samsung nasceu com o propósito 
          de criar o futuro e inspirar o mundo, desenvolvendo produtos que 
          transformam a vida das pessoas. {'\n'}{'\n'}
          Reconhecida mundialmente, a Samsung é líder em smartphones, TVs, 
          wearables, eletrodomésticos e soluções digitais, unindo design, 
          qualidade e conectividade para tornar o dia a dia mais inteligente.
        </Text>

        <Text style={styles.subtitle}>Nossos Valores</Text>
        <Text style={styles.text}>
          A Samsung acredita em inovação com propósito e no compromisso de 
          oferecer tecnologia acessível e sustentável. {'\n'}{'\n'}
          - Inovação Contínua – Criamos soluções que moldam o futuro. {'\n'}{'\n'}
          - Sustentabilidade – Investimos em práticas que respeitam o meio ambiente. {'\n'}{'\n'}
          - Inclusão e Diversidade – Promovemos oportunidades iguais e produtos 
          que atendem a diferentes estilos de vida. {'\n'}{'\n'}
          - Excelência – Buscamos sempre superar as expectativas dos nossos clientes.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    padding: 30,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1428A0', // Azul oficial Samsung
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1428A0',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginTop: 10,
  },
  text: {
    color: '#111',
    textAlign: 'justify',
    marginTop: 10,
    padding: 10,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginTop: 15,
  },
});

export default AboutScreen;
