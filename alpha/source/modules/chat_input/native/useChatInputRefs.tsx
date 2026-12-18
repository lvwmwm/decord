// Module ID: 13239
// Function ID: 13240
// Name: useChatInputRefs
// Dependencies: [19, 8405, 6254, 8377, 11957, 10091, 1391, 10049, 1071, 6826, 5332, 5327, 575, 6814, 5921, 12, 13240, 10089, 8750, 12689, 12687, 13242, 7503, 13243, 12686, 13244, 13245, 8402, 5923, 1634, 1506, 1382, 5924, 2026, 5848, 1259, 12270, 6158, 12271, 12685, 12684, 6650, 13246, 7089, 504, 8560, 2]
// Exports: default

// Module 13239 (useChatInputRefs)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import MessageConstants from "MessageConstants" /* 5332 */;
import ChatInputUtils from "ChatInputUtils" /* 5921 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6158 */;
import StickersUtils from "StickersUtils" /* 6650 */;
import ChannelAutocompleteConstants from "ChannelAutocompleteConstants" /* 6826 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7503 */;
import DraftStore2 from "DraftStore" /* 8377 */;
import FakePlaceholderPrivateChannel from "FakePlaceholderPrivateChannel" /* 8560 */;
import MessageParser from "MessageParser" /* 8750 */;
import useChatBottomManagerUIStore from "useChatBottomManagerUIStore" /* 10049 */;
import useMessageMaxLength from "useMessageMaxLength" /* 10089 */;
import LongPressMessageActionSheetUtils from "LongPressMessageActionSheetUtils" /* 12270 */;
import PendingReplyActionCreators from "PendingReplyActionCreators" /* 12271 */;
import ChatInputSendUtils from "ChatInputSendUtils" /* 12684 */;
import ChatInputParser from "ChatInputParser" /* 12687 */;
import ChatInputContentLength from "ChatInputContentLength" /* 12689 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13240 */;
import CharacterLimitOverflowExperiment2 from "CharacterLimitOverflowExperiment" /* 13242 */;
import react_mod from "react" /* 19 */;
import ApplicationCommandStore from "ApplicationCommandStore" /* 8405 */;
import StickersStore from "StickersStore" /* 6254 */;
import EditMessageStore from "EditMessageStore" /* 11957 */;
import SlowmodeStore from "SlowmodeStore" /* 10091 */;
import UserStore from "UserStore" /* 1391 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

const DraftStore = DraftStore2;
let _undefined, c0, c1, chatInputActions, dependencyMap, map;

let obj2;
let react = react_mod;
const DraftType = DraftStore2.DraftType;
let closure_11 = useChatBottomManagerUIStore.updateChatInputContainerHeight;
const AnalyticEvents = Constants.AnalyticEvents;
const COMMAND_SENTINEL = ChannelAutocompleteConstants.COMMAND_SENTINEL;
const MessageSendLocation = MessageConstants.MessageSendLocation;
let obj = { overflow: obj2 };
obj2 = { color: nativeDefault.colors.TEXT_FEEDBACK_CRITICAL };
let closure_15 = createStyles.createStyles(obj);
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
  const ref = react.useRef(null);
  let closure_13 = react.useRef(null);
  let tmp2 = chatInputTextFieldHeight(6814)(() => {
    const obj = ChatInputUtils;
    return obj.createInputRefTracker(chatInputProps.channel.id, chatInputProps.screenIndex);
  });
  let closure_14 = tmp2;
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
    ref2.current.handledHereMention = false;
  }, items1);
  const items2 = [tmp2, chatInputProps.channel.id];
  const effect2 = react.useEffect(() => {
    let channel;
    closure_14.handleRef(chatInput.current, chatInputProps.channel.id);
    return () => {
      closure_1_14.handleRef(null, channel.channel.id);
    };
  }, items2);
  const state = react.useRef(chatInputTextFieldHeight(6814)(() => ({ editId: null, focused: false, selectionStart: 0, selectionEnd: 0, text: chatInputProps.defaultValue, textPrev: chatInputProps.defaultValue, textFieldContentSize: 0, textFieldHeight: chatInputTextFieldHeight })));
  const ref2 = react.useRef({ handledHereMention: false, sending: false });
  const items3 = [tmp2];
  const memo = react.useMemo(() => {
    let chatInputRef;
    let closure_2;
    let ref3;
    let ref4;
    function chatInputSetOverflowNode(current) {
      const current1 = ref2.current;
      ref2.current = current;
      let _location;
      if (current1 != null) {
        _location = current1.location;
      }
      let _location1;
      if (current != null) {
        _location1 = current.location;
      }
      if (_location !== _location1) {
        current = updateContentLength.current;
        let applicationCommandManager;
        if (current != null) {
          applicationCommandManager = current.getApplicationCommandManager();
        }
        let chatInputNodes;
        const tmp7 = closure_2;
        if (applicationCommandManager != null) {
          chatInputNodes = applicationCommandManager.chatInputNodes;
        }
        if (chatInputNodes == null) {
          chatInputNodes = [];
        }
        tmp7(chatInputNodes, state.current.editId);
      }
    }
    function updateContentLength(text) {
      const channel = props.current.channel;
      const current = updateContentLength.current;
      let applicationCommandManager;
      if (current != null) {
        applicationCommandManager = current.getApplicationCommandManager();
      }
      const obj = useMessageMaxLength;
      const maxMessageLength = obj.getMaxMessageLength();
      if (_undefined == null) {
        const tmp2Result = MessageParser;
        _undefined = tmp2Result.createParserStateCache();
      }
      let mentionGames;
      const getComposerContentLengthAndOverflow = ChatInputContentLength.getComposerContentLengthAndOverflow;
      const get = _undefined.get;
      ChatInputContentLength;
      if (applicationCommandManager != null) {
        mentionGames = applicationCommandManager.getMentionGames();
      }
      const composerContentLengthAndOverflow = getComposerContentLengthAndOverflow(channel, text, applicationCommandManager, maxMessageLength, get(channel, mentionGames));
      const overflowStart = composerContentLengthAndOverflow.overflowStart;
      let tmp9 = null;
      const contentLength = composerContentLengthAndOverflow.contentLength;
      if (null != overflowStart) {
        const current2 = ref3.current;
        tmp9 = null;
        if (null != current2) {
          tmp9 = { type: ChatInputParser.ChatInputNodeType.OVERFLOW, location: overflowStart, length: text.length - overflowStart, style: current2 };
          const obj2 = { type: ChatInputParser.ChatInputNodeType.OVERFLOW, location: overflowStart, length: text.length - overflowStart, style: current2 };
        }
      }
      chatInputSetOverflowNode(tmp9);
      let tmp12 = null;
      if (null != tmp9) {
        tmp12 = { start: tmp9.location, end: text.length };
        const obj3 = { start: tmp9.location, end: text.length };
      }
      const current3 = chatInputCharCounter.current;
      if (current3 != null) {
        const result = current3.onMessageLengthChanged(contentLength, tmp12);
      }
      return tmp12;
    }
    function updateCurrentContentLength() {
      c1 = undefined;
      const text = state.current.text;
      const channel = props.current.channel;
      const obj = useMessageMaxLength;
      const maxMessageLength = obj.getMaxMessageLength();
      let enabled = null == ApplicationCommandStore.getActiveCommand(channel.id);
      if (enabled) {
        const length = text.length;
        const tmpResult = ChatInputContentLength;
        enabled = length >= maxMessageLength - tmpResult.getCharCounterWarningThreshold(maxMessageLength);
      }
      if (enabled) {
        enabled = text.length <= 20000;
      }
      if (enabled) {
        const CharacterLimitOverflowExperiment = tmp(13242).CharacterLimitOverflowExperiment;
        enabled = CharacterLimitOverflowExperiment.getConfig({ location: "ChatInput" }).enabled;
      }
      if (enabled) {
        updateContentLength(text);
      } else {
        chatInputSetOverflowNode(null);
        const current = chatInputCharCounter.current;
        if (current != null) {
          const result = current.onMessageLengthChanged(text.length, null);
        }
      }
    }
    refreshContentLength = function refreshContentLength(arg0) {
      let flag = arg0;
      if (arg0 === undefined) {
        flag = false;
      }
      const obj = c1;
      if (c1 != null) {
        obj.cancel();
      }
      c1 = undefined;
      const text = state.current.text;
      const channel = props.current.channel;
      const obj2 = useMessageMaxLength;
      const maxMessageLength = obj2.getMaxMessageLength();
      let enabled = null == ApplicationCommandStore.getActiveCommand(channel.id);
      if (enabled) {
        const length = text.length;
        const tmp2Result = ChatInputContentLength;
        enabled = length >= maxMessageLength - tmp2Result.getCharCounterWarningThreshold(maxMessageLength);
      }
      if (enabled) {
        enabled = text.length <= 20000;
      }
      if (enabled) {
        const CharacterLimitOverflowExperiment = tmp2(13242).CharacterLimitOverflowExperiment;
        enabled = CharacterLimitOverflowExperiment.getConfig({ location: "ChatInput" }).enabled;
      }
      if (enabled) {
        if (flag) {
          closure_6.cancel();
          const tmp15 = updateContentLength(text);
          closure_2.flush();
          return tmp15;
        } else {
          closure_6();
        }
      } else {
        closure_6.cancel();
        chatInputSetOverflowNode(null);
        const current = closure_6.current;
        if (current != null) {
          const result = current.onMessageLengthChanged(text.length, null);
        }
        if (flag) {
          closure_2.flush();
        }
      }
      return null;
    };
    let obj = chatInputTextFieldHeight(chatInputActions[15]);
    chatInputActions = obj.throttle((arg0, arg1) => {
      const current = ref2.current;
      let tmp3 = arg0;
      const updateTextBlocks = chatInputTextFieldHeight(chatInputActions[16]).updateTextBlocks;
      const current2 = channelOnCooldown.current;
      chatInputTextFieldHeight(chatInputActions[16]);
      if (null != current) {
        const items = [];
        items[HermesBuiltin.arraySpread(items, arg0, 0)] = current;
        tmp3 = items;
      }
      updateTextBlocks(current2, tmp3, arg1);
    }, 200);
    let obj2 = chatInputTextFieldHeight(chatInputActions[15]);
    let closure_6 = obj2.throttle(() => {
      if (state.current.text.length > 10000) {
        const obj2 = RunAfterInteractionsUtils;
        c1 = obj2.runAfterInteractions(updateCurrentContentLength);
      } else {
        c1 = undefined;
        const text = tmp.current.text;
        const channel = props.current.channel;
        const obj3 = useMessageMaxLength;
        const maxMessageLength = obj3.getMaxMessageLength();
        let enabled = null == ApplicationCommandStore.getActiveCommand(channel.id);
        if (enabled) {
          const length = text.length;
          const obj = ChatInputContentLength;
          enabled = length >= maxMessageLength - obj.getCharCounterWarningThreshold(maxMessageLength);
        }
        if (enabled) {
          enabled = text.length <= 20000;
        }
        if (enabled) {
          const CharacterLimitOverflowExperiment = CharacterLimitOverflowExperiment2.CharacterLimitOverflowExperiment;
          enabled = CharacterLimitOverflowExperiment.getConfig({ location: "ChatInput" }).enabled;
        }
        if (enabled) {
          updateContentLength(text);
        } else {
          chatInputSetOverflowNode(null);
          const current = chatInputCharCounter.current;
          if (current != null) {
            const result = current.onMessageLengthChanged(text.length, null);
          }
        }
      }
    }, 200);
    let obj3 = chatInputTextFieldHeight(chatInputActions[15]);
    let closure_8 = obj3.throttle((content) => {
      const current = props.current;
      const channel = current.channel;
      if (null == current.pendingEdit) {
        if (content.length > 0) {
          if (!content.startsWith(closure_13)) {
            const obj = chatInputTextFieldHeight(chatInputActions[23]);
            obj.startTyping(channel.id);
          }
          const current2 = updateContentLength.current;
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
          let result = content;
          if (null != mentionGames) {
            result = content;
            if (mentionGames.size > 0) {
              const obj3 = chatInputProps(chatInputActions[24]);
              result = obj3.serializeComposerGameMentions(content, mentionGames);
            }
          }
          let result1 = result;
          const tmp16 = null != mentionTimestamps && mentionTimestamps.size > 0;
          if (tmp16) {
            const obj4 = chatInputProps(chatInputActions[24]);
            result1 = obj4.serializeComposerTimestampMentions(result, mentionTimestamps);
          }
          obj5 = chatInputProps(chatInputActions[25]);
          const toDraftCommandResult = obj5.toDraftCommand(updateContentLength.getActiveCommand(channel.id), result1);
          if (null == tmp) {
            if (!ref4.current.handledHereMention) {
              const tryUpdateSubscriptionForHereMention = chatInputProps(chatInputActions[26]).tryUpdateSubscriptionForHereMention;
              const tmp34 = chatInputProps(chatInputActions[26]);
              const obj7 = chatInputProps(chatInputActions[17]);
              if (tryUpdateSubscriptionForHereMention(content, obj7.getMaxMessageLength(), channel.guild_id, channel.id)) {
                tmp31.current.handledHereMention = true;
              }
            }
            const obj8 = chatInputTextFieldHeight(chatInputActions[27]);
            obj8.saveDraft(channel.id, result1, refreshContentLength.ChannelMessage, toDraftCommandResult);
          } else {
            const obj6 = chatInputTextFieldHeight(chatInputActions[27]);
            obj6.saveDraft(channel.id, result1, refreshContentLength.FirstThreadMessage, toDraftCommandResult);
          }
        }
        const obj2 = chatInputTextFieldHeight(chatInputActions[23]);
        obj2.stopTyping(channel.id);
      }
    }, 500);
    let obj4 = chatInputTextFieldHeight(chatInputActions[15]);
    const channelOnCooldown = obj4.debounce((arg0) => {
      ref(props.current.screenIndex, arg0);
    }, 32);
    let obj5 = {
      backspace() {
        const obj = chatInputTextFieldHeight(chatInputActions[16]);
        obj.backspace(channelOnCooldown.current);
      },
      blur() {
        const obj = chatInputTextFieldHeight(chatInputActions[16]);
        obj.blur(channelOnCooldown.current);
      },
      chatInputTrackerRegister() {
        closure_1_14.register();
      },
      chatInputTrackerUnregister() {
        closure_1_14.unregister();
      },
      clearText() {
        const current = chatInputRef.current;
        if (current != null) {
          current.setText("");
        }
      },
      closeCustomKeyboard() {
        const obj = chatInputProps(chatInputActions[28]);
        const keyboardType = obj.getKeyboardType();
        if (keyboardType !== chatInputProps(chatInputActions[29]).KeyboardTypes.SYSTEM) {
          const obj2 = { type: chatInputProps(chatInputActions[29]).KeyboardTypes.SYSTEM };
          const setKeyboardType = chatInputProps(chatInputActions[30]).setKeyboardType;
          chatInputProps(chatInputActions[30]);
          setKeyboardType(obj2);
        }
        const tmpResult3 = chatInputProps(chatInputActions[31]);
        if (!tmpResult3.isAndroid()) {
          const obj4 = chatInputTextFieldHeight(chatInputActions[16]);
          obj4.closeCustomKeyboard(channelOnCooldown.current);
        }
        const tmpResult4 = chatInputProps(chatInputActions[32]);
        const result = tmpResult4.closePortalKeyboardRequest();
      },
      dismissKeyboard() {
        const obj = chatInputProps(chatInputActions[33]);
        const result = obj.dismissGlobalKeyboard();
        const current = chatInputRef.current;
        if (current != null) {
          current.closeCustomKeyboard();
        }
      },
      flushPendingDraftSave() {
        closure_8.flush();
      },
      focus() {
        const obj = chatInputTextFieldHeight(chatInputActions[16]);
        obj.focus(channelOnCooldown.current);
      },
      focusAccessibility(delay) {
        const obj = chatInputProps(chatInputActions[34]);
        const obj2 = { ref: channelOnCooldown, delay };
        const result = obj.setAccessibilityFocus(obj2);
      },
      focusPhotosButton() {
        const current = closure_2.current;
        if (current != null) {
          current.focusPhotosButton();
        }
      },
      getApplicationCommandManager() {
        const current = updateContentLength.current;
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
        closure_8.cancel();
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
          const tmp6Result = tmp6(6158);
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
            const obj = chatInputProps(chatInputActions[38]);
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
            closure_1_8.cancel();
            const editingMessage = chatInputEmojiSuggestions.getEditingMessage(channel.id);
            const obj6 = chatInputEmojiSuggestions;
            if (null != editingMessage) {
              const obj = { channel, isEdit: true };
              const obj7 = chatInputProps(chatInputActions[39]);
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
                    const tmp23Result = tmp23(chatInputActions[24]);
                    result1 = tmp23Result.serializeComposerTimestampMentions(content, mentionTimestamps);
                  }
                }
                const obj3 = chatInputTextFieldHeight(chatInputActions[18]);
                const parsed = obj3.parse(channel, result1, undefined, mentionGames);
                const tmp8 = chatInputTextFieldHeight;
                if (parsed.content !== editingMessage.content) {
                  const tmp8Result = tmp8(chatInputActions[37]);
                  tmp8Result.editMessage(channel.id, editingMessage.id, parsed);
                }
                if (applicationCommandManager1 != null) {
                  const result2 = applicationCommandManager1.clearTimestampMentions();
                }
              }
              obj5 = chatInputTextFieldHeight(chatInputActions[37]);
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
          text = obj.getText(channelOnCooldown.current, ref.current, handleSaveEditing);
        } else {
          handleSaveEditing(text);
        }
      },
      handleSend() {
        const tmp = ref4;
        if (!ref4.current.sending) {
          tmp.current.sending = true;
          closure_2.cancel();
          const threadCreationCallback = props.current.threadCreationCallback;
          if (null != threadCreationCallback) {
            let obj2 = chatInputTextFieldHeight(closure_2[16]);
            const text = obj2.getText(channelOnCooldown.current, ref.current, (text) => {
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
                  const tmp6Result = tmp6(12684);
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
                const chatInputSendApplicationCommand = threadCreationCallback(closure_2[40]).chatInputSendApplicationCommand;
                threadCreationCallback(closure_2[40]);
                const merged = Object.assign(ref.current);
                const result = chatInputSendApplicationCommand(obj);
              });
            }
            if (!sendCommandResult) {
              let obj = chatInputTextFieldHeight(closure_2[16]);
              const text1 = obj.getText(channelOnCooldown.current, ref.current, (text) => {
                let obj3;
                if (null != props.current.pendingEdit) {
                  closure_1_8.cancel();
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
                    closure_1_8.cancel();
                    const obj = { text, params: obj3 };
                    obj3 = { chatInputRef };
                    const chatInputHandleSendText = chatInputProps(chatInputActions[40]).chatInputHandleSendText;
                    chatInputProps(chatInputActions[40]);
                    const merged = Object.assign(tmp.current);
                    const result1 = chatInputHandleSendText(obj);
                  }
                }
                const obj2 = chatInputProps(chatInputActions[28]);
                const keyboardType = obj2.getKeyboardType();
                if (keyboardType === chatInputProps(chatInputActions[29]).KeyboardTypes.SYSTEM) {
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
        const current = props.current;
        ({ channel, threadCreationCallback } = current);
        const pendingReply = current.pendingReply;
        const isChannelOnCooldownResult = channelOnCooldown.isChannelOnCooldown(channel) || 0 === url.length;
        if (!isChannelOnCooldownResult) {
          if (null != threadCreationCallback) {
            const result = threadCreationCallback(url);
          } else {
            const id = channel.id;
            const sendMessage = chatInputTextFieldHeight(chatInputActions[37]).sendMessage;
            const tmp16 = chatInputTextFieldHeight(chatInputActions[37]);
            const obj2 = chatInputTextFieldHeight(chatInputActions[18]);
            const parsed = obj2.parse(channel, url);
            const obj3 = { location: closure_14.GIF_REPLY, scheduledTimestamp };
            const obj4 = chatInputTextFieldHeight(chatInputActions[37]);
            const merged = Object.assign(obj4.getSendMessageOptionsForReply(pendingReply));
            const scheduledMessage = chatInputCharCounter.getScheduledMessage(channel.id);
            scheduledTimestamp = undefined;
            const tmp15 = chatInputActions;
            if (scheduledMessage != null) {
              scheduledTimestamp = scheduledMessage.scheduledTimestamp;
            }
            sendMessage(id, parsed, true, obj3);
            const obj = chatInputProps(tmp15[38]);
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
                closure_8.cancel();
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
                  const scheduledMessage = DraftStore.getScheduledMessage(channel.id);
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
                  const tmp34Result = tmp34(8402);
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
        const current = closure_2.current;
        if (current != null) {
          current.onDismissActions(state.current.focused);
        }
        const current2 = chatInputSetOverflowNode.current;
        if (current2 != null) {
          current2.onDismissActions(state.current.focused);
        }
      },
      handleTextChanged(text) {
        closure_8(text);
        refreshContentLength();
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
        chatInputTextFieldHeight(chatInputActions[42])(obj);
      },
      openSystemKeyboard() {
        const obj = chatInputProps(chatInputActions[28]);
        const keyboardType = obj.getKeyboardType();
        let keyboardIsOpen = keyboardType === chatInputProps(chatInputActions[29]).KeyboardTypes.SYSTEM;
        if (keyboardIsOpen) {
          const tmpResult = chatInputProps(chatInputActions[43]);
          keyboardIsOpen = tmpResult.getKeyboardIsOpen({ includeCustomKeyboard: false });
        }
        if (!keyboardIsOpen) {
          const obj2 = { type: chatInputProps(chatInputActions[29]).KeyboardTypes.SYSTEM, context: { keyboardWillOpen: true } };
          const setKeyboardType = chatInputProps(chatInputActions[30]).setKeyboardType;
          chatInputProps(chatInputActions[30]);
          setKeyboardType(obj2);
          const obj4 = chatInputTextFieldHeight(chatInputActions[16]);
          obj4.openSystemKeyboard(channelOnCooldown.current);
        }
      },
      replaceRange(arg0) {
        const obj = chatInputTextFieldHeight(chatInputActions[16]);
        obj.replaceRange(channelOnCooldown.current, arg0);
      },
      setSelectedRange(arg0, arg1) {
        const obj = chatInputTextFieldHeight(chatInputActions[16]);
        obj.setSelectedRange(channelOnCooldown.current, arg0, arg1);
      },
      setText(text) {
        if (null != channelOnCooldown.current) {
          const obj = ChatInputNativeCommandsDefault;
          obj.setText(tmp.current, text);
          state.current.textPrev = state.current.text;
          state.current.text = text;
          const current = updateContentLength.current;
          if (current != null) {
            current.updateState();
          }
          refreshContentLength(true);
        }
      },
      showSideActions() {
        const current = closure_2.current;
        if (current != null) {
          current.onShowActions(state.current.focused);
        }
        const current2 = chatInputSetOverflowNode.current;
        if (current2 != null) {
          current2.onShowActions(state.current.focused);
        }
      },
      updateNativeTextBlocksThrottled(chatInputNodes, editId) {
        closure_2(chatInputNodes, editId);
      },
      updateChatInputContainerHeightDebounced(height) {
        channelOnCooldown(height);
      }
    };
    let obj6 = {
      chatInputRefObject: obj5,
      chatInputRefObjectCallback() {
        return obj5;
      },
      refreshContentLength,
      selectOverflow() {
        const tmp = refreshContentLength(true);
        let composerOverflow = null != tmp;
        if (composerOverflow) {
          const obj = ChatInputContentLength;
          composerOverflow = obj.selectComposerOverflow(chatInput, state.current, tmp);
        }
        return composerOverflow;
      },
      disposeContentLength() {
        closure_6.cancel();
        const obj = c1;
        if (c1 != null) {
          obj.cancel();
        }
        c1 = undefined;
        closure_2.cancel();
        const obj2 = c0;
        if (c0 != null) {
          obj2.dispose();
        }
        c0 = undefined;
      }
    };
    return obj6;
  }, items3);
  let refreshContentLength = memo.refreshContentLength;
  const selectOverflow = memo.selectOverflow;
  const disposeContentLength = memo.disposeContentLength;
  const chatInputRefObjectCallback = memo.chatInputRefObjectCallback;
  const chatInput = react.useRef(memo.chatInputRefObject);
  let tmp7 = chatInputTextFieldHeight(10089)();
  let obj = chatInputProps(504);
  const items4 = [chatInputAppCommandManager];
  const items5 = [chatInputProps.channel.id];
  const stateFromStores = obj.useStateFromStores(items4, () => ApplicationCommandStore.getActiveCommand(chatInputProps.channel.id), items5);
  let tmp9 = propsPrev();
  const overflow = tmp9;
  const items6 = [tmp9];
  const effect3 = react.useEffect(() => {
    const obj = ChatInputParser;
    const convertToNativeStyleResult = obj.convertToNativeStyle(overflow.overflow);
    closure_13.current = convertToNativeStyleResult;
    const current = ref.current;
    if (null != current) {
      const obj2 = { style: convertToNativeStyleResult };
      const merged = Object.assign(current);
      tmp2.current = obj2;
      const current2 = chatInputAppCommandManager.current;
      let applicationCommandManager;
      if (current2 != null) {
        applicationCommandManager = current2.getApplicationCommandManager();
      }
      const current3 = chatInput.current;
      let chatInputNodes;
      const updateNativeTextBlocksThrottled = current3.updateNativeTextBlocksThrottled;
      if (applicationCommandManager != null) {
        chatInputNodes = applicationCommandManager.chatInputNodes;
      }
      if (chatInputNodes == null) {
        chatInputNodes = [];
      }
      const result = updateNativeTextBlocksThrottled(chatInputNodes, state.current.editId);
    }
  }, items6);
  const items7 = [tmp7, stateFromStores, chatInputProps.channel.id, refreshContentLength];
  const effect4 = react.useEffect(() => {
    const id = propsPrev.current.channel.id;
    const tmp = id !== chatInputProps.channel.id && id !== FakePlaceholderPrivateChannel.FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID;
    if (!tmp) {
      refreshContentLength(true);
    }
  }, items7);
  const items8 = [disposeContentLength];
  const effect5 = react.useEffect(() => disposeContentLength, items8);
  const imperativeHandle = react.useImperativeHandle(ref, chatInputRefObjectCallback);
  const items9 = [selectOverflow];
  return react.useMemo(() => ({ chatInput, chatInputCharCounter, chatInputCover, chatInputActions, chatInputRightActions, chatInputAutocomplete, chatInputEmojiSuggestions, chatInputAppCommandManager, chatInputNative, chatInputSendButton, chatInputTextFlushedResponses, props, propsPrev, state, selectOverflow }), items9);
};
