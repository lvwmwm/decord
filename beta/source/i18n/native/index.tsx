// Module ID: 20077
// Function ID: 20078
// Dependencies: [2032, 20078, 2]

// Module 20077
import I18N from "I18N" /* 2032 */;
import updateRulesDefault from "updateRules" /* 20078 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
