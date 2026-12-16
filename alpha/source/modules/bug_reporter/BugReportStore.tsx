// Module ID: 11089
// Function ID: 11090
// Name: BugReportStore
// Dependencies: [5900, 2]

// Module 11089 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5900 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
