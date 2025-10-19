import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

export default function FormPost() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });                 // ye ek ek karke property ko change kar raha he
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://10.0.2.2:3000/users', formData);     // emulator me locakhost ki jagah ye likhte he
      Alert.alert('Success', 'Data saved to localhost!');
      console.log(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not save data!');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Name"
        style={styles.input}
        value={formData.name}
        onChangeText={(text) => handleChange('name', text)}
      />
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={formData.email}
        keyboardType="email-address"
        onChangeText={(text) => handleChange('email', text)}
      />
      <TextInput
        placeholder="Phone"
        style={styles.input}
        value={formData.phone}
        keyboardType="phone-pad"
        onChangeText={(text) => handleChange('phone', text)}
      />
      <Button title="Submit" onPress={handleSubmit} />
      <Button title="Submit" onPress={handleSubmit} />
      <Button title="Submit" onPress={handleSubmit} />
      <Button title="Submit" onPress={handleSubmit} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  input: {
    borderBottomWidth: 1,
    marginBottom: 20,
    fontSize: 16,
},
});
