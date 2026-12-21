// Module ID: 20503
// Function ID: 20504
// Dependencies: [2035, 20504, 2]

// Module 20503
import I18N from "I18N" /* 2035 */;
import updateRulesDefault from "updateRules" /* 20504 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
