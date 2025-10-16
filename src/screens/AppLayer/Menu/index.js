import React from 'react';
import { FlatList, Image, TouchableOpacity, View } from 'react-native';
import { Styles } from './style';
import HeaderComponent from '../../../components/Header';
import { MIcon, MText } from '../../../components';
import { normalize } from '../../../utils';
import SearchBar from '../../../components/SearchBar';
import { ICON_NAMES } from '../../../components/MIcons/icon_names';

function MenuScreen(props) {
  const styles = Styles();
  const data = [
    {
      id: 0,
      title: 'Hotels',
      icon: ICON_NAMES.MENU.HOTELS,
      count: '84',
    },
    {
      id: 1,
      title: 'Restaurants',
      icon: ICON_NAMES.MENU.RESTAURANTS,
      count: '112',
    },
    {
      id: 2,
      title: 'Food',
      icon: ICON_NAMES.MENU.FOOD,
      count: '75',
    },
    {
      id: 3,
      title: 'Tourism',
      icon: ICON_NAMES.MENU.TOURISM,
      count: '38',
    },
    {
      id: 4,
      title: 'Vacation spots',
      icon: ICON_NAMES.MENU.VACATION,
      count: '49',
    },
    {
      id: 5,
      title: 'Entertainments',
      icon: ICON_NAMES.MENU.ENTERTAINMENTS,
      count: '56',
    },
    {
      id: 6,
      title: 'Store',
      icon: ICON_NAMES.MENU.STORE,
      count: '171',
    },
    {
      id: 7,
      title: 'Transport',
      icon: ICON_NAMES.MENU.TRANSPORT,
      count: '17',
    },
    {
      id: 8,
      title: 'Refills',
      icon: ICON_NAMES.MENU.REFILLS,
      count: '22',
    },
    {
      id: 9,
      title: 'Services',
      icon: ICON_NAMES.MENU.SERVICES,
      count: '221',
    },
    {
      id: 10,
      title: 'Production',
      icon: ICON_NAMES.MENU.PRODUCTION,
      count: '63',
    },
    {
      id: 11,
      title: 'Medicine',
      icon: ICON_NAMES.MENU.MEDICINE,
      count: '112',
    },
  ];
  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity style={styles.items_container}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <MIcon name={item.icon} />
          <MText
            children={item.title}
            globalStyle={{ paddingLeft: normalize(12) }}
          />
        </View>
        <View style={styles.count}>
          <MText children={item.count} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <HeaderComponent color={'#FF8700'} />
      <SearchBar />
      <View style={{ marginTop: normalize(10) }}>
        <TouchableOpacity style={styles.attractions_container}>
          <View style={styles.attractions}>
            <View style={styles.attractions_image}>
              <Image
                source={require('../../../assets/images/garni.jpg')}
                style={styles.image}
              />
            </View>
            <View
              style={[
                styles.attractions_image,
                {
                  marginLeft: -normalize(50),
                },
              ]}
            >
              <Image
                source={require('../../../assets/images/yerevan.jpg')}
                style={styles.image}
              />
            </View>
            <View
              style={[
                styles.attractions_image,
                {
                  marginLeft: -normalize(50),
                },
              ]}
            >
              <Image
                source={require('../../../assets/images/odzun.jpg')}
                style={styles.image}
              />
            </View>
            <MText
              children={'Attractions'}
              globalStyle={{ marginLeft: normalize(16) }}
            />
          </View>
          <View style={styles.count}>
            <MText children={'148'} />
          </View>
        </TouchableOpacity>
        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{
            paddingHorizontal: normalize(12),
            paddingTop: normalize(12),
          }}
        />
      </View>
    </View>
  );
}

export { MenuScreen };
