// Module ID: 14039
// Function ID: 14040
// Name: entitlementExpirationDateToString
// Dependencies: [2199, 2]
// Exports: default

// Module 14039 (entitlementExpirationDateToString)
import LocaleStore from "LocaleStore" /* 2199 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/utils/entitlementExpirationDateToString.tsx");

export default function entitlementExpirationDateToString(arg0) {
  const date = new Date(arg0);
  return date.toLocaleDateString(LocaleStore.locale, { month: "2-digit", day: "2-digit" });
};
