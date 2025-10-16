import React from 'react';
import { ICON_NAMES } from './icon_names';
import CrossIcon from './CrossIcon';
import LogoIcon from 'components/MIcons/Logo';
import GoogleIcon from 'components/MIcons/SocialIcons/Google';
import FbIcon from 'components/MIcons/SocialIcons/FB';
import MailIcon from 'components/MIcons/SocialIcons/Mail';
import LocationIcon from 'components/MIcons/LocationIcon';
import EarthIcon from 'components/MIcons/EarthIcon';
import ArrowUp from 'components/MIcons/Arrows/Up';
import CalmIcon from 'components/MIcons/Emotions/Calm';
import FunIcon from 'components/MIcons/Emotions/Fun';
import LoveIcon from 'components/MIcons/Emotions/Love';
import DriveIcon from 'components/MIcons/Emotions/Drive';
import DiscoveryIcon from 'components/MIcons/Emotions/Discovery';
import WorkingIcon from 'components/MIcons/Emotions/Working';
import StatusIcon from 'components/MIcons/Emotions/Status';
import HomeIcon from 'components/MIcons/TabBarIcons/Home';
import MenuIcon from 'components/MIcons/TabBarIcons/Menu';
import FavoritesIcon from 'components/MIcons/TabBarIcons/Favorites';
import ProfileIcon from 'components/MIcons/TabBarIcons/Profile';
import NotificationsIcon from 'components/MIcons/Notifications';
import PreferencesIcon from 'components/MIcons/Preferences';
import ArrowDown from 'components/MIcons/Arrows/Down';
import ArrowBack from 'components/MIcons/Arrows/Back';
import SearchIcon from 'components/MIcons/Search';
import CalendarIcon from 'components/MIcons/Calendar';
import LikeIcon from 'components/MIcons/Like';
import HandUp from 'components/MIcons/HandUp';
import HandUpIcon from 'components/MIcons/HandUp';
import PlusIcon from 'components/MIcons/PlusIcon';
import PlayIcon from 'components/MIcons/PlayIcon';
import HotelsIcon from 'components/MIcons/Menu/Hotels';
import RestaurantsIcon from 'components/MIcons/Menu/Restaurants';
import FoodIcon from 'components/MIcons/Menu/Food';
import TourismIcon from 'components/MIcons/Menu/Tourism';
import VacationIcon from 'components/MIcons/Menu/Vacation';
import Entertainments from 'components/MIcons/Menu/Entertainments';
import EntertainmentsIcon from 'components/MIcons/Menu/Entertainments';
import StoreIcon from 'components/MIcons/Menu/Store';
import TransportIcon from 'components/MIcons/Menu/Transport';
import RefillsIcon from 'components/MIcons/Menu/Refills';
import ServicesIcon from 'components/MIcons/Menu/Services';
import ProductionIcon from 'components/MIcons/Menu/Production';
import MedicineIcon from 'components/MIcons/Menu/Medicine';

