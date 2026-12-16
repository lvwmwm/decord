// Module ID: 8957
// Function ID: 8958
// Dependencies: [2, 8958, 6577, 8967, 8968, 6580]

// Module 8957
import sortByMatchScoreDefault from "sortByMatchScore" /* 6580 */;
import AutocompleterDefault from "Autocompleter" /* 8958 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8967 */;
import _modDef8968 from "module_8968" /* 8968 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6577 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8968;
export const sortByMatchScore = sortByMatchScoreDefault;
