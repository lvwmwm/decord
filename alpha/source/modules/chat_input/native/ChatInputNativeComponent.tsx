// Module ID: 13467
// Function ID: 13468
// Name: chat_input/ChatInputNativeComponent
// Dependencies: [19, 5351, 21, 5327, 575, 1114, 6144, 5334, 5324, 1382, 13248, 13468, 13469, 13241, 2]

// Module 13467 (chat_input/ChatInputNativeComponent)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import ColorUtils from "ColorUtils" /* 5324 */;
import shared from "shared" /* 5334 */;
import useTheme from "useTheme" /* 6144 */;
import ChatInputNativeComponent2 from "ChatInputNativeComponent" /* 13241 */;
import MobileMarkdownFormatMenuExperiment from "MobileMarkdownFormatMenuExperiment" /* 13468 */;
import MobileMarkdownPreviewExperiment from "MobileMarkdownPreviewExperiment" /* 13469 */;
import react from "react" /* 19 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5351 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let obj2;
let obj3;
class ChatInputNativeComponent {
  constructor(markAsSpoilerTitle) {
    let PRIMARY_500;
    let accessibilityLabel;
    let accessible;
    let customKeyboard;
    let editable;
    let emojiPreviewEnabled;
    let onBeginFocus;
    let onChangeContentSize;
    let onEndBlur;
    let onMaxHeightChanged;
    let onPasteCommand;
    let onPasteImage;
    let onRequestSend;
    let onSelectionOrTextChange;
    let onTapAction;
    let onTextFlushed;
    let placeholder;
    let ref;
    let setNoExtractUI;
    let shouldShowCursor;
    let stylingEnabled;
    let tmp10;
    let verticalInset;
    markAsSpoilerTitle = markAsSpoilerTitle.markAsSpoilerTitle;
    ({ accessible, accessibilityLabel, customKeyboard, placeholder, editable } = markAsSpoilerTitle);
    if (markAsSpoilerTitle === undefined) {
      const intl = intl2.intl;
      markAsSpoilerTitle = intl.string(intl2.t["gsI+xC"]);
    }
    let maxHeight = markAsSpoilerTitle.maxHeight;
    ({ setNoExtractUI, shouldShowCursor, onBeginFocus, onEndBlur, onChangeContentSize, onMaxHeightChanged, onSelectionOrTextChange, onTextFlushed, onPasteImage, onPasteCommand, onTapAction, onRequestSend, verticalInset, ref } = markAsSpoilerTitle);
    const tmp3 = closure_5();
    const style = tmp3.style;
    const color = tmp3.textColor.color;
    const color2 = tmp3.placeholderColor.color;
    const obj = useTheme;
    const theme = obj.useTheme();
    const obj2 = shared;
    const isThemeDarkResult = obj2.isThemeDark(theme);
    const hexWithOpacity = ColorUtils.hexWithOpacity;
    ColorUtils;
    const unsafe_rawColors = nativeDefault.unsafe_rawColors;
    if (isThemeDarkResult) {
      PRIMARY_500 = unsafe_rawColors.WHITE;
      tmp10 = tmp9;
    } else {
      PRIMARY_500 = unsafe_rawColors.PRIMARY_500;
      tmp10 = tmp9;
    }
    let num = 0.6;
    if (null != ClientThemesBackgroundStore.gradientPreset) {
      num = 0.8;
    }
    let tmp12;
    const hexWithOpacityResult = hexWithOpacity(PRIMARY_500, num);
    const tmp4Result = PlatformUtils;
    if (!tmp4Result.isAndroid()) {
      tmp12 = accessibilityLabel;
    }
    let tmp13;
    const tmp4Result5 = PlatformUtils;
    if (!tmp4Result5.isAndroid()) {
      tmp13 = customKeyboard;
    }
    PlatformUtils;
    let num2 = 2;
    if (isThemeDarkResult) {
      num2 = 1;
    }
    const tmp14 = tmp10(13248)(onMaxHeightChanged);
    const tmp4Result7 = MobileMarkdownFormatMenuExperiment;
    const isMobileMarkdownFormatMenuEnabled = tmp4Result7.useIsMobileMarkdownFormatMenuEnabled("ChatInputNativeComponent");
    const tmp4Result8 = MobileMarkdownPreviewExperiment;
    const mobileMarkdownPreviewConfig = tmp4Result8.useMobileMarkdownPreviewConfig("ChatInputNativeComponent");
    ({ stylingEnabled, emojiPreviewEnabled } = mobileMarkdownPreviewConfig);
    const obj3 = { accessible, accessibilityLabel: tmp12, children: tmp13, editable, showFormatMenu: isMobileMarkdownFormatMenuEnabled, markdownPreviewEnabled: stylingEnabled, emojiPreviewEnabled, keyboardAppearance: num2, keyboardType: "default", markAsSpoilerTitle, maxHeight, onBeginFocus, onEndBlur, onChangeContentSize, onSelectionOrTextChange, onTextFlushed, onPasteImage, onPasteCommand, onTapAction, onRequestSend, placeholder, placeholderColor: color2, ref, selectionColor: hexWithOpacityResult, setNoExtractUI, shouldShowCursor, style, textColor: color, verticalInset };
    const _default = ChatInputNativeComponent2.default;
    const tmp17 = jsx;
    if (maxHeight == null) {
      maxHeight = tmp14;
    }
    return tmp17(_default, obj3);
  }
}
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { style: { flex: 1 }, textColor: obj2, placeholderColor: obj3 };
obj2 = { color: nativeDefault.colors.TEXT_DEFAULT };
createStyles = createStyles.createStyles;
obj3 = { color: nativeDefault.colors.TEXT_MUTED };
const hasOwnProperty = createStyles(obj);
ChatInputNativeComponent.displayName = "ChatInputNativeComponent";
const result = size.fileFinishedImporting("modules/chat_input/native/ChatInputNativeComponent.tsx");

export default ChatInputNativeComponent;
