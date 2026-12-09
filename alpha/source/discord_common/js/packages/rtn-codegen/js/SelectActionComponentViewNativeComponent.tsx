// Module ID: 12367
// Function ID: 12368
// Name: SelectActionComponentViewNativeComponent
// Dependencies: [17, 106, 65, 2]

// Module 12367 (SelectActionComponentViewNativeComponent)
import react_native from "react-native" /* 17 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let obj2;
const codegenNativeComponent = react_native.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "SelectActionComponentView", directEventTypes: { topTap: { registrationName: "onTap" } }, validAttributes: obj2 };
obj2 = { model: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onTap: true }));
const value = module_65.get("SelectActionComponentView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/SelectActionComponentViewNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
