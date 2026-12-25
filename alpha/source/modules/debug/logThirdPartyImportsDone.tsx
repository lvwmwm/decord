// Module ID: 20669
// Function ID: 20670
// Name: logThirdPartyImportsDone
// Dependencies: [3, 2]

// Module 20669 (logThirdPartyImportsDone)
import LoggerDefault from "Logger" /* 3 */;
import size from "module_2" /* 2 */;

const obj = new LoggerDefault("app");
obj.log("Finished loading third party imports");
const result = size.fileFinishedImporting("modules/debug/logThirdPartyImportsDone.tsx");
