// Module ID: 13935
// Function ID: 13936
// Name: getGuildPowerupFormattedDateString
// Dependencies: [2199, 2]
// Exports: default

// Module 13935 (getGuildPowerupFormattedDateString)
import LocaleStore from "LocaleStore" /* 2199 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/utils/getGuildPowerupFormattedDateString.tsx");

export default function getGuildPowerupFormattedDateString(arg0) {
  let date = arg1;
  if (arg1 === undefined) {
    date = { month: "numeric", day: "numeric" };
  }
  const obj = { timeZone: "UTC" };
  const toLocaleDateString = new Date(arg0).toLocaleDateString;
  const locale = LocaleStore.locale;
  new Date(arg0);
  const merged = Object.assign(date);
  return toLocaleDateString(locale, obj);
};
