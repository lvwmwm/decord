// Module ID: 20067
// Function ID: 20068
// Name: FramePanelStateContext
// Dependencies: [19, 20044, 2]

// Module 20067 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20044 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
