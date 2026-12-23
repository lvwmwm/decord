// Module ID: 19624
// Function ID: 19625
// Name: useConjureCopyBarState
// Dependencies: [19, 8045, 1114, 504, 11134, 4499, 2]
// Exports: default

// Module 19624 (useConjureCopyBarState)
import intl20 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureManagedCopyStore2 from "ConjureManagedCopyStore" /* 8045 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureManagedCopyStore = ConjureManagedCopyStore2;
let _require;

let closure_5 = ConjureManagedCopyStore2.dismissConjureUpstreamUpdate;
const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(projectId) {
  let lastSync;
  let stateFromStores1;
  _require = projectId;
  let obj = require("get initialized");
  const items = [stateFromStores1];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureManagedCopyStore.getCopy(projectId), items1);
  let obj2 = require("useConjureManagedCopy");
  const conjureCopyLastSync = obj2.useConjureCopyLastSync(projectId);
  lastSync = conjureCopyLastSync.lastSync;
  const manualPublish = conjureCopyLastSync.manualPublish;
  let obj3 = require("get initialized");
  const items2 = [stateFromStores1];
  const items3 = [projectId];
  stateFromStores1 = obj3.useStateFromStores(items2, () => ConjureManagedCopyStore.getUpstreamUpdate(projectId), items3);
  const items4 = [projectId];
  const onDismiss = manualPublish.useCallback(() => {
    onDismiss(projectId);
  }, items4);
  const items5 = [stateFromStores, onDismiss, lastSync, manualPublish, stateFromStores1];
  return manualPublish.useMemo(function() {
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
        const obj2 = { tone: "neutral", title: intl16.string(_modDef4499.afXzZ1), subtitle: formatToPlainStringResult, action: null, onDismiss: null };
        intl16 = intl20.intl;
        if (null != sourceName) {
          const intl18 = intl20.intl;
          const obj3 = { name: sourceName };
          formatToPlainStringResult = intl18.formatToPlainString(_modDef4499["+lAaTT"], obj3);
        } else {
          const intl17 = intl20.intl;
          formatToPlainStringResult = intl17.string(_modDef4499["O/blcf"]);
        }
        return obj2;
      } else {
        let status;
        if (lastSync != null) {
          status = tmp21.status;
        }
        if ("held" === status) {
          const obj4 = { tone: "warning", title: intl13.string(_modDef4499["VzGvA/"]), subtitle: null, action: obj5, onDismiss: null };
          intl13 = intl20.intl;
          obj5 = { label: intl14.string(_modDef4499.tIYcrF), prompt: intl15.string(_modDef4499.setC1f), emphasis: "secondary" };
          intl14 = intl20.intl;
          intl15 = intl20.intl;
          return obj4;
        } else {
          const tmp97 = manualPublish;
          if (tmp97) {
            return null;
          } else {
            let status1;
            if (lastSync != null) {
              status1 = tmp21.status;
            }
            if ("failed" === status1) {
              const obj6 = { tone: "critical", title: intl10.string(_modDef4499.H6hbWW), subtitle: null, action: obj7, onDismiss: null };
              intl10 = intl20.intl;
              obj7 = { label: intl11.string(_modDef4499.sQQL6V), prompt: intl12.string(_modDef4499.WpSU8x), emphasis: "secondary" };
              intl11 = intl20.intl;
              intl12 = intl20.intl;
              return obj6;
            } else {
              let lastUpdatedAtMs;
              if (lastSync != null) {
                lastUpdatedAtMs = tmp21.lastUpdatedAtMs;
              }
              if (lastUpdatedAtMs == null) {
                let status2;
                if (lastSync != null) {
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
                if (lastSync != null) {
                  status3 = tmp21.status;
                }
                let str4 = "neutral";
                if ("updated" === status3) {
                  str4 = "positive";
                }
                const obj8 = { tone: str4, title: intl6.string(_modDef4499["5/M5Gm"]), subtitle: intl7.formatToPlainString(_modDef4499.c2b5Fe, obj9), action: obj10, onDismiss: null };
                intl6 = intl20.intl;
                intl7 = intl20.intl;
                obj9 = { time: toLocaleStringResult };
                obj10 = { label: intl8.string(_modDef4499.j3UtB9), prompt: intl9.string(_modDef4499.gXV1cv), emphasis: "secondary" };
                intl8 = intl20.intl;
                intl9 = intl20.intl;
                return obj8;
              } else {
                const obj11 = { tone: "neutral", title: intl19.string(_modDef4499["5/M5Gm"]), subtitle: formatToPlainStringResult1, action: null, onDismiss: null };
                intl19 = intl20.intl;
                if (null != sourceName) {
                  const intl5 = intl20.intl;
                  const obj12 = { name: sourceName };
                  formatToPlainStringResult1 = intl5.formatToPlainString(_modDef4499["F/Sm+O"], obj12);
                } else {
                  const intl4 = intl20.intl;
                  formatToPlainStringResult1 = intl4.string(_modDef4499.uXeVun);
                }
                return obj11;
              }
            }
          }
        }
      }
    } else {
      let tmp20 = null;
      if (null != stateFromStores1) {
        const obj = { tone: "info", title: intl.string(_modDef4499.UEv41P), subtitle: toLocaleStringResult1, action: obj13, onDismiss };
        intl = intl20.intl;
        toLocaleStringResult1 = null;
        if (null != stateFromStores1.updatedAtMs) {
          const _Date = Date;
          const self = this;
          const self2 = this;
          const date1 = new Date(stateFromStores1.updatedAtMs);
          toLocaleStringResult1 = date1.toLocaleString(intl20.intl.currentLocale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
        }
        obj13 = { label: intl2.string(_modDef4499.aE9VFn), prompt: intl3.string(_modDef4499.D1ITKf), emphasis: "primary" };
        intl2 = intl20.intl;
        intl3 = intl20.intl;
        tmp20 = obj;
      }
      return tmp20;
    }
  }, items5);
};
