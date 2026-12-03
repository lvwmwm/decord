// Module ID: 1519
// Function ID: 1520
// Dependencies: [1513, 1517]
// Exports: createRouteFromAction

// Module 1519
import nanoid from "nanoid" /* 1513 */;
import _mod1517 from "module_1517" /* 1517 */;


export function createRouteFromAction(action) {
  let obj2;
  let obj3;
  let routeParamList;
  action = action.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + obj2.nanoid(), name, params: obj3.createParamsFromAction({ action, routeParamList }) };
  routeParamList = action.routeParamList;
  obj2 = nanoid;
  obj3 = _mod1517;
  return obj;
}
