// Module ID: 11282
// Function ID: 11283
// Name: EmojiOptionsActionSheet
// Dependencies: [19, 21, 7796, 6045, 5764, 7804, 7043, 6952, 6060, 1114, 2]
// Exports: default

// Module 11282 (EmojiOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ToastUtils from "ToastUtils" /* 6045 */;
import ClipboardUtils from "ClipboardUtils" /* 7796 */;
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
  const ActionSheet = emojiSrc(7804).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = emojiSrc(7043).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(emojiSrc(1114).t.cIoudn), onPress: callback };
  const TableRow = emojiSrc(6952).TableRow;
  intl = emojiSrc(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
