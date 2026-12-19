// Module ID: 11519
// Function ID: 11520
// Name: StickerOptionsActionSheet
// Dependencies: [19, 21, 7768, 6017, 5736, 7776, 7015, 6924, 6032, 1114, 2]
// Exports: default

// Module 11519 (StickerOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ToastUtils from "ToastUtils" /* 6017 */;
import ClipboardUtils from "ClipboardUtils" /* 7768 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/stickers/native/StickerOptionsActionSheet.tsx");

export default function StickerOptionsActionSheet(stickerUrl) {
  let intl;
  stickerUrl = stickerUrl.stickerUrl;
  const items = [stickerUrl];
  const callback = react.useCallback(() => {
    const obj = ClipboardUtils;
    obj.copy(stickerUrl);
    const obj2 = ToastUtils;
    const result = obj2.presentCopiedToClipboard();
    const obj3 = ActionSheetActionCreatorsDefault;
    obj3.hideActionSheet();
  }, items);
  const ActionSheet = stickerUrl(7776).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = stickerUrl(7015).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(stickerUrl(1114).t.B1ubHx), onPress: callback };
  const TableRow = stickerUrl(6924).TableRow;
  intl = stickerUrl(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
