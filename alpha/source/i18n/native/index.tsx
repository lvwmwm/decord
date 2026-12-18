// Module ID: 20538
// Function ID: 20539
// Dependencies: [2035, 20539, 2]

// Module 20538
import I18N from "I18N" /* 2035 */;
import updateRulesDefault from "updateRules" /* 20539 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
