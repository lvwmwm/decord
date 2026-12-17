// Module ID: 1511
// Function ID: 1512
// Name: BaseNavigationContainer
// Dependencies: [1512, 1513, 1524, 1534, 1546, 1557, 1535, 1558, 1559, 1562, 1570, 1539, 1552, 1574, 1575, 1577, 1549, 1578, 1579, 1547, 1545, 1544, 1580, 1581, 1550, 1551, 1582, 1601, 1526, 1600, 1602, 1603, 1548, 1604, 1605]

// Module 1511 (BaseNavigationContainer)
import _createClass from "_createClass" /* 1512 */;
import CommonActions from "CommonActions" /* 1513 */;
import _mod1524 from "module_1524" /* 1524 */;
import react from "react" /* 1526 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1534 */;
import findFocusedRoute from "findFocusedRoute" /* 1535 */;
import react2 from "react" /* 1539 */;
import ThemeProvider from "ThemeProvider" /* 1544 */;
import react3 from "react" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import react4 from "react" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import _mod1550 from "module_1550" /* 1550 */;
import _mod1551 from "module_1551" /* 1551 */;
import react5 from "react" /* 1552 */;
import react6 from "react" /* 1557 */;
import _mod1558 from "module_1558" /* 1558 */;
import CHILD_STATE from "CHILD_STATE" /* 1559 */;
import _mod1562 from "module_1562" /* 1562 */;
import _mod1570 from "module_1570" /* 1570 */;
import react7 from "react" /* 1574 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1575 */;
import react8 from "react" /* 1577 */;
import react9 from "react" /* 1578 */;
import PreventRemoveProvider from "PreventRemoveProvider" /* 1579 */;
import react10 from "react" /* 1580 */;
import react11 from "react" /* 1581 */;
import _mod1582 from "module_1582" /* 1582 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1600 */;
import react12 from "react" /* 1601 */;
import _mod1602 from "module_1602" /* 1602 */;
import react13 from "react" /* 1603 */;
import react14 from "react" /* 1604 */;
import validatePathConfig from "validatePathConfig" /* 1605 */;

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

export const BaseNavigationContainer = _mod1524.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1546.createNavigatorFactory;
export const CurrentRenderContext = react6.CurrentRenderContext;
export { findFocusedRoute_export as findFocusedRoute };
export const getActionFromState = _mod1558.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = _mod1562.getPathFromState;
export const getStateFromPath = _mod1570.getStateFromPath;
export const NavigationContainerRefContext = react2.NavigationContainerRefContext;
export const NavigationContext = react5.NavigationContext;
export const NavigationHelpersContext = react7.NavigationHelpersContext;
export { NavigationIndependentTree_export as NavigationIndependentTree };
export const NavigationMetaContext = react8.NavigationMetaContext;
export const NavigationProvider = _mod1549.NavigationProvider;
export const NavigationRouteContext = _mod1549.NavigationRouteContext;
export const PreventRemoveContext = react9.PreventRemoveContext;
export { PreventRemoveProvider_export as PreventRemoveProvider };
export const createComponentForStaticNavigation = _mod1547.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1547.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1547.createScreenFactory;
export const ThemeContext = react3.ThemeContext;
export { ThemeProvider_export as ThemeProvider };
export const useTheme = react10.useTheme;
export const useFocusEffect = react11.useFocusEffect;
export const useIsFocused = _mod1550.useIsFocused;
export const useNavigation = _mod1551.useNavigation;
export const useNavigationBuilder = _mod1582.useNavigationBuilder;
export const useNavigationContainerRef = react12.useNavigationContainerRef;
export const useNavigationIndependentTree = react.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1602.usePreventRemove;
export const usePreventRemoveContext = react13.usePreventRemoveContext;
export const useRoute = react4.useRoute;
export const useStateForPath = react14.useStateForPath;
export { validatePathConfig_export as validatePathConfig };
