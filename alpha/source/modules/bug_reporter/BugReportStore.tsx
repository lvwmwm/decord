// Module ID: 10979
// Function ID: 10980
// Name: BugReportStore
// Dependencies: [5828, 2]

// Module 10979 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5828 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
