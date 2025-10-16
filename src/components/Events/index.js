import React from 'react';
import { Image, ImageBackground, TouchableOpacity, View } from 'react-native';
import { Styles } from './styles';
import { normalize } from '../../utils';
import { MIcon, MText } from '../../components';
import { ICON_NAMES } from '../MIcons/icon_names';

function EventsComponent(props) {
  const styles = Styles();
  const avatars = [
    { id: 1, source: require('../../assets/images/ivana.jpg') },
    { id: 2, source: require('../../assets/images/toa.jpg') },
    { id: 3, source: require('../../assets/images/michael.jpg') },
  ];

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/scorpions.jpg')}
        resizeMode="cover"
        imageStyle={{ borderRadius: normalize(10) }}
        style={styles.big_img}
      >
        <View style={styles.rows}>
          <MText children={'May 25 | 19:00'} globalStyle={{ color: '#fff' }} />
          <MIcon name={ICON_NAMES.LIKE} />
        </View>
        <MIcon name={ICON_NAMES.PLAY} style={styles.playIcon} />
        <View>
          <View style={styles.organizer_info}>
            <Image
              source={require('../../assets/images/smm_posts.png')}
              style={styles.organizer_image}
            />
            <MText
              children={'Scorpions / event fub'}
              globalStyle={{ color: '#fff' }}
            />
          </View>

          <MText
            children={'The band will be performing at the theater, seating...'}
            globalStyle={{ color: '#fff', marginBottom: normalize(16) }}
          />
          <View style={styles.rows}>
            <View style={{ flexDirection: 'row' }}>
              <View
                style={[
                  styles.emotions_container,
                  { marginRight: normalize(3) },
                ]}
              >
                <MIcon
                  name={ICON_NAMES.EMOTIONS.DRIVE}
                  width={normalize(16)}
                  height={normalize(18)}
                />
              </View>
              <View
                style={[
                  styles.emotions_container,
                  { marginRight: normalize(3) },
                ]}
              >
                <MIcon
                  name={ICON_NAMES.EMOTIONS.LOVE}
                  width={normalize(16)}
                  height={normalize(18)}
                />
              </View>
              <View style={styles.emotions_container}>
                <MIcon
                  name={ICON_NAMES.EMOTIONS.FUN}
                  width={normalize(16)}
                  height={normalize(18)}
                />
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {avatars.map((avatar, index) => (
                <View
                  key={avatar.id}
                  style={[
                    {
                      marginLeft: index === 0 ? 0 : -normalize(10),
                    },
                    styles.avatars,
                  ]}
                >
                  <Image source={avatar.source} style={styles.avatar_img} />
                </View>
              ))}
              {avatars.length > 0 && (
                <TouchableOpacity style={styles.plus_container}>
                  <MIcon name={ICON_NAMES.PLUS} />
                </TouchableOpacity>
              )}
              <MText
                children={'152'}
                globalStyle={{ color: '#fff', marginRight: normalize(12) }}
              />
              <View style={styles.emotions_container}>
                <MIcon
                  name={ICON_NAMES.HAND_UP}
                  width={normalize(16)}
                  height={normalize(18)}
                />
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
      <View style={styles.small_images_container}>
        <ImageBackground
          source={require('../../assets/images/samantha.jpg')}
          resizeMode="cover"
          imageStyle={{ borderRadius: normalize(10) }}
          style={styles.small_img}
        >
          <View style={styles.rows}>
            <MText
              children={'May 25 | 19:00'}
              globalStyle={{ color: '#fff' }}
            />
            <MIcon name={ICON_NAMES.LIKE} />
          </View>
          <View>
            <View style={styles.small_avatars_container}>
              {avatars.map((avatar, index) => (
                <View
                  key={avatar.id}
                  style={[
                    styles.small_avatars,
                    {
                      marginLeft: index === 0 ? 0 : -normalize(10),
                    },
                  ]}
                >
                  <Image source={avatar.source} style={styles.small_avatar} />
                </View>
              ))}
              {avatars.length > 0 && (
                <TouchableOpacity style={styles.plus_container}>
                  <MIcon name={ICON_NAMES.PLUS} />
                </TouchableOpacity>
              )}
              <MText
                children={'152'}
                globalStyle={{ color: '#fff', marginRight: normalize(12) }}
              />
            </View>
            <View style={styles.rows}>
              <View style={{ flexDirection: 'row' }}>
                <View
                  style={[
                    styles.emotions_container,
                    { marginRight: normalize(3) },
                  ]}
                >
                  <MIcon
                    name={ICON_NAMES.EMOTIONS.DRIVE}
                    width={normalize(16)}
                    height={normalize(18)}
                  />
                </View>
                <View
                  style={[
                    styles.emotions_container,
                    { marginRight: normalize(3) },
                  ]}
                >
                  <MIcon
                    name={ICON_NAMES.EMOTIONS.LOVE}
                    width={normalize(16)}
                    height={normalize(18)}
                  />
                </View>
                <View style={styles.emotions_container}>
                  <MIcon
                    name={ICON_NAMES.EMOTIONS.FUN}
                    width={normalize(16)}
                    height={normalize(18)}
                  />
                </View>
              </View>
              <View style={styles.emotions_container}>
                <MIcon
                  name={ICON_NAMES.HAND_UP}
                  width={normalize(16)}
                  height={normalize(18)}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          source={require('../../assets/images/rachel.jpg')}
          resizeMode="cover"
          imageStyle={{ borderRadius: normalize(10) }}
          style={styles.small_img}
        >
          <View style={styles.rows}>
            <MText
              children={'May 25 | 19:00'}
              globalStyle={{ color: '#fff' }}
            />
            <MIcon name={ICON_NAMES.LIKE} />
          </View>
          <View>
            <View style={styles.small_avatars_container}>
              {avatars.map((avatar, index) => (
                <View
                  key={avatar.id}
                  style={[
                    styles.small_avatars,
                    {
                      marginLeft: index === 0 ? 0 : -normalize(10),
                    },
                  ]}
                >
                  <Image source={avatar.source} style={styles.small_avatar} />
                </View>
              ))}
              {avatars.length > 0 && (
                <TouchableOpacity style={styles.plus_container}>
                  <MIcon name={ICON_NAMES.PLUS} />
                </TouchableOpacity>
              )}
              <MText
                children={'152'}
                globalStyle={{ color: '#fff', marginRight: normalize(12) }}
              />
            </View>
            <View style={styles.rows}>
              <View style={{ flexDirection: 'row' }}>
                <View
                  style={[
                    styles.emotions_container,
                    { marginRight: normalize(3) },
                  ]}
                >
                  <MIcon
                    name={ICON_NAMES.EMOTIONS.DRIVE}
                    width={normalize(16)}
                    height={normalize(18)}
                  />
                </View>
                <View
                  style={[
                    styles.emotions_container,
                    { marginRight: normalize(3) },
                  ]}
                >
                  <MIcon
                    name={ICON_NAMES.EMOTIONS.LOVE}
                    width={normalize(16)}
                    height={normalize(18)}
                  />
                </View>
                <View style={styles.emotions_container}>
                  <MIcon
                    name={ICON_NAMES.EMOTIONS.FUN}
                    width={normalize(16)}
                    height={normalize(18)}
                  />
                </View>
              </View>
              <View style={styles.emotions_container}>
                <MIcon
                  name={ICON_NAMES.HAND_UP}
                  width={normalize(16)}
                  height={normalize(18)}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
}

export default EventsComponent;
