import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, ImageBackground, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { useState } from 'react';

export default function App() {
  const [carga, setCarga] = useState(0);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalSucessoVisible, setModalSucessoVisible] = useState(false);

  const iniciarPesagem = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (carga > 4500) {
        setModalVisible(true);
      } else {
        setModalSucessoVisible(true);
      }
    }, 2000);
  };

  return (
    <SafeAreaProvider>
      <ImageBackground
        source={{ uri: "https://img.freepik.com/fotos-premium/caixas-de-pacotes-carregamento-para-transporte-de-conteiner-de-carga-armazem-de-transporte-logistica-caminhoes-de-carga_36860-1704.jpg?semt=ais_hybrid&w=740&q=80" }}
        style={styles.imagemBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.title}>Protocolo de Carregamento</Text>

            <Text style={styles.valorCarga}>{carga} kg</Text>

            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={5000}
              step={1}
              minimumTrackColor='#031936'
              maximumTrackColor="#d3d3d3"
              thumbTintColor="#031936"
              value={carga}
              onValueChange={setCarga}
            />

            <TouchableOpacity style={styles.button} onPress={iniciarPesagem}>
              <Text style={styles.buttonText}>Iniciar Pesagem</Text>
            </TouchableOpacity>
          </View>
          <StatusBar style="auto" />
        </SafeAreaView>

        {loading && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#0000ff" />
          </View>
        )}

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalSucessoVisible}
          onRequestClose={() => setModalSucessoVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContentSucesso}>
              <Text style={styles.modalText}>Tudo correto! O Carregamento será iniciado!</Text>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setModalSucessoVisible(false)}
              >
                <Text style={styles.modalButtonTextSucesso}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalText}>ALERTA: Limite de Segurança Atingido. Risco de fadiga estrutural</Text>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  setModalVisible(false);
                  setCarga(0);
                }}
              >
                <Text style={styles.modalButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  imagemBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'rgba(180, 180, 180, 0.9)',
    padding: 20,
    borderRadius: 15,
    width: '75%',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  valorCarga: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#031936',
    marginVertical: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  button: {
    backgroundColor: '#031936',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loading: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'red',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  modalContentSucesso: {
    backgroundColor: 'green',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  modalText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
  },
  modalButtonText: {
    color: 'red',
    fontWeight: 'bold',
  },
  modalButtonTextSucesso: {
    color: 'green',
    fontWeight: 'bold',
  }
});