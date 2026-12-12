// Module ID: 9031
// Function ID: 9032
// Dependencies: [2, 9032, 6630, 9041, 9042, 6633]

// Module 9031
import sortByMatchScoreDefault from "sortByMatchScore" /* 6633 */;
import AutocompleterDefault from "Autocompleter" /* 9032 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9041 */;
import _modDef9042 from "module_9042" /* 9042 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6630 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9042;
export const sortByMatchScore = sortByMatchScoreDefault;
