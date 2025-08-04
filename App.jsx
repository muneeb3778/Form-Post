/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, TextInput, FlatList, ScrollView} from 'react-native';
import Flatlist from './Allcomponents/Flatlist';
import Grid from './Allcomponents/Grid';
import Sectionlist from './Allcomponents/SectionList';
import Classcomponent from './Allcomponents/ClassComponents/Classcomponent';
import ToggeComponet from './Allcomponents/ToggeComponet';
import Index from './Allcomponents';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs'
import FormPost from './Allcomponents/Userform';

const Tab =createMaterialTopTabNavigator();     // isko App ke bahar hi likhenge

function App() {

return (<View>
        {/* <Grid/> 
        <Flatlist/> 
        <Sectionlist/> 
        <Classcomponent/> 
        <ToggeComponet/> 
        <Index/>  */}
        <FormPost/>
    </View> 
    )
  }


      //   <NavigationContainer>
      //   <Tab.Navigator screenOptions={{ headerShown: false }}>
      //      <Tab.Screen name="Login" component={Login} />
      //     <Tab.Screen name="Signup" component={Signup}/>
      //   </Tab.Navigator>
      // </NavigationContainer>

export default App;


function Login(){

  return(
    <View>
      <Text>Login</Text>
    </View>
  )
}

function Signup(){
  return(
    <View>
      <Text>Signup</Text>
    </View>
  )
}
