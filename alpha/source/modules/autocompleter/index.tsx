// Module ID: 9227
// Function ID: 9228
// Dependencies: [2, 9228, 6795, 9237, 9238, 6798]

// Module 9227
import sortByMatchScoreDefault from "sortByMatchScore" /* 6798 */;
import AutocompleterDefault from "Autocompleter" /* 9228 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9237 */;
import _modDef9238 from "module_9238" /* 9238 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6795 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9238;
export const sortByMatchScore = sortByMatchScoreDefault;
