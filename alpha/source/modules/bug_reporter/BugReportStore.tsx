// Module ID: 11445
// Function ID: 11446
// Name: BugReportStore
// Dependencies: [5995, 2]

// Module 11445 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5995 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
