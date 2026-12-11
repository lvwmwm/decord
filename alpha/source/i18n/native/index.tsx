// Module ID: 20227
// Function ID: 20228
// Dependencies: [2033, 20228, 2]

// Module 20227
import I18N from "I18N" /* 2033 */;
import updateRulesDefault from "updateRules" /* 20228 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
