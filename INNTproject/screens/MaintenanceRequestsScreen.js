import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  ExampleNotice,
  ModuleIntro,
  ModuleScreen,
  SectionHeading,
} from '../components/ModuleScreen';
import { colors } from '../styles/theme';

const maxPhotos = 3;
const maxMessageLength = 300;

export default function MaintenanceRequestsScreen({
  onOpenMenu,
  onSubmitRequest,
  requests,
}) {
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState([]);
  const [confirmation, setConfirmation] = useState(false);

  const addPhotos = async () => {
    const remainingSlots = maxPhotos - photos.length;
    if (remainingSlots <= 0) {
      Alert.alert('Maks. antal billeder', `Du kan vedhæfte op til ${maxPhotos} billeder.`);
      return;
    }

    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Adgang til billeder',
          'Giv appen adgang til dine billeder for at vedhæfte dem.',
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        selectionLimit: remainingSlots,
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhotos((current) => [
          ...current,
          ...result.assets.slice(0, maxPhotos - current.length).map((asset) => ({
            uri: asset.uri,
          })),
        ]);
        setConfirmation(false);
      }
    } catch (error) {
      const details = error instanceof Error ? ` ${error.message}` : '';
      Alert.alert(
        'Kunne ikke åbne billeder',
        `Prøv igen om lidt. Hvis problemet fortsætter, skal du kontakte viceværten.${details}`,
      );
    }
  };

  const submitRequest = () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      Alert.alert('Skriv en besked', 'Fortæl kort, hvad du har brug for hjælp til.');
      return;
    }

    onSubmitRequest({
      id: `${Date.now()}`,
      message: trimmedMessage,
      photos,
      date: 'Lige nu',
    });
    setMessage('');
    setPhotos([]);
    setConfirmation(true);
  };

  return (
    <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="HJÆLP FRA VICEVÆRTEN"
        title="Fejlmeldinger"
        description="Beskriv problemet, og vedhæft gerne billeder, så viceværten bedre kan hjælpe."
      />
      <ExampleNotice>
        Demo: fejlmeldinger gemmes kun midlertidigt på denne enhed. De sendes ikke
        til viceværten.
      </ExampleNotice>

      <View style={styles.formCard}>
        <Text style={styles.fieldLabel}>BESKRIV PROBLEMET</Text>
        <TextInput
          accessibilityLabel="Kort besked til viceværten"
          maxLength={maxMessageLength}
          multiline
          onChangeText={(value) => {
            setMessage(value);
            setConfirmation(false);
          }}
          placeholder="Hvad skal viceværten hjælpe med?"
          placeholderTextColor={colors.muted}
          style={styles.messageInput}
          textAlignVertical="top"
          value={message}
        />
        <Text style={styles.characterCount}>
          {message.length}/{maxMessageLength}
        </Text>

        <Text style={styles.fieldLabel}>BILLEDER · OP TIL {maxPhotos}</Text>
        <View style={styles.photoList}>
          {photos.map((photo, index) => (
            <View key={`${photo.uri}-${index}`} style={styles.photoWrap}>
              <Image
                accessibilityLabel={`Vedhæftet billede ${index + 1}`}
                source={{ uri: photo.uri }}
                style={styles.photo}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Fjern billede ${index + 1}`}
                onPress={() => {
                  setPhotos((current) => current.filter((_, itemIndex) => itemIndex !== index));
                  setConfirmation(false);
                }}
                style={styles.removePhoto}
              >
                <Text style={styles.removePhotoText}>×</Text>
              </Pressable>
            </View>
          ))}
          {photos.length < maxPhotos && (
            <Pressable
              accessibilityRole="button"
              onPress={addPhotos}
              style={styles.addPhotoButton}
            >
              <Text style={styles.addPhotoIcon}>＋</Text>
              <Text style={styles.addPhotoText}>Tilføj billede</Text>
            </Pressable>
          )}
        </View>

        {confirmation && (
          <View style={styles.confirmation}>
            <Text style={styles.confirmationText}>
              Fejlmeldingen er oprettet i denne demo.
            </Text>
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !message.trim() }}
          disabled={!message.trim()}
          onPress={submitRequest}
          style={[styles.submitButton, !message.trim() && styles.submitButtonDisabled]}
        >
          <Text style={styles.submitButtonText}>Send fejlmelding</Text>
          <Text style={styles.submitButtonArrow}>›</Text>
        </Pressable>
      </View>

      <SectionHeading title="Dine fejlmeldinger" count={requests.length} />
      {requests.length ? (
        <View style={styles.requestList}>
          {requests.map((request) => (
            <View key={request.id} style={styles.requestCard}>
              <View style={styles.requestHeader}>
                <Text style={styles.requestStatus}>MODTAGET I DEMO</Text>
                <Text style={styles.requestDate}>{request.date}</Text>
              </View>
              <Text style={styles.requestMessage}>{request.message}</Text>
              {request.photos.length > 0 && (
                <View style={styles.requestPhotos}>
                  {request.photos.map((photo, index) => (
                    <Image
                      accessibilityLabel={`Fejlmeldingens billede ${index + 1}`}
                      key={`${photo.uri}-${index}`}
                      source={{ uri: photo.uri }}
                      style={styles.requestPhoto}
                    />
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            Dine fejlmeldinger vises her, når du har sendt en.
          </Text>
        </View>
      )}
    </ModuleScreen>
  );
}

const styles = StyleSheet.create({
  formCard: {
    padding: 15,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  fieldLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.9,
  },
  messageInput: {
    minHeight: 105,
    marginTop: 9,
    padding: 12,
    borderRadius: 13,
    backgroundColor: colors.background,
    color: colors.ink,
    fontSize: 12,
    lineHeight: 18,
  },
  characterCount: {
    marginTop: 5,
    marginBottom: 17,
    color: colors.muted,
    fontSize: 9,
    textAlign: 'right',
  },
  photoList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 10,
  },
  photoWrap: {
    position: 'relative',
  },
  photo: {
    width: 76,
    height: 76,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  removePhoto: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 23,
    height: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.ink,
  },
  removePhotoText: {
    marginTop: -2,
    color: colors.surface,
    fontSize: 18,
    lineHeight: 22,
  },
  addPhotoButton: {
    width: 112,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderColor: colors.border,
    borderWidth: 1,
    borderStyle: 'dashed',
    backgroundColor: colors.background,
  },
  addPhotoIcon: {
    color: colors.forest,
    fontSize: 19,
  },
  addPhotoText: {
    marginTop: 2,
    color: colors.muted,
    fontSize: 9,
    fontWeight: '600',
  },
  confirmation: {
    marginTop: 14,
    padding: 10,
    borderRadius: 11,
    backgroundColor: colors.forestPale,
  },
  confirmationText: {
    color: colors.forest,
    fontSize: 10,
    lineHeight: 15,
  },
  submitButton: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingHorizontal: 14,
    borderRadius: 13,
    backgroundColor: colors.forest,
  },
  submitButtonDisabled: {
    opacity: 0.45,
  },
  submitButtonText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
  submitButtonArrow: {
    color: colors.surface,
    fontSize: 22,
  },
  requestList: {
    gap: 10,
  },
  requestCard: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  requestStatus: {
    color: colors.leaf,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  requestDate: {
    color: colors.muted,
    fontSize: 9,
  },
  requestMessage: {
    marginTop: 9,
    color: colors.ink,
    fontSize: 12,
    lineHeight: 18,
  },
  requestPhotos: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 10,
  },
  requestPhoto: {
    width: 55,
    height: 55,
    borderRadius: 9,
    backgroundColor: colors.background,
  },
  emptyState: {
    padding: 17,
    borderRadius: 15,
    backgroundColor: colors.surface,
  },
  emptyStateText: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
  },
});
