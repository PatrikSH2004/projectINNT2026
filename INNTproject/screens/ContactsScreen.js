import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  ExampleNotice,
  ModuleIntro,
  ModuleScreen,
  SectionHeading,
} from '../components/ModuleScreen';
import SearchField from '../components/SearchField';
import { colors } from '../styles/theme';

const contacts = [
  {
    role: 'Bestyrelsesformand',
    group: 'Bestyrelsen',
    initials: 'BF',
    color: colors.forest,
  },
  {
    role: 'Næstformand',
    group: 'Bestyrelsen',
    initials: 'NF',
    color: colors.blue,
  },
  {
    role: 'Kasserer',
    group: 'Bestyrelsen',
    initials: 'KA',
    color: colors.accent,
  },
  {
    role: 'Bestyrelsesmedlem',
    group: 'Bestyrelsen',
    initials: 'BM',
    color: colors.leaf,
  },
  {
    role: 'Vicevært',
    group: 'Drift',
    initials: 'VV',
    color: colors.blue,
  },
];

export default function ContactsScreen({ onOpenMenu }) {
  const [query, setQuery] = useState('');
  const filteredContacts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('da-DK');
    return contacts.filter((contact) =>
      `${contact.role} ${contact.group}`
        .toLocaleLowerCase('da-DK')
        .includes(normalizedQuery),
    );
  }, [query]);
  const boardContacts = filteredContacts.filter(
    (contact) => contact.group === 'Bestyrelsen',
  );
  const caretakerContacts = filteredContacts.filter(
    (contact) => contact.group === 'Drift',
  );

  return (
    <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="MENNESKENE I FORENINGEN"
        title="Kontaktliste"
        description="Find bestyrelsen og viceværten, når du har brug for hjælp."
      />
      <ExampleNotice>
        Kontaktoplysninger er ikke tilføjet endnu. Foreningen kan udfylde navn,
        telefon og e-mail for hver rolle.
      </ExampleNotice>
      <SearchField
        onChangeText={setQuery}
        placeholder="Søg efter rolle"
        value={query}
      />

      <SectionHeading title="Bestyrelsen" count={boardContacts.length} />
      {boardContacts.length > 0 ? (
        <View style={styles.contactList}>
          {boardContacts.map((contact) => (
            <ContactCard contact={contact} key={contact.role} />
          ))}
        </View>
      ) : (
        <EmptyGroup />
      )}

      <SectionHeading title="Drift & ejendom" count={caretakerContacts.length} />
      {caretakerContacts.length > 0 ? (
        <View style={styles.contactList}>
          {caretakerContacts.map((contact) => (
            <ContactCard contact={contact} key={contact.role} />
          ))}
        </View>
      ) : (
        <EmptyGroup />
      )}
    </ModuleScreen>
  );
}

function ContactCard({ contact }) {
  return (
    <View style={styles.contactCard}>
      <View
        style={[
          styles.avatar,
          { backgroundColor: `${contact.color}18` },
        ]}
      >
        <Text style={[styles.avatarText, { color: contact.color }]}>
          {contact.initials}
        </Text>
      </View>
      <View style={styles.contactDetails}>
        <Text style={styles.contactRole}>{contact.role}</Text>
        <Text style={styles.contactName}>Kontaktperson tilføjes</Text>
        <View style={styles.contactInfo}>
          <Text style={styles.contactInfoText}>Telefon tilføjes</Text>
          <Text style={styles.infoSeparator}>·</Text>
          <Text style={styles.contactInfoText}>E-mail tilføjes</Text>
        </View>
      </View>
    </View>
  );
}

function EmptyGroup() {
  return (
    <View style={styles.emptyGroup}>
      <Text style={styles.emptyText}>Ingen matchende roller.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contactList: {
    gap: 9,
  },
  contactCard: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  avatar: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
  },
  contactDetails: {
    flex: 1,
    marginLeft: 11,
  },
  contactRole: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  contactName: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 10,
  },
  contactInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  contactInfoText: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: '600',
  },
  infoSeparator: {
    color: colors.muted,
    fontSize: 10,
  },
  emptyGroup: {
    padding: 16,
    borderRadius: 15,
    backgroundColor: colors.surface,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 12,
  },
});
