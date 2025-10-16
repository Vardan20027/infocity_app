import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { normalize } from '../../../utils';

const Styles = theme => {
  const insets = useSafeAreaInsets();
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: insets.top + normalize(10),
    },
  });
};

export { Styles };
