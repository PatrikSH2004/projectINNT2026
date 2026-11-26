import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ExampleNotice, ModuleIntro, ModuleScreen, SectionHeading } from '../components/ModuleScreen';
import { colors } from '../styles/theme';

export const initialAnnouncements = [
  {
    id: 'welcome',
    title: 'Velkommen til opslagstavlen',
    body: 'Her deler vi praktisk information og nyt fra foreningen. Har du noget, naboerne bør vide, kan du oprette et opslag her.',
    category: 'Information',
    author: 'Bestyrelsen',
    date: 'Eksempel',
    pinned: true,
  },
  {
    id: 'yard-day',
    title: 'Arbejdsdag i gården',
    body: 'Vi mødes i gården lørdag kl. 10.00. Der er kaffe og lidt sødt til alle, der har lyst til at give en hånd med.',
    category: 'Arrangementer',
    author: 'Bestyrelsen',
    date: 'Eksempel',
  },
  {
    id: 'water',
    title: 'Service på vandinstallationerne',
    body: 'Der kan forekomme kortvarige afbrydelser af vandet, mens installationerne bliver gennemgået.',
    category: 'Vedligeholdelse',
    author: 'Viceværten',
    date: 'Eksempel',
  },
];

const categories = ['Alle', 'Information', 'Arrangementer', 'Vedligeholdelse'];
const categoryColors = {
  Information: colors.blue,
  Arrangementer: colors.accent,
  Vedligeholdelse: colors.leaf,
};

