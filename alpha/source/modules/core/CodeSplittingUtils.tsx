// Module ID: 5135
// Function ID: 5136
// Name: core/CodeSplittingUtils
// Dependencies: [5136, 1484, 2]

// Module 5135 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1484 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5136 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
