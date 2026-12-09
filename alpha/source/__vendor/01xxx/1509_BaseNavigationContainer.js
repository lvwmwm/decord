// Module ID: 1509
// Function ID: 1510
// Name: BaseNavigationContainer
// Dependencies: [1510, 1511, 1522, 1532, 1544, 1555, 1533, 1556, 1557, 1560, 1568, 1537, 1550, 1572, 1573, 1575, 1547, 1576, 1577, 1545, 1543, 1542, 1578, 1579, 1548, 1549, 1580, 1599, 1524, 1598, 1600, 1601, 1546, 1602, 1603]

// Module 1509 (BaseNavigationContainer)
import _createClass from "_createClass" /* 1510 */;
import CommonActions from "CommonActions" /* 1511 */;
import _mod1522 from "module_1522" /* 1522 */;
import react from "react" /* 1524 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1532 */;
import findFocusedRoute from "findFocusedRoute" /* 1533 */;
import react2 from "react" /* 1537 */;
import ThemeProvider from "ThemeProvider" /* 1542 */;
import react3 from "react" /* 1543 */;
import _mod1544 from "module_1544" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import react4 from "react" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import react5 from "react" /* 1550 */;
import react6 from "react" /* 1555 */;
import _mod1556 from "module_1556" /* 1556 */;
import CHILD_STATE from "CHILD_STATE" /* 1557 */;
import _mod1560 from "module_1560" /* 1560 */;
import _mod1568 from "module_1568" /* 1568 */;
import react7 from "react" /* 1572 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1573 */;
import react8 from "react" /* 1575 */;
import react9 from "react" /* 1576 */;
import PreventRemoveProvider from "PreventRemoveProvider" /* 1577 */;
import react10 from "react" /* 1578 */;
import react11 from "react" /* 1579 */;
import _mod1580 from "module_1580" /* 1580 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1598 */;
import react12 from "react" /* 1599 */;
import _mod1600 from "module_1600" /* 1600 */;
import react13 from "react" /* 1601 */;
import react14 from "react" /* 1602 */;
import validatePathConfig from "validatePathConfig" /* 1603 */;

for (const key10013 in _createClass) {
  exports[key10013] = _createClass[key10013];
  continue;
}
for (const key10017 in CommonActions) {
  exports[key10017] = CommonActions[key10017];
  continue;
}
const findFocusedRoute_export = findFocusedRoute.findFocusedRoute;
const NavigationIndependentTree_export = NavigationIndependentTree.NavigationIndependentTree;
const PreventRemoveProvider_export = PreventRemoveProvider.PreventRemoveProvider;
const ThemeProvider_export = ThemeProvider.ThemeProvider;
const validatePathConfig_export = validatePathConfig.validatePathConfig;

export const BaseNavigationContainer = _mod1522.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1544.createNavigatorFactory;
export const CurrentRenderContext = react6.CurrentRenderContext;
export { findFocusedRoute_export as findFocusedRoute };
export const getActionFromState = _mod1556.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = _mod1560.getPathFromState;
export const getStateFromPath = _mod1568.getStateFromPath;
export const NavigationContainerRefContext = react2.NavigationContainerRefContext;
export const NavigationContext = react5.NavigationContext;
export const NavigationHelpersContext = react7.NavigationHelpersContext;
export { NavigationIndependentTree_export as NavigationIndependentTree };
export const NavigationMetaContext = react8.NavigationMetaContext;
export const NavigationProvider = _mod1547.NavigationProvider;
export const NavigationRouteContext = _mod1547.NavigationRouteContext;
export const PreventRemoveContext = react9.PreventRemoveContext;
export { PreventRemoveProvider_export as PreventRemoveProvider };
export const createComponentForStaticNavigation = _mod1545.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1545.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1545.createScreenFactory;
export const ThemeContext = react3.ThemeContext;
export { ThemeProvider_export as ThemeProvider };
export const useTheme = react10.useTheme;
export const useFocusEffect = react11.useFocusEffect;
export const useIsFocused = _mod1548.useIsFocused;
export const useNavigation = _mod1549.useNavigation;
export const useNavigationBuilder = _mod1580.useNavigationBuilder;
export const useNavigationContainerRef = react12.useNavigationContainerRef;
export const useNavigationIndependentTree = react.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1600.usePreventRemove;
export const usePreventRemoveContext = react13.usePreventRemoveContext;
export const useRoute = react4.useRoute;
export const useStateForPath = react14.useStateForPath;
export { validatePathConfig_export as validatePathConfig };
