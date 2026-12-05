// Module ID: 11506
// Function ID: 11507
// Name: VoicePanelPIPStateContext
// Dependencies: [19, 7413, 2]
// Exports: usePIPState

// Module 11506 (VoicePanelPIPStateContext)
import react from "react" /* 19 */;
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7413 */;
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
