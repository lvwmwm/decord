// Module ID: 1507
// Function ID: 1508
// Name: BaseNavigationContainer
// Dependencies: [1508, 1509, 1520, 1530, 1542, 1553, 1531, 1554, 1555, 1558, 1566, 1535, 1548, 1570, 1571, 1573, 1545, 1574, 1575, 1543, 1541, 1540, 1576, 1577, 1546, 1547, 1578, 1597, 1522, 1596, 1598, 1599, 1544, 1600, 1601]

// Module 1507 (BaseNavigationContainer)
import _createClass from "_createClass" /* 1508 */;
import CommonActions from "CommonActions" /* 1509 */;
import _mod1520 from "module_1520" /* 1520 */;
import react from "react" /* 1522 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1530 */;
import findFocusedRoute from "findFocusedRoute" /* 1531 */;
import react2 from "react" /* 1535 */;
import ThemeProvider from "ThemeProvider" /* 1540 */;
import react3 from "react" /* 1541 */;
import _mod1542 from "module_1542" /* 1542 */;
import _mod1543 from "module_1543" /* 1543 */;
import react4 from "react" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import react5 from "react" /* 1548 */;
import react6 from "react" /* 1553 */;
import _mod1554 from "module_1554" /* 1554 */;
import CHILD_STATE from "CHILD_STATE" /* 1555 */;
import _mod1558 from "module_1558" /* 1558 */;
import _mod1566 from "module_1566" /* 1566 */;
import react7 from "react" /* 1570 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1571 */;
import react8 from "react" /* 1573 */;
import react9 from "react" /* 1574 */;
import PreventRemoveProvider from "PreventRemoveProvider" /* 1575 */;
import react10 from "react" /* 1576 */;
import react11 from "react" /* 1577 */;
import _mod1578 from "module_1578" /* 1578 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1596 */;
import react12 from "react" /* 1597 */;
import _mod1598 from "module_1598" /* 1598 */;
import react13 from "react" /* 1599 */;
import react14 from "react" /* 1600 */;
import validatePathConfig from "validatePathConfig" /* 1601 */;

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

export const BaseNavigationContainer = _mod1520.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1542.createNavigatorFactory;
export const CurrentRenderContext = react6.CurrentRenderContext;
export { findFocusedRoute_export as findFocusedRoute };
export const getActionFromState = _mod1554.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = _mod1558.getPathFromState;
export const getStateFromPath = _mod1566.getStateFromPath;
export const NavigationContainerRefContext = react2.NavigationContainerRefContext;
export const NavigationContext = react5.NavigationContext;
export const NavigationHelpersContext = react7.NavigationHelpersContext;
export { NavigationIndependentTree_export as NavigationIndependentTree };
export const NavigationMetaContext = react8.NavigationMetaContext;
export const NavigationProvider = _mod1545.NavigationProvider;
export const NavigationRouteContext = _mod1545.NavigationRouteContext;
export const PreventRemoveContext = react9.PreventRemoveContext;
export { PreventRemoveProvider_export as PreventRemoveProvider };
export const createComponentForStaticNavigation = _mod1543.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1543.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1543.createScreenFactory;
export const ThemeContext = react3.ThemeContext;
export { ThemeProvider_export as ThemeProvider };
export const useTheme = react10.useTheme;
export const useFocusEffect = react11.useFocusEffect;
export const useIsFocused = _mod1546.useIsFocused;
export const useNavigation = _mod1547.useNavigation;
export const useNavigationBuilder = _mod1578.useNavigationBuilder;
export const useNavigationContainerRef = react12.useNavigationContainerRef;
export const useNavigationIndependentTree = react.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1598.usePreventRemove;
export const usePreventRemoveContext = react13.usePreventRemoveContext;
export const useRoute = react4.useRoute;
export const useStateForPath = react14.useStateForPath;
export { validatePathConfig_export as validatePathConfig };
