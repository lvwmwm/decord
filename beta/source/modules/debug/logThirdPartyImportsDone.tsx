// Module ID: 20096
// Function ID: 20097
// Name: logThirdPartyImportsDone
// Dependencies: [3, 2]

// Module 20096 (logThirdPartyImportsDone)
import LoggerDefault from "Logger" /* 3 */;
import size from "module_2" /* 2 */;

const obj = new LoggerDefault("app");
obj.log("Finished loading third party imports");
const result = size.fileFinishedImporting("modules/debug/logThirdPartyImportsDone.tsx");
