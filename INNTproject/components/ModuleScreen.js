import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import ScreenHeader from './ScreenHeader';
import { colors } from '../styles/theme';

export function ModuleScreen({ children, onOpenMenu }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader onOpenMenu={onOpenMenu} />
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function ModuleIntro({ eyebrow, title, description }) {
  return (
    <View style={styles.intro}>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

export function ExampleNotice({ children }) {
  return (
    <View style={styles.notice}>
      <Text style={styles.noticeIcon}>i</Text>
      <Text style={styles.noticeText}>{children}</Text>
    </View>
  );
}

export function SectionHeading({ title, count }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {count !== undefined && (
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{count}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 34,
  },
  intro: {
    marginTop: 28,
    marginBottom: 18,
  },
  eyebrow: {
    marginBottom: 7,
    color: colors.leaf,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: colors.ink,
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  description: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 20,
    padding: 13,
    borderRadius: 15,
    backgroundColor: colors.accentPale,
  },
  noticeIcon: {
    width: 20,
    height: 20,
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: colors.accent,
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 20,
    textAlign: 'center',
  },
  noticeText: {
    flex: 1,
    color: colors.ink,
    fontSize: 11,
    lineHeight: 17,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  countBadge: {
    minWidth: 27,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7,
    borderRadius: 10,
    backgroundColor: colors.forestPale,
  },
  countText: {
    color: colors.forest,
    fontSize: 11,
    fontWeight: '700',
  },
});
