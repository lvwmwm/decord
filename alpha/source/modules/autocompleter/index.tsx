// Module ID: 9015
// Function ID: 9016
// Dependencies: [2, 9016, 6626, 9025, 9026, 6629]

// Module 9015
import sortByMatchScoreDefault from "sortByMatchScore" /* 6629 */;
import AutocompleterDefault from "Autocompleter" /* 9016 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9025 */;
import _modDef9026 from "module_9026" /* 9026 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6626 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9026;
export const sortByMatchScore = sortByMatchScoreDefault;
