import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { MText, MIcon } from '../../../components';
import { CATEGORIES } from './data';
import { Styles } from './style';
import { normalize } from '../../../utils';

export default function CategoryListHome() {
  const [selected, setSelected] = useState([]);
  const styles = Styles();
  const toggleSelect = id => {
    if (selected.includes(id)) {
      setSelected(selected.filter(item => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const renderItem = ({ item }) => {
    const isSelected = selected.includes(item.id);
    return (
      <TouchableOpacity
        style={[
          styles.item,
          {
            backgroundColor: isSelected ? item.bgColor : null,
          },
        ]}
        onPress={() => toggleSelect(item.id)}
      >
        <View style={{ paddingRight: normalize(5) }}>
          <MIcon
            name={item.icon}
            color={isSelected ? item.color : '#979797'}
            size={normalize(8)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <MText
            globalStyle={[
              styles.text,
              { color: isSelected ? item.color : '#979797' },
            ]}
          >
            {item.text}
          </MText>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      horizontal
      style={{ maxHeight: normalize(50) }}
      contentContainerStyle={{
        padding: normalize(10),
      }}
      showsHorizontalScrollIndicator={false}
    />
  );
}
