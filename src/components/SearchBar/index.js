import React from 'react';
import { View, TextInput } from 'react-native';
import { MIcon } from '../MIcons';
import { ICON_NAMES } from '../MIcons/icon_names';
import { deviceInfo, normalize } from '../../utils';

function SearchBar({ placeholder, onChange, value, rightIcon }) {
  return (
    <View
      style={{
        backgroundColor: 'rgba(255, 135, 0, 0.1)',
        borderRadius: normalize(20),
        color: '#8E8E93',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: normalize(12),
        paddingHorizontal: normalize(12),
        paddingVertical: normalize(6),
        marginTop: deviceInfo.deviceWidth * 0.05,
        alignItems: 'center',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <MIcon
          name={ICON_NAMES.SEARCH}
          style={{ paddingRight: normalize(5) }}
        />
        <TextInput
          placeholder={placeholder}
          onChangeText={onChange}
          value={value}
        />
      </View>
      <MIcon name={rightIcon} />
    </View>
  );
}

export default SearchBar;
