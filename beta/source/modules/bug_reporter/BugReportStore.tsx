// Module ID: 10748
// Function ID: 10749
// Name: BugReportStore
// Dependencies: [5290, 2]

// Module 10748 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5290 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
