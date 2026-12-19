// Module ID: 11964
// Function ID: 11965
// Name: VoicePanelPIPStateContext
// Dependencies: [19, 7511, 2]
// Exports: usePIPState

// Module 11964 (VoicePanelPIPStateContext)
import react from "react" /* 19 */;
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7511 */;
import size_mod from "module_2" /* 2 */;

let ReanimatedHelperTypes;
let size = { id: "fill", mode: "AnalyticEvents", width: false, height: null, containerHeight: "body-xs/medium", showSecondaryPIP: "text-default", scale: ReanimatedHelperTypes.createFakeSharedValue(1) };
const createContext = react.createContext;
ReanimatedHelperTypes = ReanimatedHelperTypes_mod;
const context = createContext(size);
size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIPStateContext.tsx");

export const VoicePanelPIPStateContext = context;
export function usePIPState() {
  return react.useContext(context);
}
