// Module ID: 10878
// Function ID: 10879
// Name: BugReportStore
// Dependencies: [5776, 2]

// Module 10878 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5776 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
