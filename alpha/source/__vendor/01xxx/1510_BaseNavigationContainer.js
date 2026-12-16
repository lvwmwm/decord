// Module ID: 1510
// Function ID: 1511
// Name: BaseNavigationContainer
// Dependencies: [1511, 1512, 1523, 1533, 1545, 1556, 1534, 1557, 1558, 1561, 1569, 1538, 1551, 1573, 1574, 1576, 1548, 1577, 1578, 1546, 1544, 1543, 1579, 1580, 1549, 1550, 1581, 1600, 1525, 1599, 1601, 1602, 1547, 1603, 1604]

// Module 1510 (BaseNavigationContainer)
import _createClass from "_createClass" /* 1511 */;
import CommonActions from "CommonActions" /* 1512 */;
import _mod1523 from "module_1523" /* 1523 */;
import react from "react" /* 1525 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1533 */;
import findFocusedRoute from "findFocusedRoute" /* 1534 */;
import react2 from "react" /* 1538 */;
import ThemeProvider from "ThemeProvider" /* 1543 */;
import react3 from "react" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import react4 from "react" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import _mod1550 from "module_1550" /* 1550 */;
import react5 from "react" /* 1551 */;
import react6 from "react" /* 1556 */;
import _mod1557 from "module_1557" /* 1557 */;
import CHILD_STATE from "CHILD_STATE" /* 1558 */;
import _mod1561 from "module_1561" /* 1561 */;
import _mod1569 from "module_1569" /* 1569 */;
import react7 from "react" /* 1573 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1574 */;
import react8 from "react" /* 1576 */;
import react9 from "react" /* 1577 */;
import PreventRemoveProvider from "PreventRemoveProvider" /* 1578 */;
import react10 from "react" /* 1579 */;
import react11 from "react" /* 1580 */;
import _mod1581 from "module_1581" /* 1581 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1599 */;
import react12 from "react" /* 1600 */;
import _mod1601 from "module_1601" /* 1601 */;
import react13 from "react" /* 1602 */;
import react14 from "react" /* 1603 */;
import validatePathConfig from "validatePathConfig" /* 1604 */;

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

export const BaseNavigationContainer = _mod1523.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1545.createNavigatorFactory;
export const CurrentRenderContext = react6.CurrentRenderContext;
export { findFocusedRoute_export as findFocusedRoute };
export const getActionFromState = _mod1557.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = _mod1561.getPathFromState;
export const getStateFromPath = _mod1569.getStateFromPath;
export const NavigationContainerRefContext = react2.NavigationContainerRefContext;
export const NavigationContext = react5.NavigationContext;
export const NavigationHelpersContext = react7.NavigationHelpersContext;
export { NavigationIndependentTree_export as NavigationIndependentTree };
export const NavigationMetaContext = react8.NavigationMetaContext;
export const NavigationProvider = _mod1548.NavigationProvider;
export const NavigationRouteContext = _mod1548.NavigationRouteContext;
export const PreventRemoveContext = react9.PreventRemoveContext;
export { PreventRemoveProvider_export as PreventRemoveProvider };
export const createComponentForStaticNavigation = _mod1546.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1546.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1546.createScreenFactory;
export const ThemeContext = react3.ThemeContext;
export { ThemeProvider_export as ThemeProvider };
export const useTheme = react10.useTheme;
export const useFocusEffect = react11.useFocusEffect;
export const useIsFocused = _mod1549.useIsFocused;
export const useNavigation = _mod1550.useNavigation;
export const useNavigationBuilder = _mod1581.useNavigationBuilder;
export const useNavigationContainerRef = react12.useNavigationContainerRef;
export const useNavigationIndependentTree = react.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1601.usePreventRemove;
export const usePreventRemoveContext = react13.usePreventRemoveContext;
export const useRoute = react4.useRoute;
export const useStateForPath = react14.useStateForPath;
export { validatePathConfig_export as validatePathConfig };
