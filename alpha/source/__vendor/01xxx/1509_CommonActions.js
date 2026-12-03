// Module ID: 1509
// Function ID: 1510
// Name: CommonActions
// Dependencies: [1510, 1511, 1512, 1514, 1518, 1515]

// Module 1509 (CommonActions)
import _mod1510 from "module_1510" /* 1510 */;
import goBackAll from "goBack" /* 1511 */;
import BaseRouter from "BaseRouter" /* 1512 */;
import DrawerActions from "DrawerActions" /* 1514 */;
import TabActions from "TabActions" /* 1515 */;
import StackActions from "StackActions" /* 1518 */;

for (const key10013 in _mod1510) {
  exports[key10013] = _mod1510[key10013];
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
