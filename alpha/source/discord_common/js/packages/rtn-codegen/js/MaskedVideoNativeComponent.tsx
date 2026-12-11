// Module ID: 18011
// Function ID: 18012
// Name: MaskedVideoNativeComponent
// Dependencies: [106, 65, 2]

// Module 18011 (MaskedVideoNativeComponent)
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let obj2;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDMaskedVideoView", directEventTypes: { topReady: { registrationName: "onReady" }, topEnd: { registrationName: "onEnd" }, topError: { registrationName: "onError" } }, validAttributes: obj2 };
obj2 = { sourceUri: true, paused: true, repeat: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onReady: true, onEnd: true, onError: true }));
const value = module_65.get("DCDMaskedVideoView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/MaskedVideoNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
