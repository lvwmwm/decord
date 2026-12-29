// Module ID: 5918
// Function ID: 5919
// Name: VisualEffectViewAndroid
// Dependencies: [5355, 5915, 5916, 2]

// Module 5918 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5916 */;
import DeviceUtils from "DeviceUtils" /* 5355 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5915 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
