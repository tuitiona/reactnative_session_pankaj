import React, { useEffect, useState } from 'react'
import { View,StyleSheet,FlatList,Text, Image} from 'react-native'
import RNHeader from '../component/RNHeader'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import axios from 'axios'
import { useNavigation } from '@react-navigation/native'

const UserLists = () => {
const navigation = useNavigation();
const USER_LIST='https://dummyjson.com/users'
const [users, setUsers] = useState([])

const getUsers= async ()=>{
    //    const response = await axios.get(USER_LIST)
    //    const {users}= response.data; 
    //    setUsers(users);
    //    console.log('====================================');
    //    console.log('response--'+JSON.stringify(users));
    //    console.log('====================================');

//  axios
//   .get('/user', {
//     // params: {
//     //   ID: 12345,
//     // },
//     timeout: 5000, // 5 seconds. See "Handling Timeouts" below for matching error handling
//   })
//   .then(function (response) {
//     console.log(response);
//   })
//   .catch(function (error) {
//     console.log(error);
//   })
//   .finally(function () {
//     // always executed
//   });

//   const response = await fetch(USER_LIST);
//   const userList = await response.json();
//   setUsers(userList.users)

fetch(USER_LIST)
    .then(response => response.json())
    .then(json => {
        setUsers(json.users)
      return json.users;
    })
    .catch(error => {
      console.error(error);
    });

console.log('====================================');
console.log('ddddddddd');
console.log('====================================');




      
}

useEffect(()=>{
    getUsers();
},[])





 return (
    <SafeAreaProvider>
    <SafeAreaView style={{flex:1}}>
    <RNHeader title='UserLists' onClosePress={(view)=>{navigation.goBack()}}  />
     <View style={styles.container}>
        <FlatList
         data={users}
         renderItem={({item}) => { 
            const fullName = item.firstName +' '+ item.lastName;
            const userEmail = item.email;
            const phoneNumber = item.phone;
            return <View style={{backgroundColor:'#fff',marginTop:10,padding:10,flexDirection:'row'}}>
                 <Image
                  style={{height:80,width:80,borderRadius:40,borderWidth:2}}
                  src={item.image}
                 />
                
                <View>
                <Text style={{fontSize:20,paddingHorizontal:10,fontWeight:'bold'}}>{fullName}</Text>
                <Text style={{fontSize:18,paddingHorizontal:10}}>{userEmail}</Text>
                 <Text style={{fontSize:18,paddingHorizontal:10}}>{phoneNumber}</Text>
                 </View>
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

export default UserLists
