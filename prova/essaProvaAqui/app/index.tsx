import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}> 

      <View style={styles.nav}>
        <View style={styles.menu}>
          <View style={styles.lineMenu}></View>
          <View style={styles.lineMenu}></View>
          <View style={styles.lineMenu}></View>
        </View>

        <View style={styles.mode}>
          <Text style={styles.textMode}>
            Studying
          </Text>
        </View>
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={require("../assets/images/timer.png")}></Image>
          <Image style={styles.image} source={require("../assets/images/cadeado.png")}></Image>
        </View>
      </View>
      <View style={styles.bodyContainer}>
        <Text style={{fontSize: 25, fontFamily: "georgia", color:"#4d0076"}}>
          Timer Mode
        </Text>
        <Image style={{height: 200, width: 200, borderRadius: 20}} source={require("../assets/images/estudo.png")}></Image>
        <View style={styles.timer}>
          <Text style={{fontSize: 60, fontFamily: "georgia", color:"rebeccapurple"}}>01:00:00</Text>
          <Image style={{height: 50, width: 300, borderRadius: 20}} source={require("../assets/images/linha.png")}></Image>
        </View>
      </View>
      <View style={styles.footer}>
        <Image style={{height: 100, width: 100, borderRadius: 20}} source={require("../assets/images/FOCUS.png")}></Image>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAD6FF",
    justifyContent: "flex-start",
    alignItems: "center"
  },
  menu: {
    flexDirection: "column",
    height: 30,
    width: "20%",
    alignItems: "center",
    justifyContent: "space-around"
  },
  lineMenu: {
    height: "14%",
    width: "40%",
    backgroundColor: "rebeccapurple",
    borderRadius: 2
  },
  nav:{
    width: "100%",
    height: "13%",
    alignItems: "center",
    justifyContent: "center",
    gap: 30,
    flexDirection: "row"
  },
  mode:{
    height: 30,
    width: "40%",
    borderRadius: 15,
    borderColor: "rebeccapurple",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  textMode: {
    color: "rebeccapurple",
    fontFamily: "georgia"
  },
  image: {
    height:40,
    width: 40
  },
  imageContainer:{
    width: "20%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row"
  },
  bodyContainer:{
    height: "60%",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
  },
  timer:{
    height: "30%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center"
  },
  footer:{
    width: "100%",
    height: "20%",
    justifyContent: "center",
    alignItems: "center"
  }
});
