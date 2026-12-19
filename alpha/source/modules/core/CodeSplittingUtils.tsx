// Module ID: 5119
// Function ID: 5120
// Name: core/CodeSplittingUtils
// Dependencies: [5120, 1484, 2]

// Module 5119 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1484 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5120 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
