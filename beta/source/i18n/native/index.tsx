// Module ID: 20068
// Function ID: 20069
// Dependencies: [2032, 20069, 2]

// Module 20068
import I18N from "I18N" /* 2032 */;
import updateRulesDefault from "updateRules" /* 20069 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
