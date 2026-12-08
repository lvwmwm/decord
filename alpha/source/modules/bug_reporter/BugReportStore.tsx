// Module ID: 10924
// Function ID: 10925
// Name: BugReportStore
// Dependencies: [5780, 2]

// Module 10924 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5780 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
