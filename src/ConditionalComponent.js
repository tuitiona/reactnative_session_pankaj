import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';

const ConditionalComponent = () => {
  const [buttonState, setButtonState] = React.useState('Yes');

  const handleButtonPress = () => {
    if (buttonState === 'Yes') {
      setButtonState('No');
    } else {
      setButtonState('Yes');
    }
  };

  const isButtonYes = buttonState == 'Yes';

  console.log('isButtonYes---', isButtonYes);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleButtonPress} style={styles.buttonStyle}>
        <Text style={styles.text}>{buttonState}</Text>
      </TouchableOpacity>

      {/* {true?"":""} */}

     <View
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: isButtonYes ? '#99C24D' : '#721121'
          }}
        />



      {/* {isButtonYes == true ? (
        <View
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: '#721121',
          }}
        />
      ) : (
        <View
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: '#99C24D',
          }}
        />
      )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    backgroundColor: '#BAF2BB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 30,
    color: '#000',
  },
  buttonStyle: {
    marginBottom: 20,
    backgroundColor: '#FAC748',
    padding: 10,
    alignItems: 'center',
    borderRadius: 10,
    width: '50%',
  },
});

export default ConditionalComponent;
