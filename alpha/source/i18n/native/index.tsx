// Module ID: 20184
// Function ID: 20185
// Dependencies: [2031, 20185, 2]

// Module 20184
import I18N from "I18N" /* 2031 */;
import updateRulesDefault from "updateRules" /* 20185 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
