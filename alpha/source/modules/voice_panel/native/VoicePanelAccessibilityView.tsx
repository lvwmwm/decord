// Module ID: 20534
// Function ID: 20535
// Name: VoicePanelAccessibilityView
// Dependencies: [19, 12111, 20395, 21, 5903, 12121, 12110, 9109, 2]
// Exports: default

// Module 20534 (VoicePanelAccessibilityView)
import Fragment from "Fragment" /* 21 */;
import AccessibilityView from "AccessibilityView" /* 5903 */;
import useStateFromSharedValue from "useStateFromSharedValue" /* 9109 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 12110 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12111 */;
import VoicePanelPIPStateContext from "VoicePanelPIPStateContext" /* 12121 */;
import VoicePanelPIPConstants from "VoicePanelPIPConstants" /* 20395 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
const VoicePanelPIPModes = VoicePanelPIPConstants.VoicePanelPIPModes;
const jsx = Fragment.jsx;
let closure_7 = react.memo(AccessibilityView.AccessibilityViewAnimated);
const result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelAccessibilityView.tsx");

export default function VoicePanelAccessibilityView(pointerEvents) {
  let constants;
  let nativeID;
  let onAccessibilityEscape;
  let str = pointerEvents.pointerEvents;
  const style = pointerEvents.style;
  if (str === undefined) {
    str = "box-none";
  }
  let accessibilityViewIsModal = pointerEvents.accessibilityViewIsModal;
  ({ nativeID, onAccessibilityEscape } = pointerEvents);
  const merged = Object.assign(pointerEvents, Object.assign({ style: 0, pointerEvents: 0, nativeID: 0, accessibilityViewIsModal: 0, onAccessibilityEscape: 0 }));
  const obj = VoicePanelPIPStateContext;
  const pIPState = obj.usePIPState();
  const mode = react.useContext(VoicePanelStateContextDefault).mode;
  const obj3 = { style, pointerEvents: str, nativeID, accessibilityViewIsModal, onAccessibilityEscape };
  const obj2 = useStateFromSharedValue;
  const derivedStateFromSharedValue = obj2.useDerivedStateFromSharedValue(mode, (arg0) => arg0 === constants.PIP);
  const tmp4 = jsx;
  const tmp5 = closure_7;
  if (accessibilityViewIsModal) {
    accessibilityViewIsModal = pIPState.mode !== VoicePanelPIPModes.IN_APP;
  }
  if (accessibilityViewIsModal) {
    accessibilityViewIsModal = !derivedStateFromSharedValue;
  }
  const merged1 = Object.assign(merged);
  return tmp4(tmp5, obj3);
};
