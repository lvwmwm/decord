// Module ID: 11606
// Function ID: 11607
// Name: EmojiOptionsActionSheet
// Dependencies: [19, 21, 7868, 6115, 5834, 7876, 7113, 7022, 6130, 1114, 2]
// Exports: default

// Module 11606 (EmojiOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ToastUtils from "ToastUtils" /* 6115 */;
import ClipboardUtils from "ClipboardUtils" /* 7868 */;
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
  const ActionSheet = emojiSrc(7876).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = emojiSrc(7113).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(emojiSrc(1114).t.cIoudn), onPress: callback };
  const TableRow = emojiSrc(7022).TableRow;
  intl = emojiSrc(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