export const ICONS = {
  [ICON_NAMES.CROSS]: ({ width, height, size, color }) => (
    <CrossIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.LOGO]: ({ width, height, size, color }) => (
    <LogoIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.SOCIAL.GOOGLE]: ({ width, height, size, color }) => (
    <GoogleIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.SOCIAL.FB]: ({ width, height, size, color }) => (
    <FbIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.SOCIAL.MAIL]: ({ width, height, size, color }) => (
    <MailIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EARTH]: ({ width, height, size, color }) => (
    <EarthIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.LOCATION]: ({ width, height, size, color }) => (
    <LocationIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.SEARCH]: ({ width, height, size, color }) => (
    <SearchIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.CALENDAR]: ({ width, height, size, color }) => (
    <CalendarIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.LIKE]: ({ width, height, size, color }) => (
    <LikeIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.HAND_UP]: ({ width, height, size, color }) => (
    <HandUpIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.PLUS]: ({ width, height, size, color }) => (
    <PlusIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.PLAY]: ({ width, height, size, color }) => (
    <PlayIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.ARROWS.BACK]: ({ width, height, size, color }) => (
    <ArrowBack width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.ARROWS.DOWN]: ({ width, height, size, color }) => (
    <ArrowDown width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.ARROWS.UP]: ({ width, height, size, color }) => (
    <ArrowUp width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.CALM]: ({ width, height, size, color }) => (
    <CalmIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.FUN]: ({ width, height, size, color }) => (
    <FunIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.LOVE]: ({ width, height, size, color }) => (
    <LoveIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.DRIVE]: ({ width, height, size, color }) => (
    <DriveIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.DISCOVERY]: ({ width, height, size, color }) => (
    <DiscoveryIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.WORKING]: ({ width, height, size, color }) => (
    <WorkingIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.EMOTIONS.STATUS]: ({ width, height, size, color }) => (
    <StatusIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.TAB_BAR_ICONS.HOME]: ({
    width,
    height,
    size,
    color,
    bkgColor,
  }) => (
    <HomeIcon
      width={width}
      height={height}
      size={size}
      color={color}
      bkgColor={bkgColor}
    />
  ),
  [ICON_NAMES.TAB_BAR_ICONS.FAVORITES]: ({
    width,
    height,
    size,
    color,
    bkgColor,
  }) => (
    <FavoritesIcon
      width={width}
      height={height}
      size={size}
      color={color}
      bkgColor={bkgColor}
    />
  ),
  [ICON_NAMES.TAB_BAR_ICONS.PROFILE]: ({
    width,
    height,
    size,
    color,
    bkgColor,
  }) => (
    <ProfileIcon
      width={width}
      height={height}
      size={size}
      color={color}
      bkgColor={bkgColor}
    />
  ),
  [ICON_NAMES.TAB_BAR_ICONS.MENU]: ({
    width,
    height,
    size,
    color,
    bkgColor,
  }) => (
    <MenuIcon
      width={width}
      height={height}
      size={size}
      color={color}
      bkgColor={bkgColor}
    />
  ),
  [ICON_NAMES.NOTIFICATIONS]: ({ width, height, size, color, bkgColor }) => (
    <NotificationsIcon
      width={width}
      height={height}
      size={size}
      color={color}
      bkgColor={bkgColor}
    />
  ),
  [ICON_NAMES.PREFERENCES]: ({ width, height, size, color, bkgColor }) => (
    <PreferencesIcon
      width={width}
      height={height}
      size={size}
      color={color}
      bkgColor={bkgColor}
    />
  ),

  [ICON_NAMES.MENU.HOTELS]: ({ width, height, size, color }) => (
    <HotelsIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.RESTAURANTS]: ({ width, height, size, color }) => (
    <RestaurantsIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.FOOD]: ({ width, height, size, color }) => (
    <FoodIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.TOURISM]: ({ width, height, size, color }) => (
    <TourismIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.VACATION]: ({ width, height, size, color }) => (
    <VacationIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.ENTERTAINMENTS]: ({ width, height, size, color }) => (
    <EntertainmentsIcon
      width={width}
      height={height}
      size={size}
      color={color}
    />
  ),
  [ICON_NAMES.MENU.STORE]: ({ width, height, size, color }) => (
    <StoreIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.TRANSPORT]: ({ width, height, size, color }) => (
    <TransportIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.REFILLS]: ({ width, height, size, color }) => (
    <RefillsIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.SERVICES]: ({ width, height, size, color }) => (
    <ServicesIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.PRODUCTION]: ({ width, height, size, color }) => (
    <ProductionIcon width={width} height={height} size={size} color={color} />
  ),
  [ICON_NAMES.MENU.MEDICINE]: ({ width, height, size, color }) => (
    <MedicineIcon width={width} height={height} size={size} color={color} />
  ),
};
