// Module ID: 20068
// Function ID: 20069
// Name: FramePanelStateContext
// Dependencies: [19, 20045, 2]

// Module 20068 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20045 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
