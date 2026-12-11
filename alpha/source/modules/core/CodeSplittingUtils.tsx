// Module ID: 5058
// Function ID: 5059
// Name: core/CodeSplittingUtils
// Dependencies: [5059, 1482, 2]

// Module 5058 (core/CodeSplittingUtils)
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import CodeSplittingUtils from "CodeSplittingUtils" /* 5059 */;
import size from "module_2" /* 2 */;

CodeSplittingUtils.setAwaitOnline(NetworkUtilsDefault.awaitOnline);
const result = size.fileFinishedImporting("modules/core/CodeSplittingUtils.tsx");
for (const key10026 in CodeSplittingUtils) {
  exports[key10026] = CodeSplittingUtils[key10026];
  continue;
}
