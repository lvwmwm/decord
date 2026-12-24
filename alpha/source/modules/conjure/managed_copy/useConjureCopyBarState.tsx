// Module ID: 19638
// Function ID: 19639
// Name: useConjureCopyBarState
// Dependencies: [19, 8047, 1114, 504, 11137, 4499, 2]
// Exports: default

// Module 19638 (useConjureCopyBarState)
import intl15 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import react from "react" /* 19 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8047 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/managed_copy/useConjureCopyBarState.tsx");

export default function useConjureCopyBarState(projectId) {
  let lastSync;
  _require = projectId;
  let obj = require("get initialized");
  const items = [ConjureManagedCopyStore];
  const items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureManagedCopyStore.getCopy(projectId), items1);
  let obj2 = require("useConjureManagedCopy");
  const conjureCopyLastSync = obj2.useConjureCopyLastSync(projectId);
  lastSync = conjureCopyLastSync.lastSync;
  const manualPublish = conjureCopyLastSync.manualPublish;
  const items2 = [stateFromStores, lastSync, manualPublish];
  return manualPublish.useMemo(function() {
    let formatToPlainStringResult;
    let formatToPlainStringResult1;
    let intl10;
    let intl11;
    let intl14;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    let intl9;
    let obj5;
    let obj7;
    if (null == stateFromStores) {
      return null;
    } else {
      const sourceName = tmp.sourceName;
      if (stateFromStores.updatesPaused) {
        const obj2 = { tone: "neutral", title: intl11.string(_modDef4499.afXzZ1), subtitle: formatToPlainStringResult, action: null };
        intl11 = intl15.intl;
        if (null != sourceName) {
          const intl13 = intl15.intl;
          const obj3 = { name: sourceName };
          formatToPlainStringResult = intl13.formatToPlainString(_modDef4499["+lAaTT"], obj3);
        } else {
          const intl12 = intl15.intl;
          formatToPlainStringResult = intl12.string(_modDef4499["O/blcf"]);
        }
        return obj2;
      } else {
        let status;
        if (lastSync != null) {
          status = tmp2.status;
        }
        if ("held" === status) {
          const obj4 = { tone: "warning", title: intl8.string(_modDef4499["VzGvA/"]), subtitle: null, action: obj5 };
          intl8 = intl15.intl;
          obj5 = { label: intl9.string(_modDef4499.tIYcrF), prompt: intl10.string(_modDef4499.setC1f) };
          intl9 = intl15.intl;
          intl10 = intl15.intl;
          return obj4;
        } else {
          const tmp69 = manualPublish;
          if (tmp69) {
            return null;
          } else {
            let status1;
            if (lastSync != null) {
              status1 = tmp2.status;
            }
            if ("failed" === status1) {
              const obj6 = { tone: "critical", title: intl5.string(_modDef4499.H6hbWW), subtitle: null, action: obj7 };
              intl5 = intl15.intl;
              obj7 = { label: intl6.string(_modDef4499.sQQL6V), prompt: intl7.string(_modDef4499.WpSU8x) };
              intl6 = intl15.intl;
              intl7 = intl15.intl;
              return obj6;
            } else {
              let lastUpdatedAtMs;
              if (lastSync != null) {
                lastUpdatedAtMs = tmp2.lastUpdatedAtMs;
              }
              if (lastUpdatedAtMs == null) {
                let status2;
                if (lastSync != null) {
                  status2 = tmp2.status;
                }
                let atMs = null;
                if ("updated" === status2) {
                  atMs = tmp2.atMs;
                }
                lastUpdatedAtMs = atMs;
              }
              if (null != lastUpdatedAtMs) {
                const _Date = Date;
                const self = this;
                const self2 = this;
                let status3;
                const date = new Date(lastUpdatedAtMs);
                const toLocaleStringResult = date.toLocaleString(intl15.intl.currentLocale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
                if (lastSync != null) {
                  status3 = tmp2.status;
                }
                let str4 = "neutral";
                if ("updated" === status3) {
                  str4 = "positive";
                }
                const obj8 = { tone: str4, title: intl3.string(_modDef4499["5/M5Gm"]), subtitle: intl4.formatToPlainString(_modDef4499.c2b5Fe, obj9), action: null };
                intl3 = intl15.intl;
                intl4 = intl15.intl;
                return obj8;
              } else {
                const obj10 = { tone: "neutral", title: intl14.string(_modDef4499["5/M5Gm"]), subtitle: formatToPlainStringResult1, action: null };
                intl14 = intl15.intl;
                if (null != sourceName) {
                  const intl2 = intl15.intl;
                  const obj = { name: sourceName };
                  formatToPlainStringResult1 = intl2.formatToPlainString(_modDef4499["F/Sm+O"], obj);
                } else {
                  const intl = intl15.intl;
                  formatToPlainStringResult1 = intl.string(_modDef4499.uXeVun);
                }
                return obj10;
              }
            }
          }
        }
      }
    }
  }, items2);
};
