// Module ID: 5034
// Function ID: 5035
// Name: core/CodeSplittingUtils
// Dependencies: [5035, 1482, 2]

// Module 5034 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5035 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
