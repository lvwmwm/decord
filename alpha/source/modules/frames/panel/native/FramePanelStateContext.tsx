// Module ID: 20309
// Function ID: 20310
// Name: FramePanelStateContext
// Dependencies: [19, 20286, 2]

// Module 20309 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20286 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
