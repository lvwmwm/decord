// Module ID: 19245
// Function ID: 19246
// Name: VoicePanelDockDragHandle
// Dependencies: [19, 12141, 21, 5398, 575, 1662, 2]
// Exports: default

// Module 19245 (VoicePanelDockDragHandle)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef1662 from "module_1662" /* 1662 */;
import react from "react" /* 19 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 12141 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let DOCK_DRAG_HANDLE_TOP;
let DOCK_DRAG_HANDLE_WIDTH;
let size;
({ DOCK_DRAG_HANDLE_TOP, DOCK_DRAG_HANDLE_WIDTH } = VoicePanelDockConstants);
const jsx = Fragment.jsx;
const obj = { dragHandle: size };
size = { position: "absolute", top: DOCK_DRAG_HANDLE_TOP, alignSelf: "center", width: DOCK_DRAG_HANDLE_WIDTH, height: nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
let closure_3 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockDragHandle.tsx");

export default function VoicePanelDockDragHandle(style) {
  style = style.style;
  const items = [closure_3().dragHandle, style];
  closure_3();
  return jsx(_modDef1662.View, { style: items, pointerEvents: "none" });
};
