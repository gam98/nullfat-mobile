import React from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";
import { borderRadius, spacing } from "@/theme";

interface DayItem {
  date: Date;
  dayName: string;
  dayNumber: number;
  isSelected: boolean;
  isToday: boolean;
}

export interface CalendarStripProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const DAY_NAMES = ["D", "L", "M", "M", "J", "V", "S"];

function getWeekDays(selectedDate: Date): DayItem[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startOfWeek = new Date(selectedDate);
  const day = startOfWeek.getDay();
  startOfWeek.setDate(startOfWeek.getDate() - day);

  const days: DayItem[] = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);

    days.push({
      date,
      dayName: DAY_NAMES[i],
      dayNumber: date.getDate(),
      isSelected: date.toDateString() === selectedDate.toDateString(),
      isToday: date.toDateString() === today.toDateString(),
    });
  }

  return days;
}

function formatMonth(date: Date): string {
  return date.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
}

export function CalendarStrip({
  selectedDate,
  onDateSelect,
}: CalendarStripProps) {
  const colors = useAppTheme();
  const weekDays = getWeekDays(selectedDate);

  const goToPrevWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    onDateSelect(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    onDateSelect(newDate);
  };

  const renderDayItem = ({ item }: { item: DayItem }) => (
    <Pressable
      onPress={() => onDateSelect(item.date)}
      style={[
        styles.dayItem,
        item.isSelected && {
          backgroundColor: colors.brand.primary + "20",
          borderRadius: borderRadius.lg,
        },
      ]}
    >
      <Text
        variant="caption"
        style={{
          color: item.isSelected ? colors.brand.primary : colors.text.secondary,
        }}
      >
        {item.dayName}
      </Text>
      <View
        style={[
          styles.dayNumber,
          item.isSelected && {
            backgroundColor: colors.brand.primary,
          },
          item.isToday &&
            !item.isSelected && {
              borderWidth: 1,
              borderColor: colors.brand.primary,
            },
        ]}
      >
        <Text
          variant="body"
          style={{
            color: item.isSelected ? "#FFF" : colors.text.primary,
            fontWeight: item.isToday ? "700" : "400",
          }}
        >
          {item.dayNumber}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.card }]}
    >
      <View style={styles.header}>
        <Text
          variant="subheading"
          style={[styles.monthText, { color: colors.text.primary }]}
        >
          {formatMonth(selectedDate)}
        </Text>
        <View style={styles.arrows}>
          <Pressable onPress={goToPrevWeek} style={styles.arrowBtn}>
            <Text style={{ color: colors.text.secondary }}>←</Text>
          </Pressable>
          <Pressable onPress={goToNextWeek} style={styles.arrowBtn}>
            <Text style={{ color: colors.text.secondary }}>→</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={weekDays}
        renderItem={renderDayItem}
        keyExtractor={(item) => item.date.toISOString()}
        horizontal
        scrollEnabled={false}
        contentContainerStyle={styles.daysContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  monthText: {
    textTransform: "capitalize",
  },
  arrows: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  arrowBtn: {
    padding: spacing.xs,
  },
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1,
  },
  dayItem: {
    alignItems: "center",
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    flex: 1,
  },
  dayNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xs,
  },
});
