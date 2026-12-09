// Module ID: 10914
// Function ID: 10915
// Name: BugReportStore
// Dependencies: [5777, 2]

// Module 10914 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5777 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
