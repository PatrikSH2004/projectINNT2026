import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { navigationFeatures } from './navigationFeatures';
import { colors } from '../styles/theme';

export default function Sidebar({
  activeScreen,
  availableFeatures,
  enabledFeatures,
  onClose,
  onLogout,
  onNavigate,
  onToggleFeature,
  userRole,
}) {
  const [showFeatureManager, setShowFeatureManager] = useState(false);
  const roleFeatures = navigationFeatures.filter((feature) =>
    feature.roles.includes(userRole),
  );
  const visibleFeatures = roleFeatures.filter((feature) =>
    enabledFeatures.includes(feature.id),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showFeatureManager ? 'Tilbage til menu' : 'Luk menu'}
            onPress={() => {
              if (showFeatureManager) {
                setShowFeatureManager(false);
              } else {
                onClose();
              }
            }}
            style={styles.closeButton}
          >
            <Text style={styles.closeIcon}>{showFeatureManager ? '‹' : '×'}</Text>
          </Pressable>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>M</Text>
            </View>
            <View>
              <Text style={styles.brandName}>MinAndel</Text>
              <Text style={styles.roleLabel}>
                {userRole === 'board' ? 'BESTYRELSE & VICEVÆRT' : 'BEBOER'}
              </Text>
            </View>
          </View>
        </View>

        {showFeatureManager ? (
          <FeatureManager
            availableFeatures={availableFeatures}
            enabledFeatures={enabledFeatures}
            onToggleFeature={onToggleFeature}
          />
        ) : (
          <>
            <Text style={styles.sectionLabel}>MENU</Text>
            <ScrollView
              style={styles.menu}
              contentContainerStyle={styles.menuContent}
              showsVerticalScrollIndicator={false}
            >
              {visibleFeatures.map((feature) => {
                const isActive = feature.id === activeScreen;
                return (
                  <Pressable
                    key={feature.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    onPress={() => onNavigate(feature.id)}
                    style={[styles.menuItem, isActive && styles.menuItemActive]}
                  >
                    <Text style={[styles.menuIcon, isActive && styles.menuIconActive]}>
                      {feature.icon}
                    </Text>
                    <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
                      {feature.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </>
        )}

        <Pressable
          accessibilityRole="button"
          onPress={() => setShowFeatureManager((current) => !current)}
          style={styles.addFeatureButton}
        >
          <View style={styles.addFeatureIcon}>
            <Text style={styles.addFeatureIconText}>
              {showFeatureManager ? '✓' : '+'}
            </Text>
          </View>
          <View style={styles.addFeatureCopy}>
            <Text style={styles.addFeatureTitle}>
              {showFeatureManager ? 'Færdig' : 'Tilføj funktion'}
            </Text>
            <Text style={styles.addFeatureSubtitle}>Gratis i prototypen</Text>
          </View>
          {!showFeatureManager && <Text style={styles.addFeatureArrow}>›</Text>}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onLogout}
          style={styles.logoutButton}
        >
          <Text style={styles.logoutIcon}>↪</Text>
          <Text style={styles.logoutText}>Log ud</Text>
        </Pressable>
        <Text style={styles.footerNote}>ET FÆLLESSKAB, DER HÆNGER SAMMEN</Text>
      </View>
    </SafeAreaView>
  );
}

function FeatureManager({ availableFeatures, enabledFeatures, onToggleFeature }) {
  return (
    <View style={styles.manager}>
      <Text style={styles.sectionLabel}>TILPAS DIN MENU</Text>
      <Text style={styles.managerTitle}>Vælg funktioner</Text>
      <Text style={styles.managerDescription}>
        Tilføj de funktioner, der passer til jeres forening.
      </Text>
      <View style={styles.freeBadge}>
        <Text style={styles.freeBadgeText}>GRATIS I PROTOTYPEN</Text>
      </View>
      <ScrollView
        style={styles.featureList}
        contentContainerStyle={styles.featureListContent}
        showsVerticalScrollIndicator={false}
      >
        {availableFeatures.map((feature) => {
          const isEnabled = enabledFeatures.includes(feature.id);
          return (
            <Pressable
              key={feature.id}
              accessibilityRole="button"
              accessibilityState={{
                checked: isEnabled,
                disabled: Boolean(feature.alwaysEnabled),
              }}
              disabled={Boolean(feature.alwaysEnabled)}
              onPress={() => onToggleFeature(feature.id)}
              style={styles.featureRow}
            >
              <View
                style={[
                  styles.featureIcon,
                  isEnabled && styles.featureIconEnabled,
                ]}
              >
                <Text
                  style={[
                    styles.featureIconText,
                    isEnabled && styles.featureIconTextEnabled,
                  ]}
                >
                  {feature.icon}
                </Text>
              </View>
              <View style={styles.featureCopy}>
                <Text style={styles.featureName}>{feature.label}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
              {feature.alwaysEnabled ? (
                <Text style={styles.alwaysLabel}>ALTID</Text>
              ) : (
                <View style={[styles.checkbox, isEnabled && styles.checkboxEnabled]}>
                  {isEnabled && <Text style={styles.checkmark}>✓</Text>}
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.forest,
  },
  brandMarkText: {
    color: colors.surface,
    fontSize: 19,
    fontWeight: '700',
  },
  brandName: {
    color: colors.forest,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  roleLabel: {
    marginTop: 2,
    color: colors.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  closeButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  closeIcon: {
    color: colors.ink,
    fontSize: 26,
    lineHeight: 28,
  },
  sectionLabel: {
    marginBottom: 12,
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  menu: {
    flex: 1,
    flexShrink: 1,
  },
  menuContent: {
    gap: 5,
    paddingBottom: 8,
  },
  menuItem: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    borderRadius: 14,
  },
  menuItemActive: {
    backgroundColor: colors.forestPale,
  },
  menuIcon: {
    width: 27,
    color: colors.muted,
    fontSize: 17,
    textAlign: 'center',
  },
  menuIconActive: {
    color: colors.forest,
  },
  menuLabel: {
    flex: 1,
    marginLeft: 8,
    color: colors.ink,
    fontSize: 14,
    fontWeight: '500',
  },
  menuLabelActive: {
    color: colors.forest,
    fontWeight: '700',
  },
  manager: {
    flex: 1,
    flexShrink: 1,
  },
  managerTitle: {
    marginTop: 1,
    color: colors.ink,
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  managerDescription: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  freeBadge: {
    alignSelf: 'flex-start',
    marginTop: 11,
    marginBottom: 12,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
    backgroundColor: colors.forestPale,
  },
  freeBadgeText: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  featureList: {
    flex: 1,
    flexShrink: 1,
  },
  featureListContent: {
    gap: 6,
    paddingBottom: 8,
  },
  featureRow: {
    minHeight: 61,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    borderRadius: 13,
    backgroundColor: colors.background,
  },
  featureIcon: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.surface,
  },
  featureIconEnabled: {
    backgroundColor: colors.forestPale,
  },
  featureIconText: {
    color: colors.muted,
    fontSize: 16,
  },
  featureIconTextEnabled: {
    color: colors.forest,
  },
  featureCopy: {
    flex: 1,
    marginHorizontal: 8,
  },
  featureName: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '700',
  },
  featureDescription: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 9,
    lineHeight: 13,
  },
  checkbox: {
    width: 21,
    height: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
    borderColor: colors.border,
    borderWidth: 1.5,
    backgroundColor: colors.surface,
  },
  checkboxEnabled: {
    borderColor: colors.forest,
    backgroundColor: colors.forest,
  },
  checkmark: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  alwaysLabel: {
    color: colors.forest,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  addFeatureButton: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    borderRadius: 16,
    backgroundColor: colors.forest,
  },
  addFeatureIcon: {
    width: 31,
    height: 31,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#FFFFFF24',
  },
  addFeatureIconText: {
    color: colors.surface,
    fontSize: 21,
    lineHeight: 24,
  },
  addFeatureCopy: {
    flex: 1,
    marginLeft: 10,
  },
  addFeatureTitle: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  addFeatureSubtitle: {
    marginTop: 2,
    color: '#D5E4D9',
    fontSize: 9,
  },
  addFeatureArrow: {
    color: colors.surface,
    fontSize: 24,
  },
  logoutButton: {
    minHeight: 37,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 7,
    borderRadius: 12,
  },
  logoutIcon: {
    color: colors.muted,
    fontSize: 16,
  },
  logoutText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  footerNote: {
    marginTop: 13,
    color: colors.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8,
    textAlign: 'center',
  },
});
