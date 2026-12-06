// Module ID: 20029
// Function ID: 20030
// Dependencies: [2032, 20030, 2]

// Module 20029
import I18N from "I18N" /* 2032 */;
import updateRulesDefault from "updateRules" /* 20030 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
