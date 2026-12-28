// Module ID: 15170
// Function ID: 15171
// Name: useConjureEditAppAction
// Dependencies: [19, 14055, 11270, 1114, 4499, 2]
// Exports: default

// Module 15170 (useConjureEditAppAction)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11270 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

const result = size.fileFinishedImporting("modules/conjure/projects/native/useConjureEditAppAction.tsx");

export default function useConjureEditAppAction(entryPoint) {
  let closure_2;
  entryPoint = entryPoint.entryPoint;
  const onBeforeOpen = entryPoint.onBeforeOpen;
  let flag = entryPoint.shouldFetch;
  if (flag === undefined) {
    flag = true;
  }
  let onEdit;
  const merged = Object.assign(entryPoint, Object.assign({ entryPoint: 0, onBeforeOpen: 0, shouldFetch: 0 }));
  let obj = { shouldFetch: flag };
  let tmp2 = onBeforeOpen(14055);
  const merged1 = Object.assign(merged);
  const tmp2Result = tmp2(obj);
  dependencyMap = tmp2Result;
  const items = [entryPoint, onBeforeOpen, tmp2Result];
  onEdit = onEdit.useCallback(() => {
    if (null != closure_2) {
      if (onBeforeOpen != null) {
        tmp2();
      }
      const obj = { entryPoint };
      openConjureHomeScreenDefault(tmp.id, obj);
    }
  }, items);
  const items1 = [tmp2Result, onEdit];
  return onEdit.useMemo(() => {
    let intl;
    let tmp2 = null;
    if (null != closure_2) {
      const obj = { project: tmp, label: intl.string(_modDef4499.jMMrDM), onEdit };
      intl = intl2.intl;
      tmp2 = obj;
    }
    return tmp2;
  }, items1);
};
