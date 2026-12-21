// Module ID: 13358
// Function ID: 13359
// Name: ChatInputNativeComponent
// Dependencies: [17, 26, 106, 65, 114, 2]

// Module 13358 (ChatInputNativeComponent)
import _mod26 from "module_26" /* 26 */;
import renderElement from "renderElement" /* 114 */;
import react_native from "react-native" /* 17 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

let codegenNativeCommands;
let codegenNativeComponent;
let obj2;
({ codegenNativeCommands, codegenNativeComponent } = react_native);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDChatInput", directEventTypes: { topChangeContentSize: { registrationName: "onChangeContentSize" }, topEndBlur: { registrationName: "onEndBlur" }, topBeginFocus: { registrationName: "onBeginFocus" }, topSelectionOrTextChange: { registrationName: "onSelectionOrTextChange" }, topTextFlushed: { registrationName: "onTextFlushed" }, topPasteImage: { registrationName: "onPasteImage" }, topPasteCommand: { registrationName: "onPasteCommand" }, topRequestSend: { registrationName: "onRequestSend" }, topTapAction: { registrationName: "onTapAction" } }, validAttributes: obj2 };
obj2 = { textColor: _mod26.colorAttribute, editable: true, shouldShowCursor: true, placeholder: true, placeholderColor: _mod26.colorAttribute, markAsSpoilerTitle: true, showFormatMenu: true, markdownPreviewEnabled: true, emojiPreviewEnabled: true, keyboardAppearance: true, selectionColor: _mod26.colorAttribute, setNoExtractUI: true, keyboardType: true, maxHeight: true, verticalInset: true };
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onChangeContentSize: true, onEndBlur: true, onBeginFocus: true, onSelectionOrTextChange: true, onTextFlushed: true, onPasteImage: true, onPasteCommand: true, onRequestSend: true, onTapAction: true }));
const obj3 = {
  backspace(arg0) {
    const obj = renderElement;
    obj.dispatchCommand(arg0, "backspace", []);
  },
  blur(arg0) {
    const obj = renderElement;
    obj.dispatchCommand(arg0, "blur", []);
  },
  focus(arg0) {
    const obj = renderElement;
    obj.dispatchCommand(arg0, "focus", []);
  },
  openCustomKeyboard(arg0) {
    const obj = renderElement;
    obj.dispatchCommand(arg0, "openCustomKeyboard", []);
  },
  closeCustomKeyboard(arg0) {
    const obj = renderElement;
    obj.dispatchCommand(arg0, "closeCustomKeyboard", []);
  },
  openSystemKeyboard(arg0) {
    const obj = renderElement;
    obj.dispatchCommand(arg0, "openSystemKeyboard", []);
  },
  replaceRange(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
    const items = [arg1, arg2, arg3, arg4, arg5, arg6];
    const obj = renderElement;
    obj.dispatchCommand(arg0, "replaceRange", items);
  },
  setSelectedRange(arg0, arg1, arg2) {
    const items = [arg1, arg2];
    const obj = renderElement;
    obj.dispatchCommand(arg0, "setSelectedRange", items);
  },
  setText(arg0, arg1) {
    const items = [arg1];
    const obj = renderElement;
    obj.dispatchCommand(arg0, "setText", items);
  },
  flushText(arg0, arg1) {
    const items = [arg1];
    const obj = renderElement;
    obj.dispatchCommand(arg0, "flushText", items);
  },
  updateTextBlocks(arg0, arg1, arg2) {
    const items = [arg1, arg2];
    const obj = renderElement;
    obj.dispatchCommand(arg0, "updateTextBlocks", items);
  }
};
const value = module_65.get("DCDChatInput", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/ChatInputNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = obj3;
