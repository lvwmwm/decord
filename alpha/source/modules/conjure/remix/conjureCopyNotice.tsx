// Module ID: 11353
// Function ID: 11354
// Name: conjureCopyNotice
// Dependencies: [5768, 7989, 5552, 560, 572, 504, 11345, 1114, 4499, 2]
// Exports: dismissConjureCopyNotice, isViewingConjureCopyDestination, notifyDismissedConjureCopy, registerConjureCopyTooltipAnchor, showConjureCopyNoticeToast, useConjureCopyNotice, useIsViewingConjureCopyDestination

// Module 11353 (conjureCopyNotice)
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import showConjureCopyToast3 from "showConjureCopyToast" /* 11345 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5768 */;
import ConjurePagesStore from "ConjurePagesStore" /* 7989 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import module_560 from "module_560" /* 560 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_6 = module_560.create(() => ({ notice: null }));
let closure_7 = 1;
let closure_8 = 0;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_6.setState({ notice: null });
});
let result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyNotice.tsx");

export function registerConjureCopyTooltipAnchor() {
  closure_8 = closure_8 + 1;
  return () => {
    closure_8 = Math.max(0, closure_8 - 1);
  };
}
export function isViewingConjureCopyDestination(arg0) {
  let isOnPageResult;
  if (null != arg0) {
    isOnPageResult = SelectedGuildStore.getGuildId() === arg0 && !ConjurePagesStore.isOnPage();
    const tmp5 = SelectedGuildStore.getGuildId() === arg0 && !ConjurePagesStore.isOnPage();
  } else {
    isOnPageResult = ConjurePagesStore.isOnPage() || null != ConjureProjectStore.getGlobalSelectedProjectId();
  }
  return isOnPageResult;
}
export function useIsViewingConjureCopyDestination(conjureCopyNotice) {
  _require = conjureCopyNotice;
  const items = [SelectedGuildStore, ConjurePagesStore, ConjureProjectStore];
  const items1 = [conjureCopyNotice];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    let tmp2 = null != conjureCopyNotice;
    if (tmp2) {
      let isOnPageResult;
      if (null != conjureCopyNotice.guildId) {
        isOnPageResult = SelectedGuildStore.getGuildId() === tmp.guildId && !ConjurePagesStore.isOnPage();
        const tmp7 = SelectedGuildStore.getGuildId() === tmp.guildId && !ConjurePagesStore.isOnPage();
      } else {
        isOnPageResult = ConjurePagesStore.isOnPage() || null != ConjureProjectStore.getGlobalSelectedProjectId();
      }
      tmp2 = isOnPageResult;
    }
    return tmp2;
  }, items1);
}
export function showConjureCopyNoticeToast(kind) {
  let intl;
  let intl2;
  let obj3;
  let obj4;
  if ("failed" !== kind.kind) {
    const obj2 = { text: intl2.formatToPlainString(_modDef4499.CC0xVC, obj3), variant: "success" };
    const showConjureCopyToast2 = showConjureCopyToast3.showConjureCopyToast;
    showConjureCopyToast3;
    intl2 = intl3.intl;
    obj3 = { projectName: kind.name };
    const result = showConjureCopyToast2(obj2);
  } else {
    const obj = { text: intl.formatToPlainString(_modDef4499.ZM4ELp, obj4), variant: "critical" };
    const showConjureCopyToast = showConjureCopyToast3.showConjureCopyToast;
    showConjureCopyToast3;
    intl = intl3.intl;
    obj4 = { projectName: kind.name };
    showConjureCopyToast(obj);
  }
}
export function notifyDismissedConjureCopy(kind) {
  let intl;
  let intl2;
  let obj2;
  let obj4;
  let obj6;
  if ("failed" !== kind.kind) {
    let isOnPageResult;
    const guildId = kind.guildId;
    if (null != guildId) {
      isOnPageResult = SelectedGuildStore.getGuildId() === guildId && !ConjurePagesStore.isOnPage();
      const tmp5 = SelectedGuildStore.getGuildId() === guildId && !ConjurePagesStore.isOnPage();
    } else {
      isOnPageResult = ConjurePagesStore.isOnPage() || null != ConjureProjectStore.getGlobalSelectedProjectId();
    }
    if (!isOnPageResult) {
      if (0 !== closure_8) {
        const obj = { notice: obj2 };
        const setState = closure_6.setState;
        obj2 = { id: +closure_7 };
        const merged = Object.assign(kind);
        closure_7 = tmp13 + 1;
        setState(obj);
      }
    }
  }
  if ("failed" !== kind.kind) {
    const obj3 = { text: intl2.formatToPlainString(_modDef4499.CC0xVC, obj4), variant: "success" };
    const showConjureCopyToast2 = showConjureCopyToast3.showConjureCopyToast;
    showConjureCopyToast3;
    intl2 = intl3.intl;
    obj4 = { projectName: kind.name };
    const result = showConjureCopyToast2(obj3);
  } else {
    const obj5 = { text: intl.formatToPlainString(_modDef4499.ZM4ELp, obj6), variant: "critical" };
    const showConjureCopyToast = showConjureCopyToast3.showConjureCopyToast;
    showConjureCopyToast3;
    intl = intl3.intl;
    obj6 = { projectName: kind.name };
    showConjureCopyToast(obj5);
  }
}
export function dismissConjureCopyNotice(id) {
  const notice = closure_6.getState().notice;
  let tmp = null == notice;
  const obj = closure_6;
  if (!tmp) {
    tmp = null != id && notice.id !== id;
  }
  if (!tmp) {
    obj.setState({ notice: null });
  }
}
export function useConjureCopyNotice() {
  return closure_6((notice) => notice.notice);
}
