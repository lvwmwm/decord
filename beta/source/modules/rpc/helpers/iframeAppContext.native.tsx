// Module ID: 16303
// Function ID: 16304
// Name: iframeAppContext
// Dependencies: [1071, 2]
// Exports: getAppContextForIframeId

// Module 16303 (iframeAppContext)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const AppContext = Constants.AppContext;
const result = size.fileFinishedImporting("modules/rpc/helpers/iframeAppContext.native.tsx");

export function getAppContextForIframeId() {
  return AppContext.APP;
}
