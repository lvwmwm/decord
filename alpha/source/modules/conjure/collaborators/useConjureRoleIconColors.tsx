// Module ID: 19510
// Function ID: 19511
// Name: useConjureRoleIconColors
// Dependencies: [19, 5328, 504, 19511, 671, 2]
// Exports: default

// Module 19510 (useConjureRoleIconColors)
import _modDef671 from "module_671" /* 671 */;
import conjureRoleDisplayColor2 from "conjureRoleDisplayColor" /* 19511 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureRoleIconColors.tsx");

export default function useConjureRoleIconColors(arg0, arg1) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  let closure_1 = arg1;
  let obj = require("get initialized");
  const items = [AccessibilityStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    let num = 1;
    if (AccessibilityStore.desaturateUserColors) {
      num = AccessibilityStore.saturation;
    }
    return num;
  });
  const items1 = [arg0, arg1, stateFromStores];
  return react.useMemo(() => {
    let alphaResult;
    let conjureRoleDisplayColor = null;
    if (null != closure_0) {
      const obj = conjureRoleDisplayColor2;
      conjureRoleDisplayColor = obj.getConjureRoleDisplayColor(tmp, closure_1, stateFromStores);
    }
    let tmp7 = null;
    if (null != conjureRoleDisplayColor) {
      const obj2 = { icon: conjureRoleDisplayColor, circle: alphaResult.css() };
      const obj3 = _modDef671(conjureRoleDisplayColor);
      tmp7 = obj2;
      alphaResult = obj3.alpha(conjureRoleDisplayColor2.ROLE_ICON_BACKGROUND_ALPHA);
    }
    return tmp7;
  }, items1);
};
