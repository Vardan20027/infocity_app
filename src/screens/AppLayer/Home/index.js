import React, { useState } from 'react';
import { View } from 'react-native';
import { Styles } from './style';
import { ICON_NAMES } from '../../../components/MIcons/icon_names';
import HeaderComponent from '../../../components/Header';
import SearchBar from '../../../components/SearchBar';
import CategoryListHome from '../../../screens/AppLayer/CategoryList';
import EventsComponent from '../../../components/Events';

function HomeScreen(props) {
  const styles = Styles();
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <View style={styles.container}>
      <HeaderComponent color={'#FF8700'} />
      <SearchBar
        value={searchQuery}
        onChange={text => setSearchQuery(text)}
        rightIcon={ICON_NAMES.CALENDAR}
      />
      <CategoryListHome />
      <EventsComponent />
    </View>
  );
}

export { HomeScreen };
