import { Component } from "react";
import { Text,View,TextInput,Button } from "react-native";
import ChildClassComponent from "./childClassComponent";


class Classcomponent extends Component{
   constructor(){
      super()
     this.state={
      name:"rehman",
      age:24
     }
   }
updatename(){
 this.setState({name:"Muneeb ur rehman"})  
}   

render(){
return(
 <View>
    <Text style={{fontSize:30,color:'red'}}>Parent Class component</Text>
    <Text style={{fontSize:20}}>{this.state.name} This is state value in class component</Text>
    <TextInput placeholder="Enter your name"/>
    <Button title="Press ME" onPress={()=>{this.updatename()}}/>
    <ChildClassComponent name={this.state}/>
 </View>   
)

}    

}


export default Classcomponent;




















