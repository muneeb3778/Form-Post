import React, { useEffect, useState } from "react";
import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, TextInput, FlatList, ScrollView} from 'react-native';

const Flatlist=()=>{

const [users,setusers]=useState([])
useEffect(()=>{
  fetch("https://fakestoreapi.com/products").then((res)=>{
  return res.json()
  }).then((data)=>{
  console.warn(data);
  setusers(data.data)
  })
},[])


return(
   <View>
     <Text style={{fontSize:31}}>List with map function</Text>
 {/* <FlatList style={{marginBottom:60}}
 data={users}
 renderItem={({item})=><Text style={styles.item}>{item.title}</Text>}
 /> */}

 {
  users.map((v,i)=>{
    return(
    <View key={i}>
      <Text>
        {v.title}
      </Text>
    </View>  
    )
  })
 }
 
   </View> 
)

}

const styles = StyleSheet.create({
item:{
fontSize:20,
padding:10,
color:"#fff",
backgroundColor:"blue",
borderColor:"black",
borderWidth:1,
margin:10
}
});

export default Flatlist
