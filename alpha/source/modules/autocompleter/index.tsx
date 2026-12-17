// Module ID: 9119
// Function ID: 9120
// Dependencies: [2, 9120, 6715, 9129, 9130, 6718]

// Module 9119
import sortByMatchScoreDefault from "sortByMatchScore" /* 6718 */;
import AutocompleterDefault from "Autocompleter" /* 9120 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9129 */;
import _modDef9130 from "module_9130" /* 9130 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6715 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9130;
export const sortByMatchScore = sortByMatchScoreDefault;
