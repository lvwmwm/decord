// Module ID: 19261
// Function ID: 19262
// Name: ExpressionPickerStore
// Dependencies: [1230, 5931, 1261, 5994, 1266, 11542, 2]
// Exports: closeExpressionPicker, openExpressionPicker, setExpressionPickerView, setSearchQuery, setShowEmojiPacks, toggleExpressionPicker, toggleMultiExpressionPicker

// Module 19261 (ExpressionPickerStore)
import ExpressionPickerConstants from "ExpressionPickerConstants" /* 1230 */;
import uniqueIdDefault from "uniqueId" /* 5931 */;
import module_1261_mod from "module_1261" /* 1261 */;
import combine from "combine" /* 5994 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
let obj = { activeView: null, lastActiveView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, searchQuery: "", isSearchSuggestion: false, pickerId: uniqueIdDefault("uid_"), isNitroLockedSectionVisible: false, areOnlyNitroLockedSectionsVisible: false };
let closure_3 = Object.freeze(obj);
let module_1261 = module_1261_mod;
module_1261 = module_1261.createWithEqualityFn();
let obj2 = {
  name: "expression-picker-last-active-view",
  partialize(lastActiveView) {
    return { lastActiveView: lastActiveView.lastActiveView };
  }
};
const withEqualityFnResult = module_1261(combine.persist(() => closure_3, obj2));
let result = size.fileFinishedImporting("modules/expression_picker/ExpressionPickerStore.tsx");

export function openExpressionPicker(arg0, arg1, arg2, arg3) {
  let closure_0;
  let closure_1;
  _require = arg0;
  dependencyMap = arg1;
  let closure_2 = arg2;
  closure_3 = arg3;
  const obj = require("react-native");
  obj.batchUpdates(() => {
    let flag;
    let obj;
    let prop;
    const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: flag, showSelectedEmojiPackId: prop, lastActiveView: obj.getState().activeView };
    flag = undefined;
    const setState = withEqualityFnResult.setState;
    obj = withEqualityFnResult;
    if (closure_1_3 != null) {
      flag = tmp.showEmojiPacks;
    }
    if (flag == null) {
      flag = false;
    }
    prop = undefined;
    if (closure_1_3 != null) {
      prop = tmp.showSelectedEmojiPackId;
    }
    return setState(obj2);
  });
}
export function closeExpressionPicker(arg0, arg1, toggle) {
  const state = withEqualityFnResult.getState();
  let tmp2 = undefined !== arg0 && arg0 !== state.activeViewType;
  if (!tmp2) {
    tmp2 = undefined !== arg1 && arg1 !== state.activeChannelId;
  }
  if (!tmp2) {
    if (null !== state.activeView) {
      if (null != toggle) {
        const obj = state(11542);
        const result = obj.setExpressionPickerCloseReason(toggle);
      }
      const obj2 = state(1266);
      obj2.batchUpdates(() => {
        const obj = { activeView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, showSelectedEmojiPackId: "t", lastActiveView: state1.activeView };
        return state.setState(obj);
      });
    }
  }
}
export function toggleMultiExpressionPicker(arg0, arg1) {
  let state1;
  const state = withEqualityFnResult.getState();
  const obj = withEqualityFnResult;
  if (null == state.activeView) {
    let EMOJI = state.lastActiveView;
    if (EMOJI == null) {
      EMOJI = ExpressionPickerViewType.EMOJI;
    }
    let closure_1 = arg0;
    let closure_2 = arg1;
    const obj3 = state1(1266);
    obj3.batchUpdates(() => {
      let flag;
      let obj;
      let prop;
      const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: flag, showSelectedEmojiPackId: prop, lastActiveView: obj.getState().activeView };
      flag = undefined;
      const setState = withEqualityFnResult.setState;
      obj = withEqualityFnResult;
      if (closure_1_3 != null) {
        flag = tmp.showEmojiPacks;
      }
      if (flag == null) {
        flag = false;
      }
      prop = undefined;
      if (closure_1_3 != null) {
        prop = tmp.showSelectedEmojiPackId;
      }
      return setState(obj2);
    });
  } else {
    if (state.activeViewType === arg0) {
      if (state.activeChannelId === arg1) {
        state1 = obj.getState();
        if (null !== state1.activeView) {
          const obj4 = state1(1266);
          obj4.batchUpdates(() => {
            const obj = { activeView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, showSelectedEmojiPackId: "t", lastActiveView: state1.activeView };
            return state.setState(obj);
          });
        }
      }
    }
    const activeView = state.activeView;
    closure_1 = arg0;
    closure_2 = arg1;
    let c3;
    const obj2 = state1(1266);
    obj2.batchUpdates(() => {
      let flag;
      let obj;
      let prop;
      const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: flag, showSelectedEmojiPackId: prop, lastActiveView: obj.getState().activeView };
      flag = undefined;
      const setState = withEqualityFnResult.setState;
      obj = withEqualityFnResult;
      if (closure_1_3 != null) {
        flag = tmp.showEmojiPacks;
      }
      if (flag == null) {
        flag = false;
      }
      prop = undefined;
      if (closure_1_3 != null) {
        prop = tmp.showSelectedEmojiPackId;
      }
      return setState(obj2);
    });
  }
}
export function toggleExpressionPicker(activeView, activeViewType, activeChannelId) {
  let obj = withEqualityFnResult;
  const state = withEqualityFnResult.getState();
  if (state.activeView === activeView) {
    if (state.activeViewType === activeViewType) {
      if (state.activeChannelId === activeChannelId) {
        const state1 = obj.getState();
        if (null !== state1.activeView) {
          const obj3 = require("ExpressionPickerSession");
          const result = obj3.setExpressionPickerCloseReason("toggle");
          const obj4 = require("react-native");
          obj4.batchUpdates(() => {
            const obj = { activeView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, showSelectedEmojiPackId: "t", lastActiveView: state1.activeView };
            return state.setState(obj);
          });
        }
      }
    }
  }
  _require = activeView;
  dependencyMap = activeViewType;
  let obj2 = require("react-native");
  obj2.batchUpdates(() => {
    let flag;
    let obj;
    let prop;
    const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: flag, showSelectedEmojiPackId: prop, lastActiveView: obj.getState().activeView };
    flag = undefined;
    const setState = withEqualityFnResult.setState;
    obj = withEqualityFnResult;
    if (closure_1_3 != null) {
      flag = tmp.showEmojiPacks;
    }
    if (flag == null) {
      flag = false;
    }
    prop = undefined;
    if (closure_1_3 != null) {
      prop = tmp.showSelectedEmojiPackId;
    }
    return setState(obj2);
  });
}
export function setExpressionPickerView(activeView) {
  _require = activeView;
  let obj = require("react-native");
  obj.batchUpdates(() => {
    const obj = { activeView, lastActiveView: withEqualityFnResult.getState().activeView, showEmojiPacks: false, showSelectedEmojiPackId: "backgroundColor" };
    return withEqualityFnResult.setState(obj);
  });
}
export function setShowEmojiPacks(showEmojiPacks) {
  _require = showEmojiPacks;
  let obj = require("react-native");
  obj.batchUpdates(() => {
    const obj = { showEmojiPacks, showSelectedEmojiPackId: "isArray" };
    return withEqualityFnResult.setState(obj);
  });
}
export function setSearchQuery(searchQuery) {
  _require = searchQuery;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let obj = require("react-native");
  obj.batchUpdates(() => {
    const obj = { searchQuery, isSearchSuggestion: flag };
    return withEqualityFnResult.setState(obj);
  });
}
export const useExpressionPickerStore = withEqualityFnResult;
