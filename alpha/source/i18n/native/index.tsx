// Module ID: 20092
// Function ID: 20093
// Dependencies: [2032, 20093, 2]

// Module 20092
import I18N from "I18N" /* 2032 */;
import updateRulesDefault from "updateRules" /* 20093 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
