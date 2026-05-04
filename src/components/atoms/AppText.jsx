import PropTypes from 'prop-types';
import { Text } from 'react-native';
import { Typography } from '../../theme/typography';
import { Colors } from '../../theme/colors';

export default function AppText({ variant, color, style, children, numberOfLines }) {
  return (
    <Text style={[Typography[variant], { color: color || Typography[variant].color || Colors.textPrimary }, style]} numberOfLines={numberOfLines}>
      {children}
    </Text>
  );
}

AppText.propTypes = {
  variant: PropTypes.oneOf(['h1', 'h2', 'h3', 'body', 'caption', 'label']),
  color: PropTypes.string,
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
  children: PropTypes.node.isRequired,
  numberOfLines: PropTypes.number,
};

AppText.defaultProps = {
  variant: 'body',
  color: undefined,
  style: undefined,
  numberOfLines: undefined,
};
