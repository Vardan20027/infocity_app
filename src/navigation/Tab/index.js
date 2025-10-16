import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ROUT_NAMES } from '../../constants/rout';
import { HomeScreen } from '../../screens';
import { MenuScreen } from '../../screens/AppLayer/Menu';
import { FavoritesScreen } from '../../screens/AppLayer/Favorites';
import { ProfileScreen } from '../../screens/AppLayer/Profile';
import { ICON_NAMES } from '../../components/MIcons/icon_names';
import { MIcon } from '../../components';
import { normalize } from '../../utils';

function TabNavigator() {
  const Tab = createBottomTabNavigator();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FF8700',
        tabBarInactiveTintColor: '#979797',
        tabBarShowLabel: false,

        tabBarButton: props => (
          <TouchableOpacity
            {...props}
            activeOpacity={1}
            style={[
              { backgroundColor: 'transparent', paddingTop: normalize(10) },
              props.style,
            ]}
          />
        ),

        tabBarIcon: ({ focused }) => {
          let iconName;
          if (route.name === ROUT_NAMES.HOME) {
            iconName = ICON_NAMES.TAB_BAR_ICONS.HOME;
          } else if (route.name === ROUT_NAMES.MENU) {
            iconName = ICON_NAMES.TAB_BAR_ICONS.MENU;
          } else if (route.name === ROUT_NAMES.FAVORITES) {
            iconName = ICON_NAMES.TAB_BAR_ICONS.FAVORITES;
          } else {
            iconName = ICON_NAMES.TAB_BAR_ICONS.PROFILE;
          }

          return (
            <MIcon
              name={iconName}
              color={focused ? 'transparent' : '#979797'}
              bkgColor={focused ? '#FF8700' : 'transparent'}
            />
          );
        },
      })}
    >
      <Tab.Screen name={ROUT_NAMES.HOME} component={HomeScreen} />
      <Tab.Screen name={ROUT_NAMES.MENU} component={MenuScreen} />
      <Tab.Screen name={ROUT_NAMES.FAVORITES} component={FavoritesScreen} />
      <Tab.Screen name={ROUT_NAMES.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default TabNavigator;
