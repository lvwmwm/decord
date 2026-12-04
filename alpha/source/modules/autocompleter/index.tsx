// Module ID: 8981
// Function ID: 8982
// Dependencies: [2, 8982, 6600, 8991, 8992, 6603]

// Module 8981
import sortByMatchScoreDefault from "sortByMatchScore" /* 6603 */;
import AutocompleterDefault from "Autocompleter" /* 8982 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8991 */;
import _modDef8992 from "module_8992" /* 8992 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6600 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8992;
export const sortByMatchScore = sortByMatchScoreDefault;
