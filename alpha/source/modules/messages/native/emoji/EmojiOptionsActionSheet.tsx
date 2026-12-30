// Module ID: 11627
// Function ID: 11628
// Name: EmojiOptionsActionSheet
// Dependencies: [19, 21, 7869, 6116, 5835, 7877, 7114, 7023, 6131, 1114, 2]
// Exports: default

// Module 11627 (EmojiOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import ClipboardUtils from "ClipboardUtils" /* 7869 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/messages/native/emoji/EmojiOptionsActionSheet.tsx");

export default function EmojiOptionsActionSheet(emojiSrc) {
  let intl;
  emojiSrc = emojiSrc.emojiSrc;
  const items = [emojiSrc];
  const callback = react.useCallback(() => {
    const obj = ClipboardUtils;
    obj.copy(emojiSrc);
    const obj2 = ToastUtils;
    const result = obj2.presentCopiedToClipboard();
    const obj3 = ActionSheetActionCreatorsDefault;
    obj3.hideActionSheet();
  }, items);
  const ActionSheet = emojiSrc(7877).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = emojiSrc(7114).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(emojiSrc(1114).t.cIoudn), onPress: callback };
  const TableRow = emojiSrc(7023).TableRow;
  intl = emojiSrc(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
