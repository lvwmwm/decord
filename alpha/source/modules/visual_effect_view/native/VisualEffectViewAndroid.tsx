// Module ID: 5717
// Function ID: 5718
// Name: VisualEffectViewAndroid
// Dependencies: [5161, 5714, 5715, 2]

// Module 5717 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5715 */;
import DeviceUtils from "DeviceUtils" /* 5161 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5714 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
