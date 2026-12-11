// Module ID: 12080
// Function ID: 12081
// Name: LongPressMessageActionSheetUtils
// Dependencies: [5, 19, 11832, 5185, 11833, 8437, 1389, 11247, 1071, 5098, 6563, 21, 5297, 11, 12081, 11043, 7693, 1258, 6063, 5669, 1113, 12082, 12085, 12086, 5251, 6565, 12088, 8273, 5417, 1099, 6172, 7700, 5952, 5849, 8012, 10891, 5854, 1382, 9077, 8915, 7975, 7978, 8661, 5671, 12089, 2125, 11051, 8317, 3085, 11049, 5802, 5813, 12094, 5621, 11519, 12095, 1108, 9018, 2123, 11597, 11606, 11604, 12096, 12109, 2]
// Exports: getContextBarCancelReason, handleCopyId, handleCopyMessageLink, handleCreateThread, longPressMessageOptionHandler

// Module 12080 (LongPressMessageActionSheetUtils)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import Fragment from "Fragment" /* 21 */;
import router_utils from "router_utils" /* 1099 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1108 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import ChannelConstants from "ChannelConstants" /* 5098 */;
import MessageRecord from "MessageRecord" /* 5185 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import ChannelUtils from "ChannelUtils" /* 5849 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6063 */;
import ExplicitMediaRedactionConstants from "ExplicitMediaRedactionConstants" /* 6563 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7693 */;
import ClipboardUtils from "ClipboardUtils" /* 7700 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8012 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8273 */;
import ForumComposerModalActionCreators from "ForumComposerModalActionCreators" /* 11043 */;
import SavedMessageHelpers from "SavedMessageHelpers" /* 11597 */;
import SavedMessageSources from "SavedMessageSources" /* 11606 */;
import PendingReplyActionCreators from "PendingReplyActionCreators" /* 12081 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import PendingReplyStore from "PendingReplyStore" /* 11832 */;
import EditMessageStore from "EditMessageStore" /* 11833 */;
import UploadStore from "UploadStore" /* 8437 */;
import UserStore from "UserStore" /* 1389 */;
import SendMessageOptionsStore from "SendMessageOptionsStore" /* 11247 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_1, closure_3, recipientIds;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let map1;
let unpackModuleId;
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
        const tmp11Result = tmp11(6063);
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
              const obj2 = closure_130_0(closure_130_3[32]);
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
            return { value: "IconComponent", done: "IconComponent" };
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
const isMessageComponentsV2 = MessageRecord.isMessageComponentsV2;
({ AnalyticEvents: unpackModuleId, AnalyticsObjects: closure_12, AnalyticsPages: map1, AnalyticsSections: closure_14, ComponentActions: closure_15, GIF_RE_IOS: closure_16, MediaType: closure_17, MessageStates: closure_18, MessageTypes: closure_19 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
let closure_21 = ExplicitMediaRedactionConstants.EXPLICIT_MEDIA_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = Fragment.jsx;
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
export function handleCopyMessageLink(channel, message_id) {
  obj = AnalyticsUtilsDefault;
  const obj2 = { message_id, channel: channel.id };
  obj.track(unpackModuleId.MESSAGE_LINK_COPIED, obj2);
  const obj3 = ChannelUtils;
  const channelPermalink = obj3.getChannelPermalink(channel.guild_id, channel.id, message_id);
  if (null != channelPermalink) {
    const tmp3Result = ClipboardUtils;
    tmp3Result.copy(channelPermalink);
    const tmp3Result2 = ToastUtils;
    tmp3Result2.presentLinkCopied();
  }
}
export function handleCopyId(arg0) {
  obj = ClipboardUtils;
  obj.copy(arg0);
  const obj2 = ToastUtils;
  const result = obj2.presentMessageIdCopied();
}
export function longPressMessageOptionHandler(analyticsLocations) {
  let actionSheetSource;
  let channel;
  let chatInputRef;
  let disabled;
  let guild_id;
  let id;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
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
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let label;
  let message;
  let obj19;
  let onActionExecuted;
  let onBack;
  let selectedMedia;
  let tmp51;
  function handleSendDM() {
    return obj(...arguments);
  }
  ({ label, message, channel } = analyticsLocations);
  ({ chatInputRef, selectedMedia, actionSheetSource, onActionExecuted, onBack, disabled } = analyticsLocations);
  analyticsLocations = analyticsLocations.analyticsLocations;
  if (disabled === undefined) {
    disabled = false;
  }
  id = undefined;
  ({ guild_id, id } = channel);
  const id2 = message.id;
  if (!disabled) {
    const tmp = channel;
    let intl = channel(1113).intl;
    if (label !== intl.string(channel(1113).t.PHjkRE)) {
      obj = id(5671);
      obj.hideActionSheet();
    }
    let intl2 = tmp(1113).intl;
    if (intl2.string(tmp(1113).t["+78Pfm"]) !== label) {
      const intl26 = tmp(1113).intl;
      if (intl26.string(tmp(1113).t.n5EBAJ) !== label) {
        const intl27 = tmp(1113).intl;
        if (intl27.string(id(3085)["1D+vqy"]) === label) {
          const tmpResult = tmp(11049);
          if (tmpResult.canReportMessageToMods(message)) {
            const tmpResult34 = tmp(8317);
            let result = tmpResult34.showReportToModMessageModal(message);
          }
        } else {
          const intl28 = tmp(1113).intl;
          if (intl28.string(tmp(1113).t.k5WiPf) === label) {
            if (message.type === constants8.THREAD_STARTER_MESSAGE) {
              if (null != message.messageReference) {
                const guild_id5 = message.messageReference.guild_id;
                if (null != guild_id5) {
                  const tmpResult35 = tmp(1099);
                  tmpResult35.transitionToGuild(guild_id5, tmp161, tmp160);
                }
              }
            }
          } else {
            const intl29 = tmp(1113).intl;
            if (intl29.string(tmp(1113).t["+TSRGD"]) === label) {
              const tmpResult36 = tmp(5802);
              tmpResult36.transitionToMessage(id, id2, { navigationReplace: true });
            } else {
              const intl30 = tmp(1113).intl;
              if (intl30.string(tmp(1113).t.zBoHlf) === label) {
                const tmpResult37 = tmp(7700);
                tmpResult37.copy(id2);
                const tmpResult38 = tmp(5952);
                const result1 = tmpResult38.presentMessageIdCopied();
              } else {
                const intl31 = tmp(1113).intl;
                if (intl31.string(tmp(1113).t.P8tvKG) === label) {
                  const user = UserStore.getUser(message.author.id);
                  if (null != user) {
                    if (chatInputRef != null) {
                      const current7 = chatInputRef.current;
                      if (current7 != null) {
                        const insertText = current7.insertText;
                        const _HermesInternal = HermesInternal;
                        const tmp144Result = id(5297);
                        insertText("@" + tmp144Result.getUserTag(user, { decoration: "never" }), null, true);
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
                  const intl32 = tmp(1113).intl;
                  if (intl32.string(tmp(1113).t.cduTBL) === label) {
                    let obj2 = { userId: message.author.id, channelId: id, messageId: message.id, sourceAnalyticsLocations: analyticsLocations };
                    id(5813)(obj2);
                  } else {
                    const intl33 = tmp(1113).intl;
                    if (intl33.string(tmp(1113).t.fsBWmS) === label) {
                      handleEdit(message, channel, chatInputRef, "action_sheet");
                    } else {
                      const intl34 = tmp(1113).intl;
                      if (intl34.string(tmp(1113).t.Y8ujqr) === label) {
                        let sourceType;
                        if (selectedMedia != null) {
                          sourceType = selectedMedia.sourceType;
                        }
                        if ("attachment" === sourceType) {
                          let obj3 = { message, attachment: selectedMedia.source };
                          const tmp144Result29 = id(5671);
                          tmp144Result29.openLazy(tmp(2125)(12094, dependencyMap.paths), "EditAttachmentActionSheet", obj3);
                        }
                      } else {
                        const intl35 = tmp(1113).intl;
                        if (intl35.string(tmp(1113).t.MFGE51) === label) {
                          if (chatInputRef != null) {
                            const current6 = chatInputRef.current;
                            if (current6 != null) {
                              current6.dismissKeyboard();
                            }
                          }
                          const obj4 = {
                            title: intl23.string(tmp(1113).t.aIz1oV),
                            children: null,
                            cancelText: intl24.string(tmp(1113).t["ETE/oC"]),
                            confirmText: intl25.string(tmp(1113).t["cY+Oob"]),
                            onConfirm() {
                                                      obj = id(dependencyMap[18]);
                                                      return obj.crosspostMessage(id, id2);
                                                    }
                          };
                          const show6 = id(5669).show;
                          id(5669);
                          intl23 = tmp(1113).intl;
                          intl24 = tmp(1113).intl;
                          intl25 = tmp(1113).intl;
                          show6(obj4);
                        } else {
                          const intl36 = tmp(1113).intl;
                          if (intl36.string(tmp(1113).t.CvQ18w) === label) {
                            if (chatInputRef != null) {
                              const current5 = chatInputRef.current;
                              if (current5 != null) {
                                current5.dismissKeyboard();
                              }
                            }
                            const obj6 = {
                              title: intl19.string(tmp(1113).t.CvQ18w),
                              body: intl20.string(tmp(1113).t.WG5dyo),
                              children: null,
                              cancelText: intl21.string(tmp(1113).t.gm1Vej),
                              confirmText: intl22.string(tmp(1113).t.p89ACt),
                              onConfirm() {
                                                          obj = id(dependencyMap[23]);
                                                          obj.pinMessage(channel, message.id);
                                                          const AccessibilityAnnouncer = channel(dependencyMap[24]).AccessibilityAnnouncer;
                                                          const announce = AccessibilityAnnouncer.announce;
                                                          const intl = channel(dependencyMap[20]).intl;
                                                          announce(intl.string(channel(dependencyMap[20]).t.sCfDDl));
                                                        }
                            };
                            const show5 = id(5669).show;
                            id(5669);
                            intl19 = tmp(1113).intl;
                            intl20 = tmp(1113).intl;
                            intl21 = tmp(1113).intl;
                            intl22 = tmp(1113).intl;
                            show5(obj6);
                          } else {
                            const intl37 = tmp(1113).intl;
                            if (intl37.string(tmp(1113).t["Bse+F/"]) === label) {
                              if (chatInputRef != null) {
                                const current4 = chatInputRef.current;
                                if (current4 != null) {
                                  current4.dismissKeyboard();
                                }
                              }
                              const obj9 = {
                                title: intl15.string(tmp(1113).t["Bse+F/"]),
                                body: intl16.string(tmp(1113).t.NjEPp7),
                                children: null,
                                cancelText: intl17.string(tmp(1113).t.gm1Vej),
                                confirmText: intl18.string(tmp(1113).t.p89ACt),
                                onConfirm() {
                                                              obj = id(dependencyMap[23]);
                                                              return obj.unpinMessage(channel, message.id);
                                                            }
                              };
                              const show4 = id(5669).show;
                              id(5669);
                              intl15 = tmp(1113).intl;
                              intl16 = tmp(1113).intl;
                              intl17 = tmp(1113).intl;
                              intl18 = tmp(1113).intl;
                              show4(obj9);
                            } else {
                              const intl38 = tmp(1113).intl;
                              if (intl38.string(tmp(1113).t["lE/PG3"]) === label) {
                                const tmp144Result33 = id(6063);
                                const result2 = tmp144Result33.patchMessageGuildOfficial(id, id2, true);
                              } else {
                                const intl39 = tmp(1113).intl;
                                if (intl39.string(tmp(1113).t["2km5Gf"]) === label) {
                                  const tmp144Result34 = id(6063);
                                  const result3 = tmp144Result34.patchMessageGuildOfficial(id, id2, false);
                                } else {
                                  const intl40 = tmp(1113).intl;
                                  if (intl40.string(tmp(1113).t.xwMqD7) === label) {
                                    if (message.state === constants7.SENDING) {
                                      const tmp144Result35 = id(6565);
                                      tmp144Result35.cancelRequest(id2);
                                      const tmp144Result36 = id(6063);
                                      tmp144Result36.deleteMessage(id, id2, true);
                                    } else if (message.state === tmp95.SEND_FAILED) {
                                      const tmp144Result37 = id(6063);
                                      tmp144Result37.deleteMessage(id, id2, true);
                                    } else {
                                      if (chatInputRef != null) {
                                        const current3 = chatInputRef.current;
                                        if (current3 != null) {
                                          current3.dismissKeyboard();
                                        }
                                      }
                                      const obj13 = {
                                        title: intl11.string(tmp(1113).t.MWMcg7),
                                        body: intl12.string(tmp(1113).t.AMvpS4),
                                        children: null,
                                        cancelText: intl13.string(tmp(1113).t.gm1Vej),
                                        confirmText: intl14.string(tmp(1113).t.p89ACt),
                                        onConfirm() {
                                                                              id = message.id;
                                                                              obj = id(dependencyMap[18]);
                                                                              obj.deleteMessage(id, id, false);
                                                                            }
                                      };
                                      const show3 = id(5669).show;
                                      id(5669);
                                      intl11 = tmp(1113).intl;
                                      intl12 = tmp(1113).intl;
                                      intl13 = tmp(1113).intl;
                                      intl14 = tmp(1113).intl;
                                      show3(obj13);
                                    }
                                    const obj16 = { channel_id: id, guild_id, action_sheet_option: "delete", message_state: message.state };
                                    const tmp144Result39 = id(5621);
                                    tmp144Result39.trackWithMetadata(constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED, obj16);
                                  } else {
                                    const intl41 = tmp(1113).intl;
                                    if (intl41.string(tmp(1113).t["5911Lb"]) === label) {
                                      const uploaderFileForMessageId = UploadStore.getUploaderFileForMessageId(message.id);
                                      let items;
                                      if (uploaderFileForMessageId != null) {
                                        items = uploaderFileForMessageId.items;
                                      }
                                      const tmp144Result40 = id(12088);
                                      tmp144Result40(channel, message, items, SendMessageOptionsStore.getOptions(message.id));
                                      const obj17 = { channel_id: id, guild_id, action_sheet_option: "retry", message_state: message.state };
                                      const tmp144Result41 = id(5621);
                                      tmp144Result41.trackWithMetadata(constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED, obj17);
                                    } else {
                                      const intl42 = tmp(1113).intl;
                                      if (intl42.string(tmp(1113).t.JrGD7E) === label) {
                                        const contentMessage = message.getContentMessage();
                                        if (isMessageComponentsV2(contentMessage)) {
                                          const tmpResult39 = tmp(6172);
                                          const allTextDisplayContent = tmpResult39.getAllTextDisplayContent(contentMessage.components);
                                          if (null != allTextDisplayContent) {
                                            const tmpResult40 = tmp(7700);
                                            tmpResult40.copy(allTextDisplayContent);
                                          }
                                        } else {
                                          const tmpResult41 = tmp(7700);
                                          tmpResult41.copy(contentMessage.content);
                                        }
                                        const tmpResult42 = tmp(5952);
                                        tmpResult42.presentMessageCopied();
                                      } else {
                                        const intl43 = tmp(1113).intl;
                                        if (intl43.string(tmp(1113).t.lfIHs4) === label) {
                                          const tmpResult43 = tmp(11519);
                                          const result4 = tmpResult43.handleAddNewReactions(channel, id2);
                                        } else {
                                          const intl44 = tmp(1113).intl;
                                          if (intl44.string(tmp(1113).t.gHp0C4) === label) {
                                            if ("Preview" === actionSheetSource) {
                                              const tmpResult44 = tmp(11519);
                                              const result5 = tmpResult44.handleViewPreviewReactions(id2, id);
                                            } else {
                                              const obj18 = { messageId: id2, channelId: id, location: obj19 };
                                              obj19 = { object: constants2.MESSAGE_ACTION_SHEET };
                                              const tmpResult45 = tmp(11519);
                                              tmpResult45.handleViewReactions(obj18);
                                            }
                                          } else {
                                            const intl45 = tmp(1113).intl;
                                            if (intl45.string(tmp(1113).t.ZbtGBm) === label) {
                                              const tmpResult46 = tmp(11519);
                                              const result6 = tmpResult46.handleRemoveAllReactions(id, id2);
                                            } else {
                                              const intl46 = tmp(1113).intl;
                                              if (intl46.string(tmp(1113).t["g33r/P"]) === label) {
                                                !handleSendDM(message.author.id);
                                              } else {
                                                const intl47 = tmp(1113).intl;
                                                if (intl47.string(tmp(1113).t.Xrt5Po) === label) {
                                                  const obj20 = { message_id: id2, channel: channel.id };
                                                  const tmp144Result42 = id(1258);
                                                  tmp144Result42.track(constants.MESSAGE_LINK_COPIED, obj20);
                                                  const tmpResult47 = tmp(5849);
                                                  const channelPermalink = tmpResult47.getChannelPermalink(channel.guild_id, channel.id, id2);
                                                  if (null != channelPermalink) {
                                                    const tmpResult48 = tmp(7700);
                                                    tmpResult48.copy(channelPermalink);
                                                    const tmpResult49 = tmp(5952);
                                                    tmpResult49.presentLinkCopied();
                                                  }
                                                } else {
                                                  const intl48 = tmp(1113).intl;
                                                  if (intl48.string(tmp(1113).t.RpE9k7) === label) {
                                                    id(10891)(id, id2);
                                                  } else {
                                                    const intl49 = tmp(1113).intl;
                                                    if (intl49.string(tmp(1113).t["S/xNKV"]) === label) {
                                                      let mediaUrl;
                                                      if (selectedMedia != null) {
                                                        mediaUrl = selectedMedia.mediaUrl;
                                                      }
                                                      if (null != mediaUrl) {
                                                        const tmpResult50 = tmp(5854);
                                                        let closure_2 = tmpResult50.urlMatchesFileExtension(selectedMedia.mediaUrl, closure_16);
                                                        const tmp144Result43 = id(1382);
                                                        const toURLSafeResult = tmp144Result43.toURLSafe(selectedMedia.mediaUrl);
                                                        if (null != toURLSafeResult) {
                                                          let result7;
                                                          const obj31 = id2(9077);
                                                          const tmp62 = id2;
                                                          if (obj31.isRefreshableAttachmentUrl(toURLSafeResult)) {
                                                            const tmp62Result = tmp62(9077);
                                                            result7 = tmp62Result.maybeRefreshAttachmentUrl(selectedMedia.mediaUrl);
                                                          }
                                                          const nextPromise = result7.then((result) => {
                                                            obj = channel(dependencyMap[39]);
                                                            return obj.downloadMediaAssetWithContentType(result, closure_2 ? constants6.GIF : constants6.IMAGE, selectedMedia.contentType);
                                                          });
                                                          nextPromise.then(() => {
                                                            let tmp7;
                                                            obj = channel(dependencyMap[32]);
                                                            if (closure_2) {
                                                              obj.presentGifSaved();
                                                            } else {
                                                              obj.presentImageSaved();
                                                            }
                                                            const track = id(dependencyMap[17]).track;
                                                            const CONTEXT_MENU_IMAGE_SAVED = constants.CONTEXT_MENU_IMAGE_SAVED;
                                                            id(dependencyMap[17]);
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
                                                            obj = { title: intl.string(channel(dependencyMap[20]).t.cV3alD), body: intl2.string(channel(dependencyMap[20]).t.r4Zjzv), isDismissable: true };
                                                            const show = id(dependencyMap[19]).show;
                                                            id(dependencyMap[19]);
                                                            intl = channel(dependencyMap[20]).intl;
                                                            intl2 = channel(dependencyMap[20]).intl;
                                                            show(obj);
                                                            const track = id(dependencyMap[17]).track;
                                                            const CONTEXT_MENU_IMAGE_SAVE_FAILED = constants.CONTEXT_MENU_IMAGE_SAVE_FAILED;
                                                            id(dependencyMap[17]);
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
                                                        result7 = Promise.resolve(selectedMedia.mediaUrl);
                                                      }
                                                    } else {
                                                      const intl50 = tmp(1113).intl;
                                                      if (intl50.string(tmp(1113).t.JVuuz3) === label) {
                                                        let mediaUrl1;
                                                        if (selectedMedia != null) {
                                                          mediaUrl1 = selectedMedia.mediaUrl;
                                                        }
                                                        if (null != mediaUrl1) {
                                                          const tmpResult51 = tmp(8915);
                                                          const result8 = tmpResult51.downloadMediaAssetWithContentType(selectedMedia.mediaUrl, constants6.VIDEO, selectedMedia.contentType);
                                                          result8.then(() => {
                                                            obj = channel(dependencyMap[32]);
                                                            obj.presentVideoSaved();
                                                          }, () => {
                                                            let intl;
                                                            let intl2;
                                                            obj = { title: intl.string(channel(dependencyMap[20]).t.cV3alD), body: intl2.string(channel(dependencyMap[20]).t.r4Zjzv), isDismissable: true };
                                                            const show = id(dependencyMap[19]).show;
                                                            id(dependencyMap[19]);
                                                            intl = channel(dependencyMap[20]).intl;
                                                            intl2 = channel(dependencyMap[20]).intl;
                                                            show(obj);
                                                          });
                                                        }
                                                      } else {
                                                        const intl51 = tmp(1113).intl;
                                                        if (intl51.string(tmp(1113).t.vbAEaA) === label) {
                                                          let mediaUrl2;
                                                          if (selectedMedia != null) {
                                                            mediaUrl2 = selectedMedia.mediaUrl;
                                                          }
                                                          if (null != mediaUrl2) {
                                                            const obj21 = { href: mediaUrl2 };
                                                            const tmpResult52 = tmp(7975);
                                                            tmpResult52.handleClick(obj21);
                                                          }
                                                        } else {
                                                          const intl52 = tmp(1113).intl;
                                                          if (intl52.string(tmp(1113).t["92CPQ+"]) !== label) {
                                                            const intl53 = tmp(1113).intl;
                                                            if (intl53.string(tmp(1113).t["8xHmxo"]) !== label) {
                                                              const intl54 = tmp(1113).intl;
                                                              if (intl54.string(tmp(1113).t["5IEsGx"]) === label) {
                                                                const obj22 = { message, channel, chatInputRef, actionSource: "action_sheet" };
                                                                id(12095)(obj22);
                                                                if ("Preview" === actionSheetSource) {
                                                                  const tmpResult53 = tmp(5802);
                                                                  tmpResult53.transitionToMessage(channel.id, message.id);
                                                                  const _setTimeout = setTimeout;
                                                                  const timerId = setTimeout(() => {
                                                                    const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
                                                                    obj = { channelId: channel.id };
                                                                    return ComponentDispatch.dispatch(constants.TEXTAREA_FOCUS, obj);
                                                                  }, 500);
                                                                }
                                                              } else {
                                                                const intl55 = tmp(1113).intl;
                                                                if (intl55.string(tmp(1113).t.I3ltXO) === label) {
                                                                  const obj23 = { message, source: "long-press-sheet" };
                                                                  const tmpResult54 = tmp(9018);
                                                                  tmpResult54.openForwardModal(obj23);
                                                                } else {
                                                                  const intl56 = tmp(1113).intl;
                                                                  if (intl56.string(tmp(1113).t.rBIGBL) === label) {
                                                                    let id1;
                                                                    const openThreadCreationForMobile = id(8273).openThreadCreationForMobile;
                                                                    id(8273);
                                                                    if (message != null) {
                                                                      id1 = message.id;
                                                                    }
                                                                    const result9 = openThreadCreationForMobile(channel, id1, "Message");
                                                                    let result10 = null == message;
                                                                    if (!result10) {
                                                                      const navigateToCreateThread = tmp(5417).navigateToCreateThread;
                                                                      const guild_id3 = channel.guild_id;
                                                                      tmp(5417);
                                                                      const tmp144Result45 = id(11);
                                                                      result10 = navigateToCreateThread(guild_id3, tmp144Result45.castMessageIdAsChannelId(message.id));
                                                                    }
                                                                    if (!result10) {
                                                                      const transitionToGuild2 = tmp(1099).transitionToGuild;
                                                                      const guild_id4 = channel.guild_id;
                                                                      tmp(1099);
                                                                      const tmp144Result46 = id(11);
                                                                      transitionToGuild2(guild_id4, tmp144Result46.castMessageIdAsChannelId(message.id));
                                                                    }
                                                                  } else {
                                                                    const intl57 = tmp(1113).intl;
                                                                    if (intl57.string(tmp(1113).t["39d0Wj"]) === label) {
                                                                      const transitionToGuild = tmp(1099).transitionToGuild;
                                                                      const guild_id2 = channel.guild_id;
                                                                      tmp(1099);
                                                                      const tmp144Result47 = id(11);
                                                                      transitionToGuild(guild_id2, tmp144Result47.castMessageIdAsChannelId(message.id));
                                                                    } else {
                                                                      const intl58 = tmp(1113).intl;
                                                                      if (intl58.string(tmp(1113).t.PHjkRE) === label) {
                                                                        const tmp144Result48 = id(5671);
                                                                        tmp144Result48.hideActionSheet();
                                                                        const obj24 = { channel, commandType: tmp(2123).ApplicationCommandType.MESSAGE, commandTargetId: message.id };
                                                                        const navigateToContextMenuCommands = tmp(5417).navigateToContextMenuCommands;
                                                                        tmp(5417);
                                                                        const result11 = navigateToContextMenuCommands(obj24);
                                                                      } else {
                                                                        const intl59 = tmp(1113).intl;
                                                                        if (intl59.string(tmp(1113).t.tpxJto) === label) {
                                                                          const obj25 = { channelId: id, messageId: id2, displayToast: true, source: tmp(11606).SavedMessageSources.LONG_PRESS_ACTION_SHEET };
                                                                          const addOrUpdateSavedMessage = tmp(11597).addOrUpdateSavedMessage;
                                                                          tmp(11597);
                                                                          const result12 = addOrUpdateSavedMessage(obj25);
                                                                        } else {
                                                                          const intl60 = tmp(1113).intl;
                                                                          if (intl60.string(tmp(1113).t.SvXS1Z) === label) {
                                                                            const obj26 = { channelId: id, messageId: id2, displayToast: true };
                                                                            const tmpResult60 = tmp(11597);
                                                                            tmpResult60.removeSavedMessage(obj26);
                                                                          } else {
                                                                            const intl61 = tmp(1113).intl;
                                                                            if (intl61.string(tmp(1113).t.mJ3P0N) === label) {
                                                                              const obj27 = {
                                                                                createReminder(dueAt) {
                                                                                                                                                              obj = SavedMessageHelpers;
                                                                                                                                                              const obj2 = { channelId: id, messageId: id2, dueAt, displayToast: true, source: SavedMessageSources.SavedMessageSources.LONG_PRESS_ACTION_SHEET };
                                                                                                                                                              return obj.addOrUpdateSavedMessage(obj2);
                                                                                                                                                            },
                                                                                channelId: null,
                                                                                messageId: null,
                                                                                onBack
                                                                              };
                                                                              ({ channel_id: obj14.channelId, id: obj14.messageId } = message);
                                                                              const tmp144Result49 = id(5671);
                                                                              tmp144Result49.openLazy(tmp(2125)(11604, dependencyMap.paths), "MessageReminderDurationActionSheet", obj27);
                                                                            } else {
                                                                              const intl62 = tmp(1113).intl;
                                                                              if (intl62.string(tmp(1113).t.vrbqs1) === label) {
                                                                                const obj28 = {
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
                                                                                ({ channel_id: obj12.channelId, id: obj12.messageId } = message);
                                                                                const tmp144Result50 = id(5671);
                                                                                tmp144Result50.openLazy(tmp(2125)(11604, dependencyMap.paths), "MessageReminderDurationActionSheet", obj28);
                                                                              } else {
                                                                                const intl63 = tmp(1113).intl;
                                                                                if (intl63.string(tmp(1113).t.ZH7P2h) === label) {
                                                                                  if (null != selectedMedia) {
                                                                                    let id3;
                                                                                    if ("embed" === selectedMedia.sourceType) {
                                                                                      id3 = selectedMedia.source.id;
                                                                                    }
                                                                                    let id4;
                                                                                    if ("attachment" === selectedMedia.sourceType) {
                                                                                      id4 = selectedMedia.source.id;
                                                                                    }
                                                                                    let result13 = undefined !== id3 || undefined !== id4;
                                                                                    if (!result13) {
                                                                                      const tmpResult61 = tmp(8661);
                                                                                      result13 = tmpResult61.messageHasObscurableMedia(message);
                                                                                    }
                                                                                    if (result13) {
                                                                                      const obj29 = { channelId: null, messageId: null, attachmentId: id4, embedId: id3 };
                                                                                      ({ channel_id: obj10.channelId, id: obj10.messageId } = message);
                                                                                      const tmp144Result51 = id(5671);
                                                                                      tmp144Result51.openLazy(tmp(2125)(12089, dependencyMap.paths), closure_21, obj29);
                                                                                    }
                                                                                  }
                                                                                } else {
                                                                                  const intl64 = tmp(1113).intl;
                                                                                  if (intl64.string(tmp(1113).t.grdwwt) === label) {
                                                                                    const obj30 = { channelId: null, messageId: null };
                                                                                    ({ channel_id: obj7.channelId, id: obj7.messageId } = message);
                                                                                    const tmp144Result52 = id(12096);
                                                                                    tmp144Result52.endPollEarly(obj30);
                                                                                  } else {
                                                                                    const intl65 = tmp(1113).intl;
                                                                                    if (intl65.string(tmp(1113).t.Rjezbz) === label) {
                                                                                      const obj32 = { message, guildId: guild_id, onBack };
                                                                                      const tmp144Result53 = id(5671);
                                                                                      tmp144Result53.openLazy(tmp(2125)(12109, dependencyMap.paths), "AppInteractionInfoActionSheet", obj32);
                                                                                    } else {
                                                                                      const intl66 = tmp(1113).intl;
                                                                                      if (intl66.string(tmp(1113).t["4sxKOb"]) !== label) {
                                                                                        const intl67 = tmp(1113).intl;
                                                                                        if (intl67.string(tmp(1113).t.wUIMqa) !== label) {
                                                                                          const intl68 = tmp(1113).intl;
                                                                                          if (intl68.string(tmp(1113).t.kFwAsa) === label) {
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
                                                                                                title: intl3.string(tmp(1113).t.CbTIEo),
                                                                                                body: intl4.string(tmp(1113).t.faHmO3),
                                                                                                cancelText: intl5.string(tmp(1113).t["ETE/oC"]),
                                                                                                confirmText: intl6.string(tmp(1113).t.kFwAsa),
                                                                                                onConfirm() {
                                                                                                                                                                                              id = selectedMedia.source.id;
                                                                                                                                                                                              const attachments = message.attachments;
                                                                                                                                                                                              const found = attachments.filter((id) => id.id !== id);
                                                                                                                                                                                              obj = id(dependencyMap[18]);
                                                                                                                                                                                              const result = obj.patchMessageAttachments(id, message.id, found);
                                                                                                                                                                                            }
                                                                                              };
                                                                                              let show = id(5669).show;
                                                                                              id(5669);
                                                                                              intl3 = tmp(1113).intl;
                                                                                              intl4 = tmp(1113).intl;
                                                                                              intl5 = tmp(1113).intl;
                                                                                              intl6 = tmp(1113).intl;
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
                                                                                        title: intl7.string(tmp(1113).t.VL1KOk),
                                                                                        body: intl8.string(tmp(1113).t["vXZ+Fo"]),
                                                                                        cancelText: intl9.string(tmp(1113).t["ETE/oC"]),
                                                                                        confirmText: intl10.string(tmp(1113).t.YEHppG),
                                                                                        onConfirm() {
                                                                                                                                                                              obj = id(dependencyMap[18]);
                                                                                                                                                                              obj.suppressEmbeds(id, id2);
                                                                                                                                                                            }
                                                                                      };
                                                                                      const show2 = id(5669).show;
                                                                                      id(5669);
                                                                                      intl7 = tmp(1113).intl;
                                                                                      intl8 = tmp(1113).intl;
                                                                                      intl9 = tmp(1113).intl;
                                                                                      intl10 = tmp(1113).intl;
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
                                                          let flag = null != mediaUrl3;
                                                          if (flag) {
                                                            const tmpResult62 = tmp(7700);
                                                            tmpResult62.copy(mediaUrl3);
                                                            const tmpResult63 = tmp(5952);
                                                            tmpResult63.presentLinkCopied();
                                                            flag = true;
                                                          }
                                                          if (flag) {
                                                            let hostname;
                                                            let track = id(1258).track;
                                                            const CONTEXT_MENU_MEDIA_LINK_COPIED = constants.CONTEXT_MENU_MEDIA_LINK_COPIED;
                                                            id(1258);
                                                            if (null != mediaUrl3) {
                                                              const tmpResult64 = tmp(7978);
                                                              hostname = tmpResult64.getHostname(mediaUrl3);
                                                            }
                                                            const obj35 = { hostname };
                                                            const tmp49 = isStaticChannelRoute(id);
                                                            let tmp50;
                                                            if (!tmp49) {
                                                              tmp50 = id;
                                                            }
                                                            const obj36 = { channel_id: tmp50, channel_static_route: tmp51 };
                                                            tmp51 = undefined;
                                                            if (tmp49) {
                                                              tmp51 = id;
                                                            }
                                                            let merged = Object.assign(obj36);
                                                            track(CONTEXT_MENU_MEDIA_LINK_COPIED, obj35);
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
    }
    const tmpResult65 = tmp(11051);
    if (tmpResult65.canReportMessage(message)) {
      const tmpResult66 = tmp(8317);
      const result14 = tmpResult66.showReportModalForMessage(message, "mobile_message_action_sheet");
    }
  }
}
