// Module ID: 16342
// Function ID: 16343
// Name: iframeAppContext
// Dependencies: [1071, 2]
// Exports: getAppContextForIframeId

// Module 16342 (iframeAppContext)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const AppContext = Constants.AppContext;
const result = size.fileFinishedImporting("modules/rpc/helpers/iframeAppContext.native.tsx");

export function getAppContextForIframeId() {
  return AppContext.APP;
}
