/* global jest */

jest.mock('react-native-linear-gradient', () => {
  const { View } = require('react-native');

  return {
    LinearGradient: View,
    default: View,
  };
});
