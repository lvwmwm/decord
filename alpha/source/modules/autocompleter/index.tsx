// Module ID: 8955
// Function ID: 8956
// Dependencies: [2, 8956, 6575, 8965, 8966, 6578]

// Module 8955
import sortByMatchScoreDefault from "sortByMatchScore" /* 6578 */;
import AutocompleterDefault from "Autocompleter" /* 8956 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 8965 */;
import _modDef8966 from "module_8966" /* 8966 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6575 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef8966;
export const sortByMatchScore = sortByMatchScoreDefault;
