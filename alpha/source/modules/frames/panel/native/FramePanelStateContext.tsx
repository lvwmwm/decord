// Module ID: 20238
// Function ID: 20239
// Name: FramePanelStateContext
// Dependencies: [19, 20215, 2]

// Module 20238 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20215 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
