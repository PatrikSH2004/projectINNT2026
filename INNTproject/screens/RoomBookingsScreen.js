import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  ExampleNotice,
  ModuleIntro,
  ModuleScreen,
  SectionHeading,
} from '../components/ModuleScreen';
import { colors } from '../styles/theme';

const weekdays = ['ma', 'ti', 'on', 'to', 'fr', 'lø', 'sø'];
const rooms = [
  { id: 'common', name: 'Fælleshuset', capacity: 'Op til 40 personer', icon: '⌂' },
  { id: 'party', name: 'Selskabslokalet', capacity: 'Op til 24 personer', icon: '♧' },
];
const sampleBookings = {
  common: [5, 12, 19, 26],
  party: [3, 10, 17, 24],
};

function mondayFirstWeekday(date) {
  return (date.getDay() + 6) % 7;
}

function formatMonth(date) {
  return new Intl.DateTimeFormat('da-DK', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('da-DK', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export default function RoomBookingsScreen({ onOpenMenu }) {
  const [selectedRoom, setSelectedRoom] = useState(rooms[0].id);
  const [displayedMonth, setDisplayedMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [localBookings, setLocalBookings] = useState([]);
  const [requestSent, setRequestSent] = useState(false);

  const bookedDates = useMemo(() => {
    const localDateNumbers = localBookings
      .filter(
        (booking) =>
          booking.roomId === selectedRoom &&
          booking.year === displayedMonth.getFullYear() &&
          booking.month === displayedMonth.getMonth(),
      )
      .map((booking) => booking.day);
    return new Set([...(sampleBookings[selectedRoom] || []), ...localDateNumbers]);
  }, [displayedMonth, localBookings, selectedRoom]);

  const daysInMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    0,
  ).getDate();
  const startOffset = mondayFirstWeekday(displayedMonth);
  const cellCount = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const selectedIsBooked = selectedDate
    ? bookedDates.has(selectedDate.getDate())
    : false;
  const selectedIsLocalBooking =
    selectedDate &&
    localBookings.some(
      (booking) =>
        booking.roomId === selectedRoom &&
        booking.year === selectedDate.getFullYear() &&
        booking.month === selectedDate.getMonth() &&
        booking.day === selectedDate.getDate(),
    );

  const changeMonth = (offset) => {
    setDisplayedMonth(
      new Date(displayedMonth.getFullYear(), displayedMonth.getMonth() + offset, 1),
    );
    setSelectedDate(null);
    setRequestSent(false);
  };

  const chooseRoom = (roomId) => {
    setSelectedRoom(roomId);
    setSelectedDate(null);
    setRequestSent(false);
  };

  const addExampleBooking = () => {
    if (!selectedDate || selectedIsBooked) {
      return;
    }

    setLocalBookings((current) => [
      ...current,
      {
        roomId: selectedRoom,
        year: selectedDate.getFullYear(),
        month: selectedDate.getMonth(),
        day: selectedDate.getDate(),
      },
    ]);
    setRequestSent(true);
  };

  return (
    <ModuleScreen onOpenMenu={onOpenMenu}>
      <ModuleIntro
        eyebrow="FÆLLES OM DE GODE STUNDER"
        title="Book festlokale"
        description="Se eksempelvis ledige datoer i foreningens fælleslokaler."
      />
      <ExampleNotice>
        Demo med eksempeldata. Lokaler, priser og bookinger skal bekræftes af
        foreningen; denne prototype sender eller gemmer ikke reservationer.
      </ExampleNotice>

      <SectionHeading title="Vælg lokale" />
      <View style={styles.roomList}>
        {rooms.map((room) => {
          const isSelected = selectedRoom === room.id;
          return (
            <Pressable
              key={room.id}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => chooseRoom(room.id)}
              style={[styles.roomCard, isSelected && styles.roomCardSelected]}
            >
              <View style={[styles.roomIcon, isSelected && styles.roomIconSelected]}>
                <Text style={[styles.roomIconText, isSelected && styles.roomIconTextSelected]}>
                  {room.icon}
                </Text>
              </View>
              <View style={styles.roomDetails}>
                <Text style={styles.roomName}>{room.name}</Text>
                <Text style={styles.roomCapacity}>{room.capacity}</Text>
              </View>
              <View style={[styles.radio, isSelected && styles.radioSelected]}>
                {isSelected && <View style={styles.radioInner} />}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.calendarHeading}>
        <Text style={styles.sectionTitle}>Vælg en dato</Text>
        <View style={styles.monthControls}>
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
      </View>

      <View style={styles.calendarCard}>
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

            const isSelected = selectedDate?.getDate() === day;
            const isBooked = bookedDates.has(day);
            return (
              <Pressable
                key={day}
                accessibilityRole="button"
                accessibilityLabel={`${day}. ${formatMonth(displayedMonth)}${isBooked ? ', optaget' : ', ledig'}`}
                accessibilityState={{ disabled: isBooked, selected: isSelected }}
                disabled={isBooked}
                onPress={() => {
                  setSelectedDate(
                    new Date(displayedMonth.getFullYear(), displayedMonth.getMonth(), day),
                  );
                  setRequestSent(false);
                }}
                style={styles.dayCell}
              >
                <View
                  style={[
                    styles.dayNumberWrap,
                    isSelected && styles.dayNumberSelected,
                    isBooked && styles.dayNumberBooked,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayNumber,
                      isSelected && styles.dayNumberTextSelected,
                      isBooked && styles.dayNumberTextBooked,
                    ]}
                  >
                    {day}
                  </Text>
                </View>
                <View
                  style={[
                    styles.availabilityDot,
                    isBooked ? styles.bookedDot : styles.availableDot,
                    isSelected && styles.selectedDot,
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
        <View style={styles.legend}>
          <LegendItem color={colors.leaf} label="Ledig" />
          <LegendItem color={colors.border} label="Optaget" />
        </View>
      </View>

      <View style={styles.bookingPanel}>
        {selectedDate ? (
          <>
            <Text style={styles.selectedLabel}>VALGT DATO</Text>
            <Text style={styles.selectedDate}>{formatDate(selectedDate)}</Text>
            {requestSent ? (
              <View style={styles.confirmation}>
                <Text style={styles.confirmationText}>
                  Eksempeldatoen er markeret som optaget her på skærmen. Ingen
                  reservation er sendt eller gemt.
                </Text>
              </View>
            ) : selectedIsLocalBooking ? (
              <Text style={styles.bookedMessage}>
                Denne dato er nu optaget i den lokale demo.
              </Text>
            ) : selectedIsBooked ? (
              <Text style={styles.bookedMessage}>
                Datoen er optaget i eksempelkalenderen.
              </Text>
            ) : (
              <Pressable
                accessibilityRole="button"
                onPress={addExampleBooking}
                style={styles.bookButton}
              >
                <Text style={styles.bookButtonText}>Afprøv booking</Text>
                <Text style={styles.bookButtonArrow}>›</Text>
              </Pressable>
            )}
          </>
        ) : (
          <Text style={styles.selectDateHint}>
            Vælg en ledig dato for at se bookingmuligheder.
          </Text>
        )}
      </View>
    </ModuleScreen>
  );
}

function LegendItem({ color, label }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  roomList: {
    gap: 9,
  },
  roomCard: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  roomCardSelected: {
    borderColor: colors.forest,
    backgroundColor: colors.forestPale,
  },
  roomIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: colors.background,
  },
  roomIconSelected: {
    backgroundColor: colors.surface,
  },
  roomIconText: {
    color: colors.muted,
    fontSize: 18,
  },
  roomIconTextSelected: {
    color: colors.forest,
  },
  roomDetails: {
    flex: 1,
    marginLeft: 10,
  },
  roomName: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  roomCapacity: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 10,
  },
  radio: {
    width: 19,
    height: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderColor: colors.border,
    borderWidth: 1.5,
  },
  radioSelected: {
    borderColor: colors.forest,
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.forest,
  },
  calendarHeading: {
    marginTop: 24,
    marginBottom: 11,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  monthControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 9,
  },
  monthArrow: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  arrowText: {
    marginTop: -3,
    color: colors.forest,
    fontSize: 25,
    lineHeight: 29,
  },
  monthTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  calendarCard: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 13,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  weekdayRow: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  weekday: {
    flex: 1,
    color: colors.muted,
    fontSize: 10,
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
    height: 40,
    alignItems: 'center',
  },
  dayNumberWrap: {
    width: 31,
    height: 31,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },
  dayNumberSelected: {
    backgroundColor: colors.forest,
  },
  dayNumberBooked: {
    backgroundColor: colors.background,
  },
  dayNumber: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '500',
  },
  dayNumberTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  dayNumberTextBooked: {
    color: colors.muted,
  },
  availabilityDot: {
    width: 4,
    height: 4,
    marginTop: 1,
    borderRadius: 2,
  },
  availableDot: {
    backgroundColor: colors.leaf,
  },
  bookedDot: {
    backgroundColor: colors.border,
  },
  selectedDot: {
    backgroundColor: colors.accent,
  },
  legend: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 9,
    paddingTop: 10,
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
    fontSize: 10,
  },
  bookingPanel: {
    marginTop: 16,
    padding: 15,
    borderRadius: 17,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  selectedLabel: {
    color: colors.leaf,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  selectedDate: {
    marginTop: 5,
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  bookButton: {
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
    paddingHorizontal: 14,
    borderRadius: 13,
    backgroundColor: colors.forest,
  },
  bookButtonText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
  bookButtonArrow: {
    marginTop: -2,
    color: colors.surface,
    fontSize: 22,
  },
  bookedMessage: {
    marginTop: 9,
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  confirmation: {
    marginTop: 11,
    padding: 11,
    borderRadius: 12,
    backgroundColor: colors.forestPale,
  },
  confirmationText: {
    color: colors.forest,
    fontSize: 11,
    lineHeight: 16,
  },
  selectDateHint: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
  },
});
