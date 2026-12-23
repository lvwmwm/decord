// Module ID: 11676
// Function ID: 11677
// Name: StickerOptionsActionSheet
// Dependencies: [19, 21, 7866, 6113, 5832, 7874, 7111, 7020, 6128, 1114, 2]
// Exports: default

// Module 11676 (StickerOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import ClipboardUtils from "ClipboardUtils" /* 7866 */;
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
  const ActionSheet = stickerUrl(7874).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = stickerUrl(7111).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(stickerUrl(1114).t.B1ubHx), onPress: callback };
  const TableRow = stickerUrl(7020).TableRow;
  intl = stickerUrl(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
