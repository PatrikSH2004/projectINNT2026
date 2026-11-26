import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  ExampleNotice,
  ModuleIntro,
  ModuleScreen,
  SectionHeading,
} from '../components/ModuleScreen';
import { colors } from '../styles/theme';

const transactions = [
  {
    title: 'Boligafgift',
    category: 'Indtægt',
    date: '1. november',
    amount: 68400,
    icon: '↓',
    color: colors.leaf,
  },
  {
    title: 'Vand & varme',
    category: 'Udgift',
    date: '28. oktober',
    amount: -12850,
    icon: '↗',
    color: colors.blue,
  },
  {
    title: 'Rengøring',
    category: 'Udgift',
    date: '24. oktober',
    amount: -7200,
    icon: '↗',
    color: colors.accent,
  },
  {
    title: 'Fællesvaskeri',
    category: 'Indtægt',
    date: '20. oktober',
    amount: 3450,
    icon: '↓',
    color: colors.leaf,
  },
  {
    title: 'Forsikring',
    category: 'Udgift',
    date: '15. oktober',
    amount: -5600,
    icon: '↗',
    color: colors.blue,
  },
];

const filters = ['Alle', 'Indtægter', 'Udgifter'];
const annualReports = {
  2026: {
    income: [
      { label: 'Boligafgifter', amount: 1180800 },
      { label: 'Fællesvaskeri', amount: 42000 },
      { label: 'Renteindtægter', amount: 22800 },
    ],
    expenses: [
      { label: 'Drift & vedligehold', amount: 420000 },
      { label: 'Forsyning', amount: 310000 },
      { label: 'Forsikring', amount: 112000 },
      { label: 'Administration', amount: 95000 },
      { label: 'Forbedringer', amount: 181200 },
    ],
  },
  2025: {
    income: [
      { label: 'Boligafgifter', amount: 1123200 },
      { label: 'Fællesvaskeri', amount: 39600 },
      { label: 'Renteindtægter', amount: 7200 },
    ],
    expenses: [
      { label: 'Drift & vedligehold', amount: 388000 },
      { label: 'Forsyning', amount: 294000 },
      { label: 'Forsikring', amount: 104000 },
      { label: 'Administration', amount: 92000 },
      { label: 'Forbedringer', amount: 146000 },
    ],
  },
};

const currency = new Intl.NumberFormat('da-DK', {
  style: 'currency',
  currency: 'DKK',
  maximumFractionDigits: 0,
});

