/**
 * API error codes returned by the backend
 * Map each code to a user-friendly message
 */
export const errorMessages: Record<string, string> = {
  // Auth errors
  INVALID_CREDENTIALS: "Correo o contraseña incorrectos",
  USER_NOT_FOUND: "Usuario no encontrado",
  USER_ALREADY_EXISTS: "El correo ya está registrado",
  INVALID_TOKEN: "Sesión inválida. Por favor inicia sesión nuevamente",
  TOKEN_EXPIRED: "Tu sesión ha expirado. Por favor inicia sesión nuevamente",

  // Validation errors
  VALIDATION_ERROR: "Los datos ingresados no son válidos",
  INVALID_EMAIL: "El correo electrónico no es válido",
  WEAK_PASSWORD: "La contraseña es muy débil",

  // Network/Server errors
  NETWORK_ERROR: "Error de conexión. Verifica tu internet",
  SERVER_ERROR: "Error del servidor. Intenta más tarde",
  UNKNOWN_ERROR: "Ocurrió un error inesperado",
};

/**
 * Get a user-friendly error message from an error code
 */
export function getErrorMessage(code: string): string {
  return errorMessages[code] ?? errorMessages.UNKNOWN_ERROR;
}
