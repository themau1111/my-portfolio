import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import { getSafeLocale } from "./locales";

export default getRequestConfig(async () => {
  const locale = getSafeLocale((await cookies()).get("NEXT_LOCALE")?.value);

  return {
    locale,
    messages: locale === "es" ? (await import("../../messages/es.json")).default : (await import("../../messages/en.json")).default,
  };
});
