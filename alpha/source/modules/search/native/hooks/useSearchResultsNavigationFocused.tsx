// Module ID: 19721
// Function ID: 19722
// Name: useSearchResultsNavigationFocused
// Dependencies: [19, 5481, 13531, 1508, 5484, 2]
// Exports: default

// Module 19721 (useSearchResultsNavigationFocused)
import Link from "Link" /* 1508 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import useChatLayoutDefault from "useChatLayout" /* 5484 */;
import react2 from "react" /* 13531 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchResultsNavigationFocused.tsx");

export default function useSearchResultsNavigationFocused() {
  const obj = NavigationRouteUtils;
  const currentNavigationRouteName = obj.useCurrentNavigationRouteName();
  const context = react.useContext(react2.SwipeForMemberListContext);
  const obj2 = Link;
  let isFocused = obj2.useIsFocused();
  let isChatLockedOpen = useChatLayoutDefault().isChatLockedOpen;
  const obj3 = NavigationRouteUtils;
  let tmp6 = null != obj3.coerceChannelRoute({ name: currentNavigationRouteName });
  if (!tmp6) {
    if (isChatLockedOpen) {
      const obj4 = { name: currentNavigationRouteName };
      const tmpResult = NavigationRouteUtils;
      isChatLockedOpen = null != tmpResult.coerceGuildsRoute(obj4);
    }
    tmp6 = isChatLockedOpen;
  }
  if (null != context) {
    isFocused = context.isPanelActive && tmp6;
  }
  return isFocused;
};
