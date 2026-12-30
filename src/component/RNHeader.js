import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
const RNHeader = ({title,onClosePress,hideClose}) => {

  return (
    <View style={{height:60,backgroundColor:'#BAF2BB',width:'100%',alignItems:'center',flexDirection:'row',paddingLeft:10}}>
       {!hideClose && <TouchableOpacity
         onPress={onClosePress}
        >
        <Image
        style={{height:20,width:20}}
         source={require('../assets/ic_close.png')}/>
       </TouchableOpacity>}
        <Text style={{color:'#000',fontSize:18,marginLeft:10,fontWeight:'bold'}} >{title}</Text>
    </View>
  )
}

export default RNHeader
