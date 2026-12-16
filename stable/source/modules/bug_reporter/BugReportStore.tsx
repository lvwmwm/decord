// Module ID: 10916
// Function ID: 10917
// Name: BugReportStore
// Dependencies: [5779, 2]

// Module 10916 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5779 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
