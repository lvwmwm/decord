// Module ID: 11121
// Function ID: 11122
// Name: EmojiPickerRowViewNativeComponent
// Dependencies: [17, 106, 65, 2]

// Module 11121 (EmojiPickerRowViewNativeComponent)
import react_native from "react-native" /* 17 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let obj2;
const codegenNativeComponent = react_native.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "EmojiPickerRowView", directEventTypes: { topPressEmoji: { registrationName: "onPressEmoji" }, topLongPressEmoji: { registrationName: "onLongPressEmoji" } }, validAttributes: obj2 };
obj2 = { rowData: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onPressEmoji: true, onLongPressEmoji: true }));
const value = module_65.get("EmojiPickerRowView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/EmojiPickerRowViewNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
