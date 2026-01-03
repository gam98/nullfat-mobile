import { type TextProps as RNTextProps } from "react-native";

export type TextVariant =
  | "body"
  | "heading"
  | "subheading"
  | "caption"
  | "label"
  | "counter";

export type TextProps = RNTextProps & {
  lightColor?: string;
  darkColor?: string;
  variant?: TextVariant;
};
