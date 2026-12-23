// Module ID: 9223
// Function ID: 9224
// Dependencies: [2, 9224, 6795, 9233, 9234, 6798]

// Module 9223
import sortByMatchScoreDefault from "sortByMatchScore" /* 6798 */;
import AutocompleterDefault from "Autocompleter" /* 9224 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9233 */;
import _modDef9234 from "module_9234" /* 9234 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6795 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9234;
export const sortByMatchScore = sortByMatchScoreDefault;
