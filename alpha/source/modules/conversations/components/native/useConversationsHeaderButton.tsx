// Module ID: 15119
// Function ID: 15120
// Name: useConversationsHeaderButton
// Dependencies: [5, 19, 12485, 5971, 12418, 1092, 12504, 12484, 504, 15120, 12487, 12489, 1114, 2]
// Exports: useConversationsHeaderButton

// Module 15119 (useConversationsHeaderButton)
import intl2 from "intl" /* 1114 */;
import ConversationsActionCreators from "ConversationsActionCreators" /* 12484 */;
import PaperIcon from "PaperIcon" /* 15120 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ChannelConversationsStore from "ChannelConversationsStore" /* 12485 */;
import ConversationConstants from "ConversationConstants" /* 5971 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
({ CONVERSATION_HAS_MORE_EXPIRATION_MS: hasOwnProperty, MOBILE_FETCH_LIMIT: metroRequire, MOBILE_PREVIEW_MESSAGE_COUNT: metroImportDefault } = ConversationConstants);
let result = size.fileFinishedImporting("modules/conversations/components/native/useConversationsHeaderButton.tsx");

export function useConversationsHeaderButton(channel) {
  let callback;
  let isTopicalNavEnabled;
  let stateFromStores;
  _require = channel;
  let tmp = _require;
  const tmp2 = isTopicalNavEnabled;
  let obj = require("ConversationExperiments");
  isTopicalNavEnabled = obj.useIsTopicalNavEnabled(channel.guild_id, "channel_header") && channel.type === tmp(tmp2[5]).ChannelTypes.GUILD_TEXT;
  const items = [channel.id];
  const tmpResult = tmp(tmp2[6]);
  const conversationBackoffRef = tmpResult.useConversationBackoffRef(items);
  let obj3 = callback;
  function fetchPage() {
    return closure_0(...arguments);
  }
  const useCallback = callback.useCallback;
  _require = conversationBackoffRef(function*(arg0, value) {
    let obj2;
    let obj7;
    let tmp28;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let current;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_1 = tmp;
            current = undefined;
            const tmp32 = closure_1;
            if (tmp32) {
              current = ref.current;
              ref = 1;
              const obj6 = { channelId: null, guildId: null, direction: "before", anchor: null, limit, isJump: true, throwOnError: true, hydrateMessages: obj7 };
              ({ id: obj3.channelId, guild_id: obj3.guildId } = tmp28);
              obj7 = { limit: limit2 };
              c3 = 2;
              c4 = 1;
              const obj12 = { value: obj2.fetchChannelConversations(obj6), done: false };
              obj2 = tmp28(fetchPage[7]);
              return obj12;
            }
          }
        } else if (1 === tmp4) {
          ref = 0;
          if (ref.current !== current) {
            c4 = 3;
            return { value: "JSON", done: null };
          } else {
            current.fail(closure_129_1);
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          ref = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else if (ref.current !== current) {
          ref = 0;
          c4 = 3;
          return { value: "JSON", done: null };
        } else {
          current.succeed();
          ref = 0;
        }
        c4 = 3;
        return { value: "JSON", done: null };
      } catch (tmp27) {
        tmp28 = ref;
        if (0 === ref) {
          c4 = 3;
          throw tmp27;
        } else {
          c3 = 1;
        }
      }
    }
  });
  const items1 = [, , , ];
  ({ id: arr2[0], guild_id: arr2[1] } = channel);
  items1[2] = isTopicalNavEnabled;
  items1[3] = conversationBackoffRef;
  callback = useCallback(fetchPage, items1);
  const items2 = [stateFromStores];
  const items3 = [, , , , ];
  const tmpResult4 = tmp(tmp2[8]);
  items3[0] = tmpResult4.useStateFromStores(items2, () => stateFromStores.getCacheVersion());
  ({ id: arr4[1], guild_id: arr4[2] } = channel);
  items3[3] = isTopicalNavEnabled;
  items3[4] = callback;
  const effect = callback.useEffect(() => {
    let hasChannelDataResult = !isTopicalNavEnabled;
    if (isTopicalNavEnabled) {
      hasChannelDataResult = ChannelConversationsStore.hasChannelData(channel.id);
    }
    if (!hasChannelDataResult) {
      hasChannelDataResult = ChannelConversationsStore.isPendingFetch(channel.id);
    }
    if (!hasChannelDataResult) {
      callback();
    }
  }, items3);
  const items4 = [stateFromStores];
  const items5 = [channel.id];
  const tmpResult5 = tmp(tmp2[8]);
  stateFromStores = tmpResult5.useStateFromStores(items4, () => ChannelConversationsStore.getEdgeMarker(channel.id, "after"), items5);
  const items6 = [stateFromStores, isTopicalNavEnabled, callback];
  const effect1 = callback.useEffect(() => {
    const tmp = isTopicalNavEnabled;
    if (tmp) {
      if (null != stateFromStores) {
        const _Date = Date;
        const sum = tmp2 + hasOwnProperty;
        const diff = sum - Date.now();
        if (diff > 0) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(callback, diff);
          return () => clearTimeout(closure_0);
        } else {
          callback();
        }
      }
    }
  }, items6);
  const items7 = [stateFromStores];
  const items8 = [channel.id];
  const tmpResult6 = tmp(tmp2[8]);
  const stateFromStores1 = tmpResult6.useStateFromStores(items7, () => {
    const conversationIds = ChannelConversationsStore.getConversationIds(channel.id);
    let num;
    if (conversationIds != null) {
      num = conversationIds.length;
    }
    if (num == null) {
      num = 0;
    }
    return num;
  }, items8);
  if (isTopicalNavEnabled) {
    let num = 0;
    isTopicalNavEnabled = stateFromStores1 > 0;
  }
  let ref = obj3.useRef(null);
  const items9 = [isTopicalNavEnabled, stateFromStores1, channel.id];
  const effect2 = obj3.useEffect(() => {
    const tmp = isTopicalNavEnabled && ref.current !== channel.id;
    if (tmp) {
      ref.current = channel.id;
      const obj = ConversationsActionCreators;
      const result = obj.trackTopicalNavigationEntrypointImpression(channel.id, stateFromStores1);
    }
  }, items9);
  const items10 = [isTopicalNavEnabled, conversationBackoffRef, , ];
  ({ id: arr11[2], guild_id: arr11[3] } = channel);
  return obj3.useMemo(() => {
    let intl;
    let tmp = null;
    if (isTopicalNavEnabled) {
      let obj = {
        source: null,
        IconComponent: PaperIcon.PaperIcon,
        onPress() {
            const current = ref.current;
            current.cancel();
            const ConversationsAnalytics = closure_0(isTopicalNavEnabled[10]).ConversationsAnalytics;
            const obj = { channelId: closure_1_0.id, conversationIds: [], isFocusMode: false };
            const result = ConversationsAnalytics.trackTopicsUnitImpression(obj);
            const obj2 = closure_0(isTopicalNavEnabled[11]);
            const obj3 = { channelId: closure_1_0.id, guildId: closure_1_0.guild_id };
            const result1 = obj2.openConversationNavigator(obj3);
          },
        accessibilityLabel: intl.string(intl2.t.u54FxB)
      };
      intl = intl2.intl;
      tmp = obj;
    }
    return tmp;
  }, items10);
}
