import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './screens/LoginScreen';
import CalendarScreen from './screens/CalendarScreen';
import ContactsScreen from './screens/ContactsScreen';
import ContractorsScreen from './screens/ContractorsScreen';
import AccountingScreen from './screens/AccountingScreen';
import DocumentsScreen from './screens/DocumentsScreen';
import RoomBookingsScreen from './screens/RoomBookingsScreen';
import MaintenanceRequestsScreen from './screens/MaintenanceRequestsScreen';
import VotingScreen from './screens/VotingScreen';
import AnnouncementsScreen, {
  initialAnnouncements,
} from './screens/AnnouncementsScreen';
import Sidebar from './components/Sidebar';
import {
  initialEnabledFeatures,
  navigationFeatures,
  tenantFeatures,
} from './components/navigationFeatures';
import { colors } from './styles/theme';

export default function App() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [activeScreen, setActiveScreen] = useState('calendar');
  const [userRole, setUserRole] = useState(null);
  const [enabledFeaturesByRole, setEnabledFeaturesByRole] = useState({
    tenant: tenantFeatures,
    board: initialEnabledFeatures,
  });
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [maintenanceRequests, setMaintenanceRequests] = useState([]);
  const [ballots, setBallots] = useState({});
  const drawerProgress = useRef(new Animated.Value(0)).current;
  const { width: screenWidth } = useWindowDimensions();
  const drawerWidth = Math.min(screenWidth * 0.84, 340);

  useEffect(() => {
    if (drawerVisible) {
      drawerProgress.setValue(0);
      Animated.timing(drawerProgress, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }).start();
    }
  }, [drawerProgress, drawerVisible]);

  const closeDrawer = () => {
    Animated.timing(drawerProgress, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setDrawerVisible(false);
      }
    });
  };

  const drawerTranslateX = drawerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [-drawerWidth, 0],
  });
  const backdropOpacity = drawerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.42],
  });

  const openScreen = (screen) => {
    setActiveScreen(screen);
    closeDrawer();
  };

  const signIn = (role) => {
    setUserRole(role);
    setActiveScreen('calendar');
    setDrawerVisible(false);
  };

  const signOut = () => {
    setDrawerVisible(false);
    setActiveScreen('calendar');
    setUserRole(null);
  };

  const enabledFeatures = userRole ? enabledFeaturesByRole[userRole] : [];
  const availableFeatures = navigationFeatures.filter((feature) =>
    feature.roles.includes(userRole),
  );

  const toggleFeature = (featureId) => {
    if (!userRole) {
      return;
    }
    const feature = navigationFeatures.find((item) => item.id === featureId);
    if (!feature || feature.alwaysEnabled || !feature.roles.includes(userRole)) {
      return;
    }

    const isEnabled = enabledFeatures.includes(featureId);
    setEnabledFeaturesByRole((current) => ({
      ...current,
      [userRole]: isEnabled
        ? current[userRole].filter((id) => id !== featureId)
        : [...current[userRole], featureId],
    }));

    if (isEnabled && activeScreen === featureId) {
      setActiveScreen('calendar');
    }
  };

  const addAnnouncement = (announcement) => {
    setAnnouncements((current) => [announcement, ...current]);
  };
  const addMaintenanceRequest = (request) => {
    setMaintenanceRequests((current) => [request, ...current]);
  };
  const castVote = (proposalId, choice) => {
    setBallots((current) =>
      current[proposalId] ? current : { ...current, [proposalId]: choice },
    );
  };
  const screenProps = { onOpenMenu: () => setDrawerVisible(true) };

  if (!userRole) {
    return <LoginScreen onSelectRole={signIn} />;
  }

  return (
    <View style={styles.app}>
      <StatusBar style="dark" />
      {activeScreen === 'calendar' && <CalendarScreen {...screenProps} />}
      {activeScreen === 'documents' && <DocumentsScreen {...screenProps} />}
      {activeScreen === 'contacts' && <ContactsScreen {...screenProps} />}
      {activeScreen === 'contractors' && <ContractorsScreen {...screenProps} />}
      {activeScreen === 'accounting' && userRole === 'board' && (
        <AccountingScreen {...screenProps} />
      )}
      {activeScreen === 'roomBookings' && <RoomBookingsScreen {...screenProps} />}
      {activeScreen === 'maintenance' && (
        <MaintenanceRequestsScreen
          {...screenProps}
          requests={maintenanceRequests}
          onSubmitRequest={addMaintenanceRequest}
        />
      )}
      {activeScreen === 'voting' && (
        <VotingScreen {...screenProps} ballots={ballots} onCastVote={castVote} />
      )}
      {activeScreen === 'announcements' && (
        <AnnouncementsScreen
          {...screenProps}
          announcements={announcements}
          onAddAnnouncement={addAnnouncement}
        />
      )}

      <Modal
        visible={drawerVisible}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeDrawer}
      >
        <View style={styles.drawerOverlay}>
          <Animated.View
            pointerEvents="none"
            style={[styles.backdrop, { opacity: backdropOpacity }]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Luk menu"
            onPress={closeDrawer}
            style={StyleSheet.absoluteFill}
          />
          <Animated.View
            style={[
              styles.drawer,
              { width: drawerWidth, transform: [{ translateX: drawerTranslateX }] },
            ]}
          >
            <Sidebar
              activeScreen={activeScreen}
              enabledFeatures={enabledFeatures}
              availableFeatures={availableFeatures}
              userRole={userRole}
              onClose={closeDrawer}
              onLogout={signOut}
              onNavigate={openScreen}
              onToggleFeature={toggleFeature}
            />
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.ink,
  },
  drawer: {
    height: '100%',
    backgroundColor: colors.surface,
    elevation: 18,
    shadowColor: colors.ink,
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
  },
});
