// Module ID: 5060
// Function ID: 5061
// Name: core/CodeSplittingUtils
// Dependencies: [5061, 1482, 2]

// Module 5060 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5061 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
