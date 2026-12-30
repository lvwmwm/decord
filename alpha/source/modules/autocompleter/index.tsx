// Module ID: 9225
// Function ID: 9226
// Dependencies: [2, 9226, 6796, 9235, 9236, 6799]

// Module 9225
import sortByMatchScoreDefault from "sortByMatchScore" /* 6799 */;
import AutocompleterDefault from "Autocompleter" /* 9226 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9235 */;
import _modDef9236 from "module_9236" /* 9236 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6796 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9236;
export const sortByMatchScore = sortByMatchScoreDefault;
