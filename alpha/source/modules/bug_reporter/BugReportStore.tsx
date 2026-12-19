// Module ID: 11286
// Function ID: 11287
// Name: BugReportStore
// Dependencies: [5897, 2]

// Module 11286 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5897 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
