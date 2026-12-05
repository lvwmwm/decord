// Module ID: 8982
// Function ID: 8983
// Dependencies: [2, 8983, 6601, 8992, 8993, 6604]

// Module 8982
import sortByMatchScoreDefault from "sortByMatchScore" /* 6604 */;
import AutocompleterDefault from "Autocompleter" /* 8983 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8992 */;
import _modDef8993 from "module_8993" /* 8993 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6601 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8993;
export const sortByMatchScore = sortByMatchScoreDefault;
