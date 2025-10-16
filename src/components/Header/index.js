import React from 'react';
import { View } from 'react-native';
import { Styles } from './styles';
import { normalize } from '../../utils';
import { MIcon, MText } from '../../components';
import { ICON_NAMES } from '../MIcons/icon_names';

function HeaderComponent({
  icon = ICON_NAMES.LOGO,
  color = '#979797',
  title = 'Yerevan',
}) {
  const styles = Styles();

  return (
    <View style={styles.container}>
      <View style={styles.rows}>
        <MIcon
          name={icon}
          color={color || '#979797'}
          width={normalize(6.51)}
          height={normalize(25)}
        />
        <MText children={title} globalStyle={styles.title} />
      </View>
      <View style={styles.rows}>
        <MIcon name={ICON_NAMES.NOTIFICATIONS} style={styles.icon} />
        <MIcon name={ICON_NAMES.PREFERENCES} />
      </View>
    </View>
  );
}

export default HeaderComponent;
