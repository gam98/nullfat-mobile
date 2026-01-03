import { Platform } from "react-native";

const fontFamily = {
  // Usamos la fuente del sistema por defecto (San Francisco en iOS, Roboto en Android)
  // Si en el futuro instalas una fuente custom (ej: Inter o JetBrains Mono), cámbiala aquí.
  main: Platform.select({ ios: "System", android: "sans-serif" }),
  mono: Platform.select({ ios: "Courier New", android: "monospace" }), // Estilo "Code"
};

const sizes = {
  xs: 12, // Captions, fechas
  sm: 14, // Texto secundario
  md: 16, // Cuerpo de texto estándar (leíble)
  lg: 20, // Subtítulos
  xl: 24, // Títulos de sección
  xxl: 32, // Títulos grandes
  huge: 48, // Para Timers, Contadores de Reps, Peso grande
};

const weights = {
  regular: "400" as const,
  medium: "500" as const,
  bold: "700" as const,
  black: "900" as const, // Extra bold
};

export const typography = {
  fonts: fontFamily,
  sizes,
  weights,

  // Presets pre-combinados para uso rápido en estilos
  presets: {
    hero: {
      fontFamily: fontFamily.main,
      fontSize: sizes.xxl,
      fontWeight: weights.black,
      lineHeight: sizes.xxl * 1.2,
    },
    header: {
      fontFamily: fontFamily.main,
      fontSize: sizes.xl,
      fontWeight: weights.bold,
      lineHeight: sizes.xl * 1.3,
    },
    subheader: {
      fontFamily: fontFamily.main,
      fontSize: sizes.lg,
      fontWeight: weights.medium,
      lineHeight: sizes.lg * 1.3,
    },
    body: {
      fontFamily: fontFamily.main,
      fontSize: sizes.md,
      fontWeight: weights.regular,
      lineHeight: sizes.md * 1.5, // Mayor altura de línea mejora la lectura
    },
    caption: {
      fontFamily: fontFamily.main,
      fontSize: sizes.sm,
      fontWeight: weights.regular,
      lineHeight: sizes.sm * 1.4,
    },
    label: {
      fontFamily: fontFamily.main,
      fontSize: sizes.xs,
      fontWeight: weights.medium,
      textTransform: "uppercase" as const, // Etiquetas pequeñas
      letterSpacing: 1,
    },
    // Especial para tu app: Números grandes
    counter: {
      fontFamily: fontFamily.main, // O podrías usar .mono aquí
      fontSize: sizes.huge,
      fontWeight: weights.black,
      fontVariant: ["tabular-nums" as const], // Evita que los números "bailen" al cambiar
    },
  },
};
