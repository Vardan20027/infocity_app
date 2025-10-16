import { StyleSheet } from 'react-native';
import { normalize } from '../../../../utils';

const Styles = theme => {
  return StyleSheet.create({
    container: {
      borderWidth: normalize(1),
      borderColor: '#D9D9D9',
      borderRadius: normalize(20),
      marginBottom: normalize(12),
      overflow: 'hidden',
    },
    header: {
      padding: normalize(12),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'white',
    },
    list: {
      backgroundColor: 'white',
    },
    item: {
      padding: normalize(10),
      alignItems: 'center',
    },
  });
};

export { Styles };
