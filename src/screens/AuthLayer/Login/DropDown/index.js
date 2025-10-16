import { TouchableOpacity, View } from 'react-native';
import { MIcon, MText } from '../../../../components';
import { ICON_NAMES } from '../../../../components/MIcons/icon_names';
import React from 'react';
import { Styles } from './style';

export const DropDown = ({ icon, label, isOpen, onToggle, onSelect, data }) => {
  const styles = Styles();
  const filteredData = data.filter(item => item !== label);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={onToggle}>
        <MIcon name={icon} />
        <MText children={label} />
        <MIcon
          name={isOpen ? ICON_NAMES.ARROWS.UP : ICON_NAMES.ARROWS.BOTTOM}
        />
      </TouchableOpacity>

      {isOpen && filteredData.length > 0 && (
        <View style={styles.list}>
          {filteredData.map((item, idx) => (
            <TouchableOpacity
              key={`${item}-${idx}`}
              style={styles.item}
              onPress={() => onSelect(item)}
            >
              <MText children={item} />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};
