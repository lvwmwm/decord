// Module ID: 19593
// Function ID: 19594
// Name: conjureRoleDisplayColor
// Dependencies: [671, 2]
// Exports: getConjureRoleDisplayColor, getRoleIconCircleColor

// Module 19593 (conjureRoleDisplayColor)
import _modDef671 from "module_671" /* 671 */;
import size from "module_2" /* 2 */;

let closure_0, dependencyMap, importDefault;

let result = size.fileFinishedImporting("modules/conjure/collaborators/conjureRoleDisplayColor.tsx");

export const ROLE_ICON_BACKGROUND_ALPHA = 0.16;
export const ROLE_ICON_MIN_CONTRAST = 3;
export function getRoleIconCircleColor(accessibleForegroundColor, alphaResult) {
  const obj = _modDef671;
  return obj.mix(alphaResult, accessibleForegroundColor, 0.16, "rgb");
}
export function getConjureRoleDisplayColor(ok, ok2, stateFromStores) {
  let closure_1;
  let tmp19;
  const f121099 = (item) => {
    closure_0 = item;
    const tmp = closure_0(closure_1[0]);
    const tmpResult = tmp(closure_1.map((item) => Math.min(255, Math.max(0, Math.round(item + closure_0)))));
    const obj = closure_0(closure_1[0]);
    return obj.contrast(closure_0, tmpResult) >= 3;
  };
  let num = stateFromStores;
  if (stateFromStores === undefined) {
    num = 1;
  }
  let tmp = importDefault;
  let obj = _modDef671;
  if (obj.valid(ok)) {
    let tmpResult = _modDef671;
    if (tmpResult.valid(ok)) {
      const obj3 = _modDef671(ok);
      const alphaResult = obj3.alpha(1);
      const obj5 = _modDef671(ok);
      const alphaResult1 = obj5.alpha(1);
      let result = alphaResult1;
      if (num < 1) {
        result = alphaResult1.set("hsl.s", alphaResult1.get("hsl.s") * num);
      }
      const tmpResult3 = _modDef671;
      const tmpResult1Result = tmpResult3(result.hex());
      importDefault = tmpResult1Result;
      const tmpResult4 = _modDef671;
      const mixResult = tmpResult4.mix(alphaResult, tmpResult1Result, 0.16, "rgb");
      dependencyMap = mixResult.rgb(false);
      const items = [-1, 1];
      if (items.every(f121099)) {
        return result.hex();
      } else {
        let value = result.get("hsl.l");
        let num6 = 0;
        if (alphaResult.luminance() <= 0.5) {
          num6 = 1;
        }
        let num9 = 0;
        do {
          let result1 = (value + num6) / 2;
          let result2 = result.set("hsl.l", result1);
          importDefault = undefined;
          dependencyMap = undefined;
          let tmp13 = _modDef671;
          let tmp13Result = tmp13(result2.hex());
          importDefault = tmp13Result;
          let obj11 = _modDef671;
          let str5 = "rgb";
          let mixResult1 = obj11.mix(alphaResult, tmp13Result, 0.16, "rgb");
          dependencyMap = mixResult1.rgb(false);
          let items1 = [-1, 1];
          tmp19 = num6;
          let tmp21 = result1;
          if (items1.every(f121099)) {
            tmp19 = result1;
            tmp21 = value;
          }
          num9 = num9 + 1;
          value = tmp21;
          num6 = tmp19;
        } while (num9 < 20);
        const result3 = result.set("hsl.l", tmp19);
        return result3.hex();
      }
    }
  }
  return null;
}
