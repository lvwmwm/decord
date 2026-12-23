// Module ID: 11604
// Function ID: 11605
// Name: EmojiOptionsActionSheet
// Dependencies: [19, 21, 7866, 6113, 5832, 7874, 7111, 7020, 6128, 1114, 2]
// Exports: default

// Module 11604 (EmojiOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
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
  const ActionSheet = emojiSrc(7874).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = emojiSrc(7111).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(emojiSrc(1114).t.cIoudn), onPress: callback };
  const TableRow = emojiSrc(7020).TableRow;
  intl = emojiSrc(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
