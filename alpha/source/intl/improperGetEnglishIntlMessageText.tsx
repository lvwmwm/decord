// Module ID: 20145
// Function ID: 20146
// Name: improperGetEnglishIntlMessageText
// Dependencies: [1113, 1153, 2]
// Exports: improperGetEnglishIntlMessageText

// Module 20145 (improperGetEnglishIntlMessageText)
import intl from "intl" /* 1113 */;
import _mod1153 from "module_1153" /* 1153 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("intl/improperGetEnglishIntlMessageText.tsx");

export function improperGetEnglishIntlMessageText(CALL_FEEDBACK_OPTION_OTHER) {
  let intl;
  let t;
  ({ intl, t } = intl);
  intl;
  const obj = _mod1153;
  intl.currentLocale = intl.currentLocale;
  return intl.string(t[obj.runtimeHashMessageKey(obj, CALL_FEEDBACK_OPTION_OTHER)]);
}
