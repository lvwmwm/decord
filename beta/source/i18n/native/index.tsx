// Module ID: 20622
// Function ID: 20623
// Dependencies: [2036, 20623, 2]

// Module 20622
import I18N from "I18N" /* 2036 */;
import updateRulesDefault from "updateRules" /* 20623 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
