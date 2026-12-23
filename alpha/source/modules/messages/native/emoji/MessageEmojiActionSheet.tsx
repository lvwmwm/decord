// Module ID: 11595
// Function ID: 11596
// Name: MessageEmojiActionSheet
// Dependencies: [19, 17, 1071, 21, 5398, 1383, 1273, 7818, 1259, 11596, 11603, 11604, 2]
// Exports: default

// Module 11595 (MessageEmojiActionSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5398 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function MessageStandardEmojiActionSheet(emojiNode) {
  let nonce;
  _require = undefined;
  emojiNode = emojiNode.emojiNode;
  const tmp = closure_6();
  let obj = require("v1");
  _require = obj.v4();
  const v4Result = obj.v4();
  const BottomSheet = require("Sheet/BottomSheet").BottomSheet;
  return <BottomSheet startExpanded onDismiss={function onDismiss() {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { nonce };
    obj.track(AnalyticEvents.CLOSE_POPOUT, obj2);
  }}>{null}</BottomSheet>;
}
function MessageCustomEmojiActionSheet(emojiNode) {
  let nonce;
  emojiNode = emojiNode.emojiNode;
  _require = undefined;
  const tmp = closure_6();
  let obj = require("useEmojiAndSource");
  let obj2 = { emojiId: emojiNode.id };
  const emojiAndSource = obj.useEmojiAndSource(obj2);
  if (emojiAndSource.isFetching) {
    return null;
  } else {
    const tmp2Result = require("v1");
    const v4Result = tmp2Result.v4();
    _require = v4Result;
    const BottomSheet = tmp2(7818).BottomSheet;
    return <BottomSheet startExpanded onDismiss={function onDismiss() {
      const obj = AnalyticsUtilsDefault;
      const obj2 = { nonce };
      obj.track(AnalyticEvents.CLOSE_POPOUT, obj2);
    }}>{null}</BottomSheet>;
  }
}
const View = react_native.View;
const AnalyticEvents = Constants.AnalyticEvents;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
createStyles = createStyles.createStyles;
let num = 0;
if (PlatformUtils.isAndroid()) {
  num = 16;
}
let obj = { contentWrapper: { paddingHorizontal: 16, paddingBottom: num } };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/messages/native/emoji/MessageEmojiActionSheet.tsx");

export default function MessageEmojiActionSheet(emojiNode) {
  let tmpResult;
  emojiNode = emojiNode.emojiNode;
  if ("surrogate" in emojiNode) {
    const obj2 = { emojiNode };
    tmpResult = tmp(MessageStandardEmojiActionSheet, obj2);
  } else {
    const obj = { emojiNode };
    tmpResult = tmp(MessageCustomEmojiActionSheet, obj);
  }
  return tmpResult;
};
