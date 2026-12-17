// Module ID: 20572
// Function ID: 20573
// Name: improperGetEnglishIntlMessageText
// Dependencies: [1114, 1154, 2]
// Exports: improperGetEnglishIntlMessageText

// Module 20572 (improperGetEnglishIntlMessageText)
import intl from "intl" /* 1114 */;
import _mod1154 from "module_1154" /* 1154 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("intl/improperGetEnglishIntlMessageText.tsx");

export function improperGetEnglishIntlMessageText(CALL_FEEDBACK_OPTION_OTHER) {
  let intl;
  let t;
  ({ intl, t } = intl);
  intl;
  const obj = _mod1154;
  intl.currentLocale = intl.currentLocale;
  return intl.string(t[obj.runtimeHashMessageKey(obj, CALL_FEEDBACK_OPTION_OTHER)]);
}
