import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';
import { TODAY_ITEMS } from '../mocks/todayItems';
import { ScheduleItem } from '../types/schedule';
import { COLORS } from '../theme/colors';

export function ScheduleScreen() {
  const renderItem = ({ item }: { item: ScheduleItem }) => {
    const isLesson = item.kind === 'lesson';

    return (
      <View
        style={[
          styles.card,
          isLesson ? styles.lessonCard : styles.eventCard,
        ]}
      >
        <View
          style={[
            styles.accentBar,
            { backgroundColor: isLesson ? COLORS.lavenderAccent : COLORS.coralPink },
          ]}
        />

        <View style={styles.timeColumn}>
          <Text style={styles.startTime}>{item.startTime}</Text>
          <Text style={styles.endTime}>{item.endTime}</Text>
        </View>

        <View style={styles.infoColumn}>
          <Text
            style={[
              styles.badge,
              { color: isLesson ? COLORS.lavenderAccent : '#C45A72' },
            ]}
          >
            {isLesson ? 'Пара' : 'Личное событие'}
          </Text>
          <Text style={styles.title}>{item.title}</Text>
          {item.location ? (
            <Text style={styles.location}>{item.location}</Text>
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBlock}>
        <Text style={styles.caption}>GASU · Сегодня</Text>
        <Text style={styles.header}>Расписание</Text>
      </View>

      <FlatList
        data={TODAY_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBlock: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },
  lessonCard: {
    backgroundColor: COLORS.lavenderCard,
  },
  eventCard: {
    backgroundColor: '#FFF1F4',
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
    borderRadius: 4,
  },
  timeColumn: {
    width: 48,
  },
  startTime: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  endTime: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  infoColumn: {
    flex: 1,
  },
  badge: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  location: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
});