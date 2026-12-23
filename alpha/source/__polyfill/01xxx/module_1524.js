// Module ID: 1524
// Function ID: 1525
// Dependencies: [1518, 1522]
// Exports: createRouteFromAction

// Module 1524
import nanoid from "nanoid" /* 1518 */;
import _mod1522 from "module_1522" /* 1522 */;


export function createRouteFromAction(action) {
  let obj2;
  let obj3;
  let routeParamList;
  action = action.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + obj2.nanoid(), name, params: obj3.createParamsFromAction({ action, routeParamList }) };
  routeParamList = action.routeParamList;
  obj2 = nanoid;
  obj3 = _mod1522;
  return obj;
}
