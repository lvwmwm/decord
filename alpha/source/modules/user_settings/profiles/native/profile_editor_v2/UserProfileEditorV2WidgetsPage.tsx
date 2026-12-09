// Module ID: 16548
// Function ID: 16549
// Name: UserProfileEditorV2WidgetsPage
// Dependencies: [19, 1389, 8738, 21, 8833, 16500, 14915, 7810, 14923, 5264, 8742, 7313, 11455, 575, 15820, 14939, 16549, 16551, 14906, 504, 2]
// Exports: default

// Module 16548 (UserProfileEditorV2WidgetsPage)
import get_initialized from "get initialized" /* 504 */;
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 7810 */;
import Constants from "Constants" /* 8738 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser;

let metroImportDefault;
let metroRequire;
function WidgetsBoard(userId) {
  let card;
  let items2;
  let items3;
  let obj4;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp15;
  userId = userId.userId;
  let arr;
  let containerBackground;
  let ref;
  const scrollViewRef = userId.scrollViewRef;
  const tmp3 = arr(containerBackground[4])();
  _require = tmp3;
  let obj = require("UserProfileEditorV2RouteContext");
  const route = obj.useUserProfileEditorV2Route().route;
  const tmp5 = "content" === route.section && route.tab === UserProfileSections.WIDGETS;
  arr = tmp(tmp2[6])(userId);
  let items = [arr];
  const memo = ref.useMemo(() => arr.filter(UserProfileGameWidgetTypes.isGameWidget), items);
  const tmp4Result = require("SuggestedGameHooks");
  const fetchSuggestedGames = tmp4Result.useFetchSuggestedGames(true, memo);
  const tmp4Result3 = require("native");
  const themeContext = tmp4Result3.useThemeContext();
  ({ theme, primaryColor, secondaryColor } = themeContext);
  const tmp4Result4 = require("useUserProfileColors");
  containerBackground = tmp4Result4.useUserProfileColors({ theme, primaryColor, secondaryColor }).containerBackground;
  const items1 = [tmp3.card, containerBackground];
  const memo1 = ref.useMemo(() => {
    const items = [card.card, ];
    const obj = { backgroundColor: containerBackground };
    items[1] = obj;
    return items;
  }, items1);
  const insets = tmp(tmp2[11])({ includeKeyboardHeight: true }).insets;
  ref = ref.useRef(null);
  const obj2 = { insets, inputs: items2, scrollViewRef };
  const obj3 = { ref, offset: obj4 };
  obj4 = { type: "toValue", value: arr(containerBackground[13]).space.PX_80 };
  items2 = [obj3];
  const tmpResult = arr(containerBackground[12]);
  const onFocus = tmpResult(obj2).onFocus;
  [][0] = onFocus;
  if (0 === arr.length) {
    tmp15 = closure_6(tmp(tmp2[14]), {});
  } else {
    const obj5 = { value: tmp13, children: items3 };
    const Provider = tmp(tmp2[15]).Provider;
    items3 = [closure_6(arr(containerBackground[16]), {}), , ];
    const obj6 = { userId, variant: require("UserProfileClipsWidgetNotice").ClipsWidgetNoticeVariant.EDIT };
    const tmpResult2 = arr(containerBackground[17]);
    items3[1] = closure_6(tmpResult2, obj6);
    const obj7 = { userId, isVisible: tmp5, isEditing: true, cardStyle: memo1 };
    items3[2] = closure_6(arr(containerBackground[18]), obj7);
    tmp15 = closure_7(Provider, obj5);
  }
  return tmp15;
}
const UserProfileSections = Constants.UserProfileSections;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2WidgetsPage.tsx");

export default function UserProfileEditorV2WidgetsPage(scrollViewRef) {
  scrollViewRef = scrollViewRef.scrollViewRef;
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { userId: stateFromStores, scrollViewRef };
    tmp2 = metroRequire(WidgetsBoard, obj2);
  }
  return tmp2;
};
