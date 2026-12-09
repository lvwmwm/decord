// Module ID: 9005
// Function ID: 9006
// Dependencies: [2, 9006, 7044, 9015, 9016, 7047]

// Module 9005
import sortByMatchScoreDefault from "sortByMatchScore" /* 7047 */;
import AutocompleterDefault from "Autocompleter" /* 9006 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9015 */;
import _modDef9016 from "module_9016" /* 9016 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 7044 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9016;
export const sortByMatchScore = sortByMatchScoreDefault;
