import React from 'react';
import { Text, View } from 'react-native';
import { Styles } from './style';

function ProfileScreen(props) {
  const styles = Styles();
  return (
    <View style={styles.container}>
      <Text>Profile Screen</Text>
    </View>
  );
}

export { ProfileScreen };
