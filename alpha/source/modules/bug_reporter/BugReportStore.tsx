// Module ID: 11466
// Function ID: 11467
// Name: BugReportStore
// Dependencies: [5996, 2]

// Module 11466 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5996 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
