// Module ID: 5703
// Function ID: 5704
// Name: VisualEffectViewAndroid
// Dependencies: [5146, 5700, 5701, 2]

// Module 5703 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5701 */;
import DeviceUtils from "DeviceUtils" /* 5146 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5700 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
