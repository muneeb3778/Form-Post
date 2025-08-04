import { View, Text } from 'react-native'
import React from 'react'

const Index = () => {
  return (
    <View>
       <FlatList 
 data={users}
 renderItem={({item})=><Text>{item.name}</Text>}
 keyExtractor={(item)=>item.id} 
 />
 
    </View>
  )
}

export default Index