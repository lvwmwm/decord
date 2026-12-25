// Module ID: 19923
// Function ID: 19924
// Name: ConjureFrameUpdateBar
// Dependencies: [19, 17, 5579, 19912, 21, 5398, 575, 7031, 5925, 1114, 4499, 12847, 15130, 2]
// Exports: default

// Module 19923 (ConjureFrameUpdateBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5925 */;
import Pressables from "Pressables" /* 7031 */;
import RefreshIcon2 from "RefreshIcon" /* 12847 */;
import restartFrames from "restartFrames" /* 15130 */;
import ConjureFrameUpdateStore from "ConjureFrameUpdateStore" /* 19912 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let rect;
class ConjureFrameUpdateBarContent {
  constructor(arg0) {
    let intl;
    let intl2;
    let items;
    let items1;
    let onReload;
    let style;
    ({ onReload, style } = arg0);
    const tmp = closure_9();
    const obj = { accessibilityRole: "button", style: items, onPress: onReload, children: items1 };
    items = [tmp.bar, style];
    const PressableOpacity = Pressables.PressableOpacity;
    const obj2 = { variant: "body-sm/semibold", color: "text-overlay-light", style: tmp.text, children: intl.string(_modDef4499["93nLLM"]) };
    const Text = Text_Text.Text;
    intl = intl3.intl;
    items1 = [metroImportDefault(Text, obj2), , ];
    const obj3 = { variant: "body-sm/semibold", color: "text-overlay-light", children: intl2.string(_modDef4499["9091U0"]) };
    const Text2 = Text_Text.Text;
    intl2 = intl3.intl;
    items1[1] = metroImportDefault(Text2, obj3);
    const obj4 = { size: "sm", color: nativeDefault.colors.WHITE };
    const RefreshIcon = RefreshIcon2.RefreshIcon;
    items1[2] = metroImportDefault(RefreshIcon, obj4);
    return metroImportAll(PressableOpacity, obj);
  }
}
const View = react_native.View;
let closure_6 = ConjureFrameUpdateStore.useConjureFrameUpdateAvailable;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { container: { flex: 1 }, bar: rect, text: { flex: 1 } };
rect = { position: "absolute", top: 0, left: 0, right: 0, zIndex: 100, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, flexDirection: "row", alignItems: "center", minHeight: 45, paddingHorizontal: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8 };
const React4 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureFrameUpdateBar.tsx");

export default function ConjureFrameUpdateBar(frameId) {
  let barStyle;
  let children;
  let items;
  frameId = frameId.frameId;
  ({ barStyle, children } = frameId);
  [][0] = frameId;
  const tmp = closure_9();
  let obj = { style: tmp.container, children: items };
  items = [children, ];
  let tmp6 = null;
  const tmp2 = closure_6(frameId);
  const tmp4 = closure_8;
  const tmp5 = View;
  if (tmp2) {
    const obj2 = { onReload: tmp3, style: barStyle };
    tmp6 = closure_7(ConjureFrameUpdateBarContent, obj2);
  }
  items[1] = tmp6;
  return tmp4(tmp5, obj);
};
export { ConjureFrameUpdateBarContent };
