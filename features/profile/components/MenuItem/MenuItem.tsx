import { Ionicons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui";
import { useAppTheme } from "@/hooks/use-app-theme";

import { styles } from "./styles";

export interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle?: string;
  onPress: () => void;
  iconColor?: string;
  showChevron?: boolean;
}

export function MenuItem({
  icon,
  label,
  subtitle,
  onPress,
  iconColor,
  showChevron = true,
}: MenuItemProps) {
  const colors = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuItem,
        {
          backgroundColor: colors.background.card,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.menuIconContainer,
          { backgroundColor: (iconColor || colors.brand.primary) + "15" },
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={iconColor || colors.brand.primary}
        />
      </View>
      <View style={styles.menuTextContainer}>
        <Text variant="body" style={{ color: colors.text.primary }}>
          {label}
        </Text>
        {subtitle && (
          <Text
            variant="caption"
            style={{ color: colors.text.secondary, marginTop: 2 }}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {showChevron && (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.text.secondary}
        />
      )}
    </Pressable>
  );
}
