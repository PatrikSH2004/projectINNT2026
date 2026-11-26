import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/theme';

export default function ScreenHeader({ onOpenMenu }) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>M</Text>
        </View>
        <Text style={styles.brandName}>MinAndel</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Åbn menu"
        onPress={onOpenMenu}
        style={styles.menuButton}
      >
        <View style={styles.menuLine} />
        <View style={[styles.menuLine, styles.menuLineShort]} />
        <View style={styles.menuLine} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.forest,
  },
  brandMarkText: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: '700',
  },
  brandName: {
    color: colors.forest,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  menuButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  menuLine: {
    width: 17,
    height: 2,
    borderRadius: 2,
    backgroundColor: colors.forest,
  },
  menuLineShort: {
    alignSelf: 'flex-start',
    marginLeft: 13,
    width: 12,
  },
});
