// Module ID: 16477
// Function ID: 16478
// Name: UserProfileEditorV2ContentSection
// Dependencies: [32, 19, 17, 7661, 21, 5186, 575, 16478, 16457, 5247, 16490, 2]
// Exports: default

// Module 16477 (UserProfileEditorV2ContentSection)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 7661 */;
import UserProfileEditorV2ContentTabPages from "UserProfileEditorV2ContentTabPages" /* 16478 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let obj2;
let obj3;
function ContentTabPage(arg0) {
  let editingDisabled;
  let scrollViewRef;
  let tab;
  ({ tab, scrollViewRef, editingDisabled } = arg0);
  const tmp = closure_7();
  return <View style={tmp.page}>{jsx(UserProfileEditorV2ContentTabPages.CONTENT_TAB_PAGES[tab].Page, { scrollViewRef, editingDisabled })}</View>;
}
const View = react_native.View;
const PROFILE_SIDE_PADDING = Constants.PROFILE_SIDE_PADDING;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { tabsAnchor: obj2, page: obj3 };
obj2 = { marginTop: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: PROFILE_SIDE_PADDING, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentSection.tsx");

export default function UserProfileEditorV2ContentSection(tab) {
  let handleTabsBarLayout;
  let measureTabsY;
  let scrollPosition;
  let tabsAnchorRef;
  let tabsTranslateY;
  tab = tab.tab;
  const editingDisabled = tab.editingDisabled;
  const scrollViewRef = tab.scrollViewRef;
  ({ scrollPosition, tabsAnchorRef, measureTabsY, tabsTranslateY, handleTabsBarLayout } = tab);
  const tmp = closure_7();
  let tmp2 = scrollViewRef;
  let obj = tab(scrollViewRef[8]);
  const userProfileEditorV2Route = obj.useUserProfileEditorV2Route();
  const availableTabs = userProfileEditorV2Route.availableTabs;
  const navigate = userProfileEditorV2Route.navigate;
  let obj2 = tab(scrollViewRef[9]);
  const items = [availableTabs, navigate, tab];
  const primaryColor = obj2.useThemeContext().primaryColor;
  const items1 = [availableTabs, scrollViewRef, editingDisabled];
  const callback = navigate.useCallback((arg0) => {
    const tmp2 = null != tmp && tmp !== tab;
    if (tmp2) {
      const obj = { section: "content", tab: availableTabs[arg0] };
      navigate(obj);
    }
  }, items);
  const memo = navigate.useMemo(() => availableTabs.map((id) => {
    let obj2;
    const obj = { id, label: obj2.renderLabel(), page: null };
    obj2 = tab(scrollViewRef[7]).CONTENT_TAB_PAGES[id];
    return obj;
  }), items1);
  const first = availableTabs(availableTabs, 1)[0];
  if (1 === availableTabs.length) {
    let tmp9;
    if (null != first) {
      tmp9 = <ContentTabPage tab={first} scrollViewRef={scrollViewRef} editingDisabled={editingDisabled} />;
    }
    return tmp9;
  }
  ({ items: memo, initialIndex: Math.max(availableTabs.indexOf(tab), 0), onPageChange: callback, hasCustomProfileTheme: null != primaryColor, scrollPosition, scrollViewRef, stickyTranslateY: tabsTranslateY, onStickyTabsLayout: handleTabsBarLayout });
  editingDisabled(tmp2[10]);
  tmp9 = <View ref={tabsAnchorRef} style={tmp.tabsAnchor} onLayout={measureTabsY}>{null}</View>;
};
