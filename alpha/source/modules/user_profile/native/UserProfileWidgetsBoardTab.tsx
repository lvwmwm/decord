// Module ID: 16211
// Function ID: 16212
// Name: UserProfileWidgetsBoardTab
// Dependencies: [19, 17, 21, 8958, 15268, 15344, 16212, 16225, 16242, 16243, 15221, 2]
// Exports: default

// Module 16211 (UserProfileWidgetsBoardTab)
import react_native from "react-native" /* 17 */;
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 8958 */;
import UserProfileWidgetsBoardDefault from "UserProfileWidgetsBoard" /* 15221 */;
import MobileWidgetEditingExperiment from "MobileWidgetEditingExperiment" /* 15268 */;
import useDisplayableBoardWidgets from "useDisplayableBoardWidgets" /* 15344 */;
import ConjureServerWidgetUpsellDefault from "ConjureServerWidgetUpsell" /* 16212 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let tmp4;
const ConjureServerWidgetUpsell = tmp4(16212);
const View = react_native.View;
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: metroRequire } = Fragment);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetsBoardTab.tsx");

export default function UserProfileWidgetsBoardTab(isVisible) {
  let cardStyle;
  let isCurrentUser;
  let userId;
  ({ userId, cardStyle, isCurrentUser } = isVisible);
  isVisible = isVisible.isVisible;
  const tmp3 = UserProfileSharedStylesDefault();
  const obj = MobileWidgetEditingExperiment;
  const isMobileWidgetEditingEnabled = obj.useIsMobileWidgetEditingEnabled("UserProfileWidgetsBoardTab");
  const obj3 = { style: tmp3.profileContent, children: null };
  let tmp9 = isCurrentUser;
  const obj2 = useDisplayableBoardWidgets;
  const tmp6 = obj2.useDisplayableBoardWidgets(userId).length > 0;
  const tmp8 = View;
  if (isCurrentUser) {
    const obj4 = { userId, cardStyle };
    tmp9 = React3(ConjureServerWidgetUpsell.ConjureCopyWidgetUpsell, obj4, userId);
  }
  const items = [tmp9, , ];
  if (isCurrentUser) {
    if (isMobileWidgetEditingEnabled) {
      let tmp11;
      let tmp7Result;
      if (!tmp6) {
        tmp11 = React3;
        tmp7Result = React3(tmp(16225), {});
      }
      items[1] = tmp7Result;
      if (isCurrentUser) {
        const _HermesInternal = HermesInternal;
        const obj5 = { userId, cardStyle };
        const tmpResult = ConjureServerWidgetUpsellDefault;
        isCurrentUser = tmp11(tmpResult, obj5, "server-" + userId);
      }
      items[2] = isCurrentUser;
      obj3.children = items;
      return metroRequire(tmp8, obj3);
    }
  }
  let tmp14 = isCurrentUser;
  const tmp13 = hasOwnProperty;
  if (isCurrentUser) {
    tmp14 = !isMobileWidgetEditingEnabled;
  }
  if (tmp14) {
    tmp14 = React3(tmp(16242), {});
  }
  const items1 = [tmp14, , ];
  const obj6 = { children: items1 };
  items1[1] = isCurrentUser && React3(tmp(16243), {});
  const tmp16 = isCurrentUser && React3(tmp(16243), {});
  items1[2] = React3(UserProfileWidgetsBoardDefault, { userId, isVisible, cardStyle });
  tmp7Result = tmp7(tmp13, obj6);
  tmp11 = React3;
};
