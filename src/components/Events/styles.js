import { StyleSheet } from 'react-native';
import { deviceInfo, normalize } from '../../utils';

const Styles = theme => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    big_img: {
      height: deviceInfo.deviceHeight * 0.44,
      marginHorizontal: normalize(12),
      paddingHorizontal: normalize(8),
      paddingVertical: normalize(16),
      justifyContent: 'space-between',
    },
    rows: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    playIcon: {
      alignSelf: 'center',
      marginTop: normalize(80),
    },
    organizer_info: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: normalize(8),
    },
    organizer_image: {
      width: normalize(28),
      height: normalize(28),
      borderRadius: normalize(14),
      marginRight: normalize(12),
    },
    emotions_container: {
      padding: normalize(4),
      width: normalize(30),
      height: normalize(30),
      borderRadius: normalize(15),
      borderWidth: normalize(1),
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: '#fff',
    },
    avatars: {
      width: normalize(20),
      height: normalize(20),
      borderRadius: normalize(10),
      borderWidth: normalize(1),
      borderColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatar_img: {
      maxWidth: normalize(18),
      maxHeight: normalize(18),
      borderRadius: normalize(9),
    },
    plus_container: {
      width: normalize(20),
      height: normalize(20),
      borderRadius: normalize(10),
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: normalize(6),
      marginLeft: -normalize(10),
    },
    small_images_container: {
      flex: 1,
      flexDirection: 'row',
      marginTop: normalize(5),
      marginHorizontal: normalize(12),
    },
    small_img: {
      justifyContent: 'space-between',
      width: deviceInfo.deviceWidth * 0.46,
      height: deviceInfo.deviceHeight * 0.22,
      marginRight: normalize(5),
      borderRadius: normalize(10),
      paddingHorizontal: normalize(6),
      paddingVertical: normalize(8),
    },
    small_avatars_container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: normalize(8),
    },
    small_avatars: {
      width: normalize(20),
      height: normalize(20),
      borderRadius: normalize(10),
      borderWidth: normalize(1),
      borderColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    small_avatar: {
      maxWidth: normalize(18),
      maxHeight: normalize(18),
      borderRadius: normalize(9),
    },
  });
};

export { Styles };
