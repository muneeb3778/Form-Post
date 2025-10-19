import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  Keyboard, 
  TouchableWithoutFeedback
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sign } from 'react-native-pure-jwt';
import { useNavigation } from '@react-navigation/native';


const SECRET_KEY = 'your-secret-key';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      const response = await fetch('http://192.168.1.5:3000/users2');
      const users = await response.json();

      const matchedUser = users.find(
        user => user.email === email && user.password === password
      );
     console.log(matchedUser,'muneebur rehman')
      if (matchedUser) {
        const payload = {
          id: matchedUser.id,
          email: matchedUser.email,
          username: matchedUser.username,
          exp: Math.floor(Date.now() / 1000) + 60 * 60,
        };

        const accessToken = await sign(payload, SECRET_KEY, {
          alg: 'HS256',
        });
      console.log(accessToken,'accessToken')
        const refreshPayload = {
          id: matchedUser.id,
          type: 'refresh',
          exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
        };
        const refreshToken = await sign(refreshPayload, SECRET_KEY, {
          alg: 'HS256',
        });
        console.log(refreshToken,'refreshTokennnnn')

        await AsyncStorage.setItem('access_token', accessToken);
        await AsyncStorage.setItem('refresh_token', refreshToken);
        console.log( AsyncStorage.getItem("access_token"),'this is AsyncStorage.access_token')
        console.log( AsyncStorage.getItem("refresh_token"),'this is AsyncStorage.refreshToken')
        console.log('Access Token:', accessToken);
        console.log('Refresh Token:', refreshToken);

        Alert.alert('Login Successful', `Welcome ${matchedUser.username}!`);
        setEmail('');
        setPassword('');
        if (response.ok) {+
            navigation.navigate("Home")
        }
      } else {
        Alert.alert('Errorss', 'Invalid email or password');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
      console.error('Login Errorssssssss:', error);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <SafeAreaView style={styles.container}>
      <View style={styles.view}>

      <Text style={styles.title}>Login</Text>0

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={'black'}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={'black'}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
        </View>
    </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    height: 1050,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'blue',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
view:{
width: '100%',
height: 400,
justifyContent:'center',
position:'absolute',
bottom:650
},
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#28a745',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
