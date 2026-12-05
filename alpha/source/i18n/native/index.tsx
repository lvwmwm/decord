// Module ID: 20260
// Function ID: 20261
// Dependencies: [2032, 20261, 2]

// Module 20260
import I18N from "I18N" /* 2032 */;
import updateRulesDefault from "updateRules" /* 20261 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