export default function AnnouncementsScreen({
  announcements,
  onAddAnnouncement,
  onOpenMenu,
}) {
  const [activeCategory, setActiveCategory] = useState('Alle');
  const [composerVisible, setComposerVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Information');

  const filteredAnnouncements = useMemo(
    () =>
      announcements.filter(
        (announcement) =>
          activeCategory === 'Alle' || announcement.category === activeCategory,
      ),
    [activeCategory, announcements],
  );

  const closeComposer = () => {
    setComposerVisible(false);
    setTitle('');
    setBody('');
    setCategory('Information');
  };

  const submitAnnouncement = () => {
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    if (!trimmedTitle || !trimmedBody) {
      return;
    }

    onAddAnnouncement({
      id: `${Date.now()}`,
      title: trimmedTitle,
      body: trimmedBody,
      category,
      author: 'Dig',
      date: 'Lige nu',
    });
    setActiveCategory('Alle');
    closeComposer();
  };

  return (
    <>
      <ModuleScreen onOpenMenu={onOpenMenu}>
        <ModuleIntro
          eyebrow="NYT FRA NABOERNE"
          title="Opslagstavle"
          description="Del beskeder og hold dig opdateret på livet i foreningen."
        />
        <ExampleNotice>
          Opslagene her er eksempelindhold. Nye opslag gemmes kun midlertidigt,
          mens appen er åben.
        </ExampleNotice>

        <Pressable
          accessibilityRole="button"
          onPress={() => setComposerVisible(true)}
          style={styles.createButton}
        >
          <View style={styles.createIcon}>
            <Text style={styles.createIconText}>+</Text>
          </View>
          <Text style={styles.createButtonText}>Skriv et opslag</Text>
          <Text style={styles.createArrow}>›</Text>
        </Pressable>

        <View style={styles.filterHeading}>
          <SectionHeading title="Seneste opslag" count={filteredAnnouncements.length} />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((item) => {
            const isSelected = activeCategory === item;
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setActiveCategory(item)}
                style={[styles.categoryChip, isSelected && styles.categoryChipActive]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isSelected && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {filteredAnnouncements.length > 0 ? (
          <View style={styles.postList}>
            {filteredAnnouncements.map((announcement) => (
              <AnnouncementCard
                announcement={announcement}
                key={announcement.id}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Ingen opslag i denne kategori</Text>
            <Text style={styles.emptyText}>Vælg en anden kategori, eller skriv et opslag.</Text>
          </View>
        )}
      </ModuleScreen>

      <Modal
        visible={composerVisible}
        animationType="slide"
        onRequestClose={closeComposer}
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.composerSafeArea}>
          <StatusBar style="dark" />
          <KeyboardAvoidingView
            style={styles.composerContainer}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <View style={styles.composerHeader}>
              <Pressable
                accessibilityRole="button"
                onPress={closeComposer}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Annuller</Text>
              </Pressable>
              <Text style={styles.composerHeading}>Nyt opslag</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{
                  disabled: !title.trim() || !body.trim(),
                }}
                disabled={!title.trim() || !body.trim()}
                onPress={submitAnnouncement}
                style={[
                  styles.publishButton,
                  (!title.trim() || !body.trim()) && styles.publishButtonDisabled,
                ]}
              >
                <Text style={styles.publishText}>Del</Text>
              </Pressable>
            </View>

            <ScrollView
              contentContainerStyle={styles.composerContent}
              keyboardShouldPersistTaps="handled"
            >
              <Text style={styles.fieldLabel}>KATEGORI</Text>
              <View style={styles.composerCategories}>
                {categories.slice(1).map((item) => {
                  const isSelected = category === item;
                  return (
                    <Pressable
                      key={item}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isSelected }}
                      onPress={() => setCategory(item)}
                      style={[
                        styles.composerCategory,
                        isSelected && styles.composerCategorySelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.composerCategoryText,
                          isSelected && styles.composerCategoryTextSelected,
                        ]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={[styles.fieldLabel, styles.titleLabel]}>OVERSKRIFT</Text>
              <TextInput
                accessibilityLabel="Opslagets overskrift"
                maxLength={80}
                onChangeText={setTitle}
                placeholder="Hvad vil du dele?"
                placeholderTextColor={colors.muted}
                style={styles.titleInput}
                value={title}
              />

              <Text style={[styles.fieldLabel, styles.bodyLabel]}>BESKED</Text>
              <TextInput
                accessibilityLabel="Opslagets besked"
                multiline
                maxLength={1000}
                onChangeText={setBody}
                placeholder="Skriv din besked til foreningen..."
                placeholderTextColor={colors.muted}
                style={styles.bodyInput}
                textAlignVertical="top"
                value={body}
              />
              <Text style={styles.characterCount}>{body.length}/1000</Text>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </>
  );
}

function AnnouncementCard({ announcement }) {
  const color = categoryColors[announcement.category] || colors.forest;
  return (
    <View style={styles.postCard}>
      <View style={styles.postTopLine}>
        <View style={[styles.categoryBadge, { backgroundColor: `${color}18` }]}>
          <Text style={[styles.categoryBadgeText, { color }]}>
            {announcement.category}
          </Text>
        </View>
        {announcement.pinned && (
          <View style={styles.pinnedBadge}>
            <Text style={styles.pinnedText}>FASTGJORT</Text>
          </View>
        )}
      </View>
      <Text style={styles.postTitle}>{announcement.title}</Text>
      <Text style={styles.postBody}>{announcement.body}</Text>
      <View style={styles.postFooter}>
        <View style={styles.authorAvatar}>
          <Text style={styles.authorInitial}>
            {announcement.author.slice(0, 1).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.postAuthor}>{announcement.author}</Text>
        <View style={styles.footerDot} />
        <Text style={styles.postDate}>{announcement.date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  createButton: {
    minHeight: 57,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    borderRadius: 16,
    backgroundColor: colors.forest,
  },
  createIcon: {
    width: 31,
    height: 31,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#FFFFFF24',
  },
  createIconText: {
    color: colors.surface,
    fontSize: 22,
    lineHeight: 25,
  },
  createButtonText: {
    flex: 1,
    marginLeft: 10,
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  createArrow: {
    color: colors.surface,
    fontSize: 24,
  },
  filterHeading: {
    marginTop: 3,
  },
  categoryList: {
    gap: 8,
    paddingBottom: 13,
  },
  categoryChip: {
    minHeight: 33,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 11,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  categoryChipActive: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
  categoryText: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: colors.surface,
  },
  postList: {
    gap: 10,
  },
  postCard: {
    padding: 15,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  postTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  categoryBadgeText: {
    fontSize: 9,
    fontWeight: '700',
  },
  pinnedBadge: {
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: colors.accentPale,
  },
  pinnedText: {
    color: '#95701F',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  postTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
  postBody: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
  },
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    paddingTop: 10,
    borderTopColor: colors.border,
    borderTopWidth: 1,
  },
  authorAvatar: {
    width: 23,
    height: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.forestPale,
  },
  authorInitial: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: '700',
  },
  postAuthor: {
    marginLeft: 7,
    color: colors.ink,
    fontSize: 10,
    fontWeight: '600',
  },
  footerDot: {
    width: 3,
    height: 3,
    marginHorizontal: 7,
    borderRadius: 2,
    backgroundColor: colors.muted,
  },
  postDate: {
    color: colors.muted,
    fontSize: 10,
  },
  emptyState: {
    alignItems: 'center',
    padding: 23,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyText: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 10,
    textAlign: 'center',
  },
  composerSafeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  composerContainer: {
    flex: 1,
  },
  composerHeader: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  cancelButton: {
    minWidth: 65,
    paddingVertical: 9,
  },
  cancelText: {
    color: colors.muted,
    fontSize: 12,
  },
  composerHeading: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  publishButton: {
    minWidth: 52,
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.forest,
  },
  publishButtonDisabled: {
    opacity: 0.45,
  },
  publishText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: '700',
  },
  composerContent: {
    padding: 20,
    paddingBottom: 40,
  },
  fieldLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  composerCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 10,
  },
  composerCategory: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  composerCategorySelected: {
    borderColor: colors.forest,
    backgroundColor: colors.forestPale,
  },
  composerCategoryText: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '600',
  },
  composerCategoryTextSelected: {
    color: colors.forest,
  },
  titleLabel: {
    marginTop: 23,
  },
  titleInput: {
    minHeight: 48,
    marginTop: 8,
    paddingHorizontal: 13,
    borderRadius: 13,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 13,
  },
  bodyLabel: {
    marginTop: 20,
  },
  bodyInput: {
    minHeight: 160,
    marginTop: 8,
    paddingHorizontal: 13,
    paddingTop: 12,
    borderRadius: 13,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 12,
    lineHeight: 19,
  },
  characterCount: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 9,
    textAlign: 'right',
  },
});
