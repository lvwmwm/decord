// Module ID: 20105
// Function ID: 20106
// Name: logThirdPartyImportsDone
// Dependencies: [3, 2]

// Module 20105 (logThirdPartyImportsDone)
import LoggerDefault from "Logger" /* 3 */;
import size from "module_2" /* 2 */;

const obj = new LoggerDefault("app");
obj.log("Finished loading third party imports");
const result = size.fileFinishedImporting("modules/debug/logThirdPartyImportsDone.tsx");
