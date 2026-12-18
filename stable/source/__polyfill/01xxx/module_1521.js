// Module ID: 1521
// Function ID: 1522
// Dependencies: [1515, 1519]
// Exports: createRouteFromAction

// Module 1521
import nanoid from "nanoid" /* 1515 */;
import _mod1519 from "module_1519" /* 1519 */;


export function createRouteFromAction(action) {
  let obj2;
  let obj3;
  let routeParamList;
  action = action.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + obj2.nanoid(), name, params: obj3.createParamsFromAction({ action, routeParamList }) };
  routeParamList = action.routeParamList;
  obj2 = nanoid;
  obj3 = _mod1519;
  return obj;
}
