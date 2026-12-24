// Module ID: 5216
// Function ID: 5217
// Name: core/CodeSplittingUtils
// Dependencies: [5217, 1485, 2]

// Module 5216 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1485 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5217 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
