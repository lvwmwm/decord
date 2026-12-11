// Module ID: 11973
// Function ID: 11974
// Name: ConversationsActionCreators
// Dependencies: [5, 11974, 8434, 11893, 11975, 5807, 1071, 11976, 572, 1287, 6063, 11977, 8020, 8027, 2]
// Exports: clearConversationSelection, fetchChannelConversations, requestConversationFocus, setConversationFeedbackRating, setSelectedConversation, toggleConversationHighlighting, trackTopicalNavigationEntrypointImpression

// Module 11973 (ConversationsActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import ConversationConstants from "ConversationConstants" /* 5807 */;
import QualtricsActionCreatorsDefault from "QualtricsActionCreators" /* 8020 */;
import ConversationsAnalytics2 from "ConversationsAnalytics" /* 11977 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelConversationsStore from "ChannelConversationsStore" /* 11974 */;
import ConversationStore from "ConversationStore" /* 8434 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11893 */;
import TopicalNavigationSurveyStore from "TopicalNavigationSurveyStore" /* 11975 */;
import size from "module_2" /* 2 */;

let _false, _undefined, body, c4, closure_5, closure_6, dependencyMap, guildId, importDefault, isJump, requestKey;

let tmp;
const SurveyActionTypes = tmp(8027);
let obj = function _fetchChannelConversations() {
  obj = _asyncToGenerator(async (channelId) => {
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    const iter = (async function(arg0, value) {
      let c0;
      let c1;
      let c2;
      let c3;
      let c5;
      let limit2;
      let sum;
      let throwOnError;
      if (requestId === 2) {
        requestId = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let hydrateMessages;
          let obj7;
          let conversations;
          requestId = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              requestId = 3;
              throw value;
            } else if (arg0 === 2) {
              requestId = 3;
              return { value, done: true };
            } else {
              closure_6 = tmp;
              closure_5 = tmp4;
              channelId = undefined;
              guildId = undefined;
              _false = undefined;
              _undefined = undefined;
              limit2 = undefined;
              c5 = undefined;
              throwOnError = undefined;
              hydrateMessages = undefined;
              ({ channelId: c0, guildId: c1, direction: c2, anchor: c3, limit: limit2 } = closure_0);
              if (limit2 === undefined) {
                limit2 = FETCH_LIMIT;
              }
              ({ isJump: c5, throwOnError } = closure_0);
              if (throwOnError === undefined) {
                throwOnError = false;
              }
              hydrateMessages = tmp113.hydrateMessages;
              requestKey = undefined;
              obj7 = undefined;
              body = undefined;
              conversations = undefined;
              c8 = 1;
              requestId = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c8) {
              if (arg0 === 1) {
                requestId = 3;
                throw value;
              } else if (arg0 === 2) {
                requestId = 3;
                return { value, done: true };
              } else {
                const obj13 = closure_134_0(closure_134_2[7]);
                if (obj13.isTopicalNavEnabled(guildId, "fetch_channel_conversations")) {
                  let limit1;
                  const tmp42 = c5;
                  if (hydrateMessages != null) {
                    limit1 = hydrateMessages.limit;
                  }
                  guildId = limit1;
                  if (limit1 == null) {
                    guildId = null;
                  }
                  const _HermesInternal = HermesInternal;
                  requestKey = "" + tmp39 + ":" + tmp40 + ":" + tmp41 + ":" + true === tmp42 + ":" + guildId + ":" + null != hydrateMessages;
                  if (!closure_134_4.isListFetchPending(channelId, requestKey)) {
                    sum = sum + 1;
                    requestId = sum;
                    const obj6 = { type: "CHANNEL_CONVERSATIONS_FETCH_START", guildId, requestId, channelId, direction: _false, requestKey, isJump: _false };
                    _false = c5;
                    const dispatch2 = closure_134_1(closure_134_2[8]).dispatch;
                    closure_134_1(closure_134_2[8]);
                    if (c5 == null) {
                      _false = false;
                    }
                    dispatch2(obj6);
                    obj7 = { limit: limit2 };
                    if (null != _undefined) {
                      if ("before" === _false) {
                        obj7.before = _undefined;
                      } else if ("after" === _false) {
                        obj7.after = _undefined;
                      } else {
                        obj7.around = _undefined;
                      }
                    }
                    if (null != hydrateMessages) {
                      obj7.include_messages = true;
                      const limit = hydrateMessages.limit;
                      _undefined = limit;
                      const tmp85 = obj7;
                      if (limit == null) {
                        _undefined = undefined;
                      }
                      tmp85.message_limit = _undefined;
                    }
                    c7 = 1;
                    const HTTP = closure_134_0(closure_134_2[9]).HTTP;
                    const request = { url: closure_134_9.CHANNEL_CONVERSATIONS(channelId), query: obj7, oldFormErrors: true, rejectWithError: true };
                    const get = HTTP.get;
                    c8 = 3;
                    requestId = 1;
                    const obj8 = { value: get(request), done: false };
                    return obj8;
                  }
                }
              }
            } else if (2 === c8) {
              c7 = 0;
              if (closure_134_4.isListFetchPending(channelId, requestKey, requestId)) {
                const obj9 = { type: "CHANNEL_CONVERSATIONS_FETCH_FAILURE", requestId, channelId, requestKey };
                const obj4 = closure_134_1(closure_134_2[8]);
                obj4.dispatch(obj9);
                const tmp35 = throwOnError;
                if (tmp35) {
                  const _Error = Error;
                  const self = this;
                  const self2 = this;
                  const error = new Error("Failed to fetch conversations");
                  throw error;
                }
              } else {
                requestId = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else if (arg0 === 1) {
              requestId = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              requestId = 3;
              return { value, done: true };
            } else {
              body = value;
              if (closure_134_4.isListFetchPending(channelId, requestKey, requestId)) {
                conversations = body.body.conversations;
                obj = { type: "CHANNEL_CONVERSATIONS_FETCH_SUCCESS", requestId, channelId, rawConversations: conversations, direction: _false, requestKey, anchor: _undefined, isJump, fullyHydrated: false };
                isJump = c5;
                const dispatch = closure_134_1(closure_134_2[8]).dispatch;
                closure_134_1(closure_134_2[8]);
                if (c5 == null) {
                  isJump = false;
                }
                dispatch(obj);
                c7 = 0;
                requestId = 3;
                return { value: conversations, done: true };
              } else {
                c7 = 0;
                requestId = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            }
            requestId = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp95) {
          if (0 === c7) {
            requestId = 3;
            throw tmp95;
          } else {
            c8 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
function fetchConversation(c0, c1) {
  let c2;
  let resolved;
  obj = DispatcherDefault;
  const obj2 = { type: "CONVERSATION_PREVIEW_OPEN", conversationId: c1 };
  obj.dispatch(obj2);
  let closure_0 = c0;
  importDefault = c1;
  dependencyMap = undefined;
  const obj3 = ConversationStore;
  if (null != ConversationStore.getConversation(c1)) {
    resolved = Promise.resolve();
  } else {
    const value = map.get(c1);
    const obj7 = map;
    if (null != value) {
      if (obj3.getRecordRequestId(c1) === value.requestId) {
        resolved = value.promise;
      }
    }
    const sum = c10 + 1;
    c10 = sum;
    dependencyMap = sum;
    const obj4 = { type: "CONVERSATION_FETCH_START", channelId: c0, conversationId: c1, requestId: sum };
    const tmpResult = DispatcherDefault;
    tmpResult.dispatch(obj4);
    resolved = (async (arg0, value) => {
      let closure_0;
      let closure_1;
      let closure_2;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              channelId = undefined;
              c3 = 2;
              const HTTP = channelId(sum[9]).HTTP;
              const obj4 = { url: Endpoints.CHANNEL_CONVERSATION(channelId, tmp), oldFormErrors: true, rejectWithError: true };
              const get = HTTP.get;
              c4 = 3;
              c5 = 1;
              const obj5 = { value: get(obj4), done: false };
              return obj5;
            }
          } else if (1 === c4) {
            c3 = 0;
            value = map.get(closure_129_1);
            let requestId;
            const tmp58 = sum;
            if (value != null) {
              requestId = value.requestId;
            }
            if (requestId === closure_129_2) {
              map.delete(closure_129_1);
            }
            throw tmp58;
          } else {
            if (2 === c4) {
              c3 = 1;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value5 = map.get(closure_129_1);
                let requestId1;
                if (value5 != null) {
                  requestId1 = value5.requestId;
                }
                if (requestId1 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj6 = { type: "CONVERSATION_FETCH_FAILURE", conversationId: closure_129_1, requestId: closure_129_2 };
                const obj8 = tmp(sum[8]);
                obj8.dispatch(obj6);
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const value6 = map.get(closure_129_1);
              let requestId2;
              if (value6 != null) {
                requestId2 = value6.requestId;
              }
              if (requestId2 === closure_129_2) {
                map.delete(closure_129_1);
              }
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              channelId = value;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value7 = map.get(closure_129_1);
                let requestId3;
                if (value7 != null) {
                  requestId3 = value7.requestId;
                }
                if (requestId3 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj9 = { type: "CONVERSATION_FETCH_SUCCESS", channelId: closure_129_0, rawConversation: channelId.body, requestId: closure_129_2 };
                obj = tmp(sum[8]);
                obj.dispatch(obj9);
                c3 = 1;
              }
            }
            c3 = 0;
            const value8 = map.get(closure_129_1);
            let requestId4;
            if (value8 != null) {
              requestId4 = value8.requestId;
            }
            if (requestId4 === closure_129_2) {
              map.delete(closure_129_1);
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp74) {
          sum = tmp74;
          if (0 === c3) {
            c5 = 3;
            throw tmp74;
          } else if (1 === tmp76) {
            c4 = 1;
          } else {
            c4 = 2;
          }
        }
      }
    })();
    const obj5 = { requestId: sum, promise: resolved };
    const result = obj7.set(c1, obj5);
  }
  return resolved;
}
function loadConversation(channelId, conversationId) {
  importDefault = conversationId;
  obj = ConversationStore;
  if (null != ConversationStore.getConversation(conversationId)) {
    return Promise.resolve();
  } else {
    let obj5 = map;
    let value = map.get(conversationId);
    if (null != value) {
      if (obj.getRecordRequestId(conversationId) === value.requestId) {
        return value.promise;
      }
    }
    const tmp = c10;
    let sum = c10 + 1;
    c10 = sum;
    dependencyMap = sum;
    const tmp3 = importDefault;
    const tmp4 = dependencyMap;
    let obj2 = DispatcherDefault;
    let obj3 = { type: "CONVERSATION_FETCH_START", channelId, conversationId, requestId: sum };
    obj2.dispatch(obj3);
    const tmp7 = (async (arg0, value) => {
      let closure_0;
      let closure_1;
      let closure_2;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              channelId = undefined;
              c3 = 2;
              const HTTP = channelId(sum[9]).HTTP;
              const obj4 = { url: Endpoints.CHANNEL_CONVERSATION(channelId, tmp), oldFormErrors: true, rejectWithError: true };
              const get = HTTP.get;
              c4 = 3;
              c5 = 1;
              const obj5 = { value: get(obj4), done: false };
              return obj5;
            }
          } else if (1 === c4) {
            c3 = 0;
            value = map.get(closure_129_1);
            let requestId;
            const tmp58 = sum;
            if (value != null) {
              requestId = value.requestId;
            }
            if (requestId === closure_129_2) {
              map.delete(closure_129_1);
            }
            throw tmp58;
          } else {
            if (2 === c4) {
              c3 = 1;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value5 = map.get(closure_129_1);
                let requestId1;
                if (value5 != null) {
                  requestId1 = value5.requestId;
                }
                if (requestId1 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj6 = { type: "CONVERSATION_FETCH_FAILURE", conversationId: closure_129_1, requestId: closure_129_2 };
                const obj8 = tmp(sum[8]);
                obj8.dispatch(obj6);
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const value6 = map.get(closure_129_1);
              let requestId2;
              if (value6 != null) {
                requestId2 = value6.requestId;
              }
              if (requestId2 === closure_129_2) {
                map.delete(closure_129_1);
              }
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              channelId = value;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value7 = map.get(closure_129_1);
                let requestId3;
                if (value7 != null) {
                  requestId3 = value7.requestId;
                }
                if (requestId3 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj9 = { type: "CONVERSATION_FETCH_SUCCESS", channelId: closure_129_0, rawConversation: channelId.body, requestId: closure_129_2 };
                obj = tmp(sum[8]);
                obj.dispatch(obj9);
                c3 = 1;
              }
            }
            c3 = 0;
            const value8 = map.get(closure_129_1);
            let requestId4;
            if (value8 != null) {
              requestId4 = value8.requestId;
            }
            if (requestId4 === closure_129_2) {
              map.delete(closure_129_1);
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp74) {
          sum = tmp74;
          if (0 === c3) {
            c5 = 3;
            throw tmp74;
          } else if (1 === tmp76) {
            c4 = 1;
          } else {
            c4 = 2;
          }
        }
      }
    })();
    let obj4 = { requestId: sum, promise: tmp7 };
    const result = obj5.set(conversationId, obj4);
    return tmp7;
  }
}
obj = function _hydrateSelectedConversation() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let tmp21;
            let closure_4 = tmp2;
            let closure_3 = tmp;
            if ("preview" === closure_2) {
              tmp21 = fetchConversation(tmp17, tmp18);
            } else {
              tmp21 = loadConversation(tmp17, tmp18);
            }
            c5 = 1;
            c6 = 1;
            const obj4 = { value: tmp21, done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          if (closure_132_6.getSelectedConversationId(closure_0) === closure_1) {
            closure_132_16(closure_0, closure_1, {});
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp23) {
        c6 = 3;
        throw tmp23;
      }
    }
  });
  return obj(...arguments);
};
function fetchConversationMessages() {
  return obj(...arguments);
}
obj = function _fetchConversationMessages() {
  obj = _asyncToGenerator(async (channelId, conversationId, arg2) => {
    let closure_4;
    let previewLimit = arg2;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value, arg2) => {
      let includeMessageReferences;
      let includeReactions;
      let obj7;
      let tmp30;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let tmp;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              let closure_3 = tmp4;
              previewLimit = undefined;
              requestId = undefined;
              tmp = undefined;
              previewLimit = previewLimit.previewLimit;
              let tmp31 = null == previewLimit;
              previewLimit = tmp31;
              ({ includeMessageReferences, includeReactions } = previewLimit);
              if (null != ConversationStore.getConversation(conversationId)) {
                let isFullyHydratedResult;
                if (tmp31) {
                  isFullyHydratedResult = obj13.isFullyHydrated(tmp56);
                } else {
                  isFullyHydratedResult = null != obj13.getHydratedMessages(tmp56);
                }
                if (!isFullyHydratedResult) {
                  if (!ConversationStore.isConversationFetchPending(conversationId, tmp31)) {
                    sum = sum + 1;
                    requestId = sum;
                    const obj6 = { type: "CONVERSATION_MESSAGES_FETCH_START", requestId: sum, channelId, conversationId, full: tmp31 };
                    const obj4 = DispatcherDefault;
                    obj4.dispatch(obj6);
                    c5 = 1;
                    const HTTP = HTTPUtils.HTTP;
                    const request = { url: Endpoints.CHANNEL_CONVERSATION_MESSAGES(channelId, conversationId), query: obj7, oldFormErrors: true, rejectWithError: true };
                    const get = HTTP.get;
                    obj7 = { limit: previewLimit, include_message_references: tmp30, include_reactions: tmp31 };
                    tmp30 = tmp31 || includeMessageReferences;
                    if (!tmp31) {
                      tmp31 = includeReactions;
                    }
                    c6 = 2;
                    c7 = 1;
                    const obj8 = { value: get(request), done: false };
                    return obj8;
                  }
                }
              }
            }
          } else if (1 === c6) {
            c5 = 0;
            if (closure_132_5.getHydrationRequestId(conversationId, previewLimit) !== requestId) {
              c7 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              const obj9 = { type: "CONVERSATION_MESSAGES_FETCH_FAILURE", requestId, channelId, conversationId, full: previewLimit };
              const obj2 = closure_132_1(closure_132_2[8]);
              obj2.dispatch(obj9);
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          } else {
            tmp = value;
            if (closure_132_5.getHydrationRequestId(conversationId, previewLimit) !== requestId) {
              c5 = 0;
              c7 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              const obj10 = { type: "CONVERSATION_MESSAGES_FETCH_SUCCESS", requestId, channelId, conversationId, messages: tmp.body.messages, messageReferences: tmp.body.reference_messages, fullyHydrated: previewLimit };
              const obj11 = closure_132_1(closure_132_2[8]);
              obj11.dispatch(obj10);
              c5 = 0;
            }
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp32) {
          if (0 === c5) {
            c7 = 3;
            throw tmp32;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const FETCH_LIMIT = ConversationConstants.FETCH_LIMIT;
const Endpoints = Constants.Endpoints;
let c10 = 0;
const map = new Map();
let result = size.fileFinishedImporting("modules/conversations/ConversationsActionCreators.tsx");

export function fetchChannelConversations() {
  return obj(...arguments);
}
export { fetchConversation };
export function toggleConversationHighlighting() {
  obj = DispatcherDefault;
  obj.dispatch({ type: "CONVERSATIONS_TOGGLE_HIGHLIGHTING" });
}
export function setSelectedConversation(channelId, id, shouldJump) {
  function hydrateSelectedConversation() {
    return obj(...arguments);
  }
  let flag = shouldJump.shouldJump;
  const cacheType = shouldJump.cacheType;
  if (flag === undefined) {
    flag = true;
  }
  if (null != id) {
    obj = { type: "SET_SELECTED_CONVERSATION", channelId, conversationId: id };
    const obj3 = DispatcherDefault;
    obj3.dispatch(obj);
    hydrateSelectedConversation(channelId, id, cacheType);
    const tmp6 = importDefault;
    if (flag) {
      const conversation = ConversationStore.getConversation(id);
      let startMessageId;
      if (conversation != null) {
        startMessageId = conversation.startMessageId;
      }
      if (null != startMessageId) {
        const obj2 = { channelId, messageId: startMessageId, flash: false };
        const tmp6Result = tmp6(6063);
        tmp6Result.jumpToMessage(obj2);
      }
    }
  }
}
export function clearConversationSelection(channelId, conversationId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CLEAR_CONVERSATION_SELECTION", channelId, conversationId };
  obj.dispatch(obj2);
}
export function requestConversationFocus(messageId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONVERSATION_FOCUS_REQUEST", messageId };
  obj.dispatch(obj2);
}
export function setConversationFeedbackRating(channelId, conversationId, down) {
  obj = DispatcherDefault;
  const obj2 = { type: "SET_CONVERSATION_FEEDBACK_RATING", channelId, conversationId, rating: down };
  obj.dispatch(obj2);
}
export { fetchConversationMessages };
export function trackTopicalNavigationEntrypointImpression(id, stateFromStores1) {
  const ConversationsAnalytics = ConversationsAnalytics2.ConversationsAnalytics;
  obj = { channelId: id, conversationCount: stateFromStores1 };
  const result = ConversationsAnalytics.trackEntrypointImpression(obj);
  if (TopicalNavigationSurveyStore.shouldTriggerOnNextExposure()) {
    const obj2 = QualtricsActionCreatorsDefault;
    obj2.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.TOPICAL_NAVIGATION_MULTIPLE_IMPRESSIONS);
  }
  const obj3 = DispatcherDefault;
  obj3.dispatch({ type: "TOPICAL_NAVIGATION_ENTRYPOINT_IMPRESSION" });
}
