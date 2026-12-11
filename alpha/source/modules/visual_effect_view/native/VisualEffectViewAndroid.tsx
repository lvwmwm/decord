// Module ID: 5751
// Function ID: 5752
// Name: VisualEffectViewAndroid
// Dependencies: [5195, 5748, 5749, 2]

// Module 5751 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5749 */;
import DeviceUtils from "DeviceUtils" /* 5195 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5748 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
