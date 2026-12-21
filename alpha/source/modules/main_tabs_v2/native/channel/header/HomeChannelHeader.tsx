// Module ID: 15017
// Function ID: 15018
// Name: HomeChannelHeader
// Dependencies: [19, 17, 21, 5299, 575, 15018, 5827, 1114, 2]

// Module 15017 (HomeChannelHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5827 */;
import HomeIcon from "HomeIcon" /* 15018 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
const View = react_native.View;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { container: obj2 };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_5 = createStyles.createStyles(obj);
const memoResult = react.memo(function HomeChannelHeader() {
  let intl;
  let items;
  const obj = { style: closure_5().container, children: items };
  items = [_false(HomeIcon.HomeIcon, { size: "md", color: "icon-strong" }), ];
  const obj2 = { variant: "heading-lg/semibold", color: "interactive-text-active", children: intl.string(intl2.t.Ym2Ri6) };
  const Heading = Text_Text.Heading;
  intl = intl2.intl;
  items[1] = _false(Heading, obj2);
  return React3(View, obj);
});
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/header/HomeChannelHeader.tsx");

export default memoResult;
