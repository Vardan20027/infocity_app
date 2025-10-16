import { StyleSheet } from 'react-native';
import { normalize } from '../../../../utils';
import { FONT_STYLE } from '../../../../styles';

const Styles = theme => {
  return StyleSheet.create({
    item: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: normalize(1),
      borderRadius: 30,
      padding: normalize(4),
      marginBottom: normalize(8),
      maxWidth: normalize(150),
      flex: 1,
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
