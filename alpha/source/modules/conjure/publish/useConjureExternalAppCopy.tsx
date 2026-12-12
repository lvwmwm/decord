// Module ID: 19074
// Function ID: 19075
// Name: useConjureExternalAppCopy
// Dependencies: [19, 7827, 504, 1113, 4381, 2]
// Exports: default

// Module 19074 (useConjureExternalAppCopy)
import intl3 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import react from "react" /* 19 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/publish/useConjureExternalAppCopy.tsx");

export default function useConjureExternalAppCopy(arg0) {
  let closure_0;
  let externalAppBody;
  let externalAppDisabled;
  _require = arg0;
  let obj = require("get initialized");
  const items = [externalAppBody];
  const items1 = [arg0];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let publishStatus = null;
    if (null != closure_0) {
      publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
    }
    externalApp = undefined;
    if (publishStatus != null) {
      externalApp = publishStatus.externalApp;
    }
    if (externalApp == null) {
      externalApp = null;
    }
    const obj = { externalApp, externalAppDisabled: true === externalAppDisabled, externalAppTitle, externalAppBody };
    externalAppDisabled = undefined;
    if (publishStatus != null) {
      externalAppDisabled = publishStatus.externalAppDisabled;
    }
    externalAppTitle = undefined;
    if (publishStatus != null) {
      externalAppTitle = publishStatus.externalAppTitle;
    }
    if (externalAppTitle == null) {
      externalAppTitle = null;
    }
    externalAppBody = undefined;
    if (publishStatus != null) {
      externalAppBody = publishStatus.externalAppBody;
    }
    if (externalAppBody == null) {
      externalAppBody = null;
    }
    return obj;
  }, items1);
  let externalApp = stateFromStoresObject.externalApp;
  externalAppDisabled = stateFromStoresObject.externalAppDisabled;
  let externalAppTitle = stateFromStoresObject.externalAppTitle;
  externalAppBody = stateFromStoresObject.externalAppBody;
  const items2 = [externalApp, externalAppDisabled, externalAppTitle, externalAppBody];
  return externalAppTitle.useMemo(() => {
    let formatResult;
    let tmp2 = null;
    if (null != externalApp) {
      let stringResult = externalAppTitle;
      if (externalAppTitle == null) {
        const intl = intl3.intl;
        stringResult = intl.string(_modDef4381.sU2td9);
      }
      const obj = { title: stringResult, body: formatResult, disabled: externalAppDisabled };
      formatResult = externalAppBody;
      if (externalAppBody == null) {
        const intl2 = intl3.intl;
        const obj2 = { app: tmp };
        formatResult = intl2.format(_modDef4381.BaALfi, obj2);
      }
      tmp2 = obj;
    }
    return tmp2;
  }, items2);
};
