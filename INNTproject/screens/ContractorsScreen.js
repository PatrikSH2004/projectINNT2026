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

const trades = ['Alle', 'VVS', 'Elektriker'];

const contractors = [
  {
    name: 'Eksempel VVS',
    trade: 'VVS',
    description: 'Vand, varme og sanitetsarbejde',
    initials: 'V',
    approval: 'Bestyrelsesgodkendt',
    color: colors.blue,
  },
  {
    name: 'Eksempel El-service',
    trade: 'Elektriker',
    description: 'El-installationer og fællesarealer',
    initials: 'E',
    approval: 'Bestyrelsesgodkendt',
    color: colors.accent,
  },
];

export default function ContractorsScreen({ onOpenMenu }) {
  const [query, setQuery] = useState('');
  const [activeTrade, setActiveTrade] = useState('Alle');
  const filteredContractors = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('da-DK');
    return contractors.filter((contractor) => {
      const matchesTrade = activeTrade === 'Alle' || contractor.trade === activeTrade;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${contractor.name} ${contractor.trade} ${contractor.description}`
          .toLocaleLowerCase('da-DK')
          .includes(normalizedQuery);
      return matchesTrade && matchesQuery;
    });
  }, [activeTrade, query]);

  return (
    <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="TRYG HJÆLP TIL EJENDOMMEN"
        title="Godkendte håndværkere"
        description="VVS'ere og elektrikere, som bestyrelsen har valgt til foreningen."
      />
      <ExampleNotice>
        Eksempelvisning. Listen er ikke en reel godkendelse; kontrollér altid
        håndværkere med bestyrelsen.
      </ExampleNotice>
      <SearchField
        onChangeText={setQuery}
        placeholder="Søg efter fag eller opgave"
        value={query}
      />

      <View style={styles.tradeList}>
        {trades.map((trade) => {
          const isSelected = activeTrade === trade;
          return (
            <Pressable
              key={trade}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setActiveTrade(trade)}
              style={[styles.tradeChip, isSelected && styles.tradeChipActive]}
            >
              <Text style={[styles.tradeText, isSelected && styles.tradeTextActive]}>
                {trade}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <SectionHeading title="Foreningens håndværkere" count={filteredContractors.length} />
      {filteredContractors.length > 0 ? (
        <View style={styles.contractorList}>
          {filteredContractors.map((contractor) => (
            <View key={contractor.name} style={styles.contractorCard}>
              <View
                style={[
                  styles.contractorAvatar,
                  { backgroundColor: `${contractor.color}18` },
                ]}
              >
                <Text style={[styles.contractorInitial, { color: contractor.color }]}>
                  {contractor.initials}
                </Text>
              </View>
              <View style={styles.contractorDetails}>
                <View style={styles.nameRow}>
                  <Text style={styles.contractorName}>{contractor.name}</Text>
                  <View style={styles.tradeBadge}>
                    <Text style={styles.tradeBadgeText}>{contractor.trade}</Text>
                  </View>
                </View>
                <Text style={styles.contractorDescription}>
                  {contractor.description}
                </Text>
                <View style={styles.approvalRow}>
                  <View style={styles.approvalDot} />
                  <Text style={styles.approvalText}>{contractor.approval}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Ingen håndværkere fundet</Text>
          <Text style={styles.emptyDescription}>
            Prøv et andet søgeord eller fagområde.
          </Text>
        </View>
      )}
      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Før du bestiller</Text>
        <Text style={styles.noteText}>
          Tjek med bestyrelsen, om opgaven skal godkendes, før du kontakter en
          håndværker på foreningens vegne.
        </Text>
      </View>
    </ModuleScreen>
  );
}

const styles = StyleSheet.create({
  tradeList: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  tradeChip: {
    minHeight: 34,
    justifyContent: 'center',
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  tradeChipActive: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
  tradeText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  tradeTextActive: {
    color: colors.surface,
  },
  contractorList: {
    gap: 10,
  },
  contractorCard: {
    minHeight: 102,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 13,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  contractorAvatar: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  contractorInitial: {
    fontSize: 17,
    fontWeight: '700',
  },
  contractorDetails: {
    flex: 1,
    marginHorizontal: 10,
  },
  nameRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
  },
  contractorName: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  tradeBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 7,
    backgroundColor: colors.forestPale,
  },
  tradeBadgeText: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: '700',
  },
  contractorDescription: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
  },
  approvalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 7,
  },
  approvalDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.leaf,
  },
  approvalText: {
    color: colors.leaf,
    fontSize: 9,
    fontWeight: '700',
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
  noteCard: {
    marginTop: 16,
    padding: 15,
    borderRadius: 16,
    backgroundColor: colors.forestPale,
  },
  noteTitle: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: '700',
  },
  noteText: {
    marginTop: 5,
    color: colors.ink,
    fontSize: 11,
    lineHeight: 17,
  },
});
