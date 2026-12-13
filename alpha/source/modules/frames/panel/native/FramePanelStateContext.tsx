// Module ID: 20095
// Function ID: 20096
// Name: FramePanelStateContext
// Dependencies: [19, 20072, 2]

// Module 20095 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20072 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
