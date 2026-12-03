// Module ID: 17957
// Function ID: 17958
// Name: MainTabs
// Dependencies: [19, 17, 17958, 21, 5154, 575, 5326, 8994, 11723, 5663, 5215, 10392, 17959, 19633, 2]

// Module 17957 (MainTabs)
import nativeDefault from "native" /* 575 */;
import native from "native" /* 5215 */;
import useColorThemeBackgroundDefault from "useColorThemeBackground" /* 5326 */;
import useToken from "useToken" /* 5663 */;
import useActiveTheme from "useActiveTheme" /* 8994 */;
import ThemedGradientDefault from "ThemedGradient" /* 10392 */;
import useAppFrameDefault from "useAppFrame" /* 11723 */;
import GuildsBarConstants from "GuildsBarConstants" /* 17958 */;
import MainTabsNavigatorPanelDefault from "MainTabsNavigatorPanel" /* 17959 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let metroImportDefault;
let metroRequire;
({ StyleSheet: c3, View: closure_4 } = react_native);
const GUILD_LIST_WIDTH = GuildsBarConstants.GUILD_LIST_WIDTH;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let closure_8 = createStyles.createStyles((paddingLeft, paddingRight, top, marginTop) => {
  let obj3;
  let rect;
  const obj = { container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, paddingLeft, paddingRight }, content: { flex: 1 }, edgeToEdgeContent: { marginTop: -marginTop, paddingTop: marginTop }, gradient: { top: marginTop }, gapCover: rect, frameBorderClip: obj3, frameBorderOffset: { top: -top } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, paddingLeft, paddingRight });
  rect = { position: "absolute", top: 0, left: GUILD_LIST_WIDTH, right: -marginTop, height: nativeDefault.radii.md + marginTop, borderTopWidth: marginTop, borderRightWidth: marginTop, borderTopRightRadius: nativeDefault.radii.md + marginTop, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj3 = { top: marginTop + top, left: undefined, width: nativeDefault.radii.md, overflow: "hidden" };
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  return obj;
});
const memoResult = react.memo(function MainTabs() {
  let items;
  let items1;
  let items3;
  let items4;
  let items5;
  let items6;
  let left;
  let obj11;
  let obj8;
  let right;
  let styles;
  let tmp10;
  let topGap;
  const tmp3 = useColorThemeBackgroundDefault();
  const obj = useActiveTheme;
  const isCustomThemeActive = obj.useIsCustomThemeActive();
  const tmp5 = useAppFrameDefault();
  ({ left, right } = tmp5.insets);
  ({ topGap, styles } = tmp5);
  const obj2 = useToken;
  const tmp6 = closure_8(left, right, obj2.useToken(nativeDefault.modules.mobile.CHANNEL_DRAWER_DIVIDER_WIDTH), topGap);
  const obj3 = { style: items, children: items6 };
  items = [tmp6.container, styles.container];
  const obj4 = { gradient: tmp3, children: items1 };
  const ThemeContextProvider = native.ThemeContextProvider;
  if (left > 0) {
    tmp10 = null;
    if (null == styles.container) {
      tmp10 = metroRequire(tmp(10392), { absolute: true, mix: true });
    }
  } else {
    tmp10 = null;
  }
  items1 = [tmp10, ];
  const items2 = [tmp6.content, styles.content, ];
  let edgeToEdgeContent;
  if (topGap > 0) {
    edgeToEdgeContent = tmp6.edgeToEdgeContent;
  }
  const obj5 = { style: items2, children: items3 };
  items2[2] = edgeToEdgeContent;
  items3 = [, , , ];
  const obj6 = { absolute: true, mix: isCustomThemeActive, componentStyles: tmp6.gradient };
  items3[0] = metroRequire(ThemedGradientDefault, obj6);
  const obj7 = { style: items4, children: metroRequire(MainTabsNavigatorPanelDefault, obj8) };
  items4 = [tmp6.content, styles.body];
  obj8 = { showHeaderGradient: null == styles.container };
  items3[1] = metroRequire(React3, obj7);
  let tmp13Result = null;
  if (topGap > 0) {
    const obj9 = { style: tmp6.gapCover, pointerEvents: "none" };
    tmp13Result = tmp13(tmp9, obj9);
  }
  items3[2] = tmp13Result;
  let tmp13Result3 = null;
  if (null != styles.container) {
    const obj10 = { style: tmp6.frameBorderClip, pointerEvents: "none", children: metroRequire(React3, obj11) };
    obj11 = { style: items5 };
    items5 = [styles.border, tmp6.frameBorderOffset];
    tmp13Result3 = tmp13(tmp9, obj10);
  }
  items3[3] = tmp13Result3;
  items1[1] = metroImportDefault(React3, obj5);
  items6 = [metroImportDefault(ThemeContextProvider, obj4), ];
  let tmp13Result4 = null;
  if (null != styles.container) {
    tmp13Result4 = tmp13(tmp(19633), {});
  }
  items6[1] = tmp13Result4;
  return metroImportDefault(React3, obj3);
});
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/MainTabs.tsx");

export default memoResult;
