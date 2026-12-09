// Module ID: 13415
// Function ID: 13416
// Name: getGuildPowerupFormattedDateString
// Dependencies: [2195, 2]
// Exports: default

// Module 13415 (getGuildPowerupFormattedDateString)
import LocaleStore from "LocaleStore" /* 2195 */;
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
