export const locales = ["ru", "en", "kz"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";

export async function getMessages(locale: string) {
  switch (locale) {
    case "en":
      return (await import("./messages/en.json")).default;
    case "kz":
      return (await import("./messages/kz.json")).default;
    default:
      return (await import("./messages/ru.json")).default;
  }
}
