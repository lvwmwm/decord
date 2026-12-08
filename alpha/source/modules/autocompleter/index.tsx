// Module ID: 8963
// Function ID: 8964
// Dependencies: [2, 8964, 6578, 8973, 8974, 6581]

// Module 8963
import sortByMatchScoreDefault from "sortByMatchScore" /* 6581 */;
import AutocompleterDefault from "Autocompleter" /* 8964 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8973 */;
import _modDef8974 from "module_8974" /* 8974 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6578 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8974;
export const sortByMatchScore = sortByMatchScoreDefault;
