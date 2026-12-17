// Module ID: 5838
// Function ID: 5839
// Name: VisualEffectViewAndroid
// Dependencies: [5272, 5835, 5836, 2]

// Module 5838 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5836 */;
import DeviceUtils from "DeviceUtils" /* 5272 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5835 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
