import { StyleSheet } from "react-native";

import { typography } from "@/theme";

export const styles = StyleSheet.create({
  body: {
    ...typography.presets.body,
  },
  heading: {
    ...typography.presets.header,
  },
  subheading: {
    ...typography.presets.subheader,
  },
  caption: {
    ...typography.presets.caption,
  },
  label: {
    ...typography.presets.label,
  },
  counter: {
    ...typography.presets.counter,
  },
});
