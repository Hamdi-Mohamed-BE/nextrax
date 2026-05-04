import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Colors } from '../../theme/colors';

export default function Divider({ color }) {
  return <View style={[styles.divider, { backgroundColor: color || Colors.border }]} />;
}

Divider.propTypes = {
  color: PropTypes.string,
};

Divider.defaultProps = {
  color: undefined,
};

const styles = StyleSheet.create({
  divider: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});
