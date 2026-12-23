// Module ID: 1512
// Function ID: 1513
// Name: BaseNavigationContainer
// Dependencies: [1513, 1514, 1525, 1535, 1547, 1558, 1536, 1559, 1560, 1563, 1571, 1540, 1553, 1575, 1576, 1578, 1550, 1579, 1580, 1548, 1546, 1545, 1581, 1582, 1551, 1552, 1583, 1602, 1527, 1601, 1603, 1604, 1549, 1605, 1606]

// Module 1512 (BaseNavigationContainer)
import _createClass from "_createClass" /* 1513 */;
import CommonActions from "CommonActions" /* 1514 */;
import _mod1525 from "module_1525" /* 1525 */;
import react from "react" /* 1527 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1535 */;
import findFocusedRoute from "findFocusedRoute" /* 1536 */;
import react2 from "react" /* 1540 */;
import ThemeProvider from "ThemeProvider" /* 1545 */;
import react3 from "react" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import react4 from "react" /* 1549 */;
import _mod1550 from "module_1550" /* 1550 */;
import _mod1551 from "module_1551" /* 1551 */;
import _mod1552 from "module_1552" /* 1552 */;
import react5 from "react" /* 1553 */;
import react6 from "react" /* 1558 */;
import _mod1559 from "module_1559" /* 1559 */;
import CHILD_STATE from "CHILD_STATE" /* 1560 */;
import _mod1563 from "module_1563" /* 1563 */;
import _mod1571 from "module_1571" /* 1571 */;
import react7 from "react" /* 1575 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1576 */;
import react8 from "react" /* 1578 */;
import react9 from "react" /* 1579 */;
import PreventRemoveProvider from "PreventRemoveProvider" /* 1580 */;
import react10 from "react" /* 1581 */;
import react11 from "react" /* 1582 */;
import _mod1583 from "module_1583" /* 1583 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1601 */;
import react12 from "react" /* 1602 */;
import _mod1603 from "module_1603" /* 1603 */;
import react13 from "react" /* 1604 */;
import react14 from "react" /* 1605 */;
import validatePathConfig from "validatePathConfig" /* 1606 */;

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

export const BaseNavigationContainer = _mod1525.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1547.createNavigatorFactory;
export const CurrentRenderContext = react6.CurrentRenderContext;
export { findFocusedRoute_export as findFocusedRoute };
export const getActionFromState = _mod1559.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = _mod1563.getPathFromState;
export const getStateFromPath = _mod1571.getStateFromPath;
export const NavigationContainerRefContext = react2.NavigationContainerRefContext;
export const NavigationContext = react5.NavigationContext;
export const NavigationHelpersContext = react7.NavigationHelpersContext;
export { NavigationIndependentTree_export as NavigationIndependentTree };
export const NavigationMetaContext = react8.NavigationMetaContext;
export const NavigationProvider = _mod1550.NavigationProvider;
export const NavigationRouteContext = _mod1550.NavigationRouteContext;
export const PreventRemoveContext = react9.PreventRemoveContext;
export { PreventRemoveProvider_export as PreventRemoveProvider };
export const createComponentForStaticNavigation = _mod1548.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1548.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1548.createScreenFactory;
export const ThemeContext = react3.ThemeContext;
export { ThemeProvider_export as ThemeProvider };
export const useTheme = react10.useTheme;
export const useFocusEffect = react11.useFocusEffect;
export const useIsFocused = _mod1551.useIsFocused;
export const useNavigation = _mod1552.useNavigation;
export const useNavigationBuilder = _mod1583.useNavigationBuilder;
export const useNavigationContainerRef = react12.useNavigationContainerRef;
export const useNavigationIndependentTree = react.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1603.usePreventRemove;
export const usePreventRemoveContext = react13.usePreventRemoveContext;
export const useRoute = react4.useRoute;
export const useStateForPath = react14.useStateForPath;
export { validatePathConfig_export as validatePathConfig };
