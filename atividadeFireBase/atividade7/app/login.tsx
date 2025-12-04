import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword,} from 'firebase/auth'
import { app } from '../firebaseConfig.js'
import { Link, router } from 'expo-router';
import { useEffect, useState } from 'react';


export default function HomeScreen() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const auth = getAuth(app)


  const singIn = async () => {
    try{
        await signInWithEmailAndPassword(auth, email, password)
        router.navigate('/home')
        return alert("sucess")
    }
    catch(e){
        return alert("email ou senhan invalidos")
    }

  } 

  useEffect(() => {
    console.log(email, password)
  },[email,password])
  return (
    <View style={{flex: 1, alignItems: "center", justifyContent: "center", gap: 20}}>
        <Text style={{fontSize: 50, color: "rebeccapurple", fontFamily: "georgia"}}>Login</Text>
        <TextInput style={styles.input} placeholder='Email'  onChangeText={(value) => setEmail(value)}></TextInput>
        <TextInput style={styles.input} secureTextEntry={true} placeholder='Senha' onChangeText={(value) => setPassword(value)}></TextInput>

        <TouchableOpacity onPress={singIn} style={{width: 200, height: 40, borderRadius: 10, justifyContent:"center", alignItems: "center", backgroundColor:"rebeccapurple"}}>
        <Text style={{fontSize: 20, color: "white"}}>Entrar</Text>
        </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  input:{
    width: 300,
    height: 40,
    color: "gray",
    backgroundColor: "#EAD6FF",
    borderRadius: 10,
    padding: 5
  }
});
