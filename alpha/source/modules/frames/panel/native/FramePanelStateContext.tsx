// Module ID: 20108
// Function ID: 20109
// Name: FramePanelStateContext
// Dependencies: [19, 20085, 2]

// Module 20108 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20085 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
