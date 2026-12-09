// Module ID: 15401
// Function ID: 15402
// Name: PassthroughTouchNativeComponent
// Dependencies: [17, 106, 65, 2]

// Module 15401 (PassthroughTouchNativeComponent)
import react_native from "react-native" /* 17 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let obj2;
const codegenNativeComponent = react_native.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "PassthroughTouchView", directEventTypes: { topTouchDown: { registrationName: "onTouchDown" } }, validAttributes: obj2 };
obj2 = {};
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onTouchDown: true }));
const value = module_65.get("PassthroughTouchView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/PassthroughTouchNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
