import React from 'react';
import { Text, View } from 'react-native';
import { Styles } from './style';

function FavoritesScreen(props) {
  const styles = Styles();
  return (
    <View style={styles.container}>
      <Text>Favorites Screen</Text>
    </View>
  );
}

export { FavoritesScreen };
