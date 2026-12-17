// Module ID: 1523
// Function ID: 1524
// Dependencies: [1517, 1521]
// Exports: createRouteFromAction

// Module 1523
import nanoid from "nanoid" /* 1517 */;
import _mod1521 from "module_1521" /* 1521 */;


export function createRouteFromAction(action) {
  let obj2;
  let obj3;
  let routeParamList;
  action = action.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + obj2.nanoid(), name, params: obj3.createParamsFromAction({ action, routeParamList }) };
  routeParamList = action.routeParamList;
  obj2 = nanoid;
  obj3 = _mod1521;
  return obj;
}
