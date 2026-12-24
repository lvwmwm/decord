// Module ID: 12564
// Function ID: 12565
// Name: LongPressMessageActionSheetUtils
// Dependencies: [5, 19, 12276, 5341, 12277, 8617, 1392, 11208, 1071, 5256, 6728, 21, 5834, 12555, 5598, 11, 12565, 11501, 7861, 1259, 6228, 5832, 1114, 12566, 12569, 12570, 5407, 6730, 12572, 8448, 5543, 1100, 6337, 7868, 6115, 6013, 8193, 11351, 6018, 1384, 9209, 9111, 9208, 8156, 8159, 8847, 12573, 2128, 1383, 5908, 11509, 8494, 3201, 11507, 5965, 5977, 12578, 5785, 11966, 12579, 1109, 9219, 2126, 12045, 12054, 12052, 12580, 12593, 2]
// Exports: getContextBarCancelReason, handleCopyId, handleCreateThread, longPressMessageOptionHandler

// Module 12564 (LongPressMessageActionSheetUtils)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import Fragment from "Fragment" /* 21 */;
import router_utils from "router_utils" /* 1100 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1109 */;
import intl79 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import MessageRecord from "MessageRecord" /* 5341 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ChannelUtils from "ChannelUtils" /* 6013 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6228 */;
import ExplicitMediaRedactionConstants from "ExplicitMediaRedactionConstants" /* 6728 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import ClipboardUtils from "ClipboardUtils" /* 7868 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8193 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8448 */;
import copyImageToClipboard from "copyImageToClipboard" /* 9208 */;
import ForumComposerModalActionCreators from "ForumComposerModalActionCreators" /* 11501 */;
import SavedMessageHelpers from "SavedMessageHelpers" /* 12045 */;
import SavedMessageSources from "SavedMessageSources" /* 12054 */;
import showLongPressMessageActionSheet from "showLongPressMessageActionSheet" /* 12555 */;
import PendingReplyActionCreators from "PendingReplyActionCreators" /* 12565 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import PendingReplyStore from "PendingReplyStore" /* 12276 */;
import EditMessageStore from "EditMessageStore" /* 12277 */;
import UploadStore from "UploadStore" /* 8617 */;
import UserStore from "UserStore" /* 1392 */;
import SendMessageOptionsStore from "SendMessageOptionsStore" /* 11208 */;
import Constants from "Constants" /* 1071 */;
import size_mod from "module_2" /* 2 */;

