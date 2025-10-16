import { StyleSheet } from 'react-native';
import { normalize } from '../../../utils';
import { FONT_STYLE } from '../../../styles';

const Styles = theme => {
  return StyleSheet.create({
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: normalize(20),
      paddingHorizontal: normalize(8),
      maxHeight: normalize(37),
      marginHorizontal: normalize(5),
    },
    iconContainer: {
      width: normalize(40),
      height: normalize(40),
      borderRadius: normalize(20),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: normalize(8),
    },
    text: {
      ...FONT_STYLE.text_h6.regular,
      flexWrap: 'wrap',
    },
  });
};

export { Styles };
