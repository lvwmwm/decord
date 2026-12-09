// Module ID: 12156
// Function ID: 12157
// Name: ChatListNativeComponent
// Dependencies: [17, 106, 65, 2]

// Module 12156 (ChatListNativeComponent)
import react_native from "react-native" /* 17 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let obj2;
const codegenNativeComponent = react_native.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDChatList", directEventTypes: { topContentPaintStateChange: { registrationName: "onContentPaintStateChange" } }, validAttributes: obj2 };
obj2 = { floatingChatInputEnabled: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onContentPaintStateChange: true }));
const value = module_65.get("DCDChatList", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/ChatListNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
