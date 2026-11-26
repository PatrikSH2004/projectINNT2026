import { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors } from '../styles/theme';

const weekdays = ['ma', 'ti', 'on', 'to', 'fr', 'lø', 'sø'];
const weekdayNames = ['Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

function getWeekdayMondayFirst(date) {
  return (date.getDay() + 6) % 7;
}

function getNthWeekday(year, month, weekday, occurrence) {
  const firstDay = new Date(year, month, 1);
  const offset = (weekday - getWeekdayMondayFirst(firstDay) + 7) % 7;
  return 1 + offset + (occurrence - 1) * 7;
}

function getLastWeekday(year, month, weekday) {
  const lastDay = new Date(year, month + 1, 0);
  const offset = (getWeekdayMondayFirst(lastDay) - weekday + 7) % 7;
  return lastDay.getDate() - offset;
}

function getEventsForMonth(year, month) {
  const events = {};
  const addEvent = (day, event) => {
    events[day] = [...(events[day] || []), event];
  };

  addEvent(getNthWeekday(year, month, 0, 1), {
    title: 'Restaffald & bioaffald',
    time: 'Fra kl. 07.00',
    icon: '↻',
    color: colors.leaf,
  });
  addEvent(getNthWeekday(year, month, 0, 3), {
    title: 'Restaffald & bioaffald',
    time: 'Fra kl. 07.00',
    icon: '↻',
    color: colors.leaf,
  });
  addEvent(getNthWeekday(year, month, 3, 2), {
    title: 'Papir & pap',
    time: 'Fra kl. 08.00',
    icon: '♧',
    color: colors.leaf,
  });
  addEvent(getNthWeekday(year, month, 5, 2), {
    title: 'Fællesspisning',
    time: 'Kl. 18.30 · Fælleshuset',
    icon: '♡',
    color: colors.accent,
  });
  addEvent(getLastWeekday(year, month, 2), {
    title: 'Generalforsamling',
    time: 'Kl. 19.00 · Fælleshuset',
    icon: '◷',
    color: colors.accent,
  });

  return events;
}

function formatMonth(date) {
  return new Intl.DateTimeFormat('da-DK', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatSelectedDate(date) {
  return new Intl.DateTimeFormat('da-DK', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

function isSameDay(first, second) {
  return first.toDateString() === second.toDateString();
}

export default function CalendarScreen({ onOpenMenu }) {
  const today = useMemo(() => new Date(), []);
  const [displayedMonth, setDisplayedMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(today);

  const monthEvents = useMemo(
    () => getEventsForMonth(displayedMonth.getFullYear(), displayedMonth.getMonth()),
    [displayedMonth],
  );
  const daysInMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    0,
  ).getDate();
  const startOffset = getWeekdayMondayFirst(displayedMonth);
  const cellCount = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const selectedEvents = monthEvents[selectedDate.getDate()] || [];

  const changeMonth = (offset) => {
    const nextMonth = new Date(
      displayedMonth.getFullYear(),
      displayedMonth.getMonth() + offset,
      1,
    );
    setDisplayedMonth(nextMonth);
    setSelectedDate(
      nextMonth.getMonth() === today.getMonth() && nextMonth.getFullYear() === today.getFullYear()
        ? today
        : nextMonth,
    );
  };

  const selectDate = (day) => {
    setSelectedDate(
      new Date(displayedMonth.getFullYear(), displayedMonth.getMonth(), day),
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>M</Text>
            </View>
            <Text style={styles.brandName}>MinAndel</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Åbn menu"
            onPress={onOpenMenu}
            style={styles.menuButton}
          >
            <View style={styles.menuLine} />
            <View style={[styles.menuLine, styles.menuLineShort]} />
            <View style={styles.menuLine} />
          </Pressable>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>DIN FORENING, SAMLET</Text>
          <Text style={styles.title}>Din kalender</Text>
          <Text style={styles.subtitle}>Et lille overblik over livet i foreningen.</Text>
        </View>

        <View style={styles.calendarCard}>
          <View style={styles.monthHeader}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Forrige måned"
              onPress={() => changeMonth(-1)}
              style={styles.monthArrow}
            >
              <Text style={styles.arrowText}>‹</Text>
            </Pressable>
            <Text style={styles.monthTitle}>{formatMonth(displayedMonth)}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Næste måned"
              onPress={() => changeMonth(1)}
              style={styles.monthArrow}
            >
              <Text style={styles.arrowText}>›</Text>
            </Pressable>
          </View>

          <View style={styles.weekdayRow}>
            {weekdays.map((weekday) => (
              <Text key={weekday} style={styles.weekday}>
                {weekday}
              </Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {Array.from({ length: cellCount }, (_, index) => {
              const day = index - startOffset + 1;
              if (day < 1 || day > daysInMonth) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }

              const date = new Date(
                displayedMonth.getFullYear(),
                displayedMonth.getMonth(),
                day,
              );
              const isSelected = isSameDay(date, selectedDate);
              const isToday = isSameDay(date, today);
              const hasEvents = Boolean(monthEvents[day]?.length);

              return (
                <Pressable
                  key={day}
                  accessibilityRole="button"
                  accessibilityLabel={`${weekdayNames[getWeekdayMondayFirst(date)]} ${day}. ${formatMonth(displayedMonth)}${hasEvents ? ', aktiviteter' : ''}`}
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => selectDate(day)}
                  style={styles.dayCell}
                >
                  <View
                    style={[
                      styles.dayNumberWrap,
                      isSelected && styles.dayNumberSelected,
                      isToday && !isSelected && styles.dayNumberToday,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayNumber,
                        isSelected && styles.dayNumberTextSelected,
                        isToday && !isSelected && styles.dayNumberTextToday,
                      ]}
                    >
                      {day}
                    </Text>
                  </View>
                  <View style={styles.eventDots}>
                    {(monthEvents[day] || []).slice(0, 2).map((event) => (
                      <View
                        key={event.title}
                        style={[styles.eventDot, { backgroundColor: event.color }]}
                      />
                    ))}
                  </View>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.leaf }]} />
              <Text style={styles.legendText}>Affald</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.accent }]} />
              <Text style={styles.legendText}>Fælles aktiviteter</Text>
            </View>
          </View>
        </View>

        <View style={styles.eventsHeader}>
          <View>
            <Text style={styles.eventsTitle}>Dagens aktiviteter</Text>
            <Text style={styles.eventsDate}>{formatSelectedDate(selectedDate)}</Text>
          </View>
          <View style={styles.eventCount}>
            <Text style={styles.eventCountText}>{selectedEvents.length}</Text>
          </View>
        </View>

        {selectedEvents.length > 0 ? (
          <View style={styles.eventsList}>
            {selectedEvents.map((event) => (
              <View key={event.title} style={styles.eventCard}>
                <View style={[styles.eventIcon, { backgroundColor: `${event.color}18` }]}>
                  <Text style={[styles.eventIconText, { color: event.color }]}>
                    {event.icon}
                  </Text>
                </View>
                <View style={styles.eventDetails}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventTime}>{event.time}</Text>
                </View>
                <View style={[styles.eventAccent, { backgroundColor: event.color }]} />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Text style={styles.emptyIconText}>✓</Text>
            </View>
            <View style={styles.emptyCopy}>
              <Text style={styles.emptyTitle}>En rolig dag i foreningen</Text>
              <Text style={styles.emptySubtitle}>Ingen aktiviteter planlagt endnu.</Text>
            </View>
          </View>
        )}

        <Text style={styles.demoNote}>EKSEMPLER PÅ AKTIVITETER</Text>
      </ScrollView>
    </SafeAreaView>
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
  topBar: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.forest,
  },
  brandMarkText: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: '700',
  },
  brandName: {
    color: colors.forest,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  menuButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  menuLine: {
    width: 17,
    height: 2,
    borderRadius: 2,
    backgroundColor: colors.forest,
  },
  menuLineShort: {
    alignSelf: 'flex-start',
    marginLeft: 13,
    width: 12,
  },
  intro: {
    marginTop: 28,
    marginBottom: 20,
  },
  eyebrow: {
    marginBottom: 7,
    color: colors.leaf,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  title: {
    color: colors.ink,
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 14,
  },
  calendarCard: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  monthHeader: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  monthArrow: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  arrowText: {
    marginTop: -3,
    color: colors.forest,
    fontSize: 28,
    lineHeight: 32,
  },
  monthTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  weekdayRow: {
    flexDirection: 'row',
    marginBottom: 7,
  },
  weekday: {
    flex: 1,
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.2857%',
    height: 44,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  dayNumberWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  dayNumberSelected: {
    backgroundColor: colors.forest,
  },
  dayNumberToday: {
    borderColor: colors.leaf,
    borderWidth: 1,
  },
  dayNumber: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '500',
  },
  dayNumberTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  dayNumberTextToday: {
    color: colors.forest,
    fontWeight: '700',
  },
  eventDots: {
    height: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    marginTop: 1,
  },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  legend: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 12,
    paddingTop: 12,
    borderTopColor: colors.border,
    borderTopWidth: 1,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  legendText: {
    color: colors.muted,
    fontSize: 11,
  },
  eventsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 12,
  },
  eventsTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
    textTransform: 'capitalize',
  },
  eventsDate: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 12,
    textTransform: 'capitalize',
  },
  eventCount: {
    minWidth: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: colors.forestPale,
  },
  eventCountText: {
    color: colors.forest,
    fontSize: 12,
    fontWeight: '700',
  },
  eventsList: {
    gap: 9,
  },
  eventCard: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    paddingRight: 13,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    overflow: 'hidden',
  },
  eventIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  eventIconText: {
    fontSize: 19,
    fontWeight: '600',
  },
  eventDetails: {
    flex: 1,
    marginLeft: 12,
  },
  eventTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  eventTime: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 11,
  },
  eventAccent: {
    width: 3,
    height: 35,
    borderRadius: 2,
  },
  emptyCard: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  emptyIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: colors.forestPale,
  },
  emptyIconText: {
    color: colors.forest,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyCopy: {
    flex: 1,
    marginLeft: 11,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  emptySubtitle: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 11,
  },
  demoNote: {
    marginTop: 18,
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
  },
});
