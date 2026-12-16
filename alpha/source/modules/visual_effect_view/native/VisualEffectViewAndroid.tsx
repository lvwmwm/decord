// Module ID: 5823
// Function ID: 5824
// Name: VisualEffectViewAndroid
// Dependencies: [5267, 5820, 5821, 2]

// Module 5823 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5821 */;
import DeviceUtils from "DeviceUtils" /* 5267 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5820 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
