// Module ID: 11047
// Function ID: 11048
// Name: ForumComposer
// Dependencies: [5, 32, 19, 17, 5243, 1193, 8276, 5154, 5174, 5145, 9979, 8283, 1389, 1071, 5098, 5088, 1229, 1112, 1082, 21, 5242, 575, 7666, 504, 5249, 5829, 9977, 5858, 9115, 8644, 11048, 5297, 7352, 1659, 8299, 5802, 6063, 12, 9118, 8271, 11053, 11065, 5670, 1113, 11066, 11068, 1381, 11069, 11070, 11073, 5074, 11074, 2125, 11075, 11076, 8247, 1188, 9207, 1632, 1504, 7321, 5813, 11079, 5762, 11080, 11242, 11461, 11462, 8869, 11463, 11467, 7914, 11512, 6811, 11471, 8275, 5671, 11514, 9523, 5776, 6795, 2]
// Exports: default

// Module 11047 (ForumComposer)
import nativeDefault from "native" /* 575 */;
import ThreadConstants from "ThreadConstants" /* 1112 */;
import intl6 from "intl" /* 1113 */;
import ExpressionPickerConstants from "ExpressionPickerConstants" /* 1229 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import KeyboardUIStore from "KeyboardUIStore" /* 1504 */;
import KeyboardTypes from "KeyboardTypes" /* 1632 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import dismissible_content from "dismissible_content" /* 5074 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5088 */;
import ChannelConstants from "ChannelConstants" /* 5098 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import transitionToChannel from "transitionToChannel" /* 5802 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5813 */;
import useKeyboardTypeDefault from "useKeyboardType" /* 5829 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7352 */;
import Tracking from "Tracking" /* 8275 */;
import DraftStore2 from "DraftStore" /* 8276 */;
import DraftActionCreatorsDefault from "DraftActionCreators" /* 8299 */;
import MessageParser from "MessageParser" /* 8644 */;
import TagIcon from "TagIcon" /* 8869 */;
import sanitizeThreadNameDefault from "sanitizeThreadName" /* 9207 */;
import SlowmodeStore2 from "SlowmodeStore" /* 9979 */;
import useFocusHandlers from "useFocusHandlers" /* 11068 */;
import ForumGuidelinesActionSheet from "ForumGuidelinesActionSheet" /* 11076 */;
import openExpressionPickerActionSheet from "openExpressionPickerActionSheet" /* 11080 */;
import MediaKeyboardUtils from "MediaKeyboardUtils" /* 11471 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8283 */;
import UserStore from "UserStore" /* 1389 */;
import Constants_mod from "Constants" /* 1071 */;
import Constants_mod2 from "Constants" /* 1082 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const DraftStore = DraftStore2;
const SlowmodeStore = SlowmodeStore2;
let _require, c2, c3, c5, c6, closure_3, errors, maxLength, set;

let Fonts;
let StyleSheet;
let c9;
let closure_21;
let closure_22;
let closure_23;
let closure_28;
let closure_29;
let closure_30;
let closure_31;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let rect;
let size;
let size1;
let tmp;
let tmp5;
const DismissibleActionSheet = tmp(11462);
const ImageCarouselDefault = tmp5(11467);
function Tags(tags) {
  let items;
  tags = tags.tags;
  let tmp = closure_33();
  let tmp2 = null;
  if (0 !== tags.length) {
    let obj = { style: tmp.tags, children: items };
    let obj2 = { size: "sm", style: tmp.tagIcon };
    items = [
      mostRecentSelectedTextChannelIds(TagIcon.TagIcon, obj2),
      tags.map((tag, index) => {
          let items;
          let tmp2 = 0 !== index;
          const Fragment = React.Fragment;
          const tmp = closure_1_30;
          if (tmp2) {
            const obj = { style: { width: 4 } };
            tmp2 = closure_1_29(closure_1_9, obj);
          }
          const obj2 = { children: items };
          items = [tmp2, ];
          const obj3 = { tag };
          items[1] = closure_1_29(require("AppliedForumTag").AppliedForumTagPill, obj3);
          return tmp(Fragment, obj2, tag.id);
        })
    ];
    tmp2 = closure_30(React4, obj);
  }
  return tmp2;
}
function ActionBar(channel) {
  let Button;
  let ChatIcon;
  let ImageIcon;
  let canPost;
  let intl;
  let intl2;
  let intl3;
  let isEdit;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let lastInput;
  let obj10;
  let obj11;
  let onLayout;
  let onShowExpressionPicker;
  let stringResult;
  let submitting;
  let tags;
  channel = channel.channel;
  ({ tags: importDefault, onTagsSave: dependencyMap, canPost } = channel);
  ({ submitting, onSubmit: _slicedToArray, focusLastInput: react, isEdit } = channel);
  ({ onShowExpressionPicker, lastInput, onLayout } = channel);
  let tmp = closure_33();
  let tmp2 = channel;
  let tmp3 = dependencyMap;
  let obj = channel(504);
  const items = [UploadAttachmentStore];
  const stateFromStores = obj.useStateFromStores(items, () => UploadAttachmentStore.getUploads(channel.id, DraftType.ChannelMessage));
  let obj2 = channel(504);
  const items1 = [PermissionStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    const canResult = !isEdit && PermissionStore.can(constants.ATTACH_FILES, channel);
    return canResult;
  });
  let tmp5 = importDefault;
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets;
  const tmp6 = useKeyboardTypeDefault();
  let closure_7 = tmp6;
  let isMediaChannelResult = channel.isMediaChannel();
  const tmp8 = tmp6 === channel(1632).KeyboardTypes.MEDIA;
  let closure_8 = tmp8;
  if (!isMediaChannelResult) {
    isMediaChannelResult = stateFromStores1 && stateFromStores.length > 0;
    const tmp9 = stateFromStores1 && stateFromStores.length > 0;
  }
  let tmp10 = null != channel.availableTags;
  if (tmp10) {
    const availableTags = channel.availableTags;
    let length;
    if (availableTags != null) {
      length = availableTags.length;
    }
    tmp10 = length > 0;
  }
  const obj3 = { onLayout, style: items2, children: items3 };
  items2 = [tmp.actionsContainer, { marginBottom: insets.bottom }];
  if (isMediaChannelResult) {
    const obj4 = { attachments: stateFromStores, channelId: channel.id, highlightThumbnails: true };
    isMediaChannelResult = closure_29(ImageCarouselDefault, obj4);
  }
  items3 = [isMediaChannelResult, ];
  let tmp16Result = stateFromStores1;
  const obj5 = { style: tmp.actions, children: items5 };
  if (tmp16Result) {
    const obj6 = {
      accessibilityLabel: intl.string(tmp2(1113).t.aDZSuz),
      style: items4,
      IconComponent: ImageIcon,
      onPress: function handlePressMediaButton() {
          const tmp = closure_8;
          if (tmp) {
            react();
          } else {
            const obj = MediaKeyboardUtils;
            const result = obj.showSimpleMediaKeyboard(channel);
            metroRequire.dismiss();
          }
          const obj2 = Tracking;
          const result1 = obj2.trackForumChannelMediaUploaderClicked({ isMobile: true });
        },
      foregroundRipple: true
    };
    const HeaderActionButton = tmp2(7914).HeaderActionButton;
    intl = tmp2(1113).intl;
    items4 = [, ];
    ({ actionButton: arr7[0], mediaButton: arr7[1] } = tmp);
    const tmp16 = closure_29;
    if (tmp8) {
      ImageIcon = tmp2(11512).KeyboardIcon;
    } else {
      ImageIcon = tmp2(6811).ImageIcon;
    }
    tmp16Result = tmp16(HeaderActionButton, obj6);
  }
  items5 = [tmp16Result, , , ];
  if (tmp10) {
    const obj7 = {
      accessibilityLabel: intl2.string(tmp2(1113).t["112vVE"]),
      style: items6,
      IconComponent: tmp2(8869).TagIcon,
      onPress: function handlePressTagsButton() {
          let intl;
          metroRequire.dismiss();
          const openLazy = ActionSheetActionCreatorsDefault.openLazy;
          const obj = {
            parentChannel: channel,
            onSave(arg0) {
              closure_1_2(arg0);
              const tmp5 = closure_1_7 !== channel(dependencyMap[58]).KeyboardTypes.SYSTEM && closure_1_7 !== channel(dependencyMap[58]).KeyboardTypes.EXPRESSION;
              if (!tmp5) {
                closure_1_5();
              }
            },
            title: intl.string(intl6.t.HPu3kq),
            tags: importDefault,
            onClose() {
              const tmp4 = closure_1_7 !== channel(dependencyMap[58]).KeyboardTypes.SYSTEM && closure_1_7 !== channel(dependencyMap[58]).KeyboardTypes.EXPRESSION;
              if (!tmp4) {
                closure_1_5();
              }
            }
          };
          const tmp3 = asyncRequire(11514, dependencyMap.paths);
          intl = intl6.intl;
          openLazy(tmp3, "ForumPostTagsActionSheet", obj);
        },
      foregroundRipple: true
    };
    const HeaderActionButton2 = tmp2(7914).HeaderActionButton;
    intl2 = tmp2(1113).intl;
    items6 = [, ];
    ({ actionButton: arr9[0], mediaButton: arr9[1] } = tmp);
    tmp10 = closure_29(HeaderActionButton2, obj7);
  }
  items5[1] = tmp10;
  let tmp18 = lastInput === tmp2(11068).PostComposerInputs.CONTENT;
  if (tmp18) {
    const obj8 = { accessibilityLabel: intl3.string(tmp2(1113).t.iZ7Mz9), style: tmp.actionButton, IconComponent: tmp2(9523).ReactionIcon, onPress: onShowExpressionPicker, foregroundRipple: true };
    const HeaderActionButton3 = tmp2(7914).HeaderActionButton;
    intl3 = tmp2(1113).intl;
    tmp18 = closure_29(HeaderActionButton3, obj8);
  }
  items5[2] = tmp18;
  const obj9 = { style: tmp.postButtonWrapper, children: closure_29(Button, obj10) };
  Button = tmp2(5776).Button;
  const intl4 = tmp2(1113).intl;
  const string = intl4.string;
  const t = tmp2(1113).t;
  if (isEdit) {
    stringResult = string(t["R3BPH+"]);
  } else {
    stringResult = string(t.pIuQI6);
  }
  obj10 = {
    text: stringResult,
    loading: submitting,
    disabled: submitting,
    icon: closure_29(ChatIcon, obj11),
    onPress: function handleSubmit() {
      const tmp = canPost;
      if (tmp) {
        _slicedToArray({});
      }
    }
  };
  if (!submitting) {
    submitting = !canPost;
  }
  obj11 = { size: "sm", color: nativeDefault.colors.WHITE };
  ChatIcon = tmp2(6795).ChatIcon;
  items5[3] = closure_29(closure_9, obj9);
  items3[1] = closure_30(closure_9, obj5);
  return closure_30(closure_9, obj3);
}
({ Keyboard: metroRequire, Pressable: metroImportDefault, StyleSheet, Text: metroImportAll, View: c9 } = react_native);
const DraftType = DraftStore2.DraftType;
const SlowmodeType = SlowmodeStore2.SlowmodeType;
let Constants = Constants_mod2;
({ AbortCodes: closure_21, MAX_CHANNEL_NAME_LENGTH: closure_22, Permissions: closure_23 } = Constants);
const ChannelFlags = ChannelConstants.ChannelFlags;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
let closure_27 = ThreadConstants.OpenThreadAnalyticsLocations;
Constants = Constants_mod2;
({ NOOP: closure_28, Fonts } = Constants);
let Fragment = Fragment_mod;
({ jsx: closure_29, jsxs: closure_30, Fragment: closure_31 } = Fragment);
const re32 = /(#"[^"]*"|[@#]\S+|:[\w+-]+:)/g;
let createStyles = createStyles_mod;
let obj = { container: obj2, scrollViewContentContainer: { paddingBottom: 16 }, avatarContainer: { height: 40 }, avatar: { marginRight: 12 }, titleInput: { padding: 8 }, titleInputText: obj3, contentInput: size, mentionText: obj4, postButtonWrapper: { marginLeft: "auto" }, tags: { flexDirection: "row", alignItems: "center", padding: 8 }, tagIcon: { marginRight: 8 }, editor: { flex: 1, flexDirection: "row", paddingHorizontal: 12, paddingTop: 8 }, editorBody: { width: "100%", flex: 1, flexDirection: "column", minHeight: 200 }, usernameToChannel: { flex: 1, flexDirection: "row", alignItems: "flex-end" }, channelName: { lineHeight: 20, flex: 1 }, actionsContainer: obj5, actions: { flex: 1, flexDirection: "row", alignItems: "center", padding: 8, width: "100%" }, actionButton: size1, mediaButton: { marginRight: 8 }, horizontalAutocomplete: rect, nameError: { marginBottom: 16, marginLeft: 16, marginRight: 16 }, messageError: { marginTop: 8 } };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, position: "relative" };
createStyles = createStyles.createStyles;
obj3 = { minHeight: 40, height: "auto", fontFamily: Fonts.DISPLAY_SEMIBOLD, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY };
size = { width: "100%", height: "100%", padding: 0, lineHeight: 20, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, textAlignVertical: "top" };
obj4 = { color: nativeDefault.unsafe_rawColors.BRAND_500 };
obj5 = { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, top: undefined };
let merged = Object.assign(StyleSheet.absoluteFillObject);
size1 = { height: 40, minHeight: 40, maxHeight: 40, width: 40, minWidth: 40, maxWidth: 40, borderRadius: 20, color: nativeDefault.colors.TEXT_DEFAULT, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, marginLeft: 0, marginRight: 0, overflow: "hidden" };
rect = { position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 100, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_33 = createStyles(obj);
let closure_34 = { code: "(function ForumComposerTsx1({contentOffset:{y:y}}){let[scrollTopValue]=this.__closure;return scrollTopValue.set(y);})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/forums/native/composer/ForumComposer.tsx");

export default function ForumComposer(parentChannel) {
  let Avatar;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c13;
  let c21;
  let c30;
  let c33;
  let c37;
  let closure_22;
  let first;
  let focusLastInput;
  let guildId;
  let intl;
  let intl2;
  let intl3;
  let intl5;
  let items22;
  let items23;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items29;
  let items30;
  let obj18;
  let obj19;
  let obj22;
  let str2;
  let tmp17;
  let tmp28;
  let tmp36;
  let tmp37;
  let tmp62;
  let tmp67;
  let tmp71;
  let tmp74Result6;
  parentChannel = parentChannel.parentChannel;
  const thread = parentChannel.thread;
  const threadSettingsDraft = parentChannel.threadSettingsDraft;
  const onClose = parentChannel.onClose;
  const message = parentChannel.message;
  const isEdit = parentChannel.isEdit;
  let stateFromStores5;
  let theme;
  let closure_12;
  c13 = undefined;
  let value;
  let closure_15;
  let str4;
  let closure_17;
  let appliedTags;
  let first1;
  let currentUser;
  c21 = undefined;
  maxLength = undefined;
  let ref1;
  let callback3;
  let memo;
  let memo1;
  let callback4;
  let createForumPost;
  let callback21;
  c30 = undefined;
  focusLastInput = undefined;
  let blurLastInput;
  c33 = undefined;
  let onPressEmoji;
  let onPressGIF;
  let onBackspace;
  c37 = undefined;
  let obj23;
  let memo2;
  function MediaPostMultipleThumbnailActionSheetImporter() {
    return parentChannel(threadSettingsDraft[52])(threadSettingsDraft[51], threadSettingsDraft.paths);
  }
  let tmp = c33();
  let closure_6 = tmp;
  let tmp2 = thread;
  let tmp3 = threadSettingsDraft;
  const analyticsLocations = thread(threadSettingsDraft[22])().analyticsLocations;
  let obj = isEdit;
  const ref = isEdit.useRef(null);
  let tmp5 = parentChannel;
  let obj2 = parentChannel(threadSettingsDraft[23]);
  let items = [currentUser];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    if (currentUser == null) {
      currentUser = null;
    }
    return currentUser;
  }, []);
  let obj3 = parentChannel(threadSettingsDraft[23]);
  const items1 = [stateFromStores5];
  const stateFromStores1 = obj3.useStateFromStores(items1, () => stateFromStores5.useReducedMotion);
  let obj4 = parentChannel(threadSettingsDraft[23]);
  const items2 = [value];
  const stateFromStores2 = obj4.useStateFromStores(items2, () => GuildMemberStore.getSelfMember(parentChannel.guild_id));
  let obj5 = parentChannel(threadSettingsDraft[23]);
  const items3 = [closure_12];
  let str = obj5.useStateFromStores(items3, () => DraftStore.getDraft(parentChannel.id, DraftType.ChannelMessage));
  let obj6 = parentChannel(threadSettingsDraft[23]);
  const items4 = [theme];
  const stateFromStores3 = obj6.useStateFromStores(items4, () => {
    const obj = parentChannel(threadSettingsDraft[24]);
    return obj.isThemeDark(theme.theme);
  });
  const unsafe_rawColors = thread(threadSettingsDraft[21]).unsafe_rawColors;
  let tmp10 = stateFromStores3 ? unsafe_rawColors.PRIMARY_330 : unsafe_rawColors.PRIMARY_460;
  let tmp5Result = tmp5(tmp3[23]);
  const items5 = [closure_17];
  const stateFromStores4 = tmp5Result.useStateFromStores(items5, () => SlowmodeStore.getSlowmodeCooldownGuess(parentChannel.id, SlowmodeType.CreateThread));
  const items6 = [first1];
  const tmp5Result14 = tmp5(tmp3[23]);
  stateFromStores5 = tmp5Result14.useStateFromStores(items6, () => UploadAttachmentStore.getUploads(parentChannel.id, DraftType.ChannelMessage));
  let tmp12 = tmp2(tmp3[25])();
  theme = tmp12;
  let tmp13 = tmp2(tmp3[26])();
  closure_12 = tmp13;
  let tmp14 = tmp2(tmp3[27])(parentChannel);
  let tmp15 = message;
  let tmp16 = message(obj.useState(false), 2);
  [tmp17, c13] = tmp16;
  const useState = obj.useState;
  if (isEdit) {
    let name;
    if (thread != null) {
      name = thread.name;
    }
    str2 = name;
  } else if (threadSettingsDraft != null) {
    str2 = threadSettingsDraft.name;
  }
  if (str2 == null) {
    str2 = "";
  }
  const tmp15Result = tmp15(useState(str2), 2);
  value = tmp15Result[0];
  closure_15 = tmp15Result[1];
  const tmp5Result15 = tmp5(tmp3[28]);
  const channelTemplate = tmp5Result15.useChannelTemplate(parentChannel);
  let str3 = "";
  if (isEdit) {
    str3 = "";
    if (null != message) {
      str3 = "";
      if (null != thread) {
        const tmp2Result = tmp2(tmp3[29]);
        str3 = tmp2Result.unparse(message.content, thread.id);
      }
    }
  }
  const useState2 = obj.useState;
  if (!isEdit) {
    let tmp22 = channelTemplate;
    if (null != str) {
      tmp22 = channelTemplate;
      if ("" !== str.trim()) {
        tmp22 = str;
      }
    }
    str3 = tmp22;
  }
  const tmp15Result7 = tmp15(useState2(str3), 2);
  str4 = tmp15Result7[0];
  let tmp24 = tmp15Result7[1];
  closure_17 = tmp24;
  const tmp5Result16 = tmp5(tmp3[30]);
  appliedTags = tmp5Result16.useAppliedTags(thread);
  const tmp15Result8 = tmp15(obj.useState(function() {
    let found = appliedTags;
    let availableTags = parentChannel.availableTags;
    let _Map1;
    if (!isEdit) {
      appliedTags = undefined;
      if (threadSettingsDraft != null) {
        appliedTags = tmp.appliedTags;
      }
      if (null != appliedTags) {
        if (0 !== appliedTags.size) {
          const _Map = Map;
          if (availableTags == null) {
            availableTags = [];
          }
          const self = this;
          const self2 = this;
          _Map1 = new _Map(availableTags.map((id) => {
            const items = [id.id, id];
            return items;
          }));
          const _Array = Array;
          const arr = Array.from(appliedTags);
          const mapped = arr.map((item) => _Map1.get(item));
          found = mapped.filter((item) => null != item);
        }
      }
      found = [];
    }
    return found;
  }), 2);
  first1 = tmp15Result8[0];
  currentUser = tmp15Result8[1];
  [tmp28, c21] = tmp15(obj.useState(null), 2);
  tmp15(obj.useState(null), 2);
  const tmp15Result10 = tmp15(obj.useState(null), 2);
  maxLength = tmp15Result10[1];
  let colorString;
  const first2 = tmp15Result10[0];
  if (stateFromStores2 != null) {
    colorString = stateFromStores2.colorString;
  }
  if (colorString == null) {
    colorString = null;
  }
  let colorStrings;
  if (stateFromStores2 != null) {
    colorStrings = stateFromStores2.colorStrings;
  }
  if (colorStrings == null) {
    colorStrings = null;
  }
  let str5;
  if (stateFromStores2 != null) {
    str5 = stateFromStores2.nick;
  }
  if (str5 == null) {
    const tmp2Result3 = tmp2(tmp3[31]);
    str5 = tmp2Result3.getName(stateFromStores);
  }
  if (str5 == null) {
    str5 = "";
  }
  ref1 = obj.useRef(null);
  const insets = tmp2(tmp3[32])({ includeKeyboardHeight: true }).insets;
  const callback = obj.useCallback(() => {
    const current = ref1.current;
    if (current != null) {
      current.focus();
    }
  }, []);
  const tmp5Result17 = tmp5(tmp3[33]);
  const sharedValue = tmp5Result17.useSharedValue(0);
  const items7 = [onPressEmoji, sharedValue];
  let c0;
  [tmp36, tmp37] = items7;
  const tmp5Result18 = tmp5(tmp3[33]);
  class ForumComposerTsx1 {
    constructor(contentOffset) {
      return _undefined.set(contentOffset.contentOffset.y);
    }
  }
  const items8 = [tmp37];
  ForumComposerTsx1.__closure = items8;
  ForumComposerTsx1.__workletHash = 16005391094673;
  ForumComposerTsx1.__initData = tmp36;
  const items9 = [isEdit, parentChannel.id];
  const items10 = [isEdit, parentChannel.id];
  const animatedScrollHandler = tmp5Result18.useAnimatedScrollHandler(ForumComposerTsx1);
  const callback1 = obj.useCallback((name) => {
    const tmp = isEdit;
    if (!tmp) {
      const obj2 = { name };
      const obj = DraftActionCreatorsDefault;
      obj.changeThreadSettings(parentChannel.id, obj2);
    }
    closure_15(name);
  }, items9);
  const items11 = [onClose];
  const callback2 = obj.useCallback(function(arr) {
    currentUser(arr);
    const tmp2 = isEdit;
    if (!tmp2) {
      const _Set = Set;
      const obj = { appliedTags: set };
      const changeThreadSettings = DraftActionCreatorsDefault.changeThreadSettings;
      const id = parentChannel.id;
      const self = this;
      const self2 = this;
      DraftActionCreatorsDefault;
      set = new Set(arr.map((id) => id.id));
      changeThreadSettings(id, obj);
    }
  }, items10);
  callback3 = obj.useCallback((channel) => {
    onClose(true);
    const obj = transitionToChannel;
    const obj2 = { navigationReplace: true, source: callback4.FORUM };
    obj.transitionToThread(channel, obj2);
  }, items11);
  const items12 = [first1];
  memo = obj.useMemo(() => {
    set = new Set(first1.map((id) => id.id));
    return set;
  }, items12);
  const items13 = [appliedTags];
  memo1 = obj.useMemo(() => {
    set = new Set(appliedTags.map((id) => id.id));
    return set;
  }, items13);
  const useCallback = obj.useCallback;
  _require = onClose(function*(arg0, value) {
    let closure_0;
    let obj6;
    let obj8;
    let v3;
    content = arg0;
    if (c3 === 2) {
      c3 = 3;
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
      try {
        let user;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            user = tmp;
            if (null != user) {
              const tmp5 = null != id && tmp43.content !== tmp40;
              if (tmp5) {
                const obj7 = { content };
                const obj3 = thread(threadSettingsDraft[36]);
                obj3.editMessage(user.id, id.id, obj7);
              }
              const obj5 = thread(threadSettingsDraft[37]);
              const tmp13 = memo;
              if (!obj5.isEqual(memo1, memo)) {
                const _Array = Array;
                c2 = 1;
                c3 = 1;
                const obj9 = { value: obj6.updateForumPostTags(user.id, Array.from(tmp13)), done: false };
                obj6 = thread(threadSettingsDraft[38]);
                return obj9;
              }
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          if (1 === tmp4) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj10 = { value, done: true };
              return obj10;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          }
          if (channelId.getChannelId() !== user.id) {
            callback3(user);
          } else {
            c3(true);
          }
        }
        if (user.name !== name) {
          const obj11 = { name };
          c2 = 2;
          c3 = 1;
          const obj12 = { value: obj8.saveChannel(user.id, obj11), done: false };
          obj8 = thread(threadSettingsDraft[39]);
          return obj12;
        }
      } catch (tmp36) {
        c3 = 3;
        throw tmp36;
      }
    }
  });
  const items14 = [thread, message, memo1, memo, value, callback3, onClose];
  callback4 = useCallback(function() {
    return content(...arguments);
  }, items14);
  let name1;
  const tmp44 = onClose;
  if (threadSettingsDraft != null) {
    name1 = threadSettingsDraft.name;
  }
  const tmp47 = null != name1 && threadSettingsDraft.name.length > 0;
  const trimmed = str4.trim();
  let tmp49 = "" === channelTemplate;
  const tmp48 = stateFromStores5.length > 0;
  if (!tmp49) {
    tmp49 = trimmed !== channelTemplate;
  }
  if (tmp49) {
    tmp49 = trimmed.length > 0 || tmp48;
    const tmp50 = trimmed.length > 0 || tmp48;
  }
  let tmp51 = !isEdit && tmp47 && tmp49;
  if (!tmp51) {
    let tmp52 = isEdit;
    if (tmp52) {
      let name2;
      if (thread != null) {
        name2 = thread.name;
      }
      let tmp54 = value !== name2;
      if (!tmp54) {
        let content;
        if (message != null) {
          content = message.content;
        }
        tmp54 = trimmed !== content;
      }
      if (!tmp54) {
        const tmp2Result4 = tmp2(tmp3[37]);
        tmp54 = !tmp2Result4.isEqual(memo1, memo);
      }
      tmp52 = tmp54;
    }
    tmp51 = tmp52;
  }
  const tmp5Result19 = tmp5(tmp3[40]);
  createForumPost = tmp5Result19.useCreateForumPost({ parentChannel, threadSettings: threadSettingsDraft, appliedTags: memo, onThreadCreated: callback3 });
  const useCallback2 = obj.useCallback;
  _require = tmp44(function*(arg0, value) {
    let closure_2;
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        let closure_1;
        let stickerId;
        let content;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_1 = tmp4;
            stickerId = closure_0.stickerId;
            content = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              let tmp71;
              if (closure_0.hasFlag(constants2.REQUIRE_TAG)) {
                if (0 === length.length) {
                  const obj8 = closure_0(threadSettingsDraft[41]);
                  closure_1_22(obj8.makeEmptyTagsError());
                }
              }
              closure_1_13(true);
              const parse = thread(threadSettingsDraft[29]).parse;
              const tmp68 = thread(threadSettingsDraft[29]);
              if (c5) {
                tmp71 = closure_1;
              } else {
                tmp71 = closure_0;
              }
              content = parse(tmp71, str4).content;
              c4 = 2;
              constants(null);
              closure_1_22(null);
              if (c5) {
                c5 = 4;
                c6 = 1;
                const obj9 = { value: callback4(content), done: false };
                return obj9;
              } else {
                let tmp87;
                const tmp84 = onPressSticker;
                const tmp85 = content;
                if (null != stickerId) {
                  const items = [stickerId];
                  tmp87 = items;
                }
                c5 = 5;
                c6 = 1;
                const obj10 = { value: tmp84(tmp85, tmp87, stateFromStores5), done: false };
                return obj10;
              }
            }
          } else if (2 === c5) {
            c4 = 0;
            closure_1_13(false);
            throw closure_3;
          } else {
            if (3 === c5) {
              c4 = 1;
              const tmp = closure_3;
              const body = tmp.body;
              let code;
              if (body != null) {
                code = body.code;
              }
              if (null != code) {
                const body3 = tmp.body;
                let code1;
                if (body3 != null) {
                  code1 = body3.code;
                }
                if (code1 === constants.AUTOMOD_TITLE_BLOCKED) {
                  const obj5 = closure_0(threadSettingsDraft[41]);
                  constants(obj5.makeAutomodViolationError(tmp.body, closure_0));
                } else {
                  const body4 = tmp.body;
                  let code2;
                  if (body4 != null) {
                    code2 = body4.code;
                  }
                  if (code2 === constants.AUTOMOD_MESSAGE_BLOCKED) {
                    const obj4 = closure_0(threadSettingsDraft[41]);
                    closure_1_22(obj4.makeAutomodViolationError(tmp.body, closure_0));
                  } else {
                    const body5 = tmp.body;
                    let code3;
                    if (body5 != null) {
                      code3 = body5.code;
                    }
                    let tmp25 = code3 === constants.INVALID_FORM_BODY;
                    if (tmp25) {
                      const body2 = tmp.body;
                      let name;
                      if (body2 != null) {
                        errors = body2.errors;
                        if (errors != null) {
                          name = errors.name;
                        }
                      }
                      tmp25 = null != name;
                    }
                    if (tmp25) {
                      const obj3 = closure_0(threadSettingsDraft[41]);
                      constants(obj3.makeApiNameValidationError());
                    }
                  }
                }
              }
            } else {
              if (4 === c5) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_1_13(false);
                  c6 = 3;
                  const obj11 = { value, done: true };
                  return obj11;
                }
              } else if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_1_13(false);
                c6 = 3;
                const obj = { value, done: true };
                return obj;
              }
              c4 = 1;
            }
            c4 = 0;
            closure_1_13(false);
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp100) {
        closure_3 = tmp100;
        if (0 === c4) {
          c6 = 3;
          throw tmp100;
        } else if (1 === tmp102) {
          c5 = 2;
        } else {
          c5 = 3;
        }
      }
    }
  });
  const items15 = [parentChannel, first1.length, isEdit, thread, str4, callback4, createForumPost, stateFromStores5];
  callback21 = useCallback2(function() {
    return closure_0(...arguments);
  }, items15);
  const items16 = [parentChannel, stateFromStores4, tmp13, stateFromStores5, callback21, str4];
  const items17 = [tmp24, parentChannel.id];
  const callback5 = obj.useCallback((stickerId) => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let obj3;
    stickerId = stickerId.stickerId;
    const arr2 = str4;
    if (stateFromStores4 <= 0) {
      if (arr2.length > closure_12) {
        const obj2 = { title: intl4.string(parentChannel(threadSettingsDraft[43]).t.l8rYLt), body: intl5.formatToPlainString(parentChannel(threadSettingsDraft[43]).t.FfjF15, obj3) };
        const show2 = thread(threadSettingsDraft[42]).show;
        thread(threadSettingsDraft[42]);
        intl4 = parentChannel(threadSettingsDraft[43]).intl;
        intl5 = parentChannel(threadSettingsDraft[43]).intl;
        obj3 = { currentLength: str4.length, maxLength: tmp42 };
        show2(obj2);
      } else {
        const RESTRICTIONS = parentChannel(threadSettingsDraft[44]).RESTRICTIONS;
        const iter = RESTRICTIONS[Symbol.iterator]();
        while (iter !== undefined) {
          let checkResult = iter.next().check(str4, stickerId, null != stickerId.getGuildId());
          if (false !== checkResult) {
            let tmp12 = thread(threadSettingsDraft[42]);
            let obj = {
              title: intl.string(parentChannel(threadSettingsDraft[43]).t.mY3Y38),
              body: checkResult.body,
              confirmText: intl2.string(parentChannel(threadSettingsDraft[43]).t.KJnHq3),
              onConfirm() {
                        const obj = { stickerId };
                        callback21(obj);
                      },
              cancelText: intl3.string(parentChannel(threadSettingsDraft[43]).t.fsBWmS)
            };
            let show = tmp12.show;
            intl = parentChannel(threadSettingsDraft[43]).intl;
            intl2 = parentChannel(threadSettingsDraft[43]).intl;
            intl3 = parentChannel(threadSettingsDraft[43]).intl;
            let showResult = show(obj);
            iter.return();
          }
        }
        const obj4 = { stickerId };
        callback21(obj4);
      }
    }
  }, items16);
  const callback6 = obj.useCallback((draft) => {
    const obj = DraftActionCreatorsDefault;
    obj.changeDraft(parentChannel.id, draft, DraftType.ChannelMessage);
    closure_17(draft);
  }, items17);
  const tmp5Result20 = tmp5(tmp3[45]);
  const focusHandlers = tmp5Result20.useFocusHandlers({ titleInput: ref, contentInput: ref1 });
  ({ setFocusedInput: c30, focusLastInput } = focusHandlers);
  blurLastInput = focusHandlers.blurLastInput;
  let obj7 = { start: str4.length, end: null };
  const focusedInput = focusHandlers.focusedInput;
  [tmp62, c33] = tmp15(obj.useState(obj7), 2);
  tmp15(obj.useState(obj7), 2);
  const callback7 = obj.useCallback((nativeEvent) => {
    const obj = {};
    const merged = Object.assign(nativeEvent.nativeEvent.selection);
    _undefined2(obj);
  }, []);
  const callback8 = obj.useCallback((arg0) => {
    let closure_129_0;
    let closure_129_1;
    ({ start: closure_129_0, end: closure_129_1 } = arg0);
    let current;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      current = ref1.current;
      const tmp2 = null;
      if (null != current) {
        let tmp3 = globalThis;
        const _setTimeout = setTimeout;
        const timerId = setTimeout(() => {
          let tmp3 = closure_1_1;
          const setSelection = current.setSelection;
          if (closure_1_1 == null) {
            tmp3 = tmp2;
          }
          setSelection(closure_1_0, tmp3);
        });
      }
    }
  }, []);
  const tmp5Result21 = tmp5(tmp3[47]);
  onPressEmoji = tmp5Result21.usePressEmojiHandler({ selection: tmp62, draftContent: str4, handleTextChange: callback6, focusTextInput: callback, setSelection: callback8 });
  const tmp5Result22 = tmp5(tmp3[47]);
  onPressGIF = tmp5Result22.usePressGIFHandler({ selection: tmp62, draftContent: str4, handleTextChange: callback6, focusTextInput: callback, setSelection: callback8 });
  const tmp5Result23 = tmp5(tmp3[48]);
  const pressHorizontalAutocompleteItemHandler = tmp5Result23.usePressHorizontalAutocompleteItemHandler({ draftContent: str4, handleTextChange: callback6, setSelection: callback8, channel: parentChannel });
  const tmp5Result24 = tmp5(tmp3[49]);
  onBackspace = tmp5Result24.useBackspaceHandler({ selection: tmp62, draftContent: str4, handleTextChange: callback6 });
  [tmp67, c37] = tmp15(obj.useState(0), 2);
  obj23 = parentChannel;
  tmp15(obj.useState(0), 2);
  const callback9 = obj.useCallback((nativeEvent) => {
    _undefined3(nativeEvent.nativeEvent.layout.height);
  }, []);
  if (isEdit) {
    obj23 = thread;
  }
  const items18 = [obj23];
  memo2 = obj.useMemo(() => {
    let parserState = null;
    if (null != obj23) {
      const obj = MessageParser;
      parserState = obj.createParserState(tmp);
    }
    return parserState;
  }, items18);
  const items19 = [str4, obj23, memo2, tmp.mentionText];
  const memo3 = obj.useMemo(() => {
    let mentionText;
    const str = str4;
    if (0 !== str4.length) {
      if (null != obj23) {
        if (null != memo2) {
          const parts = str.split(re32);
          let mapped = null;
          if (1 !== parts.length) {
            mapped = parts.map((children, index) => {
              if (index % 2 === 1) {
                const obj = thread(threadSettingsDraft[29]);
                if (obj.parse(obj23, children, memo2).content !== children) {
                  const obj2 = { style: mentionText.mentionText, children };
                  return callback21(stateFromStores, obj2, index);
                }
              }
              const obj3 = { children };
              return callback21(isEdit.Fragment, obj3, index);
            });
          }
          return mapped;
        }
      }
    }
    return null;
  }, items19);
  if (null == obj23) {
    return null;
  } else {
    let items21;
    let obj8 = { content: value };
    const tmp5Result25 = tmp5(tmp3[41]);
    const renderErrorResult = tmp5Result25.renderError(tmp28, obj8);
    let obj9 = { content: str4, tags: first1 };
    const tmp5Result26 = tmp5(tmp3[41]);
    const renderErrorResult1 = tmp5Result26.renderError(first2, obj9);
    if (obj23.isMediaChannel()) {
      const items20 = [tmp5(tmp3[50]).DismissibleContent.MEDIA_CHANNEL_MULTIPLE_THUMBNAIL_NOTICE];
      items21 = items20;
    } else {
      items21 = [];
    }
    let obj10 = { style: items22, children: items23 };
    items22 = [tmp.container, ];
    let obj11 = { paddingTop: insets.top, paddingBottom: insets.bottom + tmp67 };
    items22[1] = obj11;
    let obj12 = {
      channel: parentChannel,
      height: 44,
      onClose,
      onGuidelinesPress: function handleGuidelinesPress() {
          blurLastInput();
          const obj = ForumGuidelinesActionSheet;
          const obj2 = {
            channel: parentChannel,
            onClose() {
              focusLastInput();
            }
          };
          const result = obj.openForumGuidelinesActionSheet(obj2);
        },
      submitting: tmp17,
      title: tmp71
    };
    items23 = [callback21(tmp2(tmp3[53]), obj12), ];
    const obj13 = { onScroll: animatedScrollHandler, scrollEventThrottle: 16, keyboardShouldPersistTaps: "always", nestedScrollEnabled: false, contentContainerStyle: tmp.scrollViewContentContainer, keyboardDismissMode: "on-drag", children: items24 };
    const ScrollView = tmp2(tmp3[33]).ScrollView;
    ({ titleInput: obj28.style, titleInputText: obj28.inputTextStyle } = tmp);
    const obj14 = {
      ref,
      style: null,
      inputTextStyle: null,
      showTopContainer: false,
      placeholder: intl.string(tmp5(tmp3[43]).t.lU4dDS),
      placeholderTextColor: tmp10,
      large: true,
      multiline: true,
      value,
      clearButtonVisibility: tmp5(tmp3[56]).ClearButtonVisibility.NEVER,
      maxLength,
      onChange: callback1,
      onBlur: function handleBlurTitle() {
          const tmp = isEdit;
          if (!tmp) {
            let name;
            if (threadSettingsDraft != null) {
              name = tmp2.name;
            }
            if (null != name) {
              let name1;
              const tmp5 = importDefault;
              const tmp7 = sanitizeThreadNameDefault;
              if (threadSettingsDraft != null) {
                name1 = tmp2.name;
              }
              const tmp7Result = tmp7(name1, true);
              let name2;
              if (threadSettingsDraft != null) {
                name2 = tmp2.name;
              }
              if (tmp7Result !== name2) {
                const obj = { name: tmp7Result };
                const tmp5Result = tmp5(8299);
                tmp5Result.changeThreadSettings(parentChannel.id, obj);
                closure_15(tmp7Result);
              }
            }
          }
        },
      onFocus: function handleFocusTitle() {
          const tmp4 = theme !== KeyboardTypes.KeyboardTypes.MEDIA && theme !== KeyboardTypes.KeyboardTypes.EXPRESSION;
          if (!tmp4) {
            const obj = { type: KeyboardTypes.KeyboardTypes.SYSTEM, context: { keyboardWillOpen: true } };
            const setKeyboardType = KeyboardUIStore.setKeyboardType;
            KeyboardUIStore;
            setKeyboardType(obj);
          }
          _undefined(useFocusHandlers.PostComposerInputs.TITLE);
        },
      autoFocus: true,
      autoCorrect: true,
      textContentType: "none",
      returnKeyType: "next",
      onNext: callback
    };
    const FormInput = tmp5(tmp3[55]).FormInput;
    intl = tmp5(tmp3[43]).intl;
    items24 = [callback21(FormInput, obj14), , ];
    let tmp74Result = null;
    const tmp75 = focusLastInput;
    if (null != renderErrorResult) {
      const obj15 = { style: tmp.nameError, children: renderErrorResult };
      tmp74Result = tmp74(tmp2(tmp3[60]), obj15);
    }
    items24[1] = tmp74Result;
    let tmp74Result4 = null != stateFromStores;
    const obj16 = { style: tmp.editor, children: items25 };
    if (tmp74Result4) {
      const obj17 = {
        style: tmp.avatarContainer,
        onPress() {
              let id;
              const obj = { userId: stateFromStores.id, channelId: obj23.id, messageId: id, sourceAnalyticsLocations: analyticsLocations };
              id = undefined;
              const tmp = showUserProfileActionSheetDefault;
              if (message != null) {
                id = message.id;
              }
              return tmp(obj);
            },
        children: callback21(Avatar, obj18)
      };
      obj18 = { animate: !stateFromStores1, style: tmp.avatar, user: stateFromStores, guildId, avatarDecoration: stateFromStores.avatarDecoration, accessibilityLabel: intl2.formatToPlainString(tmp5(tmp3[43]).t.LvU3nj, obj19) };
      guildId = undefined;
      Avatar = tmp5(tmp3[56]).Avatar;
      const tmp79 = analyticsLocations;
      if (parentChannel != null) {
        guildId = parentChannel.getGuildId();
      }
      intl2 = tmp5(tmp3[43]).intl;
      obj19 = { nickname: str5 };
      tmp74Result4 = tmp74(tmp79, obj17);
    }
    items25 = [tmp74Result4, ];
    const obj20 = { style: tmp.editorBody, children: items28 };
    const obj21 = { style: tmp.usernameToChannel, accessibilityLabel: intl3.formatToPlainString(tmp5(tmp3[43]).t["QicUf+"], obj22), children: items26 };
    intl3 = tmp5(tmp3[43]).intl;
    obj22 = { nickname: str5, channelName: tmp14 };
    const obj24 = { name: str5, color: colorString, colors: colorStrings, guildId: parentChannel.guild_id };
    items26 = [tmp74(tmp5(tmp3[62]).RoleLabel, obj24), ];
    const obj25 = { color: "text-default", variant: "body-xs/medium", style: tmp.channelName, lineClamp: 1, children: items27 };
    const Text = tmp5(tmp3[63]).Text;
    let intl4 = tmp5(tmp3[43]).intl;
    const obj26 = { channelName: tmp14 };
    items27 = [" ", intl4.format(tmp5(tmp3[43]).t["6Y1Kev"], obj26)];
    items26[1] = c30(Text, obj25);
    items28 = [tmp72(tmp73, obj21), , ];
    let tmp74Result5 = null;
    if (null != renderErrorResult1) {
      const obj27 = { style: tmp.messageError, children: renderErrorResult1 };
      tmp74Result5 = tmp74(tmp2(tmp3[60]), obj27);
    }
    items28[1] = tmp74Result5;
    const obj29 = {
      ref: ref1,
      style: tmp.contentInput,
      multiline: true,
      scrollEnabled: false,
      placeholder: intl5.string(tmp5(tmp3[43]).t["8IPnv1"]),
      placeholderTextColor: tmp10,
      onChangeText: callback6,
      onSelectionChange: callback7,
      onFocus: function handleFocusContent() {
          if (theme === KeyboardTypes.KeyboardTypes.MEDIA) {
            const obj = { type: KeyboardTypes.KeyboardTypes.SYSTEM, context: { keyboardWillOpen: true } };
            const setKeyboardType = KeyboardUIStore.setKeyboardType;
            KeyboardUIStore;
            setKeyboardType(obj);
          }
          _undefined(useFocusHandlers.PostComposerInputs.CONTENT);
        },
      showSoftInputOnFocus: tmp12 !== tmp5(tmp3[58]).KeyboardTypes.EXPRESSION,
      children: tmp74Result6
    };
    const TextInput = tmp5(tmp3[56]).TextInput;
    intl5 = tmp5(tmp3[43]).intl;
    tmp74Result6 = str4;
    if (null != memo3) {
      const obj30 = { children: memo3 };
      tmp74Result6 = tmp74(stateFromStores, obj30);
    }
    const obj31 = { children: items29 };
    items28[2] = callback21(TextInput, obj29);
    items25[1] = c30(stateFromStores4, obj20);
    items24[2] = c30(stateFromStores4, obj16);
    items29 = [tmp72(ScrollView, obj13), , , , ];
    let tmp84 = onPressGIF;
    const obj32 = { tags: first1 };
    items29[1] = callback21(onPressGIF, obj32);
    let tmp85 = onBackspace;
    const obj33 = {
      channel: parentChannel,
      tags: first1,
      onTagsSave: callback2,
      canPost: tmp51,
      submitting: tmp17,
      onSubmit: callback5,
      onShowExpressionPicker: function handleShowExpressionPicker() {
          let items;
          metroRequire.dismiss();
          const obj2 = { channelId: parentChannel.id, onPressEmoji, onPressSticker, onPressGIF, onBackspace, visibleTabs: items };
          items = [, ];
          ({ EMOJI: arr[0], GIF: arr[1] } = ExpressionPickerViewType);
          const obj = openExpressionPickerActionSheet;
          const result = obj.openExpressionPickerActionSheet(obj2);
        },
      focusLastInput,
      lastInput: focusedInput,
      isEdit,
      onLayout: callback9
    };
    items29[2] = callback21(onBackspace, obj33);
    const obj34 = { style: items30, onPressAutocompleteItem: pressHorizontalAutocompleteItemHandler, text: str4, selection: tmp62, channel: obj23 };
    items30 = [tmp.horizontalAutocomplete, ];
    const obj35 = { bottom: insets.bottom };
    items30[1] = obj35;
    items29[3] = callback21(tmp2(tmp3[65]), obj34);
    const obj36 = {
      contentTypes: items21,
      children(markAsDismissed) {
          markAsDismissed = markAsDismissed.markAsDismissed;
          let tmp3 = null;
          if (markAsDismissed.visibleContent === dismissible_content.DismissibleContent.MEDIA_CHANNEL_MULTIPLE_THUMBNAIL_NOTICE) {
            const obj = {
              markAsDismissed() {
                  return markAsDismissed(constants.UNKNOWN);
                },
              actionSheetKey: "ThumbnailBottomSheet",
              importer: MediaPostMultipleThumbnailActionSheetImporter
            };
            tmp3 = mostRecentSelectedTextChannelIds(DismissibleActionSheet.DismissibleActionSheet, obj);
          }
          return tmp3;
        }
    };
    items29[4] = callback21(tmp2(tmp3[66]), obj36);
    items23[1] = c30(tmp75, obj31);
    return c30(stateFromStores4, obj10);
  }
};
