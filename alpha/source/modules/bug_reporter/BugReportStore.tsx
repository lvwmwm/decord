// Module ID: 10691
// Function ID: 10692
// Name: BugReportStore
// Dependencies: [5233, 2]

// Module 10691 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5233 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
