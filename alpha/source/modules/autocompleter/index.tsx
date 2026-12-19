// Module ID: 9107
// Function ID: 9108
// Dependencies: [2, 9108, 6697, 9117, 9118, 6700]

// Module 9107
import sortByMatchScoreDefault from "sortByMatchScore" /* 6700 */;
import AutocompleterDefault from "Autocompleter" /* 9108 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9117 */;
import _modDef9118 from "module_9118" /* 9118 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6697 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9118;
export const sortByMatchScore = sortByMatchScoreDefault;
