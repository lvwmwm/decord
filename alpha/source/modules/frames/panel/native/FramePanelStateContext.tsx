// Module ID: 20233
// Function ID: 20234
// Name: FramePanelStateContext
// Dependencies: [19, 20210, 2]

// Module 20233 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20210 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
