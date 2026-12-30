/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { View } from 'react-native';
import Login from './src/Login';
import RNFlatList from './src/RNFlatList';
import CustomDropDown from './src/CustomDropDown';
import FlexBoxSample from './src/FlexBoxSample';
import UserList from './src/screens/UserLists';
import ConditionalComponent from './src/ConditionalComponent';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const App =()=>{
  const Stack = createNativeStackNavigator();

  return (
     <NavigationContainer>
        <Stack.Navigator initialRouteName='userlist'

        screenOptions={{
          headerStyle:{
          backgroundColor:'#BAF2BB'
        },
         headerShown:false,
      
      }}
        
        >
          <Stack.Screen 
          name="rnflatlist"
          component={RNFlatList} />
          <Stack.Screen 
          name="login" 
          options={{title:'Login'}}
          component={Login} />
          <Stack.Screen name="flexsample" component={FlexBoxSample} />
          <Stack.Screen name="ccomponent" component={ConditionalComponent} />
          <Stack.Screen name="userlist" component={UserList} />        
        
        </Stack.Navigator>
     </NavigationContainer>
  )

}

export default App;
