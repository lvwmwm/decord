// Module ID: 19757
// Function ID: 19758
// Name: useSearchResultsNavigationFocused
// Dependencies: [19, 5487, 13599, 1509, 5490, 2]
// Exports: default

// Module 19757 (useSearchResultsNavigationFocused)
import Link from "Link" /* 1509 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import useChatLayoutDefault from "useChatLayout" /* 5490 */;
import react2 from "react" /* 13599 */;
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
