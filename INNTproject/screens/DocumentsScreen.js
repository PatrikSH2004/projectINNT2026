import { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  ExampleNotice,
  ModuleIntro,
  ModuleScreen,
  SectionHeading,
} from '../components/ModuleScreen';
import SearchField from '../components/SearchField';
import { colors } from '../styles/theme';

const categories = ['Alle', 'Forening', 'Økonomi', 'Referater', 'Drift'];

const documents = [
  {
    title: 'Vedtægter',
    category: 'Forening',
    description: 'Foreningens gældende regler og rammer.',
    format: 'PDF',
    icon: '▧',
    color: colors.forest,
  },
  {
    title: 'Husorden',
    category: 'Forening',
    description: 'Retningslinjer for hverdagen i ejendommen.',
    format: 'PDF',
    icon: '▤',
    color: colors.blue,
  },
  {
    title: 'Årsrapport 2025',
    category: 'Økonomi',
    description: 'Årsregnskab og beretning for foreningen.',
    format: 'PDF',
    icon: '▥',
    color: colors.leaf,
  },
  {
    title: 'Referat fra generalforsamling',
    category: 'Referater',
    description: 'Beslutninger og referat fra seneste møde.',
    format: 'PDF',
    icon: '▤',
    color: colors.accent,
  },
  {
    title: 'Vedligeholdelsesplan',
    category: 'Drift',
    description: 'Planlagte arbejder og langsigtet vedligehold.',
    format: 'PDF',
    icon: '▧',
    color: colors.blue,
  },
  {
    title: 'Energimærkning',
    category: 'Drift',
    description: 'Ejendommens energimærke og anbefalinger.',
    format: 'PDF',
    icon: '▥',
    color: colors.leaf,
  },
  {
    title: 'Budget 2026',
    category: 'Økonomi',
    description: 'Budgetoversigt for indeværende regnskabsår.',
    format: 'PDF',
    icon: '▥',
    color: colors.accent,
  },
];

export default function DocumentsScreen({ onOpenMenu }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Alle');
  const filteredDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('da-DK');
    return documents.filter((document) => {
      const matchesCategory =
        activeCategory === 'Alle' || document.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${document.title} ${document.category} ${document.description}`
          .toLocaleLowerCase('da-DK')
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="FORENINGENS PAPIRER"
        title="Dokumentarkiv"
        description="Vigtige dokumenter samlet ét sted, så de er nemme at finde."
      />
      <ExampleNotice>
        Eksempelvisning med typiske foreningsdokumenter. Filer kan tilføjes af
        foreningen.
      </ExampleNotice>
      <SearchField
        onChangeText={setQuery}
        placeholder="Søg i dokumenter"
        value={query}
      />

      <View style={styles.categoryList}>
        {categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <Pressable
              key={category}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setActiveCategory(category)}
              style={[styles.categoryChip, isSelected && styles.categoryChipActive]}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <SectionHeading title="Dokumenter" count={filteredDocuments.length} />
      {filteredDocuments.length > 0 ? (
        <View style={styles.documentList}>
          {filteredDocuments.map((document) => (
            <View key={document.title} style={styles.documentCard}>
              <View
                style={[
                  styles.documentIcon,
                  { backgroundColor: `${document.color}18` },
                ]}
              >
                <Text style={[styles.documentIconText, { color: document.color }]}>
                  {document.icon}
                </Text>
              </View>
              <View style={styles.documentContent}>
                <Text style={styles.documentTitle}>{document.title}</Text>
                <Text style={styles.documentDescription}>
                  {document.description}
                </Text>
                <View style={styles.documentMeta}>
                  <Text style={styles.documentCategory}>{document.category}</Text>
                  <Text style={styles.metaDivider}>·</Text>
                  <Text style={styles.documentFormat}>{document.format}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Ingen dokumenter fundet</Text>
          <Text style={styles.emptyDescription}>
            Prøv et andet søgeord eller en anden kategori.
          </Text>
        </View>
      )}
    </ModuleScreen>
  );
}

const styles = StyleSheet.create({
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  categoryChip: {
    minHeight: 33,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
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
    fontSize: 11,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: colors.surface,
  },
  documentList: {
    gap: 9,
  },
  documentCard: {
    minHeight: 95,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  documentIcon: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  documentIconText: {
    fontSize: 19,
    fontWeight: '600',
  },
  documentContent: {
    flex: 1,
    marginLeft: 11,
    marginRight: 6,
  },
  documentTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  documentDescription: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
  },
  documentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  documentCategory: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: '700',
  },
  metaDivider: {
    color: colors.muted,
    fontSize: 10,
  },
  documentFormat: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 17,
    backgroundColor: colors.surface,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  emptyDescription: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 11,
    textAlign: 'center',
  },
});
