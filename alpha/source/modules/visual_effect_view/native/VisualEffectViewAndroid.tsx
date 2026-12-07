// Module ID: 5700
// Function ID: 5701
// Name: VisualEffectViewAndroid
// Dependencies: [5143, 5697, 5698, 2]

// Module 5700 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5698 */;
import DeviceUtils from "DeviceUtils" /* 5143 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5697 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
