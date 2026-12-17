// Module ID: 1513
// Function ID: 1514
// Name: CommonActions
// Dependencies: [1514, 1515, 1516, 1518, 1522, 1519]

// Module 1513 (CommonActions)
import _mod1514 from "module_1514" /* 1514 */;
import goBackAll from "goBack" /* 1515 */;
import BaseRouter from "BaseRouter" /* 1516 */;
import DrawerActions from "DrawerActions" /* 1518 */;
import TabActions from "TabActions" /* 1519 */;
import StackActions from "StackActions" /* 1522 */;

for (const key10013 in _mod1514) {
  exports[key10013] = _mod1514[key10013];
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
