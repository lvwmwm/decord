// Module ID: 5218
// Function ID: 5219
// Name: core/CodeSplittingUtils
// Dependencies: [5219, 1485, 2]

// Module 5218 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1485 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5219 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
