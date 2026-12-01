export type TravelVertical = "stays" | "flights" | "experiences";
export type ThemePreference = "light" | "dark" | "system";
export type BookingStatus =
  "draft" | "pending" | "confirmed" | "cancelled" | "completed";

export interface ApiEnvelope<T> {
  data: T;
  meta?: Record<string, unknown>;
}
