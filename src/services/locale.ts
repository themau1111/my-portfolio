"use server";

import { cookies } from "next/headers";
import { getSafeLocale, type AppLocale } from "@/i18n/locales";

const COOKIE_NAME = "NEXT_LOCALE";

export async function getUserLocale() {
  return getSafeLocale((await cookies()).get(COOKIE_NAME)?.value);
}

export async function setUserLocale(locale: AppLocale) {
  // Keep locale input constrained; this cookie is later used to select translations.
  (await cookies()).set(COOKIE_NAME, getSafeLocale(locale), {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  });
}
