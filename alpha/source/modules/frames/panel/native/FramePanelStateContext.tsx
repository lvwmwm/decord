// Module ID: 19900
// Function ID: 19901
// Name: FramePanelStateContext
// Dependencies: [19, 19877, 2]

// Module 19900 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 19877 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
