// Module ID: 13142
// Function ID: 13143
// Name: useChatInputRefs
// Dependencies: [19, 8380, 6229, 8354, 11924, 10063, 1390, 10021, 1071, 6801, 5315, 6789, 5896, 12, 13143, 13145, 12590, 13146, 13147, 10061, 8377, 5898, 1633, 1505, 1382, 5899, 2025, 5824, 1259, 12227, 6133, 12228, 12589, 8725, 12588, 6625, 13148, 7064, 2]
// Exports: default

// Module 13142 (useChatInputRefs)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import MessageConstants from "MessageConstants" /* 5315 */;
import ChatInputUtils from "ChatInputUtils" /* 5896 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6133 */;
import StickersUtils from "StickersUtils" /* 6625 */;
import ChannelAutocompleteConstants from "ChannelAutocompleteConstants" /* 6801 */;
import DraftStore2 from "DraftStore" /* 8354 */;
import useChatBottomManagerUIStore from "useChatBottomManagerUIStore" /* 10021 */;
import LongPressMessageActionSheetUtils from "LongPressMessageActionSheetUtils" /* 12227 */;
import PendingReplyActionCreators from "PendingReplyActionCreators" /* 12228 */;
import ChatInputSendUtils from "ChatInputSendUtils" /* 12588 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13143 */;
import react_mod from "react" /* 19 */;
import ApplicationCommandStore from "ApplicationCommandStore" /* 8380 */;
import StickersStore from "StickersStore" /* 6229 */;
import EditMessageStore from "EditMessageStore" /* 11924 */;
import SlowmodeStore from "SlowmodeStore" /* 10063 */;
import UserStore from "UserStore" /* 1390 */;
import size from "module_2" /* 2 */;

const DraftStore = DraftStore2;
let chatInputActions, dependencyMap, map, scheduledMessage;

let react = react_mod;
const DraftType = DraftStore2.DraftType;
let closure_11 = useChatBottomManagerUIStore.updateChatInputContainerHeight;
const AnalyticEvents = Constants.AnalyticEvents;
const COMMAND_SENTINEL = ChannelAutocompleteConstants.COMMAND_SENTINEL;
const MessageSendLocation = MessageConstants.MessageSendLocation;
let result = size.fileFinishedImporting("modules/chat_input/native/useChatInputRefs.tsx");

