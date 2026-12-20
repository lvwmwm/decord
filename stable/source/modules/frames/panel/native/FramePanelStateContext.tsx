// Module ID: 20107
// Function ID: 20108
// Name: FramePanelStateContext
// Dependencies: [19, 20084, 2]

// Module 20107 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20084 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
