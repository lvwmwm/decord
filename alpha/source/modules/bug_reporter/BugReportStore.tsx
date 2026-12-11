// Module ID: 10990
// Function ID: 10991
// Name: BugReportStore
// Dependencies: [5831, 2]

// Module 10990 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
