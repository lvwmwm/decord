// Module ID: 20040
// Function ID: 20041
// Name: FramePanelStateContext
// Dependencies: [19, 20017, 2]

// Module 20040 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20017 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
