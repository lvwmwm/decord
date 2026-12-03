// Module ID: 8918
// Function ID: 8919
// Dependencies: [2, 8919, 6536, 8928, 8929, 6539]

// Module 8918
import sortByMatchScoreDefault from "sortByMatchScore" /* 6539 */;
import AutocompleterDefault from "Autocompleter" /* 8919 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8928 */;
import _modDef8929 from "module_8929" /* 8929 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6536 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8929;
export const sortByMatchScore = sortByMatchScoreDefault;
