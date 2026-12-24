// Module ID: 1354
// Function ID: 1355
// Name: react-native
// Dependencies: [1115, 2]
// Exports: getSystemLocale

// Module 1354 (react-native)
import react_native from "react-native" /* 1115 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/i18n/getSystemLocale.tsx");

export function getSystemLocale() {
  const _default = react_native.default;
  let str;
  if (null != _default) {
    str = _default.getConstants().Language;
  }
  if (str == null) {
    str = "";
  }
  return str;
}
