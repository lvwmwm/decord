// Module ID: 20106
// Function ID: 20107
// Name: FramePanelStateContext
// Dependencies: [19, 20083, 2]

// Module 20106 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20083 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
