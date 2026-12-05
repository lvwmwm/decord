// Module ID: 10828
// Function ID: 10829
// Name: BugReportStore
// Dependencies: [5805, 2]

// Module 10828 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5805 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
