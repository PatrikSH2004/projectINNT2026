import { SafeAreaView, StatusBar, StyleSheet, Text, View, Pressable } from 'react-native';
import { colors } from '../styles/theme';

const roles = [
  {
    id: 'tenant',
    icon: '⌂',
    title: 'Beboer',
    description: 'Kalender, opslag, dokumenter og praktiske funktioner.',
  },
  {
    id: 'board',
    icon: '▤',
    title: 'Bestyrelse & vicevært',
    description: 'Alle funktioner, inklusive foreningens regnskab.',
  },
];

export default function LoginScreen({ onSelectRole }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>M</Text>
          </View>
          <Text style={styles.brandName}>MinAndel</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>VELKOMMEN TIL FÆLLESSKABET</Text>
          <Text style={styles.title}>Log ind</Text>
          <Text style={styles.subtitle}>
            Vælg den adgang, der passer til din rolle i foreningen.
          </Text>
        </View>

        <View style={styles.roleList}>
          {roles.map((role) => (
            <Pressable
              key={role.id}
              accessibilityRole="button"
              onPress={() => onSelectRole(role.id)}
              style={({ pressed }) => [
                styles.roleCard,
                pressed && styles.roleCardPressed,
              ]}
            >
              <View style={styles.roleIcon}>
                <Text style={styles.roleIconText}>{role.icon}</Text>
              </View>
              <View style={styles.roleCopy}>
                <Text style={styles.roleTitle}>{role.title}</Text>
                <Text style={styles.roleDescription}>{role.description}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeIcon}>i</Text>
          <Text style={styles.noticeText}>
            Prototype-login: vælg en rolle for at fortsætte. Der bruges endnu
            ikke adgangskode eller rigtig brugerkonto.
          </Text>
        </View>
        <Text style={styles.footer}>ET FÆLLESSKAB, DER HÆNGER SAMMEN</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.forest,
  },
  brandMarkText: {
    color: colors.surface,
    fontSize: 22,
    fontWeight: '700',
  },
  brandName: {
    color: colors.forest,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  intro: {
    marginTop: 54,
    marginBottom: 23,
  },
  eyebrow: {
    marginBottom: 8,
    color: colors.leaf,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
  },
  title: {
    color: colors.ink,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 7,
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  roleList: {
    gap: 11,
  },
  roleCard: {
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  roleCardPressed: {
    backgroundColor: colors.forestPale,
    borderColor: colors.forest,
  },
  roleIcon: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.forestPale,
  },
  roleIconText: {
    color: colors.forest,
    fontSize: 20,
  },
  roleCopy: {
    flex: 1,
    marginLeft: 12,
    marginRight: 7,
  },
  roleTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  roleDescription: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  arrow: {
    color: colors.forest,
    fontSize: 25,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginTop: 20,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.accentPale,
  },
  noticeIcon: {
    width: 19,
    height: 19,
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: colors.accent,
    color: colors.surface,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 19,
    textAlign: 'center',
  },
  noticeText: {
    flex: 1,
    color: colors.ink,
    fontSize: 10,
    lineHeight: 15,
  },
  footer: {
    marginTop: 40,
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'center',
  },
});
