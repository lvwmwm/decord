// Module ID: 14739
// Function ID: 14740
// Name: HomeChannelHeader
// Dependencies: [19, 17, 21, 5244, 575, 14740, 5762, 1113, 2]

// Module 14739 (HomeChannelHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5762 */;
import HomeIcon from "HomeIcon" /* 14740 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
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
