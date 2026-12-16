// Module ID: 19420
// Function ID: 19421
// Name: useConjureCopyBarState
// Dependencies: [19, 7943, 1114, 504, 4451, 2]
// Exports: default

// Module 19420 (useConjureCopyBarState)
import intl20 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureManagedCopyStore2 from "ConjureManagedCopyStore" /* 7943 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureManagedCopyStore = ConjureManagedCopyStore2;
let _require;

let closure_5 = ConjureManagedCopyStore2.dismissConjureUpstreamUpdate;
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(arg0) {
  let closure_0;
  let onDismiss;
  let stateFromStores1;
  _require = arg0;
  let obj = require("get initialized");
  const items = [onDismiss];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureManagedCopyStore.getCopy(closure_0), items1);
  let obj2 = require("get initialized");
  const items2 = [onDismiss];
  const items3 = [arg0];
  stateFromStores1 = obj2.useStateFromStores(items2, () => ConjureManagedCopyStore.getLastSync(closure_0), items3);
  let obj3 = require("get initialized");
  const items4 = [onDismiss];
  const items5 = [arg0];
  const stateFromStores2 = obj3.useStateFromStores(items4, () => ConjureManagedCopyStore.getUpstreamUpdate(closure_0), items5);
  const items6 = [arg0];
  onDismiss = stateFromStores2.useCallback(() => {
    closure_5(closure_0);
  }, items6);
  const items7 = [stateFromStores, onDismiss, stateFromStores1, stateFromStores2];
  return stateFromStores2.useMemo(function() {
    let formatToPlainStringResult;
    let formatToPlainStringResult1;
    let intl;
    let intl10;
    let intl11;
    let intl12;
    let intl13;
    let intl14;
    let intl15;
    let intl16;
    let intl19;
    let intl2;
    let intl3;
    let intl6;
    let intl7;
    let intl8;
    let intl9;
    let obj10;
    let obj13;
    let obj5;
    let obj7;
    let obj9;
    let toLocaleStringResult1;
    if (null != stateFromStores) {
      const sourceName = tmp.sourceName;
      if (stateFromStores.updatesPaused) {
        const obj2 = { tone: "neutral", title: intl16.string(_modDef4451.afXzZ1), subtitle: formatToPlainStringResult, action: null, onDismiss: null };
        intl16 = intl20.intl;
        if (null != sourceName) {
          const intl18 = intl20.intl;
          const obj3 = { name: sourceName };
          formatToPlainStringResult = intl18.formatToPlainString(_modDef4451["+lAaTT"], obj3);
        } else {
          const intl17 = intl20.intl;
          formatToPlainStringResult = intl17.string(_modDef4451["O/blcf"]);
        }
        return obj2;
      } else {
        let status;
        if (stateFromStores1 != null) {
          status = tmp21.status;
        }
        if ("held" === status) {
          const obj4 = { tone: "warning", title: intl13.string(_modDef4451["VzGvA/"]), subtitle: null, action: obj5, onDismiss: null };
          intl13 = intl20.intl;
          obj5 = { label: intl14.string(_modDef4451.tIYcrF), prompt: intl15.string(_modDef4451.setC1f), emphasis: "secondary" };
          intl14 = intl20.intl;
          intl15 = intl20.intl;
          return obj4;
        } else {
          let status1;
          if (stateFromStores1 != null) {
            status1 = tmp21.status;
          }
          if ("failed" === status1) {
            const obj6 = { tone: "critical", title: intl10.string(_modDef4451.H6hbWW), subtitle: null, action: obj7, onDismiss: null };
            intl10 = intl20.intl;
            obj7 = { label: intl11.string(_modDef4451.sQQL6V), prompt: intl12.string(_modDef4451.WpSU8x), emphasis: "secondary" };
            intl11 = intl20.intl;
            intl12 = intl20.intl;
            return obj6;
          } else {
            let lastUpdatedAtMs;
            if (stateFromStores1 != null) {
              lastUpdatedAtMs = tmp21.lastUpdatedAtMs;
            }
            if (lastUpdatedAtMs == null) {
              let status2;
              if (stateFromStores1 != null) {
                status2 = tmp21.status;
              }
              let atMs = null;
              if ("updated" === status2) {
                atMs = tmp21.atMs;
              }
              lastUpdatedAtMs = atMs;
            }
            if (null != lastUpdatedAtMs) {
              const _Date2 = Date;
              const self3 = this;
              const self4 = this;
              let status3;
              const date = new Date(lastUpdatedAtMs);
              const toLocaleStringResult = date.toLocaleString(intl20.intl.currentLocale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
              if (stateFromStores1 != null) {
                status3 = tmp21.status;
              }
              let str4 = "neutral";
              if ("updated" === status3) {
                str4 = "positive";
              }
              const obj8 = { tone: str4, title: intl6.string(_modDef4451["5/M5Gm"]), subtitle: intl7.formatToPlainString(_modDef4451.c2b5Fe, obj9), action: obj10, onDismiss: null };
              intl6 = intl20.intl;
              intl7 = intl20.intl;
              obj9 = { time: toLocaleStringResult };
              obj10 = { label: intl8.string(_modDef4451.j3UtB9), prompt: intl9.string(_modDef4451.gXV1cv), emphasis: "secondary" };
              intl8 = intl20.intl;
              intl9 = intl20.intl;
              return obj8;
            } else {
              const obj11 = { tone: "neutral", title: intl19.string(_modDef4451["5/M5Gm"]), subtitle: formatToPlainStringResult1, action: null, onDismiss: null };
              intl19 = intl20.intl;
              if (null != sourceName) {
                const intl5 = intl20.intl;
                const obj12 = { name: sourceName };
                formatToPlainStringResult1 = intl5.formatToPlainString(_modDef4451["F/Sm+O"], obj12);
              } else {
                const intl4 = intl20.intl;
                formatToPlainStringResult1 = intl4.string(_modDef4451.uXeVun);
              }
              return obj11;
            }
          }
        }
      }
    } else {
      let tmp20 = null;
      if (null != stateFromStores2) {
        const obj = { tone: "info", title: intl.string(_modDef4451.UEv41P), subtitle: toLocaleStringResult1, action: obj13, onDismiss };
        intl = intl20.intl;
        toLocaleStringResult1 = null;
        if (null != stateFromStores2.updatedAtMs) {
          const _Date = Date;
          const self = this;
          const self2 = this;
          const date1 = new Date(stateFromStores2.updatedAtMs);
          toLocaleStringResult1 = date1.toLocaleString(intl20.intl.currentLocale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
        }
        obj13 = { label: intl2.string(_modDef4451.aE9VFn), prompt: intl3.string(_modDef4451.D1ITKf), emphasis: "primary" };
        intl2 = intl20.intl;
        intl3 = intl20.intl;
        tmp20 = obj;
      }
      return tmp20;
    }
  }, items7);
};
