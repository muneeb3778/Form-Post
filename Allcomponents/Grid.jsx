import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Grid = () => {
  return (
    <View>
      <Text style={{fontSize:31}}>Grid with Dynamic Data</Text>
     <View style={{flex:1,flexDirection:'row',flexWrap:'wrap'}}>
     <Text>Muneeb</Text>   
     <Text>Abdul</Text>   
     <Text>rehman</Text>   
     <Text>saad</Text>   
     <Text>Hamza</Text>   
     </View>

    </View>
  )
}

const styles=StyleSheet.create({
 item:{
  fontSize:25,
  backgroundColor:'blue',
  color:'#fff',
  margin:5,
  padding:5
 }      
})



export default Grid