// Module ID: 1522
// Function ID: 1523
// Dependencies: [1516, 1520]
// Exports: createRouteFromAction

// Module 1522
import nanoid from "nanoid" /* 1516 */;
import _mod1520 from "module_1520" /* 1520 */;


export function createRouteFromAction(action) {
  let obj2;
  let obj3;
  let routeParamList;
  action = action.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + obj2.nanoid(), name, params: obj3.createParamsFromAction({ action, routeParamList }) };
  routeParamList = action.routeParamList;
  obj2 = nanoid;
  obj3 = _mod1520;
  return obj;
}
