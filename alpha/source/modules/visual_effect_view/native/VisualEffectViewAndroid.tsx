// Module ID: 5847
// Function ID: 5848
// Name: VisualEffectViewAndroid
// Dependencies: [5284, 5844, 5845, 2]

// Module 5847 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5845 */;
import DeviceUtils from "DeviceUtils" /* 5284 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5844 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
