// Module ID: 20420
// Function ID: 20421
// Dependencies: [2034, 20421, 2]

// Module 20420
import I18N from "I18N" /* 2034 */;
import updateRulesDefault from "updateRules" /* 20421 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
