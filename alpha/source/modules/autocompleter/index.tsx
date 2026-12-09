// Module ID: 8979
// Function ID: 8980
// Dependencies: [2, 8980, 6592, 8989, 8990, 6595]

// Module 8979
import sortByMatchScoreDefault from "sortByMatchScore" /* 6595 */;
import AutocompleterDefault from "Autocompleter" /* 8980 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8989 */;
import _modDef8990 from "module_8990" /* 8990 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6592 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8990;
export const sortByMatchScore = sortByMatchScoreDefault;
