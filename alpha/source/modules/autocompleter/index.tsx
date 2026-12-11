// Module ID: 9026
// Function ID: 9027
// Dependencies: [2, 9027, 6629, 9036, 9037, 6632]

// Module 9026
import sortByMatchScoreDefault from "sortByMatchScore" /* 6632 */;
import AutocompleterDefault from "Autocompleter" /* 9027 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9036 */;
import _modDef9037 from "module_9037" /* 9037 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6629 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9037;
export const sortByMatchScore = sortByMatchScoreDefault;
