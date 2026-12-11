// Module ID: 5053
// Function ID: 5054
// Name: getLocalizedLink
// Dependencies: [1113, 2]
// Exports: default

// Module 5053 (getLocalizedLink)
import intl from "intl" /* 1113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/getLocalizedLink.tsx");

export default function getLocalizedLink(arg0) {
  const str = intl.intl.currentLocale;
  const formatted = str.toLowerCase();
  return formatted in arg0 ? arg0[formatted] : arg0.default;
};
