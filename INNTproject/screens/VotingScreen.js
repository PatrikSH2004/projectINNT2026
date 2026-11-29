import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  ExampleNotice,
  ModuleIntro,
  ModuleScreen,
  SectionHeading,
} from '../components/ModuleScreen';
import { colors } from '../styles/theme';

const proposals = [
  {
    id: 'bike-shed',
    title: 'Skal cykelskuret udvides?',
    description:
      'Forslaget er at udvide cykelskuret med plads til 12 ekstra cykler.',
    deadline: 'Afstemning slutter 15. juni',
    votes: { Ja: 18, Nej: 7 },
  },
  {
    id: 'waste-sorting',
    title: 'Skal vi investere i nye affaldsbeholdere?',
    description:
      'Forslaget er at anskaffe nye beholdere til sortering i gården.',
    deadline: 'Afstemning slutter 15. juni',
    votes: { Ja: 12, Nej: 9 },
  },
];

const choices = ['Ja', 'Nej'];

export default function VotingScreen({ ballots, onCastVote, onOpenMenu }) {
  return (
    <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="DIN STEMME TÆLLER"
        title="Generalforsamlinger"
        description="Læs forslagene fra generalforsamlingen, og afgiv din stemme."
      />
      <ExampleNotice>
        Demo: forslag og stemmetal er eksempeldata. Stemmer gemmes kun, mens appen
        er åben, og tæller ikke som officielle stemmer.
      </ExampleNotice>

      <View style={styles.meetingCard}>
        <View style={styles.meetingBadge}>
          <Text style={styles.meetingBadgeText}>EKSEMPEL</Text>
        </View>
        <Text style={styles.meetingTitle}>Ordinær generalforsamling</Text>
        <Text style={styles.meetingDetails}>Foreningens forslag · 2 afstemninger</Text>
      </View>

      <SectionHeading title="Afstemninger" count={proposals.length} />
      <View style={styles.proposalList}>
        {proposals.map((proposal) => {
          const ballot = ballots[proposal.id];
          const results = {
            ...proposal.votes,
            ...(ballot ? { [ballot]: proposal.votes[ballot] + 1 } : {}),
          };
          const totalVotes = Object.values(results).reduce(
            (total, count) => total + count,
            0,
          );

          return (
            <View key={proposal.id} style={styles.proposalCard}>
              <View style={styles.proposalStatus}>
                <View style={styles.openDot} />
                <Text style={styles.openLabel}>ÅBEN AFSTEMNING</Text>
              </View>
              <Text style={styles.proposalTitle}>{proposal.title}</Text>
              <Text style={styles.proposalDescription}>{proposal.description}</Text>
              <Text style={styles.deadline}>{proposal.deadline}</Text>

              <View style={styles.voteChoices}>
                {choices.map((choice) => {
                  const isSelected = ballot === choice;
                  return (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: isSelected,
                        disabled: Boolean(ballot),
                      }}
                      disabled={Boolean(ballot)}
                      key={choice}
                      onPress={() => onCastVote(proposal.id, choice)}
                      style={[
                        styles.voteButton,
                        isSelected && styles.voteButtonSelected,
                        ballot && !isSelected && styles.voteButtonDisabled,
                      ]}
                    >
                      <Text
                        style={[
                          styles.voteButtonText,
                          isSelected && styles.voteButtonTextSelected,
                          ballot && !isSelected && styles.voteButtonTextDisabled,
                        ]}
                      >
                        {ballot ? (isSelected ? 'Din stemme: ' : '') : 'Stem '}
                        {choice}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {ballot && (
                <View style={styles.castConfirmation}>
                  <Text style={styles.castConfirmationText}>
                    Din stemme er registreret i denne demo.
                  </Text>
                </View>
              )}

              <View style={styles.resultsHeading}>
                <Text style={styles.resultsLabel}>STEMMER INDTIL VIDERE</Text>
                <Text style={styles.resultsTotal}>{totalVotes} stemmer</Text>
              </View>
              {choices.map((choice) => {
                const count = results[choice];
                const percentage = totalVotes
                  ? Math.round((count / totalVotes) * 100)
                  : 0;
                return (
                  <View key={choice} style={styles.resultRow}>
                    <View style={styles.resultTopLine}>
                      <Text style={styles.resultChoice}>{choice}</Text>
                      <Text style={styles.resultCount}>
                        {count} · {percentage}%
                      </Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressBar,
                          choice === 'Ja' ? styles.yesBar : styles.noBar,
                          { width: `${percentage}%` },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          );
        })}
      </View>
    </ModuleScreen>
  );
}

const styles = StyleSheet.create({
  meetingCard: {
    padding: 15,
    borderRadius: 16,
    backgroundColor: colors.forest,
  },
  meetingBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#FFFFFF24',
  },
  meetingBadgeText: {
    color: colors.surface,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  meetingTitle: {
    marginTop: 10,
    color: colors.surface,
    fontSize: 15,
    fontWeight: '700',
  },
  meetingDetails: {
    marginTop: 4,
    color: '#D5E4D9',
    fontSize: 10,
  },
  proposalList: {
    gap: 11,
  },
  proposalCard: {
    padding: 15,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  proposalStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  openDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.leaf,
  },
  openLabel: {
    color: colors.leaf,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  proposalTitle: {
    marginTop: 10,
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  proposalDescription: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 10,
    lineHeight: 16,
  },
  deadline: {
    marginTop: 8,
    color: colors.blue,
    fontSize: 9,
    fontWeight: '600',
  },
  voteChoices: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 13,
  },
  voteButton: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderColor: colors.forest,
    borderWidth: 1,
    backgroundColor: colors.surface,
  },
  voteButtonSelected: {
    backgroundColor: colors.forest,
  },
  voteButtonDisabled: {
    borderColor: colors.border,
  },
  voteButtonText: {
    color: colors.forest,
    fontSize: 10,
    fontWeight: '700',
  },
  voteButtonTextSelected: {
    color: colors.surface,
  },
  voteButtonTextDisabled: {
    color: colors.muted,
  },
  castConfirmation: {
    marginTop: 10,
    padding: 9,
    borderRadius: 10,
    backgroundColor: colors.forestPale,
  },
  castConfirmationText: {
    color: colors.forest,
    fontSize: 9,
    lineHeight: 14,
  },
  resultsHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 17,
    marginBottom: 9,
  },
  resultsLabel: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  resultsTotal: {
    color: colors.muted,
    fontSize: 8,
  },
  resultRow: {
    marginTop: 7,
  },
  resultTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  resultChoice: {
    color: colors.ink,
    fontSize: 9,
    fontWeight: '600',
  },
  resultCount: {
    color: colors.muted,
    fontSize: 9,
  },
  progressTrack: {
    height: 6,
    overflow: 'hidden',
    borderRadius: 4,
    backgroundColor: colors.background,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  yesBar: {
    backgroundColor: colors.leaf,
  },
  noBar: {
    backgroundColor: colors.accent,
  },
});
