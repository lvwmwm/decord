// Module ID: 11354
// Function ID: 11355
// Name: StickerOptionsActionSheet
// Dependencies: [19, 21, 7796, 6045, 5764, 7804, 7043, 6952, 6060, 1114, 2]
// Exports: default

// Module 11354 (StickerOptionsActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ToastUtils from "ToastUtils" /* 6045 */;
import ClipboardUtils from "ClipboardUtils" /* 7796 */;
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
  const ActionSheet = stickerUrl(7804).ActionSheet;
  let obj2 = { hasIcons: true, children: null };
  const TableRowGroup = stickerUrl(7043).TableRowGroup;
  let obj3 = { icon: null, label: intl.string(stickerUrl(1114).t.B1ubHx), onPress: callback };
  const TableRow = stickerUrl(6952).TableRow;
  intl = stickerUrl(1114).intl;
  return <ActionSheet>{null}</ActionSheet>;
};
