import { View, Text,Button } from 'react-native'
import React, { useState } from 'react'

const ToggeComponet = () => {
 const [show,setshow]=useState(true)
    return (
    <View>
      <Text style={{fontSize:30}}>Show/hide Component</Text>
      <Button title='toggle Component' onPress={()=>{setshow(!show)}}/>
      {
       show==true?<User/>:null
      }
    </View>
  )
}


const User=()=>{
 return <View>
   <Text style={{fontSize:30,color:'green'}}>User Component</Text> 
  </View>  
}





export default ToggeComponet