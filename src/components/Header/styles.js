import { StyleSheet } from 'react-native';
import { normalize } from '../../utils';
import { FONT_STYLE } from '../../styles';

const Styles = theme => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: normalize(12),
    },
    rows: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    title: {
      paddingHorizontal: normalize(10),
      color: '#6A6A6A',
      ...FONT_STYLE.text_h5.regular,
    },
    icon: { marginRight: normalize(12) },
  });
};

export { Styles };
