// Module ID: 5754
// Function ID: 5755
// Name: VisualEffectViewAndroid
// Dependencies: [5199, 5751, 5752, 2]

// Module 5754 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5752 */;
import DeviceUtils from "DeviceUtils" /* 5199 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5751 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
