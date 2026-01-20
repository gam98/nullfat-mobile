import { format } from "date-fns";

/**
 * Formatea una fecha al formato ISO YYYY-MM-DD
 */
export function formatDateToISO(date: Date = new Date()): string {
  return format(date, "yyyy-MM-dd");
}

/**
 * Obtiene la fecha de hoy en formato ISO YYYY-MM-DD
 */
export function getTodayISO(): string {
  return formatDateToISO(new Date());
}