export default function AccountingScreen({ onOpenMenu }) {
  const [activeFilter, setActiveFilter] = useState('Alle');
  const [selectedYear, setSelectedYear] = useState(2026);
  const [bookedTransactions, setBookedTransactions] = useState([]);
  const [composerVisible, setComposerVisible] = useState(false);
  const [entryTitle, setEntryTitle] = useState('');
  const [entryAmount, setEntryAmount] = useState('');
  const [entryType, setEntryType] = useState('Udgift');
  const allTransactions = [...bookedTransactions, ...transactions];
  const newYearTransactions = bookedTransactions.filter(
    (transaction) => transaction.year === selectedYear,
  );
  const baseReport = annualReports[selectedYear] || { income: [], expenses: [] };
  const addedIncome = newYearTransactions
    .filter((transaction) => transaction.category === 'Indtægt')
    .reduce((total, transaction) => total + transaction.amount, 0);
  const addedExpenses = newYearTransactions
    .filter((transaction) => transaction.category === 'Udgift')
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);
  const report = {
    income: [
      ...baseReport.income,
      ...(addedIncome > 0
        ? [{ label: 'Manuelle indtægter', amount: addedIncome }]
        : []),
    ],
    expenses: [
      ...baseReport.expenses,
      ...(addedExpenses > 0
        ? [{ label: 'Manuelle udgifter', amount: addedExpenses }]
        : []),
    ],
  };
  const totalIncome = report.income.reduce((total, item) => total + item.amount, 0);
  const totalExpenses = report.expenses.reduce((total, item) => total + item.amount, 0);
  const annualResult = totalIncome - totalExpenses;
  const newIncome = bookedTransactions
    .filter((transaction) => transaction.category === 'Indtægt')
    .reduce((total, transaction) => total + transaction.amount, 0);
  const newExpenses = bookedTransactions
    .filter((transaction) => transaction.category === 'Udgift')
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);
  const displayedBalance = 128450 + newIncome - newExpenses;
  const parsedAmount = parseAmount(entryAmount);
  const filteredTransactions = useMemo(
    () =>
      allTransactions.filter((transaction) => {
        if (activeFilter === 'Indtægter') {
          return transaction.category === 'Indtægt';
        }
        if (activeFilter === 'Udgifter') {
          return transaction.category === 'Udgift';
        }
        return true;
      }),
    [activeFilter, bookedTransactions],
  );

  const closeComposer = () => {
    setComposerVisible(false);
    setEntryTitle('');
    setEntryAmount('');
    setEntryType('Udgift');
  };

  const saveTransaction = () => {
    const trimmedTitle = entryTitle.trim();
    if (!trimmedTitle || parsedAmount === null) {
      return;
    }

    const isIncome = entryType === 'Indtægt';
    const now = new Date();
    setBookedTransactions((current) => [
      {
        id: `${Date.now()}`,
        title: trimmedTitle,
        category: entryType,
        date: new Intl.DateTimeFormat('da-DK', {
          day: 'numeric',
          month: 'long',
        }).format(now),
        year: now.getFullYear(),
        amount: isIncome ? parsedAmount : -parsedAmount,
        icon: isIncome ? '↓' : '↗',
        color: isIncome ? colors.leaf : colors.blue,
      },
      ...current,
    ]);
    setActiveFilter('Alle');
    closeComposer();
  };

  return (
    <>
      <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="FORENINGENS ØKONOMI"
        title="Regnskab"
        description="Et samlet overblik over foreningens indtægter og udgifter."
      />
      <ExampleNotice>
        Demonstrationsdata – beløb og posteringer er fiktive og må ikke bruges
        som foreningens regnskab.
      </ExampleNotice>
      <Pressable
        accessibilityRole="button"
        onPress={() => setComposerVisible(true)}
        style={styles.addEntryButton}
      >
        <Text style={styles.addEntryPlus}>+</Text>
        <Text style={styles.addEntryText}>Tilføj indtægt eller udgift</Text>
      </Pressable>

      <View style={styles.balanceCard}>
        <View style={styles.balanceHeader}>
          <Text style={styles.balanceLabel}>EKSEMPEL · DISPONIBEL SALDO</Text>
          <View style={styles.balanceIcon}>
            <Text style={styles.balanceIconText}>◫</Text>
          </View>
        </View>
        <Text style={styles.balanceAmount}>{currency.format(displayedBalance)}</Text>
        <Text style={styles.balanceCaption}>Regnskabsår 2026</Text>
        <View style={styles.balanceDivider} />
        <View style={styles.summaryRow}>
          <SummaryAmount
            label="Indtægter"
            amount={currency.format(71850 + newIncome)}
            positive
          />
          <View style={styles.summaryDivider} />
          <SummaryAmount
            label="Udgifter"
            amount={currency.format(-25650 - newExpenses)}
          />
        </View>
      </View>

      <View style={styles.annualHeading}>
        <SectionHeading title="Årsregnskab" />
      </View>
      <View style={styles.annualCard}>
        <Text style={styles.annualIntro}>
          Årets samlede indtægter, udgifter og resultat.
        </Text>
        <View style={styles.yearSelector}>
          {Object.keys(annualReports).map((year) => {
            const yearNumber = Number(year);
            const isSelected = selectedYear === yearNumber;
            return (
              <Pressable
                key={year}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedYear(yearNumber)}
                style={[styles.yearChip, isSelected && styles.yearChipActive]}
              >
                <Text style={[styles.yearText, isSelected && styles.yearTextActive]}>
                  {year}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.annualResult}>
          <Text style={styles.annualResultLabel}>ÅRETS RESULTAT · {selectedYear}</Text>
          <Text style={styles.annualResultAmount}>{currency.format(annualResult)}</Text>
          <Text style={styles.annualResultCaption}>
            {annualResult >= 0 ? 'Overskud' : 'Underskud'} før eventuelle overførsler
          </Text>
        </View>

        <AnnualBreakdown
          title="Indtægter"
          items={report.income}
          total={totalIncome}
          color={colors.leaf}
        />
        <AnnualBreakdown
          title="Udgifter"
          items={report.expenses}
          total={totalExpenses}
          color={colors.blue}
        />
      </View>

      <View style={styles.sectionHeading}>
        <SectionHeading title="Seneste posteringer" count={filteredTransactions.length} />
      </View>
      <View style={styles.filterList}>
        {filters.map((filter) => {
          const isSelected = filter === activeFilter;
          return (
            <Pressable
              key={filter}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setActiveFilter(filter)}
              style={[styles.filterChip, isSelected && styles.filterChipActive]}
            >
              <Text style={[styles.filterText, isSelected && styles.filterTextActive]}>
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {filteredTransactions.length > 0 ? (
        <View style={styles.transactionList}>
          {filteredTransactions.map((transaction) => (
            <View key={transaction.title} style={styles.transactionCard}>
              <View
                style={[
                  styles.transactionIcon,
                  { backgroundColor: `${transaction.color}18` },
                ]}
              >
                <Text style={[styles.transactionIconText, { color: transaction.color }]}>
                  {transaction.icon}
                </Text>
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>{transaction.title}</Text>
                <Text style={styles.transactionDate}>{transaction.date}</Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  transaction.amount > 0 && styles.positiveAmount,
                ]}
              >
                {currency.format(transaction.amount)}
              </Text>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Ingen posteringer i denne kategori.</Text>
        </View>
      )}
      </ModuleScreen>

      <Modal
        visible={composerVisible}
        animationType="slide"
        onRequestClose={closeComposer}
        presentationStyle="pageSheet"
      >
        <KeyboardAvoidingView
          style={styles.composer}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.composerHeader}>
            <Pressable accessibilityRole="button" onPress={closeComposer}>
              <Text style={styles.cancelText}>Annuller</Text>
            </Pressable>
            <Text style={styles.composerTitle}>Ny postering</Text>
            <View style={styles.headerSpacer} />
          </View>
          <View style={styles.composerContent}>
            <ExampleNotice>
              Demo-postering gemmes kun, mens appen er åben.
            </ExampleNotice>

            <Text style={styles.fieldLabel}>TYPE</Text>
            <View style={styles.typeSelector}>
              {['Indtægt', 'Udgift'].map((type) => {
                const isSelected = entryType === type;
                return (
                  <Pressable
                    key={type}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => setEntryType(type)}
                    style={[styles.typeOption, isSelected && styles.typeOptionSelected]}
                  >
                    <Text
                      style={[
                        styles.typeOptionText,
                        isSelected && styles.typeOptionTextSelected,
                      ]}
                    >
                      {type}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.fieldLabel, styles.formLabel]}>BESKRIVELSE</Text>
            <TextInput
              accessibilityLabel="Beskrivelse af posteringen"
              maxLength={70}
              onChangeText={setEntryTitle}
              placeholder="Fx rengøring eller boligafgift"
              placeholderTextColor={colors.muted}
              style={styles.formInput}
              value={entryTitle}
            />

            <Text style={[styles.fieldLabel, styles.formLabel]}>BELØB I KRONER</Text>
            <TextInput
              accessibilityLabel="Beløb i kroner"
              keyboardType="decimal-pad"
              onChangeText={setEntryAmount}
              placeholder="Fx 1250,00"
              placeholderTextColor={colors.muted}
              style={styles.formInput}
              value={entryAmount}
            />
            <Text style={styles.amountHint}>Brug komma til øre, fx 1250,50.</Text>

            <Pressable
              accessibilityRole="button"
              accessibilityState={{
                disabled: !entryTitle.trim() || parsedAmount === null,
              }}
              disabled={!entryTitle.trim() || parsedAmount === null}
              onPress={saveTransaction}
              style={[
                styles.saveButton,
                (!entryTitle.trim() || parsedAmount === null) && styles.saveButtonDisabled,
              ]}
            >
              <Text style={styles.saveButtonText}>Gem postering</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

function parseAmount(value) {
  const normalized = value.trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return null;
  }
  const amount = Number(normalized);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function SummaryAmount({ label, amount, positive = false }) {
  return (
    <View style={styles.summaryAmount}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={[styles.summaryValue, positive && styles.positiveAmount]}>
        {amount}
      </Text>
    </View>
  );
}

function AnnualBreakdown({ title, items, total, color }) {
  return (
    <View style={styles.breakdown}>
      <View style={styles.breakdownHeader}>
        <Text style={styles.breakdownTitle}>{title}</Text>
        <Text style={[styles.breakdownTotal, { color }]}>{currency.format(total)}</Text>
      </View>
      {items.map((item) => {
        const percentage = total > 0 ? (item.amount / total) * 100 : 0;
        return (
          <View key={item.label} style={styles.breakdownItem}>
            <View style={styles.breakdownLabels}>
              <Text style={styles.breakdownLabel}>{item.label}</Text>
              <Text style={styles.breakdownAmount}>{currency.format(item.amount)}</Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  { backgroundColor: color, width: `${percentage}%` },
                ]}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  addEntryButton: {
    minHeight: 47,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
    borderRadius: 14,
    backgroundColor: colors.forest,
  },
  addEntryPlus: {
    color: colors.surface,
    fontSize: 21,
    lineHeight: 24,
  },
  addEntryText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
  balanceCard: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: colors.forest,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLabel: {
    color: '#D5E4D9',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  balanceIcon: {
    width: 31,
    height: 31,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#FFFFFF20',
  },
  balanceIconText: {
    color: colors.surface,
    fontSize: 17,
  },
  balanceAmount: {
    marginTop: 13,
    color: colors.surface,
    fontSize: 29,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  balanceCaption: {
    marginTop: 4,
    color: '#D5E4D9',
    fontSize: 11,
  },
  balanceDivider: {
    height: 1,
    marginTop: 17,
    marginBottom: 13,
    backgroundColor: '#FFFFFF30',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryAmount: {
    flex: 1,
  },
  summaryLabel: {
    color: '#D5E4D9',
    fontSize: 10,
  },
  summaryValue: {
    marginTop: 4,
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
  summaryDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 15,
    backgroundColor: '#FFFFFF30',
  },
  positiveAmount: {
    color: colors.leaf,
  },
  annualHeading: {
    marginTop: 1,
  },
  annualCard: {
    padding: 15,
    borderRadius: 19,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  annualIntro: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  yearSelector: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 12,
    marginBottom: 13,
  },
  yearChip: {
    minWidth: 58,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 11,
    backgroundColor: colors.background,
  },
  yearChipActive: {
    backgroundColor: colors.forest,
  },
  yearText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  yearTextActive: {
    color: colors.surface,
  },
  annualResult: {
    padding: 13,
    borderRadius: 14,
    backgroundColor: colors.forestPale,
  },
  annualResultLabel: {
    color: colors.forest,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  annualResultAmount: {
    marginTop: 5,
    color: colors.forest,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  annualResultCaption: {
    marginTop: 2,
    color: colors.muted,
    fontSize: 10,
  },
  breakdown: {
    marginTop: 16,
  },
  breakdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  breakdownTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  breakdownTotal: {
    fontSize: 12,
    fontWeight: '700',
  },
  breakdownItem: {
    marginTop: 8,
  },
  breakdownLabels: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  breakdownLabel: {
    color: colors.muted,
    fontSize: 10,
  },
  breakdownAmount: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: '600',
  },
  barTrack: {
    height: 5,
    overflow: 'hidden',
    borderRadius: 3,
    backgroundColor: colors.background,
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  sectionHeading: {
    marginTop: 3,
  },
  filterList: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    minHeight: 33,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  filterChipActive: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
  filterText: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.surface,
  },
  transactionList: {
    gap: 8,
  },
  transactionCard: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  transactionIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
  },
  transactionIconText: {
    fontSize: 18,
    fontWeight: '700',
  },
  transactionDetails: {
    flex: 1,
    marginLeft: 10,
  },
  transactionTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  transactionDate: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 10,
  },
  transactionAmount: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    padding: 18,
    borderRadius: 15,
    backgroundColor: colors.surface,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
  },
  composer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  composerHeader: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  cancelText: {
    color: colors.muted,
    fontSize: 12,
  },
  composerTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 43,
  },
  composerContent: {
    padding: 20,
  },
  fieldLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 9,
  },
  typeOption: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  typeOptionSelected: {
    borderColor: colors.forest,
    backgroundColor: colors.forestPale,
  },
  typeOptionText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  typeOptionTextSelected: {
    color: colors.forest,
  },
  formLabel: {
    marginTop: 20,
  },
  formInput: {
    minHeight: 47,
    marginTop: 8,
    paddingHorizontal: 13,
    borderRadius: 13,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 13,
  },
  amountHint: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 10,
  },
  saveButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    borderRadius: 14,
    backgroundColor: colors.forest,
  },
  saveButtonDisabled: {
    opacity: 0.45,
  },
  saveButtonText: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '700',
  },
});
