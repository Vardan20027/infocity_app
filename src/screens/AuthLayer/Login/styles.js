import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { normalize } from '../../../utils';
import { FONT_STYLE } from '../../../styles';

const Styles = theme => {
  const insets = useSafeAreaInsets();
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: insets.top,
      backgroundColor: 'white',
    },
    header: {
      flex: 1,
      backgroundColor: '#FF8700',
      borderBottomStartRadius: normalize(30),
      borderBottomEndRadius: normalize(30),
      alignItems: 'center',
      maxHeight: normalize(195),
    },
    logo: {
      position: 'absolute',
      bottom: -normalize(60),
    },
    content: {
      flex: 1,
      zIndex: 999,
      paddingHorizontal: normalize(12),
    },
    title: {
      ...FONT_STYLE.text_h2.regular,
      marginVertical: normalize(50),
      alignSelf: 'center',
    },
    input: {
      backgroundColor: 'white',
      borderRadius: normalize(20),
      marginBottom: normalize(12),
    },
    dropdown: {
      padding: normalize(12),
      borderWidth: normalize(1),
      borderColor: '#D9D9D9',
      borderRadius: normalize(20),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: normalize(12),
    },
    socialContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    socialRow: {
      flexDirection: 'row',
      marginVertical: normalize(16),
    },
    socialIcon: {
      borderWidth: normalize(1),
      borderColor: '#D9D9D9',
      borderRadius: normalize(10),
      padding: normalize(16),
      marginRight: normalize(8),
    },
    button: {
      backgroundColor: '#FF8700',
      borderRadius: normalize(30),
      marginTop: normalize(30),
      alignSelf: 'center',
      marginBottom: normalize(40),
    },
  });
};

export { Styles };
