import React from 'react'
import { StatusBar, StyleSheet, useColorScheme, View, Text, Button, TextInput, FlatList, ScrollView, SectionList} from 'react-native';

const Sectionlist = () => {
 

const users=[
{
 id:1,
 name:"muneeb" ,
 data:['java','bootstrap','html']
},
{
 id:2,
 name:"saad" ,
 data:['javascript','react','html']
},
{
 id:3,
 name:"hamza" ,
 data:['css','react-native','html']
},
{
 id:4,
 name:"yayah" ,
 data:['python','django','html']
},
{
 id:5,
 name:"bilal" ,
 data:['css','bootstrap','html']
},
{
 id:5,
 name:"bilal" ,
 data:['css','bootstrap','html']
},
{
 id:5,
 name:"bilal" ,
 data:['css','bootstrap','html']
},
{
 id:5,
 name:"bilal" ,
 data:['css','bootstrap','html']
},
{
 id:5,
 name:"bilal" ,
 data:['css','bootstrap','html']
},
{
 id:5,
 name:"abdul" ,
 data:['css','bootstrap','html']
},
{
 id:5,
 name:"hussain" ,
 data:['css','bootstrap','html']
}
]

    
  return (
    <View>
       <Text style={{fontSize:31}}>List with SectionList</Text>
       <SectionList
        sections={users}
       renderItem={({item})=><Text style={{fontSize:20}}>{item}</Text>}          // ye nested ke liye he
       renderSectionHeader={({section:{name}})=>(                                          // ye parent array ke liye he matlab aapko konsi property dikhana he array ke object ki header ke liye
        <Text style={{fontSize:25,color:"red"}}>{name}</Text>
       )}
       />
       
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

export default Sectionlist