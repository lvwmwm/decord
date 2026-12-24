// Module ID: 1514
// Function ID: 1515
// Name: CommonActions
// Dependencies: [1515, 1516, 1517, 1519, 1523, 1520]

// Module 1514 (CommonActions)
import _mod1515 from "module_1515" /* 1515 */;
import goBackAll from "goBack" /* 1516 */;
import BaseRouter from "BaseRouter" /* 1517 */;
import DrawerActions from "DrawerActions" /* 1519 */;
import TabActions from "TabActions" /* 1520 */;
import StackActions from "StackActions" /* 1523 */;

for (const key10013 in _mod1515) {
  exports[key10013] = _mod1515[key10013];
  continue;
}
const BaseRouter_export = BaseRouter.BaseRouter;
const DrawerActions_export = DrawerActions.DrawerActions;
const StackActions_export = StackActions.StackActions;
const TabActions_export = TabActions.TabActions;

export const CommonActions = goBackAll;
export { BaseRouter_export as BaseRouter };
export { DrawerActions_export as DrawerActions };
export const DrawerRouter = DrawerActions.DrawerRouter;
export { StackActions_export as StackActions };
export const StackRouter = StackActions.StackRouter;
export { TabActions_export as TabActions };
export const TabRouter = TabActions.TabRouter;
