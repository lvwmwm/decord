// Module ID: 5147
// Function ID: 5148
// Name: core/CodeSplittingUtils
// Dependencies: [5148, 1484, 2]

// Module 5147 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1484 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5148 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
