// Module ID: 5702
// Function ID: 5703
// Name: VisualEffectViewAndroid
// Dependencies: [5145, 5699, 5700, 2]

// Module 5702 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5700 */;
import DeviceUtils from "DeviceUtils" /* 5145 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5699 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
