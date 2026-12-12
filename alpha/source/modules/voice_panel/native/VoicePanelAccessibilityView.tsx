// Module ID: 20186
// Function ID: 20187
// Name: VoicePanelAccessibilityView
// Dependencies: [19, 11684, 20048, 21, 5742, 11694, 11683, 8922, 2]
// Exports: default

// Module 20186 (VoicePanelAccessibilityView)
import Fragment from "Fragment" /* 21 */;
import AccessibilityView from "AccessibilityView" /* 5742 */;
import useStateFromSharedValue from "useStateFromSharedValue" /* 8922 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11683 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11684 */;
import VoicePanelPIPStateContext from "VoicePanelPIPStateContext" /* 11694 */;
import VoicePanelPIPConstants from "VoicePanelPIPConstants" /* 20048 */;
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
