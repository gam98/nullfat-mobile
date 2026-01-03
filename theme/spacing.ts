/**
 * Sistema de Espaciado (4pt Grid System)
 * Usar múltiplos de 4 ayuda a mantener el ritmo visual vertical y horizontal.
 */
export const spacing = {
  // Espacios base
  none: 0,
  xxs: 2, // Mínimo detalle
  xs: 4, // Espacio muy ajustado
  sm: 8, // Espacio ajustado (gap entre elementos relacionados)
  md: 16, // Espacio estándar (padding de contenedores)
  lg: 24, // Separación de secciones
  xl: 32, // Separación mayor
  xxl: 48, // Separación de bloques grandes
  xxxl: 64, // Espacio "aireado"

  // Semánticos
  gutter: 16, // Margen estándar lateral de la pantalla (safe zone visual)
};

/**
 * Radios de Borde
 * Para suavizar las esquinas de tarjetas y botones.
 */
export const borderRadius = {
  sm: 4, // Inputs pequeños, tags
  md: 8, // Botones estándar, tarjetas pequeñas
  lg: 12, // Tarjetas grandes, modales
  xl: 20, // Contenedores flotantes
  circle: 9999, // Para avatares o botones redondos
};
