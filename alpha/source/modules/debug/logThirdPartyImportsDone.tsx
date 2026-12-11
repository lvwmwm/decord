// Module ID: 20224
// Function ID: 20225
// Name: logThirdPartyImportsDone
// Dependencies: [3, 2]

// Module 20224 (logThirdPartyImportsDone)
import LoggerDefault from "Logger" /* 3 */;
import size from "module_2" /* 2 */;

const obj = new LoggerDefault("app");
obj.log("Finished loading third party imports");
const result = size.fileFinishedImporting("modules/debug/logThirdPartyImportsDone.tsx");
