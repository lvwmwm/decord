// Module ID: 1512
// Function ID: 1513
// Name: CommonActions
// Dependencies: [1513, 1514, 1515, 1517, 1521, 1518]

// Module 1512 (CommonActions)
import _mod1513 from "module_1513" /* 1513 */;
import goBackAll from "goBack" /* 1514 */;
import BaseRouter from "BaseRouter" /* 1515 */;
import DrawerActions from "DrawerActions" /* 1517 */;
import TabActions from "TabActions" /* 1518 */;
import StackActions from "StackActions" /* 1521 */;

for (const key10013 in _mod1513) {
  exports[key10013] = _mod1513[key10013];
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
