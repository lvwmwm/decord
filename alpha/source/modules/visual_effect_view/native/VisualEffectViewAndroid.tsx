// Module ID: 5664
// Function ID: 5665
// Name: VisualEffectViewAndroid
// Dependencies: [5111, 5661, 5662, 2]

// Module 5664 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5662 */;
import DeviceUtils from "DeviceUtils" /* 5111 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5661 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
