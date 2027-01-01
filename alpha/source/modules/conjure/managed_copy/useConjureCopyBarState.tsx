// Module ID: 19740
// Function ID: 19741
// Name: useConjureCopyBarState
// Dependencies: [32, 19, 8062, 1114, 4499, 504, 11152, 11178, 2]
// Exports: default

// Module 19740 (useConjureCopyBarState)
import intl16 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureManagedCopyConnection from "conjureManagedCopyConnection" /* 11178 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8062 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(projectId) {
  let lastSync;
  let manualPublish;
  _require = projectId;
  let obj = require("get initialized");
  const items = [manualPublish];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureManagedCopyStore.getCopy(projectId), items1);
  let obj2 = require("useConjureManagedCopy");
  const conjureCopyLastSync = obj2.useConjureCopyLastSync(projectId);
  lastSync = conjureCopyLastSync.lastSync;
  const checking = conjureCopyLastSync.checking;
  const manualCheckedAtMs = conjureCopyLastSync.manualCheckedAtMs;
  manualPublish = conjureCopyLastSync.manualPublish;
  let obj3 = manualCheckedAtMs;
  let tmp3 = checking(manualCheckedAtMs.useState(() => Date.now()), 2);
  const first = tmp3[0];
  let closure_7 = tmp3[1];
  let status;
  if (lastSync != null) {
    status = lastSync.status;
  }
  let closure_8 = tmp6;
  const items2 = [manualCheckedAtMs];
  const effect = obj3.useEffect(() => {
    let closure_0;
    if (null != manualCheckedAtMs) {
      const _setInterval = setInterval;
      const interval = setInterval(() => closure_1_7(Date.now()), 30000);
      return () => clearInterval(closure_0);
    }
  }, items2);
  const items3 = [projectId];
  const onCheckNow = obj3.useCallback(() => {
    const obj = conjureManagedCopyConnection;
    obj.checkConjureCopySync(projectId);
  }, items3);
  const items4 = [stateFromStores, lastSync, "updating" === status, checking, manualPublish, manualCheckedAtMs, first, onCheckNow];
  return obj3.useMemo(() => {
    let formatToPlainStringResult;
    let intl10;
    let intl12;
    let intl15;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    let intl9;
    let obj5;
    let obj7;
    let string;
    let tmp21;
    let tmp56;
    if (null == stateFromStores) {
      return null;
    } else {
      let tmp35;
      const sourceName = tmp.sourceName;
      if (stateFromStores.updatesPaused) {
        const obj2 = { tone: "neutral", title: intl12.string(_modDef4499.afXzZ1), subtitle: formatToPlainStringResult, action: null, checking: false, onCheckNow: null };
        intl12 = intl16.intl;
        if (null != sourceName) {
          const intl14 = intl16.intl;
          const obj3 = { name: sourceName };
          formatToPlainStringResult = intl14.formatToPlainString(_modDef4499["+lAaTT"], obj3);
        } else {
          const intl13 = intl16.intl;
          formatToPlainStringResult = intl13.string(_modDef4499["O/blcf"]);
        }
        tmp35 = obj2;
      } else {
        if (!closure_8) {
          const tmp3 = checking;
          if (!tmp3) {
            let status;
            if (lastSync != null) {
              status = tmp4.status;
            }
            if ("held" === status) {
              const obj4 = { tone: "warning", title: intl7.string(_modDef4499["VzGvA/"]), subtitle: null, action: obj5, checking: false, onCheckNow: null };
              intl7 = intl16.intl;
              obj5 = { label: intl8.string(_modDef4499.tIYcrF), prompt: intl9.string(_modDef4499.setC1f) };
              intl8 = intl16.intl;
              intl9 = intl16.intl;
              tmp35 = obj4;
            } else {
              tmp35 = null;
              if (!manualPublish) {
                let obj8;
                let status1;
                if (lastSync != null) {
                  status1 = tmp4.status;
                }
                if ("failed" === status1) {
                  const obj6 = { tone: "critical", title: intl4.string(_modDef4499.H6hbWW), subtitle: null, action: obj7, checking: false, onCheckNow: null };
                  intl4 = intl16.intl;
                  obj7 = { label: intl5.string(_modDef4499.sQQL6V), prompt: intl6.string(_modDef4499.WpSU8x) };
                  intl5 = intl16.intl;
                  intl6 = intl16.intl;
                  obj8 = obj6;
                } else {
                  obj8 = { tone: "neutral", title: intl15.string(_modDef4499["5/M5Gm"]), subtitle: tmp21, action: null, checking: false, onCheckNow };
                  intl15 = intl16.intl;
                  tmp21 = null;
                  if (null != manualCheckedAtMs) {
                    let stringResult;
                    const _Math = Math;
                    const _Math2 = Math;
                    const _Math3 = Math;
                    const rounded = Math.floor(Math.max(0, Math.max(first, tmp76) - tmp76) / 60000);
                    if (rounded < 1) {
                      const intl3 = intl16.intl;
                      stringResult = intl3.string(_modDef4499["6VNsHS"]);
                    } else if (rounded < 60) {
                      const intl2 = intl16.intl;
                      const obj9 = { minutes: rounded };
                      stringResult = intl2.formatToPlainString(_modDef4499.N3QD6W, obj9);
                    } else {
                      const _Math4 = Math;
                      const rounded1 = Math.floor(rounded / 60);
                      const intl = intl16.intl;
                      const obj = { hours: rounded1 };
                      stringResult = intl.formatToPlainString(_modDef4499.KctnEC, obj);
                    }
                    tmp21 = stringResult;
                  }
                }
                tmp35 = obj8;
              }
            }
          }
        }
        const obj10 = { tone: "neutral", title: intl10.string(_modDef4499["5/M5Gm"]), subtitle: string(closure_8 ? tmp56.FbHw7C : tmp56.pNteZ7), action: null, checking: true, onCheckNow };
        intl10 = intl16.intl;
        const intl11 = intl16.intl;
        string = intl11.string;
        tmp56 = _modDef4499;
        tmp35 = obj10;
      }
      return tmp35;
    }
  }, items4);
};
