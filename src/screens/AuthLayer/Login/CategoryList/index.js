import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { MText, MIcon } from '../../../../components';
import { CATEGORIES } from './data';
import { Styles } from './style';

export default function CategoryList() {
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
            borderColor: isSelected ? item.color : '#D9D9D9',
            backgroundColor: isSelected ? item.bgColor : null,
          },
        ]}
        onPress={() => toggleSelect(item.id)}
      >
        <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
          <MIcon name={item.icon} color="#fff" size={20} />
        </View>
        <View style={{ flex: 1 }}>
          <MText style={[styles.text, { color: item.color }]}>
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
      numColumns={2}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      contentContainerStyle={{ padding: 10 }}
    />
  );
}
