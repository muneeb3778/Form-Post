import { Component, useState } from "react";
import { Text,View,TextInput,Button } from "react-native";


class ChildClassComponent extends Component{
   
fruits=()=>{
console.warn("Apple");
}

render(){
console.warn(this.props.name.name);



return(
 <View>
    <Text style={{fontSize:30,color:'blue'}}>This is a child Class component {this.props.name.name}</Text>
    <Button color={"black"} title="press me" onPress={this.fruits}/>
 </View>   
)

}    

}


export default ChildClassComponent;






