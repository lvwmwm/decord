// Module ID: 17233
// Function ID: 17234
// Name: QuestDockStore
// Dependencies: [32, 6106, 17234, 504, 572, 2]

// Module 17233 (QuestDockStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import QuestDockUtils from "QuestDockUtils" /* 17234 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

function initializeState() {
  COLLAPSED = QuestDockMode.COLLAPSED;
  let closure_3 = {};
  isEligibleToBeVisible = false;
  isExpandedOnScreen = false;
}
const QuestDockMode = QuestConstants.QuestDockMode;
let COLLAPSED = QuestDockMode.COLLAPSED;
const _false = {};
let isEligibleToBeVisible = false;
let isExpandedOnScreen = false;
const PersistedStore = get_initializedDefault.PersistedStore;
class QuestDockStore extends PersistedStore {
  initialize(questDockSoftDismissedAt) {
    let tmp11;
    let tmp12;
    initializeState();
    let prop;
    if (questDockSoftDismissedAt != null) {
      prop = questDockSoftDismissedAt.questDockSoftDismissedAt;
    }
    if (null != prop) {
      if (typeof questDockSoftDismissedAt.questDockSoftDismissedAt === "object") {
        const _Array = Array;
        if (!Array.isArray(questDockSoftDismissedAt.questDockSoftDismissedAt)) {
          const _Object = Object;
          const entries = Object.entries(questDockSoftDismissedAt.questDockSoftDismissedAt);
          const tmp5 = entries[Symbol.iterator]();
          while (tmp5 !== undefined) {
            let tmp10 = _slicedToArray(tmp7, 2);
            [tmp11, tmp12] = tmp10;
            let tmp13 = tmp12;
            let isSoftDismissedResult = typeof tmp12 === "number";
            if (typeof tmp12 === "number") {
              let obj = QuestDockUtils;
              isSoftDismissedResult = obj.isSoftDismissed(tmp13);
            }
            if (isSoftDismissedResult) {
              questDockSoftDismissedAt[tmp11] = tmp13;
            }
            continue;
          }
        }
      }
    }
  }
  getState() {
    return { questDockSoftDismissedAt };
  }
  getPrevRestingQuestDockMode(adCreativeId) {
    let SOFT_DISMISSED;
    const obj = QuestDockUtils;
    if (obj.isSoftDismissed(this.getQuestDockSoftDismissedAt(adCreativeId))) {
      SOFT_DISMISSED = QuestDockMode.SOFT_DISMISSED;
    } else {
      SOFT_DISMISSED = COLLAPSED === QuestDockMode.SOFT_DISMISSED ? QuestDockMode.COLLAPSED : COLLAPSED;
    }
    return SOFT_DISMISSED;
  }
  getQuestDockSoftDismissedAt(creativeId) {
    let tmp = null;
    if (null != creativeId) {
      let tmp3 = questDockSoftDismissedAt[creativeId];
      if (tmp3 == null) {
        tmp3 = null;
      }
      tmp = tmp3;
    }
    return tmp;
  }
}
const prototype = QuestDockStore.prototype;
Object.defineProperty(prototype, "prevRestingQuestDockMode", {
  get: function prevRestingQuestDockMode() {
    return COLLAPSED;
  },
  set: undefined
});
Object.defineProperty(prototype, "isEligibleToBeVisible", {
  get: function isEligibleToBeVisible() {
    return isEligibleToBeVisible;
  },
  set: undefined
});
Object.defineProperty(prototype, "isExpandedOnScreen", {
  get: function isExpandedOnScreen() {
    return isExpandedOnScreen;
  },
  set: undefined
});
QuestDockStore.displayName = "QuestDockStore";
QuestDockStore.persistKey = "QuestDockStore";
let obj = {
  QUESTS_PREV_RESTING_QUEST_DOCK_MODE_UPDATE: function handlePrevRestingQuestDockModeUpdate(mode) {
    function pruneExpiredSoftDismissals() {
      let tmp6;
      let tmp7;
      const entries = Object.entries(questDockSoftDismissedAt);
      const tmp2 = entries[Symbol.iterator]();
      while (tmp2 !== undefined) {
        let tmp5 = _slicedToArray(tmp3, 2);
        [tmp6, tmp7] = tmp5;
        let obj = QuestDockUtils;
        if (!obj.isSoftDismissed(tmp7)) {
          delete questDockSoftDismissedAt[tmp6];
        }
        continue;
      }
    }
    COLLAPSED = mode.mode;
    let flag = false;
    mode = mode.mode;
    const tmp = COLLAPSED;
    if (null != mode.creativeId) {
      let flag2;
      let tmp2 = QuestDockMode;
      if (mode.mode === QuestDockMode.SOFT_DISMISSED) {
        let tmp4 = require;
        let tmp5 = dependencyMap;
        const tmp6 = QuestDockUtils;
        const tmp7 = questDockSoftDismissedAt;
        let tmp8 = questDockSoftDismissedAt[mode.creativeId];
        const isSoftDismissed = tmp6.isSoftDismissed;
        if (tmp8 == null) {
          tmp8 = null;
        }
        let flag3 = false;
        if (!isSoftDismissed(tmp8)) {
          let tmp9 = pruneExpiredSoftDismissals();
          const _Date = Date;
          questDockSoftDismissedAt[mode.creativeId] = Date.now();
          flag3 = true;
        }
        flag2 = flag3;
      } else {
        const tmp3 = questDockSoftDismissedAt;
        flag2 = false;
        if (null != questDockSoftDismissedAt[mode.creativeId]) {
          delete questDockSoftDismissedAt[mode.creativeId];
          flag2 = true;
        }
      }
      flag = flag2;
    }
    return mode !== tmp || flag;
  },
  QUESTS_DOCK_RESET_SOFT_DISMISSAL: function handleResetSoftDismissal(creativeId) {
    if (null != creativeId.creativeId) {
      let flag2 = null != questDockSoftDismissedAt[creativeId.creativeId];
      if (flag2) {
        delete questDockSoftDismissedAt[creativeId.creativeId];
        flag2 = true;
      }
      return flag2;
    } else {
      const _Object = Object;
      const tmp3 = Object.keys(questDockSoftDismissedAt).length > 0;
      let tmp7 = !tmp3;
      const tmp5 = QuestDockMode;
      if (!tmp3) {
        tmp7 = !tmp6;
      }
      let flag = !tmp7;
      if (flag) {
        questDockSoftDismissedAt = {};
        flag = true;
        if (COLLAPSED === QuestDockMode.SOFT_DISMISSED) {
          COLLAPSED = tmp5.COLLAPSED;
          flag = true;
        }
      }
      return flag;
    }
  },
  QUESTS_DOCK_VISIBILITY_ELIGIBILITY_UPDATE: function handleQuestDockEligibilityUpdate(isEligibleToBeVisible) {
    isEligibleToBeVisible = isEligibleToBeVisible.isEligibleToBeVisible;
    if (!isEligibleToBeVisible) {
      isExpandedOnScreen = false;
    }
  },
  QUESTS_DOCK_EXPANDED_ON_SCREEN_UPDATE: function handleQuestDockExpandedOnScreenUpdate(isExpandedOnScreen) {
    if (isExpandedOnScreen.isExpandedOnScreen === isExpandedOnScreen) {
      return false;
    } else {
      isExpandedOnScreen = isExpandedOnScreen.isExpandedOnScreen;
    }
  }
};
const questDockStore = new QuestDockStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockStore.tsx");

export default questDockStore;
