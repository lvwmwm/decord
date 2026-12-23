// Module ID: 5917
// Function ID: 5918
// Name: VisualEffectViewAndroid
// Dependencies: [5355, 5914, 5915, 2]

// Module 5917 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5915 */;
import DeviceUtils from "DeviceUtils" /* 5355 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5914 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
