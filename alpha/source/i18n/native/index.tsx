// Module ID: 20702
// Function ID: 20703
// Dependencies: [2036, 20703, 2]

// Module 20702
import I18N from "I18N" /* 2036 */;
import updateRulesDefault from "updateRules" /* 20703 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
