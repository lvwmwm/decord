// Module ID: 20087
// Function ID: 20088
// Name: FramePanelStateContext
// Dependencies: [19, 20064, 2]

// Module 20087 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20064 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
