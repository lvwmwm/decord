// Module ID: 14041
// Function ID: 14042
// Name: conjureSuggestedActions
// Dependencies: [32, 19, 8478, 8609, 5250, 8450, 6334, 13165, 1392, 1071, 504, 2126, 6344, 2]
// Exports: checkBotSuggestedAction, clearBotSuggestedActionsState, finishCollapseBotSuggestedAction, formatSuggestedButtonLabel, isBotDMChannel, mapButtonStyleToManaVariant, queueSuggestedActionExecution, stripSuggestedActionRows, useIsBotDMChannel, useLatestBotSuggestedActions

// Module 14041 (conjureSuggestedActions)
import Constants from "Constants" /* 1071 */;
import Server from "Server" /* 2126 */;
import interactions_InteractionTypes from "interactions/InteractionTypes" /* 6344 */;
import DraftStore2 from "DraftStore" /* 8450 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ApplicationCommandStore from "ApplicationCommandStore" /* 8478 */;
import InteractionStore from "InteractionStore" /* 8609 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MessageStore from "MessageStore" /* 6334 */;
import TypingStore from "TypingStore" /* 13165 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const DraftStore = DraftStore2;
let _require, set2, set3;

function notifyStateListeners() {
  for (const item10005 of set1) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribeState(arg0) {
  let closure_0 = arg0;
  set1.add(arg0);
  return () => {
    set1.delete(closure_0);
  };
}
function getMessageKey(message) {
  const editedTimestamp = message.editedTimestamp;
  let str;
  const id = message.id;
  if (editedTimestamp != null) {
    str = editedTimestamp.valueOf();
  }
  if (str == null) {
    str = "";
  }
  return "" + id + ":" + str;
}
function uncheckBotSuggestedAction(channel_id, messageKey, componentId) {
  const value = map.get(channel_id);
  const obj = map;
  if (null != value) {
    if (value.messageKey === messageKey) {
      const checkedIds = value.checkedIds;
      if (checkedIds.has(componentId)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(value.checkedIds);
        const _Set2 = Set;
        const self3 = this;
        const self4 = this;
        set1 = new Set(value.collapsedIds);
        set.delete(componentId);
        set1.delete(componentId);
        const obj2 = { messageKey, checkedIds: set, collapsedIds: set1 };
        const result = obj.set(channel_id, obj2);
        notifyStateListeners();
      } else {
        const collapsedIds = value.collapsedIds;
      }
    }
  }
}
function isSuggestedButton(item10033) {
  let isMatch = item10033.type === Server.ComponentType.BUTTON && item10033.style !== tmp(2126).ButtonStyle.LINK && item10033.style !== tmp(2126).ButtonStyle.PREMIUM && null != item10033.customId && re13.test(item10033.customId) && null != item10033.label;
  if (isMatch) {
    const str = item10033.label;
    isMatch = str.trim().length > 0;
  }
  return isMatch;
}
function isSuggestedActionRow(nextResult) {
  let everyResult = nextResult.type === Server.ComponentType.ACTION_ROW && nextResult.components.length > 0;
  if (everyResult) {
    const components = nextResult.components;
    everyResult = components.every(isSuggestedButton);
  }
  return everyResult;
}
function extractSuggestedActionButtons(components) {
  const items = [];
  const iter = components[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (isSuggestedActionRow(nextResult)) {
      let components2 = tmp2.components;
      for (const item10047 of components2) {
        let tmp19 = item10047;
        if (isSuggestedButton(item10047)) {
          let arr = items.push(tmp19);
        }
        continue;
      }
    } else if (tmp2.type === Server.ComponentType.CONTAINER) {
      let components3 = tmp2.components;
      for (const item10023 of components3) {
        let tmp8 = item10023;
        if (isSuggestedActionRow(item10023)) {
          components = tmp8.components;
          for (const item10033 of components) {
            let tmp13 = item10033;
            if (isSuggestedButton(item10033)) {
              let arr3 = items.push(tmp13);
            }
            continue;
          }
        }
        continue;
      }
    }
    continue;
  }
  return items;
}
function stripContainerSuggestedRows(arg0) {
  let flag = false;
  const items = [];
  const iter = arg0.components[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (isSuggestedActionRow(nextResult)) {
      flag = true;
      let tmp6 = items.length > 0;
      if (tmp6) {
        tmp6 = items[items.length - 1].type === Server.ComponentType.SEPARATOR;
      }
      if (tmp6) {
        let arr = items.pop();
      }
    } else {
      let arr3 = items.push(tmp2);
    }
    continue;
  }
  let tmp10 = arg0;
  if (flag) {
    let tmp11 = null;
    if (0 !== items.length) {
      const obj = { components: items };
      const merged = Object.assign(arg0);
      tmp11 = obj;
    }
    tmp10 = tmp11;
  }
  return tmp10;
}
function detachInteractionListenerIfIdle() {
  const tmp = 0 === map1.size && c26;
  if (tmp) {
    InteractionStore.removeChangeListener(flushQueuedSuggestedActions);
    c26 = false;
  }
}
function startDispatch(dispatchTimer, arg1, fn) {
  let closure_0 = dispatchTimer;
  let closure_1 = arg1;
  dispatchTimer.dispatching = true;
  if (null != dispatchTimer.dispatchTimer) {
    const _clearTimeout = clearTimeout;
    clearTimeout(dispatchTimer.dispatchTimer);
  }
  dispatchTimer.dispatchTimer = setTimeout(() => {
    obj2.dispatchTimer = null;
    if (obj2.dispatching) {
      obj2.dispatching = false;
      if (0 === obj2.queue.length) {
        map1.delete(id);
        const tmp7 = 0 === map1.size && c26;
        if (tmp7) {
          InteractionStore.removeChangeListener(flushQueuedSuggestedActions);
          c26 = false;
        }
      } else {
        flushQueuedSuggestedActions();
      }
    }
  }, 0);
  fn();
}
function flushQueuedSuggestedActions() {
  let tmp6;
  let tmp7;
  const tmp2 = map1[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    let tmp8 = tmp7;
    let interaction = InteractionStore.getInteraction(tmp7.message);
    let tmp11 = interaction;
    if (null != interaction) {
      if (tmp11.state !== interactions_InteractionTypes.InteractionState.FAILED) {
        if (tmp8.dispatching) {
          tmp8.dispatching = false;
          if (null != tmp8.dispatchTimer) {
            let _clearTimeout = clearTimeout;
            let clearTimeoutResult = clearTimeout(tmp8.dispatchTimer);
            tmp8.dispatchTimer = null;
          }
        }
      }
      continue;
    }
    if (!tmp8.dispatching) {
      let state;
      if (tmp11 != null) {
        state = tmp11.state;
      }
      let tmp22 = state === interactions_InteractionTypes.InteractionState.FAILED;
      if (tmp22) {
        tmp22 = "componentId" in tmp11.data;
      }
      if (tmp22) {
        let tmp28 = uncheckBotSuggestedAction(tmp8.message.channel_id, getMessageKey(tmp8.message), tmp11.data.componentId);
      }
      if (0 !== tmp8.queue.length) {
        let queue = tmp8.queue;
        let tmp36 = startDispatch(tmp8, tmp6, queue.shift());
      } else {
        let deleteResult = map1.delete(tmp6);
      }
    }
  }
  detachInteractionListenerIfIdle();
}
const DraftType = DraftStore2.DraftType;
const ChannelTypes = Constants.ChannelTypes;
const re13 = /^(?:ui:(?:@[^:]+:)?)?suggest:/;
let set = new Set();
const map = new Map();
let set1 = new Set();
const map1 = new Map();
let c26 = false;
let result = size.fileFinishedImporting("modules/conjure/suggested_actions/conjureSuggestedActions.tsx");

export function checkBotSuggestedAction(arg0, messageKey, arg2) {
  let items;
  const value = map.get(arg0);
  if (null != value) {
    if (value.messageKey === messageKey) {
      const checkedIds = value.checkedIds;
      if (!checkedIds.has(arg2)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set1 = new Set(value.checkedIds);
        set1.add(arg2);
        const obj2 = { messageKey, checkedIds: set1, collapsedIds: value.collapsedIds };
        const result = obj.set(arg0, obj2);
      }
    }
    notifyStateListeners();
  }
  const obj3 = { messageKey, checkedIds: new Set(items), collapsedIds: new Set() };
  items = [arg2];
  set = map.set;
  new Set(items);
  new Set();
  const result1 = set(arg0, obj3);
}
export function finishCollapseBotSuggestedAction(arg0, messageKey, arg2) {
  const value = map.get(arg0);
  const obj = map;
  if (null != value) {
    if (value.messageKey === messageKey) {
      const checkedIds = value.checkedIds;
      if (checkedIds.has(arg2)) {
        const collapsedIds = value.collapsedIds;
        if (!collapsedIds.has(arg2)) {
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set(value.collapsedIds);
          set.add(arg2);
          const obj2 = { messageKey, checkedIds: value.checkedIds, collapsedIds: set };
          const result = obj.set(arg0, obj2);
          notifyStateListeners();
        }
      }
    }
  }
}
export { uncheckBotSuggestedAction };
export function clearBotSuggestedActionsState() {
  function clearQueuedSuggestedActions() {
    const values = map1.values();
    const iter = values[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.dispatchTimer) {
        let _clearTimeout = clearTimeout;
        let clearTimeoutResult = clearTimeout(tmp3.dispatchTimer);
      }
      continue;
    }
    map1.clear();
    detachInteractionListenerIfIdle();
  }
  const tmp = map.size > 0;
  map.clear();
  const tmp3 = clearQueuedSuggestedActions();
  if (tmp) {
    let tmp4 = notifyStateListeners;
    notifyStateListeners();
  }
}
export function isBotDMChannel(channel) {
  if (null != channel) {
    if (channel.type === ChannelTypes.DM) {
      if (!channel.isSystemDM()) {
        const user = UserStore.getUser(channel.getRecipientId());
        let bot;
        if (user != null) {
          bot = user.bot;
        }
        return true === bot;
      }
    }
  }
  return false;
}
export function useIsBotDMChannel(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ChannelStore, UserStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(closure_0);
    if (null != channel) {
      if (channel.type === ChannelTypes.DM) {
        if (!channel.isSystemDM()) {
          const user = UserStore.getUser(channel.getRecipientId());
          let bot;
          if (user != null) {
            bot = user.bot;
          }
          return true === bot;
        }
      }
    }
    return false;
  }, items1);
}
export { isSuggestedActionRow };
export { extractSuggestedActionButtons };
export function stripSuggestedActionRows(components) {
  let tmp = components;
  let flag = false;
  const items = [];
  const iter = components[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    if (isSuggestedActionRow(nextResult)) {
      flag = true;
    } else if (tmp3.type !== Server.ComponentType.CONTAINER) {
      let arr = items.push(tmp3);
    } else {
      let tmp10 = stripContainerSuggestedRows(tmp3);
      let tmp11 = tmp10;
      if (tmp10 !== tmp3) {
        flag = true;
      }
      if (null != tmp11) {
        let arr3 = items.push(tmp11);
      }
    }
    continue;
  }
  if (flag) {
    tmp = items;
  }
  return tmp;
}
export function formatSuggestedButtonLabel(button) {
  let str2;
  if (button.label != null) {
    str2 = str.trim();
  }
  if (str2 == null) {
    str2 = "";
  }
  let combined = str2;
  if (null != button.emoji) {
    combined = str2;
    if (null == button.emoji.id) {
      combined = str2;
      if (button.emoji.name.length > 0) {
        const _HermesInternal = HermesInternal;
        combined = "" + button.emoji.name + " " + str2;
      }
    }
  }
  return combined;
}
export function mapButtonStyleToManaVariant(style) {
  if (Server.ButtonStyle.PRIMARY === style) {
    return "primary";
  } else if (Server.ButtonStyle.SUCCESS === style) {
    return "active";
  } else if (Server.ButtonStyle.DESTRUCTIVE === style) {
    return "critical-primary";
  } else {
    return "secondary";
  }
}
export function useLatestBotSuggestedActions(channel, arg1) {
  _require = channel;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.suppressed;
  if (flag === undefined) {
    flag = false;
  }
  let syncExternalStore;
  let stateFromStores1;
  let combined;
  let onTap;
  let callback1;
  let obj2 = require("get initialized");
  let items = [UserStore];
  const items1 = [channel];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    if (channel.type === ChannelTypes.DM) {
      if (!channel.isSystemDM()) {
        const user = UserStore.getUser(obj.getRecipientId());
        let bot;
        if (user != null) {
          bot = user.bot;
        }
        let id = null;
        if (true === bot) {
          id = user.id;
        }
        return id;
      }
    }
    return null;
  }, items1);
  let obj3 = syncExternalStore;
  syncExternalStore = syncExternalStore.useSyncExternalStore(subscribeState, () => map.get(channel.id), () => {

  });
  const obj4 = require("get initialized");
  const items2 = [callback1, combined, stateFromStores1];
  const items3 = [flag, stateFromStores, channel.id];
  stateFromStores1 = obj4.useStateFromStores(items2, () => {
    const tmp = flag;
    if (!tmp) {
      if (null != stateFromStores) {
        if (null != ApplicationCommandStore.getActiveCommand(channel.id)) {
          return null;
        } else {
          const str = DraftStore.getDraft(channel.id, DraftType.ChannelMessage);
          if (str.trim().length > 0) {
            return null;
          } else {
            const messages = MessageStore.getMessages(tmp10.id);
            if (messages.hasMoreAfter) {
              return null;
            } else {
              const lastResult = messages.last();
              let tmp6 = null;
              if (null != lastResult) {
                const author = lastResult.author;
                let id;
                if (author != null) {
                  id = author.id;
                }
                tmp6 = null;
                if (id === tmp2) {
                  let tmp8 = null;
                  if (lastResult.components.length > 0) {
                    tmp8 = lastResult;
                  }
                  tmp6 = tmp8;
                }
              }
              return tmp6;
            }
          }
        }
      }
    }
    return null;
  }, items3);
  const items4 = [TypingStore];
  const items5 = [channel.id, stateFromStores];
  const obj5 = require("get initialized");
  const stateFromStores2 = obj5.useStateFromStores(items4, () => {
    const isTypingResult = null != stateFromStores && TypingStore.isTyping(channel.id, tmp);
    return isTypingResult;
  }, items5);
  const items6 = [stateFromStores2];
  const items7 = [stateFromStores1];
  const obj6 = require("get initialized");
  const stateFromStores3 = obj6.useStateFromStores(items6, () => {
    if (null == stateFromStores1) {
      return null;
    } else {
      const interaction = InteractionStore.getInteraction(tmp);
      let state;
      if (interaction != null) {
        state = interaction.state;
      }
      let tmp7 = null;
      if (state === interactions_InteractionTypes.InteractionState.FAILED) {
        let componentId = null;
        if ("componentId" in interaction.data) {
          componentId = interaction.data.componentId;
        }
        tmp7 = componentId;
      }
      return tmp7;
    }
  }, items7);
  combined = null;
  if (null != stateFromStores1) {
    const editedTimestamp = stateFromStores1.editedTimestamp;
    let str;
    let id = stateFromStores1.id;
    if (editedTimestamp != null) {
      str = editedTimestamp.valueOf();
    }
    if (str == null) {
      str = "";
    }
    let tmp7 = globalThis;
    const _HermesInternal = HermesInternal;
    combined = "" + id + ":" + str;
  }
  const items8 = [channel.id];
  const effect = obj3.useEffect(() => {
    let id;
    return () => {
      set.delete(id.id);
    };
  }, items8);
  const items9 = [channel.id, combined, stateFromStores3];
  const effect1 = obj3.useEffect(function() {
    const tmp2 = null != combined && null != stateFromStores3;
    if (tmp2) {
      const id = channel.id;
      const value = map.get(id);
      const obj = map;
      if (null != value) {
        if (value.messageKey === combined) {
          const checkedIds = value.checkedIds;
          if (checkedIds.has(stateFromStores3)) {
            const _Set = Set;
            const self = this;
            const self2 = this;
            set = new Set(value.checkedIds);
            const _Set2 = Set;
            const self3 = this;
            const self4 = this;
            set1 = new Set(value.collapsedIds);
            set.delete(stateFromStores3);
            set1.delete(stateFromStores3);
            const obj2 = { messageKey: combined, checkedIds: set, collapsedIds: set1 };
            const result = obj.set(id, obj2);
            notifyStateListeners();
          } else {
            const collapsedIds = value.collapsedIds;
          }
        }
      }
    }
  }, items9);
  const items10 = [channel.id, combined];
  onTap = obj3.useCallback(function(arg0) {
    if (null != combined) {
      const id = channel.id;
      const value = map.get(id);
      if (null != value) {
        if (value.messageKey === combined) {
          const checkedIds = value.checkedIds;
          if (!checkedIds.has(arg0)) {
            const _Set3 = Set;
            const self5 = this;
            const self6 = this;
            set1 = new Set(value.checkedIds);
            set1.add(arg0);
            const obj2 = { messageKey: combined, checkedIds: set1, collapsedIds: value.collapsedIds };
            const result = obj4.set(id, obj2);
          }
        }
        notifyStateListeners();
      }
      const _Set = Set;
      const items = [arg0];
      const self = this;
      const self2 = this;
      const obj = { messageKey: combined, checkedIds: set2, collapsedIds: set3 };
      set = map.set;
      const _Set2 = Set;
      const self3 = this;
      const self4 = this;
      set2 = new Set(items);
      set3 = new Set();
      const result1 = set(id, obj);
    }
  }, items10);
  const items11 = [channel.id, combined];
  callback1 = obj3.useCallback(function(arg0) {
    if (null != combined) {
      const id = channel.id;
      const value = map.get(id);
      const obj3 = map;
      if (null != value) {
        if (value.messageKey === combined) {
          const checkedIds = value.checkedIds;
          if (checkedIds.has(arg0)) {
            const collapsedIds = value.collapsedIds;
            if (!collapsedIds.has(arg0)) {
              const _Set = Set;
              const self = this;
              const self2 = this;
              set = new Set(value.collapsedIds);
              set.add(arg0);
              const obj = { messageKey: combined, checkedIds: value.checkedIds, collapsedIds: set };
              const result = obj3.set(id, obj);
              notifyStateListeners();
            }
          }
        }
      }
    }
  }, items11);
  const items12 = [stateFromStores1, combined, syncExternalStore, stateFromStores2, onTap, callback1];
  return obj3.useMemo(() => {
    if (null != stateFromStores1) {
      if (null != combined) {
        const arr2 = extractSuggestedActionButtons(stateFromStores1.components);
        if (0 === arr2.length) {
          return null;
        } else {
          let messageKey;
          if (syncExternalStore != null) {
            messageKey = tmp12.messageKey;
          }
          const tmp3 = messageKey === combined ? syncExternalStore.checkedIds : set;
          let messageKey1;
          if (syncExternalStore != null) {
            messageKey1 = tmp12.messageKey;
          }
          const tmp5 = messageKey1 === combined ? syncExternalStore.collapsedIds : set;
          let closure_0 = tmp5;
          const tmp6 = stateFromStores2;
          if (tmp6) {
            if (0 === tmp3.size) {
              return null;
            }
          }
          let found = arr2;
          if (tmp5.size > 0) {
            found = arr2.filter((id) => !set.has(id.id));
          }
          let tmp7 = null;
          if (0 !== found.length) {
            tmp7 = { message: stateFromStores1, buttons: found, checkedIds: tmp3, onTap, onCollapseComplete: callback1 };
            const obj = { message: stateFromStores1, buttons: found, checkedIds: tmp3, onTap, onCollapseComplete: callback1 };
          }
          return tmp7;
        }
      }
    }
    return null;
  }, items12);
}
export function queueSuggestedActionExecution(message, fn) {
  let id;
  let items;
  let obj2;
  const tmp = c26;
  if (!tmp) {
    InteractionStore.addChangeListener(flushQueuedSuggestedActions);
    c26 = true;
  }
  const value = map1.get(message.id);
  const interaction = InteractionStore.getInteraction(message);
  let tmp7 = null != interaction;
  if (tmp7) {
    tmp7 = interaction.state !== obj2(id[12]).InteractionState.FAILED;
  }
  if (!tmp7) {
    let dispatching;
    if (value != null) {
      dispatching = value.dispatching;
    }
    if (true !== dispatching) {
      let tmp11 = value;
      if (value == null) {
        obj2 = { message, queue: [], dispatching: false, dispatchTimer: null };
        tmp11 = obj2;
      }
      tmp11.message = message;
      const result = obj.set(message.id, tmp11);
      obj2 = tmp11;
      id = message.id;
      tmp11.dispatching = true;
      if (null != tmp11.dispatchTimer) {
        const _clearTimeout = clearTimeout;
        clearTimeout(tmp11.dispatchTimer);
      }
      const _setTimeout = setTimeout;
      tmp11.dispatchTimer = setTimeout(() => {
        obj2.dispatchTimer = null;
        if (obj2.dispatching) {
          obj2.dispatching = false;
          if (0 === obj2.queue.length) {
            map1.delete(id);
            const tmp7 = 0 === map1.size && c26;
            if (tmp7) {
              InteractionStore.removeChangeListener(flushQueuedSuggestedActions);
              c26 = false;
            }
          } else {
            flushQueuedSuggestedActions();
          }
        }
      }, 0);
      fn();
    }
  }
  if (null != value) {
    value.message = message;
    const queue = value.queue;
    queue.push(fn);
  } else {
    const obj3 = { message, queue: items, dispatching: false, dispatchTimer: null };
    items = [fn];
    const result1 = obj.set(message.id, obj3);
  }
}
