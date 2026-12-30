import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const RNTextInput = ({ placeholder, secureTextEntry, onChangeText1 }) => {
  return (
    <TextInput
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      onChangeText={(value) =>{ onChangeText1(value)}}
      style={styles.textInputStyle}
    />
  );
};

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
});

export default RNTextInput;
