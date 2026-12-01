// Module ID: 5617
// Function ID: 5618
// Name: VisualEffectViewAndroid
// Dependencies: [5001, 5615, 5616, 2]

// Module 5617 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5616 */;
import DeviceUtils from "DeviceUtils" /* 5001 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5615 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
