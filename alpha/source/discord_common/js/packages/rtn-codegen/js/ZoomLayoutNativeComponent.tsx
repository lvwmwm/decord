// Module ID: 14451
// Function ID: 14452
// Name: ZoomLayoutNativeComponent
// Dependencies: [17, 65, 114, 2]

// Module 14451 (ZoomLayoutNativeComponent)
import renderElement from "renderElement" /* 114 */;
import react_native from "react-native" /* 17 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let codegenNativeCommands;
let codegenNativeComponent;
({ codegenNativeCommands, codegenNativeComponent } = react_native);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDZoomLayoutAndroid", validAttributes: { gestureEnabled: true, minimumZoomScale: true } };
const obj2 = {
  unzoom(arg0, arg1) {
    const items = [arg1];
    const obj = renderElement;
    obj.dispatchCommand(arg0, "unzoom", items);
  }
};
const value = module_65.get("DCDZoomLayoutAndroid", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/ZoomLayoutNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = obj2;
