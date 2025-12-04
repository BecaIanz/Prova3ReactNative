import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword,} from 'firebase/auth'
import { app } from '../firebaseConfig.js'
import { Link, router } from 'expo-router';
import { useEffect, useState } from 'react';


export default function HomeScreen() {
  return (
    <View style={{flex: 1, alignItems: "center", justifyContent: "center", gap: 20}}>
        <Text style={{fontSize: 50, color: "rebeccapurple", fontFamily: "georgia"}}>Home</Text>

    </View>
  );
}
