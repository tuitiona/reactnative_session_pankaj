import react, { useState } from 'react';
import {
  View,
  Dimensions,
  Text,
  TextInput,
  TouchableHighlight,
  Alert,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context'
import RNTextInput from './component/RNTextInput';
import { useNavigation } from '@react-navigation/native';
import RNHeader from './component/RNHeader';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showLoader,setShowLoader] = useState(false);
  const navigation = useNavigation();

  const moveToRnScreen=()=>{    
     navigation.navigate('rnflatlist',{username:username,age:30})
  }

  const validateLogin = () => {
    // console.log('username', username);
    // console.log('password', password);
    if (username == '') {
      Alert.alert('Please enter username');
    } else if (password == '') {
      Alert.alert('Please enter password');
    } else if (username === 'pankaj' && password === '12345') {
      setShowLoader(true);
      setTimeout(()=>{
      setShowLoader(false);
      // Alert.alert('Login Success');
      moveToRnScreen();
      },[2000])
    } else {
      Alert.alert('Invalid username or password');
    }
  };

  return (
    <SafeAreaView>
    <RNHeader hideClose={true} title='Login'  />
    <View style={styles.container}>
     {showLoader && <ActivityIndicator style={{position:'absolute',left:0,right:0,top:0,bottom:0}} color={'#CB04A5'} size={'large'}/>}
      <View
        style={{
          width: '80%',
        }}
      >
        <Image
          style={styles.imageStyle}
          resizeMode="contain"
          //   source={require('./assets/login.png')}
          src={
            'https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?t=st=1797863787~exp=1797867387~hmac=6fed2bc7ff0c839ff747f5a7370db171c462f119fa70ad1e4a70ff980eca9f27&w=400'
          }
        />

        <Text style={styles.titleStyle}>{'Hi, Welcome !!'}</Text>
        <View style={styles.childContainer}>
          <RNTextInput placeholder={'Enter your username'} onChangeText1={(value)=>{ setUsername(value)}} />
          <RNTextInput placeholder={'Enter your password'} secureTextEntry={true} onChangeText1={(value)=>{ setPassword(value)}} />
          <TouchableHighlight
            style={styles.buttonStyle}
            onPress={() => validateLogin()}
          >
            <Text style={styles.loginTextStyle}>{'Login'}</Text>
          </TouchableHighlight>
        </View>
      </View>
    </View>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  textInputStyle: {
    paddingLeft: 10,
    fontSize: 20,
    height: 50,
    marginTop: 10,
    color: '#000',
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
  },
  buttonStyle: {
    height: 45,
    marginTop: 20,
    justifyContent:'center',
    backgroundColor: '#FFA3A5',
    width: '90%',
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  titleStyle: { fontSize: 40, color: '#000' },
  loginTextStyle: { fontSize: 25, color: '#000' },
  childContainer: { width: '100%', alignItems: 'center', marginTop: 60 },
  imageStyle: { width: '100%', height: 200, alignSelf: 'center' },
  container: {
    height: '100%',
    width: '100%',
    backgroundColor: '#BAF2BB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subContainer: {
    width: '80%',
  },
});

export default Login;