let c7, recipientIds;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let map1;
let tmp;
let unpackModuleId;
const ActionSheetActionCreatorsDefault = tmp(5834);
function confirmCopy(arg0, fn, fn2) {
  if (null != fn2) {
    const promise = fn2(arg0, "assertive");
    return promise.then(() => {
      obj = id(dependencyMap[12]);
      return obj.hideActionSheet(channel(dependencyMap[13]).ACTION_SHEET_KEY);
    });
  } else {
    fn();
  }
}
function handleEdit(id, isForumPost, current, source) {
  let items;
  let obj8;
  let str3;
  let tmp16;
  let flag = arg4;
  if (arg4 === undefined) {
    flag = false;
  }
  if (isForumPost.isForumPost()) {
    id = isForumPost.id;
    obj = SnowflakeUtilsDefault;
    if (id === obj.castMessageIdAsChannelId(id.id)) {
      if (null != isForumPost.parent_id) {
        const obj6 = PendingReplyActionCreators;
        obj6.deletePendingReply(isForumPost.id);
        const obj5 = { guildId: null, parentChannelId: null, threadId: null, messageId: id.id, isEdit: true, analyticsLocations: items, analyticsLocationObject: obj8 };
        ({ guild_id: obj7.guildId, parent_id: obj7.parentChannelId, id: obj7.threadId } = isForumPost);
        const openCreateForumPostModal = ForumComposerModalActionCreators.openCreateForumPostModal;
        items = [, ];
        ForumComposerModalActionCreators;
        items[0] = AnalyticsLocationDefault.FORUM_CHANNEL;
        items[1] = AnalyticsLocationDefault.GUILD_CHANNEL;
        obj8 = { page: map1.GUILD_CHANNEL, section: constants4.FORUM_POST_HEADER, object: constants2.CONTEXT_MENU };
        const result = openCreateForumPostModal(obj5);
      }
    }
  }
  if (flag) {
    if ("message_swipe" === source) {
      if (EditMessageStore.isEditing(isForumPost.id, id.id)) {
        const currentUser = UserStore.getCurrentUser();
        const obj13 = { message_id: id.id, channel_id: null, guild_id: null, context_action: "edit", reason: "swipe_edit_undo", is_own_message: tmp16 };
        ({ id: obj4.channel_id, guild_id: obj4.guild_id } = isForumPost);
        tmp16 = null != currentUser;
        const track = AnalyticsUtilsDefault.track;
        const CHAT_CONTEXT_BAR_ACTION_CANCELED = unpackModuleId.CHAT_CONTEXT_BAR_ACTION_CANCELED;
        AnalyticsUtilsDefault;
        const tmp11 = importDefault;
        if (tmp16) {
          tmp16 = currentUser.id === id.author.id;
        }
        track(CHAT_CONTEXT_BAR_ACTION_CANCELED, obj13);
        const tmp11Result = tmp11(6228);
        tmp11Result.endEditMessage(isForumPost.id);
        if (current != null) {
          const current2 = current.current;
          if (current2 != null) {
            current2.dismissKeyboard();
          }
        }
      }
    }
  }
  const pendingReply = PendingReplyStore.getPendingReply(isForumPost.id);
  if (null != pendingReply) {
    const currentUser1 = UserStore.getCurrentUser();
    const obj14 = { message_id: id.id, channel_id: null, guild_id: null, context_action: "reply", reason: str3, is_own_message: null != currentUser1 && currentUser1.id === pendingReply.message.author.id };
    ({ id: obj9.channel_id, guild_id: obj9.guild_id } = isForumPost);
    const track2 = AnalyticsUtilsDefault.track;
    const CHAT_CONTEXT_BAR_ACTION_CANCELED2 = unpackModuleId.CHAT_CONTEXT_BAR_ACTION_CANCELED;
    AnalyticsUtilsDefault;
    if ("message_swipe" === source) {
      str3 = "swipe_edit";
    } else if ("action_sheet" === source) {
      str3 = "action_sheet_edit";
    } else {
      str3 = "pressed_cancel";
    }
    track2(CHAT_CONTEXT_BAR_ACTION_CANCELED2, obj14);
  }
  const obj2 = PendingReplyActionCreators;
  obj2.deletePendingReply(isForumPost.id);
  const obj3 = MessageActionCreatorsDefault;
  const result1 = obj3.startEditMessageRecord(isForumPost.id, id, source);
  if (current != null) {
    current = current.current;
    if (current != null) {
      current.openSystemKeyboard();
    }
  }
}
function handleCopyMessageLink(channel, id2, announceAsyncCompletion) {
  let tmp6;
  obj = AnalyticsUtilsDefault;
  const obj2 = { message_id: id2, channel: channel.id };
  obj.track(unpackModuleId.MESSAGE_LINK_COPIED, obj2);
  const obj3 = ChannelUtils;
  const channelPermalink = obj3.getChannelPermalink(channel.guild_id, channel.id, id2);
  if (null != channelPermalink) {
    let nextPromise;
    const tmp4Result = ClipboardUtils;
    tmp4Result.copy(channelPermalink);
    const intl = tmp4(1114).intl;
    const stringResult = intl.string(intl79.t["+5kSoW"]);
    if (null != announceAsyncCompletion) {
      const promise = announceAsyncCompletion(stringResult, "assertive");
      nextPromise = promise.then(() => {
        obj = id(dependencyMap[12]);
        return obj.hideActionSheet(channel(dependencyMap[13]).ACTION_SHEET_KEY);
      });
    } else {
      tmp10();
    }
    tmp6 = nextPromise;
  } else if (null != announceAsyncCompletion) {
    const tmpResult = ActionSheetActionCreatorsDefault;
    tmpResult.hideActionSheet(showLongPressMessageActionSheet.ACTION_SHEET_KEY);
  }
  return tmp6;
}
let obj = function _handleSendDM() {
  obj = _asyncToGenerator(async (recipientIds) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj3;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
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
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj6 = { recipientIds };
              const obj7 = { value: obj3.openPrivateChannel(obj6), done: false };
              obj3 = ChannelActionCreatorsDefault;
              return obj7;
            }
          } else {
            if (1 === c5) {
              c4 = 0;
              recipientIds = closure_3;
              const obj2 = closure_130_0(closure_130_3[34]);
              const result = obj2.presentPrivateChannelOpenFailed(recipientIds);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 0;
            }
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          closure_3 = tmp16;
          if (0 === c4) {
            c6 = 3;
            throw tmp16;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function getChannelAnalyticsMetadata(channelId) {
  let tmp3;
  const tmp = isStaticChannelRoute(channelId);
  let tmp2;
  if (!tmp) {
    tmp2 = channelId;
  }
  obj = { channel_id: tmp2, channel_static_route: tmp3 };
  tmp3 = undefined;
  if (tmp) {
    tmp3 = channelId;
  }
  return obj;
}
obj = function _handleCopyImage() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let obj5;
    let stringResult;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c5;
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            let closure_3 = tmp4;
            closure_0 = closure_1;
            closure_1 = closure_2;
            closure_2 = undefined;
            c5 = 1;
            c6 = 2;
            c7 = 1;
            const obj4 = { value: obj5.copyImageToClipboard(closure_0), done: false };
            obj5 = copyImageToClipboard;
            return obj4;
          }
        } else if (1 === c6) {
          c5 = 0;
          const obj6 = {};
          const track = closure_132_1(closure_132_3[19]).track;
          const CONTEXT_MENU_IMAGE_COPY_FAILED = closure_132_11.CONTEXT_MENU_IMAGE_COPY_FAILED;
          const tmp9 = closure_132_1(closure_132_3[19]);
          const merged = Object.assign(closure_132_27(closure_0));
          track(CONTEXT_MENU_IMAGE_COPY_FAILED, obj6);
          const intl = closure_132_0(closure_132_3[22]).intl;
          closure_2 = intl.string(closure_132_0(closure_132_3[22]).t.PTPbjx);
          c7 = 3;
          const obj7 = {
            value: closure_132_23(closure_2, () => {
                    obj = closure_0(closure_3[34]);
                    return obj.presentFailedToast(closure_1_2);
                  }, closure_1),
            done: true
          };
          return obj7;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          c5 = 0;
          const obj9 = {};
          const track2 = closure_132_1(closure_132_3[19]).track;
          const CONTEXT_MENU_IMAGE_COPIED = closure_132_11.CONTEXT_MENU_IMAGE_COPIED;
          const tmp37 = closure_132_1(closure_132_3[19]);
          const merged1 = Object.assign(closure_132_27(closure_0));
          track2(CONTEXT_MENU_IMAGE_COPIED, obj9);
          const intl2 = closure_132_0(closure_132_3[22]).intl;
          c7 = 3;
          obj = { value: closure_132_23(stringResult, closure_132_0(closure_132_3[42]).presentImageCopied, closure_1), done: true };
          stringResult = intl2.string(closure_132_0(closure_132_3[22]).t.bhUpvC);
          return obj;
        }
      } catch (tmp28) {
        if (0 === c5) {
          c7 = 3;
          throw tmp28;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const isMessageComponentsV2 = MessageRecord.isMessageComponentsV2;
({ AnalyticEvents: unpackModuleId, AnalyticsObjects: closure_12, AnalyticsPages: map1, AnalyticsSections: closure_14, ComponentActions: closure_15, GIF_RE_IOS: closure_16, MediaType: closure_17, MessageStates: closure_18, MessageTypes: closure_19 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
let closure_21 = ExplicitMediaRedactionConstants.EXPLICIT_MEDIA_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = Fragment.jsx;
let size = size_mod;
let result = size.fileFinishedImporting("modules/messages/native/long_press/LongPressMessageActionSheetUtils.tsx");

export function getContextBarCancelReason(edit, cancel) {
  if ("message_swipe" === cancel) {
    let str6 = "swipe_reply";
    if ("reply" === edit) {
      str6 = "swipe_edit";
    }
    return str6;
  } else if ("action_sheet" === cancel) {
    let str4 = "action_sheet_reply";
    if ("reply" === edit) {
      str4 = "action_sheet_edit";
    }
    return str4;
  } else if ("cancel" === cancel) {
    return "pressed_cancel";
  }
}
export { handleEdit };
export function handleCreateThread(guild_id, id, Message) {
  let str = Message;
  if (Message === undefined) {
    str = "Message";
  }
  id = undefined;
  const openThreadCreationForMobile = ThreadActionCreatorsDefault.openThreadCreationForMobile;
  ThreadActionCreatorsDefault;
  if (id != null) {
    id = id.id;
  }
  const result = openThreadCreationForMobile(guild_id, id, str);
  let result1 = null == id;
  if (!result1) {
    const navigateToCreateThread = NavigationRouteUtils.navigateToCreateThread;
    guild_id = guild_id.guild_id;
    NavigationRouteUtils;
    const tmpResult = SnowflakeUtilsDefault;
    result1 = navigateToCreateThread(guild_id, tmpResult.castMessageIdAsChannelId(id.id));
  }
  if (!result1) {
    const transitionToGuild = router_utils.transitionToGuild;
    const guild_id2 = guild_id.guild_id;
    router_utils;
    const tmpResult2 = SnowflakeUtilsDefault;
    transitionToGuild(guild_id2, tmpResult2.castMessageIdAsChannelId(id.id));
  }
}
export { handleCopyMessageLink };
export function handleCopyId(arg0, fn) {
  let nextPromise;
  obj = ClipboardUtils;
  obj.copy(arg0);
  const intl = intl79.intl;
  const stringResult = intl.string(intl79.t.svRBmK);
  if (null != fn) {
    const promise = fn(stringResult, "assertive");
    nextPromise = promise.then(() => {
      obj = id(dependencyMap[12]);
      return obj.hideActionSheet(channel(dependencyMap[13]).ACTION_SHEET_KEY);
    });
  } else {
    tmp3();
  }
  return nextPromise;
}
export function longPressMessageOptionHandler(arg0) {
  let actionSheetSource;
  let analyticsLocations;
  let announceAsyncCompletion;
  let channel;
  let chatInputRef;
  let disabled;
  let guild_id;
  let id;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl20;
  let intl21;
  let intl22;
  let intl23;
  let intl24;
  let intl25;
  let intl26;
  let intl27;
  let intl28;
  let intl29;
  let intl30;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let label;
  let message;
  let obj20;
  let onActionExecuted;
  let onBack;
  let selectedMedia;
  let tmp55;
  let tmpResult54;
  function handleSendDM() {
    return obj(...arguments);
  }
  function handleCopyImage() {
    return obj(...arguments);
  }
  ({ label, message, channel } = arg0);
  ({ chatInputRef, selectedMedia, actionSheetSource, onActionExecuted, onBack, disabled } = arg0);
  ({ analyticsLocations, announceAsyncCompletion } = arg0);
  if (disabled === undefined) {
    disabled = false;
  }
  id = undefined;
  ({ guild_id, id } = channel);
  const id2 = message.id;
  if (!disabled) {
    let tmp3;
    const tmp = channel;
    obj = channel(1383);
    if (obj.isIOS()) {
      const tmpResult = tmp(5908);
      if (tmpResult.getIsScreenReaderEnabled()) {
        let intl = tmp(1114).intl;
        if (intl.string(tmp(1114).t.JrGD7E) !== label) {
          const intl32 = tmp(1114).intl;
          if (intl32.string(tmp(1114).t.tvUqWn) !== label) {
            const intl33 = tmp(1114).intl;
            if (intl33.string(tmp(1114).t.Xrt5Po) !== label) {
              const intl34 = tmp(1114).intl;
              if (intl34.string(tmp(1114).t["92CPQ+"]) !== label) {
                let flag;
                let intl2 = tmp(1114).intl;
                if (intl2.string(tmp(1114).t["8xHmxo"]) !== label) {
                  const intl3 = tmp(1114).intl;
                  flag = false;
                }
                if (flag) {
                  tmp3 = announceAsyncCompletion;
                }
              }
            }
          }
        }
        flag = true;
      }
    }
    const intl4 = tmp(1114).intl;
    let tmp4 = label !== intl4.string(tmp(1114).t.PHjkRE);
    if (tmp4) {
      let tmp5 = null;
      tmp4 = null == tmp3;
    }
    if (tmp4) {
      let tmp6 = id;
      let obj3 = id(5834);
      obj3.hideActionSheet();
    }
    const intl5 = tmp(1114).intl;
    if (intl5.string(tmp(1114).t["+78Pfm"]) !== label) {
      let tmp9;
      const intl35 = tmp(1114).intl;
      if (intl35.string(tmp(1114).t.n5EBAJ) !== label) {
        const intl36 = tmp(1114).intl;
        if (intl36.string(id(3201)["1D+vqy"]) === label) {
          const tmpResult29 = tmp(11507);
          if (tmpResult29.canReportMessageToMods(message)) {
            const tmpResult30 = tmp(8494);
            let result = tmpResult30.showReportToModMessageModal(message);
          }
        } else {
          const intl37 = tmp(1114).intl;
          if (intl37.string(tmp(1114).t.k5WiPf) === label) {
            if (message.type === constants8.THREAD_STARTER_MESSAGE) {
              if (null != message.messageReference) {
                const guild_id5 = message.messageReference.guild_id;
                if (null != guild_id5) {
                  const tmpResult31 = tmp(1100);
                  tmpResult31.transitionToGuild(guild_id5, tmp159, tmp158);
                }
              }
            }
          } else {
            const intl38 = tmp(1114).intl;
            if (intl38.string(tmp(1114).t["+TSRGD"]) === label) {
              const tmpResult32 = tmp(5965);
              tmpResult32.transitionToMessage(id, id2, { navigationReplace: true });
            } else {
              const intl39 = tmp(1114).intl;
              if (intl39.string(tmp(1114).t.zBoHlf) === label) {
                let nextPromise;
                const tmpResult33 = tmp(7868);
                tmpResult33.copy(id2);
                const intl31 = tmp(1114).intl;
                const stringResult = intl31.string(tmp(1114).t.svRBmK);
                if (null != tmp3) {
                  const tmp3Result = tmp3(stringResult, "assertive");
                  nextPromise = tmp3Result.then(() => {
                    obj = id(dependencyMap[12]);
                    return obj.hideActionSheet(channel(dependencyMap[13]).ACTION_SHEET_KEY);
                  });
                } else {
                  tmp152();
                }
                tmp9 = nextPromise;
              } else {
                const intl40 = tmp(1114).intl;
                if (intl40.string(tmp(1114).t.P8tvKG) === label) {
                  const user = UserStore.getUser(message.author.id);
                  if (null != user) {
                    if (chatInputRef != null) {
                      const current7 = chatInputRef.current;
                      if (current7 != null) {
                        const insertText = current7.insertText;
                        const _HermesInternal = HermesInternal;
                        const tmp165Result = id(5598);
                        insertText("@" + tmp165Result.getUserTag(user, { decoration: "never" }), null, true);
                      }
                    }
                    if (chatInputRef != null) {
                      const current8 = chatInputRef.current;
                      if (current8 != null) {
                        current8.focus();
                      }
                    }
                    if (chatInputRef != null) {
                      const current9 = chatInputRef.current;
                      if (current9 != null) {
                        current9.openSystemKeyboard();
                      }
                    }
                  }
                } else {
                  const intl41 = tmp(1114).intl;
                  if (intl41.string(tmp(1114).t.cduTBL) === label) {
                    let obj2 = { userId: message.author.id, channelId: id, messageId: message.id, sourceAnalyticsLocations: analyticsLocations };
                    id(5977)(obj2);
                  } else {
                    const intl42 = tmp(1114).intl;
                    if (intl42.string(tmp(1114).t.fsBWmS) === label) {
                      handleEdit(message, channel, chatInputRef, "action_sheet");
                    } else {
                      const intl43 = tmp(1114).intl;
                      if (intl43.string(tmp(1114).t.Y8ujqr) === label) {
                        let sourceType;
                        if (selectedMedia != null) {
                          sourceType = selectedMedia.sourceType;
                        }
                        if ("attachment" === sourceType) {
                          const obj4 = { message, attachment: selectedMedia.source };
                          const tmp165Result29 = id(5834);
                          tmp165Result29.openLazy(tmp(2128)(12578, dependencyMap.paths), "EditAttachmentActionSheet", obj4);
                        }
                      } else {
                        const intl44 = tmp(1114).intl;
                        if (intl44.string(tmp(1114).t.MFGE51) === label) {
                          if (chatInputRef != null) {
                            const current6 = chatInputRef.current;
                            if (current6 != null) {
                              current6.dismissKeyboard();
                            }
                          }
                          const obj5 = {
                            title: intl28.string(tmp(1114).t.aIz1oV),
                            children: null,
                            cancelText: intl29.string(tmp(1114).t["ETE/oC"]),
                            confirmText: intl30.string(tmp(1114).t["cY+Oob"]),
                            onConfirm() {
                                                      obj = id(dependencyMap[20]);
                                                      return obj.crosspostMessage(id, id2);
                                                    }
                          };
                          const show6 = id(5832).show;
                          id(5832);
                          intl28 = tmp(1114).intl;
                          intl29 = tmp(1114).intl;
                          intl30 = tmp(1114).intl;
                          show6(obj5);
                        } else {
                          const intl45 = tmp(1114).intl;
                          if (intl45.string(tmp(1114).t.CvQ18w) === label) {
                            if (chatInputRef != null) {
                              const current5 = chatInputRef.current;
                              if (current5 != null) {
                                current5.dismissKeyboard();
                              }
                            }
                            const obj7 = {
                              title: intl24.string(tmp(1114).t.CvQ18w),
                              body: intl25.string(tmp(1114).t.WG5dyo),
                              children: null,
                              cancelText: intl26.string(tmp(1114).t.gm1Vej),
                              confirmText: intl27.string(tmp(1114).t.p89ACt),
                              onConfirm() {
                                                          obj = id(dependencyMap[25]);
                                                          obj.pinMessage(channel, message.id);
                                                          const AccessibilityAnnouncer = channel(dependencyMap[26]).AccessibilityAnnouncer;
                                                          const announce = AccessibilityAnnouncer.announce;
                                                          const intl = channel(dependencyMap[22]).intl;
                                                          announce(intl.string(channel(dependencyMap[22]).t.sCfDDl));
                                                        }
                            };
                            const show5 = id(5832).show;
                            id(5832);
                            intl24 = tmp(1114).intl;
                            intl25 = tmp(1114).intl;
                            intl26 = tmp(1114).intl;
                            intl27 = tmp(1114).intl;
                            show5(obj7);
                          } else {
                            const intl46 = tmp(1114).intl;
                            if (intl46.string(tmp(1114).t["Bse+F/"]) === label) {
                              if (chatInputRef != null) {
                                const current4 = chatInputRef.current;
                                if (current4 != null) {
                                  current4.dismissKeyboard();
                                }
                              }
                              const obj10 = {
                                title: intl20.string(tmp(1114).t["Bse+F/"]),
                                body: intl21.string(tmp(1114).t.NjEPp7),
                                children: null,
                                cancelText: intl22.string(tmp(1114).t.gm1Vej),
                                confirmText: intl23.string(tmp(1114).t.p89ACt),
                                onConfirm() {
                                                              obj = id(dependencyMap[25]);
                                                              return obj.unpinMessage(channel, message.id);
                                                            }
                              };
                              const show4 = id(5832).show;
                              id(5832);
                              intl20 = tmp(1114).intl;
                              intl21 = tmp(1114).intl;
                              intl22 = tmp(1114).intl;
                              intl23 = tmp(1114).intl;
                              show4(obj10);
                            } else {
                              const intl47 = tmp(1114).intl;
                              if (intl47.string(tmp(1114).t["lE/PG3"]) === label) {
                                const tmp165Result33 = id(6228);
                                const result1 = tmp165Result33.patchMessageGuildOfficial(id, id2, true);
                              } else {
                                const intl48 = tmp(1114).intl;
                                if (intl48.string(tmp(1114).t["2km5Gf"]) === label) {
                                  const tmp165Result34 = id(6228);
                                  const result2 = tmp165Result34.patchMessageGuildOfficial(id, id2, false);
                                } else {
                                  const intl49 = tmp(1114).intl;
                                  if (intl49.string(tmp(1114).t.xwMqD7) === label) {
                                    if (message.state === constants7.SENDING) {
                                      const tmp165Result35 = id(6730);
                                      tmp165Result35.cancelRequest(id2);
                                      const tmp165Result36 = id(6228);
                                      tmp165Result36.deleteMessage(id, id2, true);
                                    } else if (message.state === tmp108.SEND_FAILED) {
                                      const tmp165Result37 = id(6228);
                                      tmp165Result37.deleteMessage(id, id2, true);
                                    } else {
                                      if (chatInputRef != null) {
                                        const current3 = chatInputRef.current;
                                        if (current3 != null) {
                                          current3.dismissKeyboard();
                                        }
                                      }
                                      const obj13 = {
                                        title: intl16.string(tmp(1114).t.MWMcg7),
                                        body: intl17.string(tmp(1114).t.AMvpS4),
                                        children: null,
                                        cancelText: intl18.string(tmp(1114).t.gm1Vej),
                                        confirmText: intl19.string(tmp(1114).t.p89ACt),
                                        onConfirm() {
                                                                              id = message.id;
                                                                              obj = id(dependencyMap[20]);
                                                                              obj.deleteMessage(id, id, false);
                                                                            }
                                      };
                                      const show3 = id(5832).show;
                                      id(5832);
                                      intl16 = tmp(1114).intl;
                                      intl17 = tmp(1114).intl;
                                      intl18 = tmp(1114).intl;
                                      intl19 = tmp(1114).intl;
                                      show3(obj13);
                                    }
                                    const obj17 = { channel_id: id, guild_id, action_sheet_option: "delete", message_state: message.state };
                                    const tmp165Result39 = id(5785);
                                    tmp165Result39.trackWithMetadata(constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED, obj17);
                                  } else {
                                    const intl50 = tmp(1114).intl;
                                    if (intl50.string(tmp(1114).t["5911Lb"]) === label) {
                                      const uploaderFileForMessageId = UploadStore.getUploaderFileForMessageId(message.id);
                                      let items;
                                      if (uploaderFileForMessageId != null) {
                                        items = uploaderFileForMessageId.items;
                                      }
                                      const tmp165Result40 = id(12572);
                                      tmp165Result40(channel, message, items, SendMessageOptionsStore.getOptions(message.id));
                                      const obj18 = { channel_id: id, guild_id, action_sheet_option: "retry", message_state: message.state };
                                      const tmp165Result41 = id(5785);
                                      tmp165Result41.trackWithMetadata(constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED, obj18);
                                    } else {
                                      const intl51 = tmp(1114).intl;
                                      if (intl51.string(tmp(1114).t.JrGD7E) === label) {
                                        let nextPromise1;
                                        const contentMessage = message.getContentMessage();
                                        if (isMessageComponentsV2(contentMessage)) {
                                          const tmpResult34 = tmp(6337);
                                          const allTextDisplayContent = tmpResult34.getAllTextDisplayContent(contentMessage.components);
                                          if (null != allTextDisplayContent) {
                                            const tmpResult35 = tmp(7868);
                                            tmpResult35.copy(allTextDisplayContent);
                                          }
                                        } else {
                                          const tmpResult36 = tmp(7868);
                                          tmpResult36.copy(contentMessage.content);
                                        }
                                        const intl15 = tmp(1114).intl;
                                        const stringResult1 = intl15.string(tmp(1114).t.R3o53R);
                                        if (null != tmp3) {
                                          const tmp3Result3 = tmp3(stringResult1, "assertive");
                                          nextPromise1 = tmp3Result3.then(() => {
                                            obj = id(dependencyMap[12]);
                                            return obj.hideActionSheet(channel(dependencyMap[13]).ACTION_SHEET_KEY);
                                          });
                                        } else {
                                          tmp92();
                                        }
                                        tmp9 = nextPromise1;
                                      } else {
                                        const intl52 = tmp(1114).intl;
                                        if (intl52.string(tmp(1114).t.lfIHs4) === label) {
                                          const tmpResult37 = tmp(11966);
                                          const result3 = tmpResult37.handleAddNewReactions(channel, id2);
                                        } else {
                                          const intl53 = tmp(1114).intl;
                                          if (intl53.string(tmp(1114).t.gHp0C4) === label) {
                                            if ("Preview" === actionSheetSource) {
                                              const tmpResult38 = tmp(11966);
                                              const result4 = tmpResult38.handleViewPreviewReactions(id2, id);
                                            } else {
                                              const obj19 = { messageId: id2, channelId: id, location: obj20 };
                                              obj20 = { object: constants2.MESSAGE_ACTION_SHEET };
                                              const tmpResult39 = tmp(11966);
                                              tmpResult39.handleViewReactions(obj19);
                                            }
                                          } else {
                                            const intl54 = tmp(1114).intl;
                                            if (intl54.string(tmp(1114).t.ZbtGBm) === label) {
                                              const tmpResult40 = tmp(11966);
                                              const result5 = tmpResult40.handleRemoveAllReactions(id, id2);
                                            } else {
                                              const intl55 = tmp(1114).intl;
                                              if (intl55.string(tmp(1114).t["g33r/P"]) === label) {
                                                !handleSendDM(message.author.id);
                                              } else {
                                                const intl56 = tmp(1114).intl;
                                                if (intl56.string(tmp(1114).t.Xrt5Po) === label) {
                                                  tmp9 = handleCopyMessageLink(channel, id2, tmp3);
                                                } else {
                                                  const intl57 = tmp(1114).intl;
                                                  if (intl57.string(tmp(1114).t.RpE9k7) === label) {
                                                    id(11351)(id, id2);
                                                  } else {
                                                    const intl58 = tmp(1114).intl;
                                                    if (intl58.string(tmp(1114).t["S/xNKV"]) === label) {
                                                      let mediaUrl;
                                                      if (selectedMedia != null) {
                                                        mediaUrl = selectedMedia.mediaUrl;
                                                      }
                                                      if (null != mediaUrl) {
                                                        const tmpResult41 = tmp(6018);
                                                        let closure_2 = tmpResult41.urlMatchesFileExtension(selectedMedia.mediaUrl, closure_16);
                                                        size = undefined;
                                                        if ("attachment" === selectedMedia.sourceType) {
                                                          size = selectedMedia.source.size;
                                                        }
                                                        const tmp165Result42 = id(1384);
                                                        const toURLSafeResult = tmp165Result42.toURLSafe(selectedMedia.mediaUrl);
                                                        if (null != toURLSafeResult) {
                                                          let result6;
                                                          const obj37 = id2(9209);
                                                          const tmp74 = id2;
                                                          if (obj37.isRefreshableAttachmentUrl(toURLSafeResult)) {
                                                            const tmp74Result = tmp74(9209);
                                                            result6 = tmp74Result.maybeRefreshAttachmentUrl(selectedMedia.mediaUrl);
                                                          }
                                                          const nextPromise2 = result6.then((uri) => {
                                                            const obj2 = { uri, mediaType: closure_2 ? constants6.GIF : constants6.IMAGE, contentType: selectedMedia.contentType, fileSize: size };
                                                            obj = channel(dependencyMap[41]);
                                                            return obj.downloadMediaAssetWithContentType(obj2);
                                                          });
                                                          nextPromise2.then(() => {
                                                            let tmp7;
                                                            obj = channel(dependencyMap[34]);
                                                            if (closure_2) {
                                                              obj.presentGifSaved();
                                                            } else {
                                                              obj.presentImageSaved();
                                                            }
                                                            const track = id(dependencyMap[19]).track;
                                                            const CONTEXT_MENU_IMAGE_SAVED = constants.CONTEXT_MENU_IMAGE_SAVED;
                                                            id(dependencyMap[19]);
                                                            const tmp5 = isStaticChannelRoute(id);
                                                            let tmp6;
                                                            if (!tmp5) {
                                                              tmp6 = tmp4;
                                                            }
                                                            const obj2 = { channel_id: tmp6, channel_static_route: tmp7 };
                                                            tmp7 = undefined;
                                                            if (tmp5) {
                                                              tmp7 = tmp4;
                                                            }
                                                            const obj3 = {};
                                                            const merged = Object.assign(obj2);
                                                            track(CONTEXT_MENU_IMAGE_SAVED, obj3);
                                                          }, () => {
                                                            let intl;
                                                            let intl2;
                                                            let tmp7;
                                                            obj = { title: intl.string(channel(dependencyMap[22]).t.cV3alD), body: intl2.string(channel(dependencyMap[22]).t.r4Zjzv), isDismissable: true };
                                                            const show = id(dependencyMap[21]).show;
                                                            id(dependencyMap[21]);
                                                            intl = channel(dependencyMap[22]).intl;
                                                            intl2 = channel(dependencyMap[22]).intl;
                                                            show(obj);
                                                            const track = id(dependencyMap[19]).track;
                                                            const CONTEXT_MENU_IMAGE_SAVE_FAILED = constants.CONTEXT_MENU_IMAGE_SAVE_FAILED;
                                                            id(dependencyMap[19]);
                                                            const tmp5 = isStaticChannelRoute(id);
                                                            let tmp6;
                                                            if (!tmp5) {
                                                              tmp6 = tmp4;
                                                            }
                                                            const obj2 = { channel_id: tmp6, channel_static_route: tmp7 };
                                                            tmp7 = undefined;
                                                            if (tmp5) {
                                                              tmp7 = tmp4;
                                                            }
                                                            const obj3 = {};
                                                            const merged = Object.assign(obj2);
                                                            track(CONTEXT_MENU_IMAGE_SAVE_FAILED, obj3);
                                                          });
                                                        }
                                                        result6 = Promise.resolve(selectedMedia.mediaUrl);
                                                      }
                                                    } else {
                                                      const intl59 = tmp(1114).intl;
                                                      if (intl59.string(tmp(1114).t.tvUqWn) === label) {
                                                        if (null != selectedMedia) {
                                                          tmp9 = handleCopyImage(selectedMedia.mediaUrl, id, tmp3);
                                                        }
                                                      } else {
                                                        const intl60 = tmp(1114).intl;
                                                        if (intl60.string(tmp(1114).t.JVuuz3) === label) {
                                                          let mediaUrl1;
                                                          if (selectedMedia != null) {
                                                            mediaUrl1 = selectedMedia.mediaUrl;
                                                          }
                                                          if (null != mediaUrl1) {
                                                            let size1;
                                                            if ("attachment" === selectedMedia.sourceType) {
                                                              size1 = selectedMedia.source.size;
                                                            }
                                                            const obj21 = { uri: selectedMedia.mediaUrl, mediaType: constants6.VIDEO, contentType: selectedMedia.contentType, fileSize: size1 };
                                                            const tmpResult42 = tmp(9111);
                                                            const result7 = tmpResult42.downloadMediaAssetWithContentType(obj21);
                                                            result7.then(() => {
                                                              obj = channel(dependencyMap[34]);
                                                              obj.presentVideoSaved();
                                                            }, () => {
                                                              let intl;
                                                              let intl2;
                                                              obj = { title: intl.string(channel(dependencyMap[22]).t.cV3alD), body: intl2.string(channel(dependencyMap[22]).t.r4Zjzv), isDismissable: true };
                                                              const show = id(dependencyMap[21]).show;
                                                              id(dependencyMap[21]);
                                                              intl = channel(dependencyMap[22]).intl;
                                                              intl2 = channel(dependencyMap[22]).intl;
                                                              show(obj);
                                                            });
                                                          }
                                                        } else {
                                                          const intl61 = tmp(1114).intl;
                                                          if (intl61.string(tmp(1114).t.vbAEaA) === label) {
                                                            let mediaUrl2;
                                                            if (selectedMedia != null) {
                                                              mediaUrl2 = selectedMedia.mediaUrl;
                                                            }
                                                            if (null != mediaUrl2) {
                                                              const obj22 = { href: mediaUrl2 };
                                                              const tmpResult43 = tmp(8156);
                                                              tmpResult43.handleClick(obj22);
                                                            }
                                                          } else {
                                                            const intl62 = tmp(1114).intl;
                                                            if (intl62.string(tmp(1114).t["92CPQ+"]) !== label) {
                                                              const intl63 = tmp(1114).intl;
                                                              if (intl63.string(tmp(1114).t["8xHmxo"]) !== label) {
                                                                const intl64 = tmp(1114).intl;
                                                                if (intl64.string(tmp(1114).t["5IEsGx"]) === label) {
                                                                  const obj23 = { message, channel, chatInputRef, actionSource: "action_sheet" };
                                                                  id(12579)(obj23);
                                                                  if ("Preview" === actionSheetSource) {
                                                                    const tmpResult44 = tmp(5965);
                                                                    tmpResult44.transitionToMessage(channel.id, message.id);
                                                                    const _setTimeout = setTimeout;
                                                                    const timerId = setTimeout(() => {
                                                                      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
                                                                      obj = { channelId: channel.id };
                                                                      return ComponentDispatch.dispatch(constants.TEXTAREA_FOCUS, obj);
                                                                    }, 500);
                                                                  }
                                                                } else {
                                                                  const intl65 = tmp(1114).intl;
                                                                  if (intl65.string(tmp(1114).t.I3ltXO) === label) {
                                                                    const obj24 = { message, source: "long-press-sheet" };
                                                                    const tmpResult45 = tmp(9219);
                                                                    tmpResult45.openForwardModal(obj24);
                                                                  } else {
                                                                    const intl66 = tmp(1114).intl;
                                                                    if (intl66.string(tmp(1114).t.rBIGBL) === label) {
                                                                      let id1;
                                                                      const openThreadCreationForMobile = id(8448).openThreadCreationForMobile;
                                                                      id(8448);
                                                                      if (message != null) {
                                                                        id1 = message.id;
                                                                      }
                                                                      const result8 = openThreadCreationForMobile(channel, id1, "Message");
                                                                      let result9 = null == message;
                                                                      if (!result9) {
                                                                        const navigateToCreateThread = tmp(5543).navigateToCreateThread;
                                                                        const guild_id3 = channel.guild_id;
                                                                        tmp(5543);
                                                                        const tmp165Result44 = id(11);
                                                                        result9 = navigateToCreateThread(guild_id3, tmp165Result44.castMessageIdAsChannelId(message.id));
                                                                      }
                                                                      if (!result9) {
                                                                        const transitionToGuild2 = tmp(1100).transitionToGuild;
                                                                        const guild_id4 = channel.guild_id;
                                                                        tmp(1100);
                                                                        const tmp165Result45 = id(11);
                                                                        transitionToGuild2(guild_id4, tmp165Result45.castMessageIdAsChannelId(message.id));
                                                                      }
                                                                    } else {
                                                                      const intl67 = tmp(1114).intl;
                                                                      if (intl67.string(tmp(1114).t["39d0Wj"]) === label) {
                                                                        const transitionToGuild = tmp(1100).transitionToGuild;
                                                                        const guild_id2 = channel.guild_id;
                                                                        tmp(1100);
                                                                        const tmp165Result46 = id(11);
                                                                        transitionToGuild(guild_id2, tmp165Result46.castMessageIdAsChannelId(message.id));
                                                                      } else {
                                                                        const intl68 = tmp(1114).intl;
                                                                        if (intl68.string(tmp(1114).t.PHjkRE) === label) {
                                                                          const tmp165Result47 = id(5834);
                                                                          tmp165Result47.hideActionSheet();
                                                                          const obj25 = { channel, commandType: tmp(2126).ApplicationCommandType.MESSAGE, commandTargetId: message.id };
                                                                          const navigateToContextMenuCommands = tmp(5543).navigateToContextMenuCommands;
                                                                          tmp(5543);
                                                                          const result10 = navigateToContextMenuCommands(obj25);
                                                                        } else {
                                                                          const intl69 = tmp(1114).intl;
                                                                          if (intl69.string(tmp(1114).t.tpxJto) === label) {
                                                                            const obj26 = { channelId: id, messageId: id2, displayToast: true, source: tmp(12054).SavedMessageSources.LONG_PRESS_ACTION_SHEET };
                                                                            const addOrUpdateSavedMessage = tmp(12045).addOrUpdateSavedMessage;
                                                                            tmp(12045);
                                                                            const result11 = addOrUpdateSavedMessage(obj26);
                                                                          } else {
                                                                            const intl70 = tmp(1114).intl;
                                                                            if (intl70.string(tmp(1114).t.SvXS1Z) === label) {
                                                                              const obj27 = { channelId: id, messageId: id2, displayToast: true };
                                                                              const tmpResult51 = tmp(12045);
                                                                              tmpResult51.removeSavedMessage(obj27);
                                                                            } else {
                                                                              const intl71 = tmp(1114).intl;
                                                                              if (intl71.string(tmp(1114).t.mJ3P0N) === label) {
                                                                                const obj28 = {
                                                                                  createReminder(dueAt) {
                                                                                                                                                                  obj = SavedMessageHelpers;
                                                                                                                                                                  const obj2 = { channelId: id, messageId: id2, dueAt, displayToast: true, source: SavedMessageSources.SavedMessageSources.LONG_PRESS_ACTION_SHEET };
                                                                                                                                                                  return obj.addOrUpdateSavedMessage(obj2);
                                                                                                                                                                },
                                                                                  channelId: null,
                                                                                  messageId: null,
                                                                                  onBack
                                                                                };
                                                                                ({ channel_id: obj16.channelId, id: obj16.messageId } = message);
                                                                                const tmp165Result48 = id(5834);
                                                                                tmp165Result48.openLazy(tmp(2128)(12052, dependencyMap.paths), "MessageReminderDurationActionSheet", obj28);
                                                                              } else {
                                                                                const intl72 = tmp(1114).intl;
                                                                                if (intl72.string(tmp(1114).t.vrbqs1) === label) {
                                                                                  const obj29 = {
                                                                                    createReminder(dueAt) {
                                                                                                                                                                      obj = SavedMessageHelpers;
                                                                                                                                                                      const obj2 = { channelId: id, messageId: id2, dueAt, displayToast: true, source: SavedMessageSources.SavedMessageSources.LONG_PRESS_ACTION_SHEET };
                                                                                                                                                                      return obj.addOrUpdateSavedMessage(obj2);
                                                                                                                                                                    },
                                                                                    removeReminder() {
                                                                                                                                                                      obj = SavedMessageHelpers;
                                                                                                                                                                      const obj2 = { channelId: id, messageId: id2, displayToast: true, isReminder: true };
                                                                                                                                                                      return obj.removeSavedMessage(obj2);
                                                                                                                                                                    },
                                                                                    channelId: null,
                                                                                    messageId: null,
                                                                                    onBack
                                                                                  };
                                                                                  ({ channel_id: obj14.channelId, id: obj14.messageId } = message);
                                                                                  const tmp165Result49 = id(5834);
                                                                                  tmp165Result49.openLazy(tmp(2128)(12052, dependencyMap.paths), "MessageReminderDurationActionSheet", obj29);
                                                                                } else {
                                                                                  const intl73 = tmp(1114).intl;
                                                                                  if (intl73.string(tmp(1114).t.ZH7P2h) === label) {
                                                                                    if (null != selectedMedia) {
                                                                                      let id3;
                                                                                      if ("embed" === selectedMedia.sourceType) {
                                                                                        id3 = selectedMedia.source.id;
                                                                                      }
                                                                                      let id4;
                                                                                      if ("attachment" === selectedMedia.sourceType) {
                                                                                        id4 = selectedMedia.source.id;
                                                                                      }
                                                                                      let result12 = undefined !== id3 || undefined !== id4;
                                                                                      if (!result12) {
                                                                                        const tmpResult52 = tmp(8847);
                                                                                        result12 = tmpResult52.messageHasObscurableMedia(message);
                                                                                      }
                                                                                      if (result12) {
                                                                                        const obj30 = { channelId: null, messageId: null, attachmentId: id4, embedId: id3 };
                                                                                        ({ channel_id: obj12.channelId, id: obj12.messageId } = message);
                                                                                        const tmp165Result50 = id(5834);
                                                                                        tmp165Result50.openLazy(tmp(2128)(12573, dependencyMap.paths), closure_21, obj30);
                                                                                      }
                                                                                    }
                                                                                  } else {
                                                                                    const intl74 = tmp(1114).intl;
                                                                                    if (intl74.string(tmp(1114).t.grdwwt) === label) {
                                                                                      const obj31 = { channelId: null, messageId: null };
                                                                                      ({ channel_id: obj9.channelId, id: obj9.messageId } = message);
                                                                                      const tmp165Result51 = id(12580);
                                                                                      tmp165Result51.endPollEarly(obj31);
                                                                                    } else {
                                                                                      const intl75 = tmp(1114).intl;
                                                                                      if (intl75.string(tmp(1114).t.Rjezbz) === label) {
                                                                                        const obj32 = { message, guildId: guild_id, onBack };
                                                                                        const tmp165Result52 = id(5834);
                                                                                        tmp165Result52.openLazy(tmp(2128)(12593, dependencyMap.paths), "AppInteractionInfoActionSheet", obj32);
                                                                                      } else {
                                                                                        const intl76 = tmp(1114).intl;
                                                                                        if (intl76.string(tmp(1114).t["4sxKOb"]) !== label) {
                                                                                          const intl77 = tmp(1114).intl;
                                                                                          if (intl77.string(tmp(1114).t.wUIMqa) !== label) {
                                                                                            const intl78 = tmp(1114).intl;
                                                                                            if (intl78.string(tmp(1114).t.kFwAsa) === label) {
                                                                                              let sourceType1;
                                                                                              if (selectedMedia != null) {
                                                                                                sourceType1 = selectedMedia.sourceType;
                                                                                              }
                                                                                              if ("attachment" === sourceType1) {
                                                                                                if (chatInputRef != null) {
                                                                                                  const current = chatInputRef.current;
                                                                                                  if (current != null) {
                                                                                                    current.dismissKeyboard();
                                                                                                  }
                                                                                                }
                                                                                                const obj33 = {
                                                                                                  title: intl6.string(tmp(1114).t.CbTIEo),
                                                                                                  body: intl7.string(tmp(1114).t.faHmO3),
                                                                                                  cancelText: intl8.string(tmp(1114).t["ETE/oC"]),
                                                                                                  confirmText: intl9.string(tmp(1114).t.kFwAsa),
                                                                                                  onConfirm() {
                                                                                                                                                                                                  id = selectedMedia.source.id;
                                                                                                                                                                                                  const attachments = message.attachments;
                                                                                                                                                                                                  const found = attachments.filter((id) => id.id !== id);
                                                                                                                                                                                                  obj = id(dependencyMap[20]);
                                                                                                                                                                                                  const result = obj.patchMessageAttachments(id, message.id, found);
                                                                                                                                                                                                }
                                                                                                };
                                                                                                let show = id(5832).show;
                                                                                                id(5832);
                                                                                                intl6 = tmp(1114).intl;
                                                                                                intl7 = tmp(1114).intl;
                                                                                                intl8 = tmp(1114).intl;
                                                                                                intl9 = tmp(1114).intl;
                                                                                                show(obj33);
                                                                                              }
                                                                                            }
                                                                                          }
                                                                                        }
                                                                                        if (chatInputRef != null) {
                                                                                          const current2 = chatInputRef.current;
                                                                                          if (current2 != null) {
                                                                                            current2.dismissKeyboard();
                                                                                          }
                                                                                        }
                                                                                        const obj34 = {
                                                                                          title: intl10.string(tmp(1114).t.VL1KOk),
                                                                                          body: intl11.string(tmp(1114).t["vXZ+Fo"]),
                                                                                          cancelText: intl12.string(tmp(1114).t["ETE/oC"]),
                                                                                          confirmText: intl13.string(tmp(1114).t.YEHppG),
                                                                                          onConfirm() {
                                                                                                                                                                                  obj = id(dependencyMap[20]);
                                                                                                                                                                                  obj.suppressEmbeds(id, id2);
                                                                                                                                                                                }
                                                                                        };
                                                                                        const show2 = id(5832).show;
                                                                                        id(5832);
                                                                                        intl10 = tmp(1114).intl;
                                                                                        intl11 = tmp(1114).intl;
                                                                                        intl12 = tmp(1114).intl;
                                                                                        intl13 = tmp(1114).intl;
                                                                                        show2(obj34);
                                                                                      }
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                            }
                                                            let mediaUrl3;
                                                            if (selectedMedia != null) {
                                                              mediaUrl3 = selectedMedia.mediaUrl;
                                                            }
                                                            if (null != mediaUrl3) {
                                                              const tmpResult53 = tmp(7868);
                                                              tmpResult53.copy(mediaUrl3);
                                                              const intl14 = tmp(1114).intl;
                                                              const stringResult2 = intl14.string(tmp(1114).t["+5kSoW"]);
                                                              if (null != tmp3) {
                                                                const tmp3Result4 = tmp3(stringResult2, "assertive");
                                                                tmp3Result4.then(() => {
                                                                  obj = id(dependencyMap[12]);
                                                                  return obj.hideActionSheet(channel(dependencyMap[13]).ACTION_SHEET_KEY);
                                                                });
                                                              } else {
                                                                tmp51();
                                                              }
                                                            } else if (null != tmp3) {
                                                              const tmp165Result55 = id(5834);
                                                              tmp165Result55.hideActionSheet(tmp(12555).ACTION_SHEET_KEY);
                                                            }
                                                            tmp9 = tmp47;
                                                            if (null != mediaUrl3) {
                                                              const obj35 = { hostname: tmpResult54.getHostname(mediaUrl3) };
                                                              let track = id(1259).track;
                                                              const CONTEXT_MENU_MEDIA_LINK_COPIED = constants.CONTEXT_MENU_MEDIA_LINK_COPIED;
                                                              id(1259);
                                                              tmpResult54 = tmp(8159);
                                                              const tmp173 = isStaticChannelRoute(id);
                                                              let tmp54;
                                                              if (!tmp173) {
                                                                tmp54 = id;
                                                              }
                                                              const obj36 = { channel_id: tmp54, channel_static_route: tmp55 };
                                                              tmp55 = undefined;
                                                              if (tmp173) {
                                                                tmp55 = id;
                                                              }
                                                              let merged = Object.assign(obj36);
                                                              track(CONTEXT_MENU_MEDIA_LINK_COPIED, obj35);
                                                              tmp9 = tmp47;
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      if (onActionExecuted != null) {
        onActionExecuted(label);
      }
      return tmp9;
    }
    const tmpResult55 = tmp(11509);
    if (tmpResult55.canReportMessage(message)) {
      const tmpResult56 = tmp(8494);
      const result13 = tmpResult56.showReportModalForMessage(message, "mobile_message_action_sheet");
    }
  }
}
