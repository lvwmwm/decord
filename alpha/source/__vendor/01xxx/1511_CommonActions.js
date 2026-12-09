// Module ID: 1511
// Function ID: 1512
// Name: CommonActions
// Dependencies: [1512, 1513, 1514, 1516, 1520, 1517]

// Module 1511 (CommonActions)
import _mod1512 from "module_1512" /* 1512 */;
import goBackAll from "goBack" /* 1513 */;
import BaseRouter from "BaseRouter" /* 1514 */;
import DrawerActions from "DrawerActions" /* 1516 */;
import TabActions from "TabActions" /* 1517 */;
import StackActions from "StackActions" /* 1520 */;

for (const key10013 in _mod1512) {
  exports[key10013] = _mod1512[key10013];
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
