// Module ID: 20453
// Function ID: 20454
// Name: FramePanelStateContext
// Dependencies: [19, 20430, 2]

// Module 20453 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20430 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
