// Module ID: 13711
// Function ID: 13712
// Name: HubEmailConnectionDescriptionActionsheet
// Dependencies: [19, 17, 21, 5189, 575, 5720, 7599, 7598, 1113, 5711, 2]
// Exports: default

// Module 13711 (HubEmailConnectionDescriptionActionsheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5711 */;
import useMountEffect from "useMountEffect" /* 5720 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7598 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7599 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
const View = react_native.View;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { content: obj2 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/hub/native/components/HubEmailConnectionDescriptionActionsheet.tsx");

export default function HubEmailConnectionDescriptionActionsheet(onClose) {
  let BottomSheetTitleHeader;
  let intl;
  let intl2;
  let intl3;
  let items;
  let obj3;
  let obj4;
  onClose = onClose.onClose;
  const tmp = closure_5();
  const obj = useMountEffect;
  const unmountEffect = obj.useUnmountEffect(onClose);
  const obj2 = { header: _false(BottomSheetTitleHeader, obj3), children: React3(View, obj4) };
  const BottomSheet = Sheet_BottomSheet.BottomSheet;
  obj3 = { title: intl.string(intl4.t["48kg+O"]) };
  BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  intl = intl4.intl;
  obj4 = { style: tmp.content, children: items };
  const obj5 = { variant: "body-md/normal", color: "text-default", children: intl2.string(intl4.t.O1k9XX) };
  const Text = Text_Text.Text;
  intl2 = intl4.intl;
  items = [_false(Text, obj5), ];
  const obj6 = { variant: "body-md/normal", color: "text-default", children: intl3.string(intl4.t.FV5dvh) };
  const Text2 = Text_Text.Text;
  intl3 = intl4.intl;
  items[1] = _false(Text2, obj6);
  return _false(BottomSheet, obj2);
};
