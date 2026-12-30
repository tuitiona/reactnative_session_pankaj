import React from 'react'
import { View,StyleSheet, FlatList,Text } from 'react-native'
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context';
import RNHeader from './component/RNHeader';
import { useNavigation } from '@react-navigation/native';

const RNFlatList = (props) => {    
   const namesData = [{name: 'pankaj', age: 23,key: '1'}, 
    {name: 'kamal', age: 24, key: '2'}, 
    {name: 'kumar', age: 25, key: '3'},
     {name: 'kumar', age: 25, key: '4'}, 
     {name: 'kumar', age: 25, key: '5'}, {name: 'kumar', age: 25, key: '6'}, 
     {name: 'kumar', age: 25, key: '7'}, {name: 'kumar', age: 25, key: '8'},
      {name: 'kumar', age: 25, key: '9'}, 
      {name: 'kumar', age: 25, key: '10'},
      {name: 'kumar', age: 25, key: '11'}, 
     {name: 'kumar', age: 25, key: '12'}, 
    {name: 'kumar', age: 25, key: '13'}, 
    ]
 
    const {route} = props;
    const {username,age} = route.params;
    const navigation = useNavigation();
   

  return (
    <SafeAreaProvider>
    <SafeAreaView style={{flex:1}}>
    <RNHeader title='Static(FlatList)' onClosePress={(view)=>{navigation.popTo('Login')}}  />

     <View style={styles.container}>
     <Text style={{fontSize:30,color:'#000',margin:20}}>{'Hi '+ username +'( '+age+' )'}</Text>

        <FlatList
         data={namesData}
         ListHeaderComponent={()=>{
            return <View style={{backgroundColor:'#000',padding:10}}>
                <Text style={{fontSize:20,color:'#fff'}}>{'List of Names'}</Text>
            </View>
         }}

         ListFooterComponent={()=>{
            return <View style={{backgroundColor:'#000',padding:10}}>
                <Text style={{fontSize:20,color:'#fff'}}>{'End of List'}</Text>
            </View>
         }}
         renderItem={({item}) => { 
        // console.log('item---',JSON.stringify(item))
            return <View style={{backgroundColor:'#fff',marginTop:10}}>
                <Text style={{fontSize:20,paddingHorizontal:10}}>{'Name : '+ item.name}</Text>
                <Text style={{fontSize:20,padding:10}}>{'Age : '+ item.age}</Text>

            </View>
         }
         }
        keyExtractor={(item) => item.key}
        />
     </View>
     </SafeAreaView>
    </SafeAreaProvider>

  )
}


const styles = StyleSheet.create({
    container: {
            height: '100%',
            width: '100%',
            backgroundColor: '#BAF2BB',
    }

})

export default RNFlatList
