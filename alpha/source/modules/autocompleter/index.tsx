// Module ID: 9109
// Function ID: 9110
// Dependencies: [2, 9110, 6700, 9119, 9120, 6703]

// Module 9109
import sortByMatchScoreDefault from "sortByMatchScore" /* 6703 */;
import AutocompleterDefault from "Autocompleter" /* 9110 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9119 */;
import _modDef9120 from "module_9120" /* 9120 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6700 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9120;
export const sortByMatchScore = sortByMatchScoreDefault;
