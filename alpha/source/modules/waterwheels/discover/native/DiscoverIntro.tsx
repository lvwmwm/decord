// Module ID: 18599
// Function ID: 18600
// Name: DiscoverIntro
// Dependencies: [19, 17, 21, 5242, 575, 5762, 1113, 2689, 2]
// Exports: default

// Module 18599 (DiscoverIntro)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import _modDef2689 from "module_2689" /* 2689 */;
import Text_Text from "Text/Text" /* 5762 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { block: obj2, copy: obj3 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 / 2 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverIntro.tsx");

export default function DiscoverIntro() {
  let intl;
  let intl2;
  let items;
  let obj2;
  const tmp = closure_6();
  const obj = { style: tmp.block, children: hasOwnProperty(View, obj2) };
  obj2 = { style: tmp.copy, children: items };
  const obj3 = { variant: "body-md/semibold", color: "text-strong", children: intl.string(intl3.t["3S2xmm"]) };
  const Heading = Text_Text.Heading;
  intl = intl3.intl;
  items = [React3(Heading, obj3), ];
  const obj4 = { variant: "body-md/normal", color: "text-default", children: intl2.string(_modDef2689.mba5qu) };
  const Text = Text_Text.Text;
  intl2 = intl3.intl;
  items[1] = React3(Text, obj4);
  return React3(View, obj);
};
