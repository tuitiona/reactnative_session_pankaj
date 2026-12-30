import React from 'react'
import { View,StyleSheet, FlatList,Text } from 'react-native'

const FlexBoxSample = () => {
  return (
    <View style={styles.container}>
 
   {/* <View style={{flex:1/2,backgroundColor:'#000'}}>
   </View>  */}

     <View style={{height:100, widht:100,backgroundColor:'red'}}>

     </View>

      <View style={{height:100, widht:100,backgroundColor:'blue'}}>

     </View>

     {/* <View style={{flex:1/2,backgroundColor:'red'}}>
   </View>  */}
{/* 
    <View style={{flex:1/3,backgroundColor:'green'}}>
   </View> 0.33 */}



    </View>
  )
}

const styles = StyleSheet.create({
    container: {
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#BAF2BB',
    }
})

export default FlexBoxSample
