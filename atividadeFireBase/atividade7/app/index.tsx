import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword,} from 'firebase/auth'
import { app } from '../firebaseConfig.js'
import { Link, router } from 'expo-router';
import { useEffect, useState } from 'react';


export default function HomeScreen() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const auth = getAuth(app)

  const minPassword = 8

  const singIn = async () => {
    if(password.length >= minPassword)
    {
      if(password === confirmPassword)
      {
        try{
          await createUserWithEmailAndPassword(auth, email, password)
          return alert("sucess")
        }
        catch(e){
            return alert("error"+ e)
        }
      }
      else{
        return alert("as senhas não são iguais!!")
      }

    }
    else{
      return alert("a senha tem menos de de 8 digitos")
    }

  } 

  useEffect(() => {
    console.log(email, password, confirmPassword)
  },[email,password,confirmPassword])
  return (
    <View style={{flex: 1, alignItems: "center", justifyContent: "center", gap: 20}}>
        <Text style={{fontSize: 50, color: "rebeccapurple", fontFamily: "georgia"}}>Cadastro</Text>
        <TextInput style={styles.input} placeholder='Email'  onChangeText={(value) => setEmail(value)}></TextInput>
        <TextInput style={styles.input} secureTextEntry={true} placeholder='Senha' onChangeText={(value) => setPassword(value)}></TextInput>
        <TextInput style={styles.input} secureTextEntry={true} placeholder='Confirme a senha' onChangeText={(value) => setConfirmPassword(value)}></TextInput>

        <TouchableOpacity onPress={singIn} style={{width: 200, height: 40, borderRadius: 10, justifyContent:"center", alignItems: "center", backgroundColor:"rebeccapurple"}}>
        <Text style={{fontSize: 20, color: "white"}}>Cadatrar</Text>
        </TouchableOpacity>
        
        <Link href={'/login'}>Ir para Login</Link>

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
