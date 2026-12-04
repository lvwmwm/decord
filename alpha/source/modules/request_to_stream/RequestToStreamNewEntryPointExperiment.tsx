// Module ID: 15549
// Function ID: 15550
// Name: RequestToStreamNewEntryPointExperiment
// Dependencies: [1455, 2]

// Module 15549 (RequestToStreamNewEntryPointExperiment)
import apex_ApexExperimentDefault from "apex/ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let obj2;
const obj = { kind: "user", name: "2026-09-request-to-stream-new-entry-point", defaultConfig: { showReminderPanel: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { showReminderPanel: true };
const tmp2 = apex_ApexExperimentDefault(obj);
const result = size.fileFinishedImporting("modules/request_to_stream/RequestToStreamNewEntryPointExperiment.tsx");

export default tmp2;