export default function useChatInputRefs(chatInputProps) {
  let chatInputRightActions;
  chatInputProps = chatInputProps.chatInputProps;
  const chatInputTextFieldHeight = chatInputProps.chatInputTextFieldHeight;
  react = undefined;
  dependencyMap = react.useRef(null);
  react = react.useRef(null);
  const chatInputAppCommandManager = react.useRef(null);
  const chatInputAutocomplete = react.useRef(null);
  const chatInputCharCounter = react.useRef(null);
  const chatInputCover = react.useRef(null);
  const chatInputEmojiSuggestions = react.useRef(null);
  const chatInputNative = react.useRef(null);
  const chatInputSendButton = react.useRef(null);
  const useRef = react.useRef;
  map = new Map();
  const chatInputTextFlushedResponses = useRef(map);
  let tmp2 = chatInputTextFieldHeight(6789)(() => {
    const obj = ChatInputUtils;
    return obj.createInputRefTracker(chatInputProps.channel.id, chatInputProps.screenIndex);
  });
  let closure_12 = tmp2;
  const propsPrev = react.useRef(chatInputProps);
  const props = react.useRef(chatInputProps);
  let items = [chatInputProps];
  const effect = react.useEffect(() => {
    const tmp2 = chatInputProps;
    if (props.current.channel.id !== chatInputProps.channel.id) {
      const current = chatInput.current;
      if (current != null) {
        const result = current.flushPendingDraftSave();
      }
    }
    propsPrev.current = props.current;
    props.current = tmp2;
  }, items);
  let items1 = [chatInputProps.channel.id];
  const effect1 = react.useEffect(() => {
    ref.current.handledHereMention = false;
  }, items1);
  const items2 = [tmp2, chatInputProps.channel.id];
  const effect2 = react.useEffect(() => {
    let channel;
    closure_12.handleRef(chatInput.current, chatInputProps.channel.id);
    return () => {
      closure_1_12.handleRef(null, channel.channel.id);
    };
  }, items2);
  const state = react.useRef(chatInputTextFieldHeight(6789)(() => ({ editId: null, focused: false, selectionStart: 0, selectionEnd: 0, text: chatInputProps.defaultValue, textPrev: chatInputProps.defaultValue, textFieldContentSize: 0, textFieldHeight: chatInputTextFieldHeight })));
  const ref = react.useRef({ handledHereMention: false, sending: false });
  const items3 = [tmp2];
  const memo = react.useMemo(() => {
    let channelOnCooldown;
    let chatInputRef;
    let ref2;
    let ref3;
    let ref4;
    let obj = chatInputTextFieldHeight(chatInputActions[13]);
    let closure_0 = obj.throttle((arg0, arg1) => {
      const obj = chatInputTextFieldHeight(ref[14]);
      obj.updateTextBlocks(channelOnCooldown.current, arg0, arg1);
    }, 200);
    let obj2 = chatInputTextFieldHeight(chatInputActions[13]);
    let closure_1 = obj2.throttle((text) => {
      const current = props.current;
      const channel = current.channel;
      if (null == current.pendingEdit) {
        if (text.length > 0) {
          if (!text.startsWith(propsPrev)) {
            const obj = chatInputTextFieldHeight(ref[15]);
            obj.startTyping(channel.id);
          }
          const current2 = ref2.current;
          let applicationCommandManager;
          if (current2 != null) {
            applicationCommandManager = current2.getApplicationCommandManager();
          }
          let mentionGames;
          if (applicationCommandManager != null) {
            mentionGames = applicationCommandManager.getMentionGames();
          }
          let mentionTimestamps;
          if (applicationCommandManager != null) {
            mentionTimestamps = applicationCommandManager.getMentionTimestamps();
          }
          let result = text;
          if (null != mentionGames) {
            result = text;
            if (mentionGames.size > 0) {
              const obj3 = chatInputProps(ref[16]);
              result = obj3.serializeComposerGameMentions(text, mentionGames);
            }
          }
          let result1 = result;
          const tmp16 = null != mentionTimestamps && mentionTimestamps.size > 0;
          if (tmp16) {
            obj4 = chatInputProps(ref[16]);
            result1 = obj4.serializeComposerTimestampMentions(result, mentionTimestamps);
          }
          const obj5 = chatInputProps(ref[17]);
          const toDraftCommandResult = obj5.toDraftCommand(ref2.getActiveCommand(channel.id), result1);
          if (null == tmp) {
            if (!ref4.current.handledHereMention) {
              const tryUpdateSubscriptionForHereMention = chatInputProps(ref[18]).tryUpdateSubscriptionForHereMention;
              const tmp34 = chatInputProps(ref[18]);
              const obj7 = chatInputProps(ref[19]);
              if (tryUpdateSubscriptionForHereMention(text, obj7.getMaxMessageLength(), channel.guild_id, channel.id)) {
                tmp31.current.handledHereMention = true;
              }
            }
            const obj8 = chatInputTextFieldHeight(ref[20]);
            obj8.saveDraft(channel.id, result1, chatInputCover.ChannelMessage, toDraftCommandResult);
          } else {
            const obj6 = chatInputTextFieldHeight(ref[20]);
            obj6.saveDraft(channel.id, result1, chatInputCover.FirstThreadMessage, toDraftCommandResult);
          }
        }
        const obj2 = chatInputTextFieldHeight(ref[15]);
        obj2.stopTyping(channel.id);
      }
    }, 500);
    let obj3 = chatInputTextFieldHeight(chatInputActions[13]);
    chatInputActions = obj3.debounce((arg0) => {
      ref3(props.current.screenIndex, arg0);
    }, 32);
    let obj4 = {
      backspace() {
        const obj = chatInputTextFieldHeight(ref[14]);
        obj.backspace(channelOnCooldown.current);
      },
      blur() {
        const obj = chatInputTextFieldHeight(ref[14]);
        obj.blur(channelOnCooldown.current);
      },
      chatInputTrackerRegister() {
        closure_1_12.register();
      },
      chatInputTrackerUnregister() {
        closure_1_12.unregister();
      },
      clearText() {
        const current = chatInputRef.current;
        if (current != null) {
          current.setText("");
        }
      },
      closeCustomKeyboard() {
        const obj = chatInputProps(ref[21]);
        const keyboardType = obj.getKeyboardType();
        if (keyboardType !== chatInputProps(ref[22]).KeyboardTypes.SYSTEM) {
          const obj2 = { type: chatInputProps(ref[22]).KeyboardTypes.SYSTEM };
          const setKeyboardType = chatInputProps(ref[23]).setKeyboardType;
          chatInputProps(ref[23]);
          setKeyboardType(obj2);
        }
        const tmpResult3 = chatInputProps(ref[24]);
        if (!tmpResult3.isAndroid()) {
          obj4 = chatInputTextFieldHeight(ref[14]);
          obj4.closeCustomKeyboard(channelOnCooldown.current);
        }
        const tmpResult4 = chatInputProps(ref[25]);
        const result = tmpResult4.closePortalKeyboardRequest();
      },
      dismissKeyboard() {
        const obj = chatInputProps(ref[26]);
        const result = obj.dismissGlobalKeyboard();
        const current = chatInputRef.current;
        if (current != null) {
          current.closeCustomKeyboard();
        }
      },
      flushPendingDraftSave() {
        closure_1.flush();
      },
      focus() {
        const obj = chatInputTextFieldHeight(ref[14]);
        obj.focus(channelOnCooldown.current);
      },
      focusAccessibility(delay) {
        const obj = chatInputProps(ref[27]);
        const obj2 = { ref: channelOnCooldown, delay };
        const result = obj.setAccessibilityFocus(obj2);
      },
      focusPhotosButton() {
        const current = ref.current;
        if (current != null) {
          current.focusPhotosButton();
        }
      },
      getApplicationCommandManager() {
        const current = ref2.current;
        let applicationCommandManager;
        if (current != null) {
          applicationCommandManager = current.getApplicationCommandManager();
        }
        return applicationCommandManager;
      },
      getText() {
        return state.current.text;
      },
      handleCancelEditing() {
        let id;
        let obj3;
        const channel = props.current.channel;
        closure_1.cancel();
        const editingMessage = EditMessageStore.getEditingMessage(channel.id);
        if (null != editingMessage) {
          ({ id: obj2.channel_id, guild_id: obj2.guild_id } = channel);
          const obj = { message_id: editingMessage.id, channel_id: null, guild_id: null, context_action: "edit", reason: obj3.getContextBarCancelReason("edit", "cancel"), is_own_message: id === editingMessage.author.id };
          const track = AnalyticsUtilsDefault.track;
          const CHAT_CONTEXT_BAR_ACTION_CANCELED = AnalyticEvents.CHAT_CONTEXT_BAR_ACTION_CANCELED;
          AnalyticsUtilsDefault;
          obj3 = LongPressMessageActionSheetUtils;
          const currentUser = UserStore.getCurrentUser();
          id = undefined;
          const tmp6 = importDefault;
          if (currentUser != null) {
            id = currentUser.id;
          }
          track(CHAT_CONTEXT_BAR_ACTION_CANCELED, obj);
          const tmp6Result = tmp6(6133);
          tmp6Result.endEditMessage(channel.id);
        }
      },
      handlePressKey(arg0) {
        let channel;
        let pendingEdit;
        const current = props.current;
        ({ pendingEdit, channel } = current);
        const pendingReply = current.pendingReply;
        if ("\r" === arg0) {
          const current3 = chatInputRef.current;
          let str2;
          if (current3 != null) {
            str2 = current3.getText();
          }
          if (str2 == null) {
            str2 = "";
          }
          if (str2.trim().length > 0) {
            if (null != pendingEdit) {
              const current5 = tmp4.current;
              if (current5 != null) {
                current5.handleSaveEditing();
              }
            }
          }
          if (!tmp) {
            const current4 = tmp4.current;
            if (current4 != null) {
              current4.handleSend();
            }
          }
        } else if ("UIKeyInputEscape" === arg0) {
          if (null != pendingEdit) {
            const current2 = chatInputRef.current;
            if (current2 != null) {
              current2.handleCancelEditing();
            }
          } else if (null != pendingReply) {
            const obj = chatInputProps(ref[31]);
            obj.deletePendingReply(channel.id);
          }
        }
      },
      handleSaveEditing(text) {
        function handleSaveEditing(text) {
          const current = chatInputRef.current;
          let result;
          if (current != null) {
            const applicationCommandManager = current.getApplicationCommandManager();
            if (applicationCommandManager != null) {
              result = applicationCommandManager.flagUnresolvedMentionInputs(text);
            }
          }
          if (true !== result) {
            const channel = props.current.channel;
            closure_1_1.cancel();
            const obj6 = editingMessage;
            editingMessage = editingMessage.getEditingMessage(channel.id);
            if (null != editingMessage) {
              const obj = { channel, isEdit: true };
              const obj7 = chatInputProps(chatInputActions[32]);
              const handleLegacyCommandsResult = obj7.handleLegacyCommands(text, obj);
              let content1;
              const tmp23 = chatInputProps;
              if (handleLegacyCommandsResult != null) {
                content1 = handleLegacyCommandsResult.content;
              }
              let content = text;
              if (null != content1) {
                content = handleLegacyCommandsResult.content;
              }
              if (content !== obj6.getEditingTextValue(channel.id)) {
                const current3 = tmp.current;
                let applicationCommandManager1;
                if (current3 != null) {
                  applicationCommandManager1 = current3.getApplicationCommandManager();
                }
                let mentionGames;
                if (applicationCommandManager1 != null) {
                  mentionGames = applicationCommandManager1.getMentionGames();
                }
                let mentionTimestamps;
                if (applicationCommandManager1 != null) {
                  mentionTimestamps = applicationCommandManager1.getMentionTimestamps();
                }
                let result1 = content;
                if (null != mentionTimestamps) {
                  result1 = content;
                  if (mentionTimestamps.size > 0) {
                    const tmp23Result = tmp23(chatInputActions[16]);
                    result1 = tmp23Result.serializeComposerTimestampMentions(content, mentionTimestamps);
                  }
                }
                const obj3 = chatInputTextFieldHeight(chatInputActions[33]);
                const parsed = obj3.parse(channel, result1, undefined, mentionGames);
                const tmp8 = chatInputTextFieldHeight;
                if (parsed.content !== editingMessage.content) {
                  const tmp8Result = tmp8(chatInputActions[30]);
                  tmp8Result.editMessage(channel.id, editingMessage.id, parsed);
                }
                if (applicationCommandManager1 != null) {
                  const result2 = applicationCommandManager1.clearTimestampMentions();
                }
              }
              const obj5 = chatInputTextFieldHeight(chatInputActions[30]);
              obj5.endEditMessage(channel.id);
              const current2 = tmp.current;
              if (current2 != null) {
                current2.showSideActions();
              }
            }
          }
        }
        if (null == text) {
          let obj = ChatInputNativeCommandsDefault;
          text = obj.getText(channelOnCooldown.current, ref3.current, handleSaveEditing);
        } else {
          handleSaveEditing(text);
        }
      },
      handleSend() {
        let threadCreationCallback;
        const tmp = ref4;
        if (!ref4.current.sending) {
          tmp.current.sending = true;
          threadCreationCallback.cancel();
          threadCreationCallback = props.current.threadCreationCallback;
          if (null != threadCreationCallback) {
            let obj2 = chatInputTextFieldHeight(ref[14]);
            const text = obj2.getText(channelOnCooldown.current, ref3.current, (text) => {
              let obj2;
              const current = chatInputRef.current;
              let result;
              if (current != null) {
                const applicationCommandManager = current.getApplicationCommandManager();
                if (applicationCommandManager != null) {
                  result = applicationCommandManager.flagUnresolvedMentionInputs(text);
                }
              }
              if (true !== result) {
                const obj = { text, params: obj2 };
                obj2 = { chatInputRef };
                const chatInputValidateContentLength = ChatInputSendUtils.chatInputValidateContentLength;
                ChatInputSendUtils;
                const merged = Object.assign(ref.current);
                const result1 = chatInputValidateContentLength(obj);
                const tmp6 = require;
                if (null != result1) {
                  const obj3 = { text: result1.content, threadCreationCallback };
                  const tmp6Result = tmp6(12588);
                  const result2 = tmp6Result.chatInputCreateThread(obj3);
                  const current2 = chatInputRef.current;
                  if (current2 != null) {
                    const applicationCommandManager1 = current2.getApplicationCommandManager();
                    if (applicationCommandManager1 != null) {
                      const result3 = applicationCommandManager1.clearTimestampMentions();
                    }
                  }
                }
              }
            });
            tmp.current.sending = false;
          } else {
            let current = chatInputRef.current;
            let applicationCommandManager = current.getApplicationCommandManager();
            let sendCommandResult;
            if (applicationCommandManager != null) {
              let tmp6 = state;
              sendCommandResult = applicationCommandManager.sendCommand(state.current.text, tmp4.current.channel, (command, optionValues) => {
                let obj2;
                let obj3;
                const obj = { applicationCommand: obj2, params: obj3 };
                obj2 = { command, optionValues };
                obj3 = { chatInputRef };
                const chatInputSendApplicationCommand = threadCreationCallback(closure_2[34]).chatInputSendApplicationCommand;
                threadCreationCallback(closure_2[34]);
                const merged = Object.assign(ref.current);
                const result = chatInputSendApplicationCommand(obj);
              });
            }
            if (!sendCommandResult) {
              let obj = chatInputTextFieldHeight(ref[14]);
              const text1 = obj.getText(channelOnCooldown.current, ref3.current, (text) => {
                let obj3;
                if (null != props.current.pendingEdit) {
                  closure_1_1.cancel();
                  const current = chatInputRef.current;
                  if (current != null) {
                    current.handleSaveEditing(text);
                  }
                } else {
                  const current3 = chatInputRef.current;
                  let result;
                  if (current3 != null) {
                    const applicationCommandManager = current3.getApplicationCommandManager();
                    if (applicationCommandManager != null) {
                      result = applicationCommandManager.flagUnresolvedMentionInputs(text);
                    }
                  }
                  if (true !== result) {
                    closure_1_1.cancel();
                    const obj = { text, params: obj3 };
                    obj3 = { chatInputRef };
                    const chatInputHandleSendText = chatInputProps(chatInputActions[34]).chatInputHandleSendText;
                    chatInputProps(chatInputActions[34]);
                    const merged = Object.assign(tmp.current);
                    const result1 = chatInputHandleSendText(obj);
                  }
                }
                const obj2 = chatInputProps(chatInputActions[21]);
                const keyboardType = obj2.getKeyboardType();
                if (keyboardType === chatInputProps(chatInputActions[22]).KeyboardTypes.SYSTEM) {
                  const current2 = chatInputRef.current;
                  current2.focus();
                }
              });
            }
            tmp.current.sending = false;
          }
        }
      },
      handleSelectGIF(url) {
        let channel;
        let scheduledTimestamp;
        let threadCreationCallback;
        url = url.url;
        const current = ref.current;
        ({ channel, threadCreationCallback } = current);
        const pendingReply = current.pendingReply;
        const isChannelOnCooldownResult = channelOnCooldown.isChannelOnCooldown(channel) || 0 === url.length;
        if (!isChannelOnCooldownResult) {
          if (null != threadCreationCallback) {
            const result = threadCreationCallback(url);
          } else {
            const id = channel.id;
            const sendMessage = chatInputTextFieldHeight(ref[30]).sendMessage;
            const tmp16 = chatInputTextFieldHeight(ref[30]);
            const obj2 = chatInputTextFieldHeight(ref[33]);
            const parsed = obj2.parse(channel, url);
            const obj3 = { location: ref.GIF_REPLY, scheduledTimestamp };
            obj4 = chatInputTextFieldHeight(ref[30]);
            const merged = Object.assign(obj4.getSendMessageOptionsForReply(pendingReply));
            scheduledMessage = scheduledMessage.getScheduledMessage(channel.id);
            scheduledTimestamp = undefined;
            const tmp15 = ref;
            if (scheduledMessage != null) {
              scheduledTimestamp = scheduledMessage.scheduledTimestamp;
            }
            sendMessage(id, parsed, true, obj3);
            const obj = chatInputProps(tmp15[31]);
            obj.deletePendingReply(channel.id);
          }
          const current2 = chatInputRef.current;
          current2.dismissKeyboard();
        }
      },
      handleSelectSticker(sticker, tokenStart) {
        let channel;
        let obj2;
        let scheduledTimestamp;
        let threadCreationCallback;
        const current = props.current;
        ({ channel, threadCreationCallback } = current);
        const pendingReply = current.pendingReply;
        const tmp = props;
        if (!SlowmodeStore.isChannelOnCooldown(channel)) {
          if (null != sticker) {
            const obj7 = StickersUtils;
            if (obj7.isStandardSticker(sticker)) {
              if (null == StickersStore.getStickerPack(sticker.pack_id)) {
                return false;
              }
            }
            const current2 = state.current;
            const text = current2.text;
            const current3 = chatInputRef.current;
            let result;
            const selectionEnd = current2.selectionEnd;
            if (current3 != null) {
              const applicationCommandManager = current3.getApplicationCommandManager();
              if (applicationCommandManager != null) {
                result = applicationCommandManager.flagUnresolvedMentionInputs(text);
              }
            }
            if (true === result) {
              return false;
            } else {
              let sum = text;
              if (null != tokenStart) {
                const substr = text.slice(0, tokenStart);
                sum = substr + text.slice(selectionEnd);
              }
              const obj = { text: sum, params: obj2 };
              obj2 = { chatInputRef };
              const chatInputValidateContentLength = ChatInputSendUtils.chatInputValidateContentLength;
              ChatInputSendUtils;
              const merged = Object.assign(tmp.current);
              const result1 = chatInputValidateContentLength(obj);
              let flag2 = null != result1;
              if (flag2) {
                closure_1.cancel();
                if (null != threadCreationCallback) {
                  const items = [sticker.id];
                  const result2 = threadCreationCallback(sum, items);
                } else {
                  const id = channel.id;
                  const items1 = [sticker.id];
                  const sendStickers = MessageActionCreatorsDefault.sendStickers;
                  const obj3 = { location: MessageSendLocation.STICKER_REPLY, scheduledTimestamp };
                  const obj9 = MessageActionCreatorsDefault;
                  const merged1 = Object.assign(obj9.getSendMessageOptionsForReply(pendingReply));
                  scheduledMessage = DraftStore.getScheduledMessage(channel.id);
                  scheduledTimestamp = undefined;
                  const tmp34 = importDefault;
                  if (scheduledMessage != null) {
                    scheduledTimestamp = scheduledMessage.scheduledTimestamp;
                  }
                  sendStickers(id, items1, result1, obj3);
                  const current4 = tmp6.current;
                  if (current4 != null) {
                    const applicationCommandManager1 = current4.getApplicationCommandManager();
                    if (applicationCommandManager1 != null) {
                      const result3 = applicationCommandManager1.clearTimestampMentions();
                    }
                  }
                  const tmp31Result2 = PendingReplyActionCreators;
                  tmp31Result2.deletePendingReply(channel.id);
                  const tmp34Result = tmp34(8377);
                  tmp34Result.saveDraft(channel.id, "", DraftType.ChannelMessage);
                  const current5 = tmp6.current;
                  if (current5 != null) {
                    current5.clearText();
                  }
                  const current6 = tmp6.current;
                  if (current6 != null) {
                    current6.showSideActions();
                  }
                }
                const current7 = tmp6.current;
                current7.dismissKeyboard();
                flag2 = true;
              }
              return flag2;
            }
          }
        }
        return false;
      },
      hideSideActions() {
        const current = ref.current;
        if (current != null) {
          current.onDismissActions(state.current.focused);
        }
        const current2 = obj4.current;
        if (current2 != null) {
          current2.onDismissActions(state.current.focused);
        }
      },
      handleTextChanged(text) {
        closure_1(text);
      },
      insertText(addTimestampMentionResult, tokenStart, flag, items1, selectionEnd) {
        let editId;
        let text;
        let selectionStart = tokenStart;
        if (null == tokenStart) {
          selectionStart = state.current.selectionStart;
        }
        if (selectionEnd == null) {
          selectionEnd = state.current.selectionEnd;
        }
        const current = chatInputRef.current;
        const replaceRange = current.replaceRange;
        const obj = { location: selectionStart, length: Math.max(0, selectionEnd - selectionStart), text, nodes: items1, editId };
        text = addTimestampMentionResult;
        if (flag) {
          text = `${addTimestampMentionResult} `;
        }
        editId = state.current.editId;
        replaceRange(obj);
      },
      isFocused() {
        return state.current.focused;
      },
      openCustomKeyboard(keyboardParams) {
        let channel;
        let secondaryTextFieldRef;
        ({ channel, secondaryTextFieldRef } = props.current);
        const obj = { channelId: channel.id, chatInputRef, chatInputNativeRef: channelOnCooldown, keyboardParams, secondaryTextFieldRef };
        chatInputTextFieldHeight(ref[36])(obj);
      },
      openSystemKeyboard() {
        const obj = chatInputProps(ref[21]);
        const keyboardType = obj.getKeyboardType();
        let keyboardIsOpen = keyboardType === chatInputProps(ref[22]).KeyboardTypes.SYSTEM;
        if (keyboardIsOpen) {
          const tmpResult = chatInputProps(ref[37]);
          keyboardIsOpen = tmpResult.getKeyboardIsOpen({ includeCustomKeyboard: false });
        }
        if (!keyboardIsOpen) {
          const obj2 = { type: chatInputProps(ref[22]).KeyboardTypes.SYSTEM, context: { keyboardWillOpen: true } };
          const setKeyboardType = chatInputProps(ref[23]).setKeyboardType;
          chatInputProps(ref[23]);
          setKeyboardType(obj2);
          obj4 = chatInputTextFieldHeight(ref[14]);
          obj4.openSystemKeyboard(channelOnCooldown.current);
        }
      },
      replaceRange(arg0) {
        const obj = chatInputTextFieldHeight(ref[14]);
        obj.replaceRange(channelOnCooldown.current, arg0);
      },
      setSelectedRange(arg0, arg1) {
        const obj = chatInputTextFieldHeight(ref[14]);
        obj.setSelectedRange(channelOnCooldown.current, arg0, arg1);
      },
      setText(arg0) {
        const obj = chatInputTextFieldHeight(ref[14]);
        obj.setText(channelOnCooldown.current, arg0);
      },
      showSideActions() {
        const current = ref.current;
        if (current != null) {
          current.onShowActions(state.current.focused);
        }
        const current2 = obj4.current;
        if (current2 != null) {
          current2.onShowActions(state.current.focused);
        }
      },
      updateNativeTextBlocksThrottled(chatInputNodes, editId) {
        closure_0(chatInputNodes, editId);
      },
      updateChatInputContainerHeightDebounced(height) {
        ref(height);
      }
    };
    let obj5 = {
      chatInputRefObject: obj4,
      chatInputRefObjectCallback() {
        return obj4;
      }
    };
    return obj5;
  }, items3);
  const chatInputRefObjectCallback = memo.chatInputRefObjectCallback;
  const chatInput = react.useRef(memo.chatInputRefObject);
  const imperativeHandle = react.useImperativeHandle(ref, chatInputRefObjectCallback);
  return react.useMemo(() => ({ chatInput, chatInputCharCounter, chatInputCover, chatInputActions, chatInputRightActions, chatInputAutocomplete, chatInputEmojiSuggestions, chatInputAppCommandManager, chatInputNative, chatInputSendButton, chatInputTextFlushedResponses, props, propsPrev, state }), []);
};
