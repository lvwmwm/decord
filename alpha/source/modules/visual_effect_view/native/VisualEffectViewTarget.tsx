// Module ID: 20184
// Function ID: 20185
// Name: VisualEffectViewTarget
// Dependencies: [17, 1383, 20185, 2]

// Module 20184 (VisualEffectViewTarget)
import react_native from "react-native" /* 17 */;
import VisualEffectViewTargetAndroidNativeComponentDefault from "VisualEffectViewTargetAndroidNativeComponent" /* 20185 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let View = react_native.View;
if (PlatformUtils.isAndroid()) {
  View = VisualEffectViewTargetAndroidNativeComponentDefault;
}
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewTarget.tsx");

export default View;
