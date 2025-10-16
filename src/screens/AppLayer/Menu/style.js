import { StyleSheet } from 'react-native';
import { deviceInfo, normalize } from '../../../utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Styles = theme => {
  const insets = useSafeAreaInsets();
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: insets.top + normalize(10),
    },
    attractions_container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: 'white',
      marginHorizontal: normalize(12),
      borderRadius: normalize(30),
    },
    attractions: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: normalize(12),
    },
    attractions_image: {
      width: normalize(80),
      height: normalize(80),
      borderRadius: normalize(40),
      borderWidth: normalize(2),
      borderColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      maxWidth: normalize(78),
      maxHeight: normalize(78),
      borderRadius: normalize(39),
    },
    count: {
      position: 'absolute',
      backgroundColor: '#F5F5F5',
      padding: normalize(5),
      borderRadius: normalize(16),
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'flex-end',
      right: 0,
    },
    items_container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: deviceInfo.deviceWidth * 0.46,
      backgroundColor: 'white',
      marginBottom: normalize(5),
      borderRadius: normalize(20),
      alignItems: 'center',
      paddingHorizontal: normalize(12),
      paddingVertical: normalize(20),
    },
  });
};

export { Styles };
