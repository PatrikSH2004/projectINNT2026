import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../styles/theme';

export default function SearchField({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        accessibilityLabel={placeholder}
        autoCapitalize="none"
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={styles.input}
        value={value}
      />
      {value.length > 0 && <View style={styles.clearSpace} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    borderRadius: 15,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  icon: {
    marginRight: 9,
    color: colors.muted,
    fontSize: 23,
    lineHeight: 25,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    color: colors.ink,
    fontSize: 13,
  },
  clearSpace: {
    width: 4,
  },
});
