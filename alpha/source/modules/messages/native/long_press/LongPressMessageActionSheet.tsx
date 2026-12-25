// Module ID: 12556
// Function ID: 12557
// Name: LongPressMessageActionSheet
// Dependencies: [5, 32, 19, 8596, 12557, 12039, 5341, 502, 5262, 5330, 5403, 1071, 21, 7834, 7861, 5785, 12555, 8661, 12558, 504, 7946, 12559, 12560, 5226, 7944, 12561, 6337, 1410, 12562, 8867, 6791, 12563, 10904, 7878, 12564, 7876, 1634, 12594, 12595, 1114, 11444, 6134, 6141, 6130, 10249, 12599, 9281, 6963, 12055, 11348, 12601, 9724, 6984, 11339, 12603, 12605, 12607, 12047, 6143, 12609, 6961, 6980, 6136, 11910, 12267, 11628, 10767, 3201, 6971, 11507, 11509, 6018, 8847, 8629, 12523, 2]
// Exports: default

// Module 12556 (LongPressMessageActionSheet)
import Fragment from "Fragment" /* 21 */;
import FlagUtils from "FlagUtils" /* 1410 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import MessageRecord from "MessageRecord" /* 5341 */;
import MessageConstants from "MessageConstants" /* 5403 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5785 */;
import useAnalyticsLocations from "useAnalyticsLocations" /* 7834 */;
import ActionSheet2 from "ActionSheet" /* 7876 */;
import showLongPressMessageActionSheet from "showLongPressMessageActionSheet" /* 12555 */;
import EmojiRowUtils from "EmojiRowUtils" /* 12594 */;
import EmojiRowDefault from "EmojiRow" /* 12595 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildAutomodMessageStore from "GuildAutomodMessageStore" /* 8596 */;
import ReportToModStore from "ReportToModStore" /* 12557 */;
import SavedMessagesStore from "SavedMessagesStore" /* 12039 */;
import AuthenticationStore_mod from "AuthenticationStore" /* 502 */;
import GuildStore_mod from "GuildStore" /* 5262 */;
import PermissionStore_mod from "PermissionStore" /* 5330 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, set;

let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_23;
let closure_24;
let isMessageComponentsV2 = MessageRecord.isMessageComponentsV2;
let AuthenticationStore = AuthenticationStore_mod;
let GuildStore = GuildStore_mod;
let PermissionStore = PermissionStore_mod;
const FileUploadErrorTypes = MessageConstants.FileUploadErrorTypes;
({ AnalyticEvents: closure_14, AnalyticsPages: closure_15, ChannelTypes: closure_16, GuildFeatures: closure_17, LOCAL_BOT_ID: closure_18, MessageAttachmentFlags: closure_19, MessageFlags: closure_20, MessageStates: closure_21, MessageTypes: closure_22, MessageTypesSets: closure_23, Permissions: closure_24 } = Constants);
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/messages/native/long_press/LongPressMessageActionSheet.tsx");

export default function LongPressMessageActionSheet(analyticsLocation) {
  let allTextDisplayContent;
  let analyticsLocations;
  let closure_10;
  let closure_11;
  let closure_12;
  let closure_9;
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
  let intl2;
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
  let intl3;
  let intl30;
  let intl31;
  let intl32;
  let intl33;
  let intl34;
  let intl35;
  let intl36;
  let intl37;
  let intl38;
  let intl39;
  let intl4;
  let intl40;
  let intl41;
  let intl42;
  let intl43;
  let intl44;
  let intl45;
  let intl46;
  let intl7;
  let intl8;
  let intl9;
  let isNonUserBotResult;
  let message;
  let props;
  let props12;
  let props13;
  let props14;
  let props16;
  let props3;
  let props4;
  let props8;
  let selectedMedia;
  let tmp13;
  let tmp14;
  let user;
  const f106205 = () => {
    const items = [SavedMessagesStore.isMessageReminder(channel.id, message.id), SavedMessagesStore.isMessageBookmarked(channel.id, message.id)];
    return items;
  };
  _require = analyticsLocation;
  let tmp = analyticsLocations;
  let tmp3 = analyticsLocation;
  const tmp4 = analyticsLocations(analyticsLocation[13]);
  analyticsLocations = tmp4(analyticsLocations(analyticsLocation[14]).MESSAGE_LONG_PRESS_MENU).analyticsLocations;
  analyticsLocation = analyticsLocation.analyticsLocation;
  if (undefined === analyticsLocation) {
    analyticsLocation = {};
  }
  ({ user, message } = analyticsLocation);
  let channel = analyticsLocation.channel;
  ({ chatInputRef: react, selectedMedia } = analyticsLocation);
  let actionSheetSource = analyticsLocation.actionSheetSource;
  let tmp5;
  if (undefined !== actionSheetSource) {
    tmp5 = actionSheetSource;
  }
  actionSheetSource = tmp5;
  const canAddNewReactions = analyticsLocation.canAddNewReactions;
  let closure_8 = undefined !== canAddNewReactions && canAddNewReactions;
  let obj2 = react;
  let items = [analyticsLocation, channel];
  const effect = react.useEffect(() => {
    let obj2;
    const obj = { channel_id: channel.id, guild_id: channel.guild_id, location: obj2 };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const MESSAGE_ACTION_SHEET_OPENED = props1.MESSAGE_ACTION_SHEET_OPENED;
    AppAnalyticsUtilsDefault;
    obj2 = { page: channel.isPrivate() ? props2.DM_CHANNEL : props2.GUILD_CHANNEL };
    const merged = Object.assign(analyticsLocation);
    trackWithMetadata(MESSAGE_ACTION_SHEET_OPENED, obj);
  }, items);
  const items1 = [analyticsLocation];
  isMessageComponentsV2 = react.useCallback(() => {
    const obj = showLongPressMessageActionSheet;
    const result = obj.showLongPressMessageActionSheet(analyticsLocation);
  }, items1);
  const tmp8 = _require;
  let obj3 = require("canReplyToMessage");
  const canReplyToMessage = obj3.useCanReplyToMessage(channel, message);
  let obj4 = require("canForwardMessage");
  const canForwardMessage = obj4.useCanForwardMessage(message);
  const guild = GuildStore.getGuild(channel.guild_id);
  let obj5 = require("get initialized");
  const items2 = [closure_8];
  [tmp13, tmp14] = channel(obj5.useStateFromStoresArray(items2, f106205), 2);
  const tmp12 = channel(obj5.useStateFromStoresArray(items2, f106205), 2);
  const obj6 = require("ThreadHooks");
  const isNonModInLockedThread = obj6.useIsNonModInLockedThread(channel);
  let id1;
  const tmpResult = tmp(tmp3[21]);
  if (channel != null) {
    id1 = channel.id;
  }
  const tmpResultResult = tmpResult(id1);
  const interactionError = message.interactionError;
  const EXPLICIT_CONTENT = props.EXPLICIT_CONTENT;
  const tmp19 = null != selectedMedia.getMessage(message.id);
  const tmp20 = tmp(tmp3[22])(message);
  const tmp8Result = tmp8(tmp3[20]);
  AuthenticationStore = tmp8Result.useIsActiveChannelOrUnarchivableThread(channel);
  if (user != null) {
    isNonUserBotResult = user.isNonUserBot();
  }
  const id2 = AuthenticationStore.getId();
  const DeveloperMode = tmp8(tmp3[23]).DeveloperMode;
  const setting = DeveloperMode.getSetting();
  const canResult = PermissionStore.can(props16.MANAGE_MESSAGES, channel);
  const tmp28 = props12;
  const canResult1 = PermissionStore.can(props16.SEND_MESSAGES, channel);
  const tmp8Result16 = tmp8(tmp3[24]);
  const canToggleGuildOfficialMessages = tmp8Result16.useCanToggleGuildOfficialMessages(message, channel, "LongPressMessageActionSheet");
  const id = message.author.id;
  let hasFlagResult = message.hasFlag(props12.CROSSPOSTED);
  let tmp31 = !hasFlagResult;
  const tmp30 = tmp(tmp3[25])(message, channel);
  if (!hasFlagResult) {
    tmp31 = channel.type === props3.GUILD_ANNOUNCEMENT;
  }
  if (tmp31) {
    let hasItem;
    if (guild != null) {
      const features = guild.features;
      hasItem = features.has(props4.NEWS);
    }
    tmp31 = hasItem;
  }
  if (tmp31) {
    tmp31 = canResult1;
  }
  if (tmp31) {
    tmp31 = id === id2 || canResult;
    const tmp35 = id === id2 || canResult;
  }
  if (tmp31) {
    tmp31 = message.type === props14.DEFAULT;
  }
  if (tmp31) {
    tmp31 = !message.isPoll();
  }
  const tmp8Result17 = tmp8(tmp3[20]);
  const canStartPublicThread = tmp8Result17.computeCanStartPublicThread(channel, message);
  const contentMessage = message.getContentMessage();
  if (isMessageComponentsV2(contentMessage)) {
    const tmp8Result18 = tmp8(tmp3[26]);
    allTextDisplayContent = tmp8Result18.getAllTextDisplayContent(contentMessage.components);
  } else {
    allTextDisplayContent = contentMessage.content;
  }
  let tmp41 = canResult || message.canDeleteOwnMessage(id2);
  if (tmp41) {
    tmp41 = length > 0;
  }
  if (tmp41) {
    tmp41 = message.author.id !== props8;
  }
  if (tmp41) {
    const tmp8Result19 = tmp8(tmp3[27]);
    tmp41 = !tmp8Result19.hasFlag(message.flags, tmp28.EPHEMERAL);
  }
  if (tmp41) {
    tmp41 = tmp(tmp3[28])(message) >= 1;
  }
  let tmp46 = !tmp19 && interactionError !== EXPLICIT_CONTENT;
  if (tmp46) {
    let result = null == message.interactionData;
    if (!result) {
      const tmp8Result20 = tmp8(tmp3[29]);
      result = tmp8Result20.canRetryInteractionData(message.interactionData);
    }
    tmp46 = result;
  }
  const attachments1 = message.attachments;
  let tmp50 = message.author.id === id2;
  if (tmp50) {
    let tmp51 = attachments1.filter((flags) => {
      let tmp = null == flags.flags;
      if (!tmp) {
        const obj = analyticsLocation(analyticsLocation[27]);
        tmp = !obj.hasFlag(flags.flags, props11.IS_THUMBNAIL);
      }
      return tmp;
    }).length > 1;
    if (!tmp51) {
      tmp51 = "" !== message.content;
    }
    tmp50 = tmp51;
  }
  if (tmp50) {
    const tmp8Result21 = tmp8(tmp3[30]);
    tmp50 = !tmp8Result21.isSocialSdkComponentsMessage(message);
  }
  const items3 = [actionSheetSource];
  const tmp8Result22 = tmp8(tmp3[19]);
  const stateFromStores = tmp8Result22.useStateFromStores(items3, () => ReportToModStore.hasReportedMessage(message.channel_id, message.id));
  let id3;
  const useIsReportToModEnabled = tmp8(tmp3[31]).useIsReportToModEnabled;
  tmp8(tmp3[31]);
  if (guild != null) {
    id3 = guild.id;
  }
  function getProps(arrow) {
    let IconComponent;
    let disabled;
    let variant;
    const label = arrow.label;
    ({ onActionExecuted: analyticsLocations, disabled } = arrow);
    message = undefined;
    let obj = {
      arrow: arrow.arrow,
      icon: props17(analyticsLocation(analyticsLocation[33]).ActionSheetRow.Icon, { IconComponent }),
      label,
      onPress() {
        return message(...arguments);
      },
      variant,
      disabled
    };
    ({ IconComponent, variant } = arrow);
    message = message(function*(arg0, value) {
      if (channel === 2) {
        channel = 3;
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
        try {
          channel = 2;
          if (0 === analyticsLocations) {
            if (arg0 === 1) {
              channel = 3;
              throw value;
            } else if (arg0 === 2) {
              channel = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_0 = tmp;
              if (!ref.current) {
                const obj4 = { actionSheetSource, analyticsLocations, announceAsyncCompletion, channel, chatInputRef, label, message, onBack, onActionExecuted, selectedMedia, disabled };
                const result = label(disabled[34]).longPressMessageOptionHandler(obj4);
                if (null != result) {
                  ref.current = true;
                  message = 1;
                  analyticsLocations = 2;
                  channel = 1;
                  const obj5 = { value: result, done: false };
                  return obj5;
                }
              }
            }
          } else if (1 === tmp4) {
            message = 0;
            ref.current = false;
            throw closure_2;
          } else if (arg0 === 1) {
            channel = 3;
            throw value;
          } else if (arg0 === 2) {
            message = 0;
            ref.current = false;
            channel = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            message = 0;
            ref.current = false;
          }
          channel = 3;
          return { value: "JSON", done: null };
        } catch (tmp28) {
          closure_2 = tmp28;
          if (0 === message) {
            channel = 3;
            throw tmp28;
          } else {
            analyticsLocations = 1;
          }
        }
      }
    });
    return obj;
  }
  function render(items5) {
    let mapped;
    let obj3;
    let shouldShowEmojiRowResult;
    const AnalyticsLocationProvider = useAnalyticsLocations.AnalyticsLocationProvider;
    ({ showGradient: true, startExpanded: obj3.isMetaQuest(), header: shouldShowEmojiRowResult, children: mapped });
    const ActionSheet = ActionSheet2.ActionSheet;
    obj3 = MetaQuestUtils;
    const obj4 = EmojiRowUtils;
    shouldShowEmojiRowResult = obj4.shouldShowEmojiRow(closure_8, message, closure_10);
    const tmp3 = message;
    if (shouldShowEmojiRowResult) {
      const obj5 = { message: tmp3, channel };
      shouldShowEmojiRowResult = tmp(EmojiRowDefault, obj5);
    }
    mapped = undefined;
    if (items5 != null) {
      mapped = items5.map((arr, index) => {
        const obj = {
          hasIcons: true,
          children: arr.map((item, index) => {
            let arrow;
            let disabled;
            let icon;
            let label;
            let onPress;
            let variant;
            ({ icon, arrow, label, onPress, variant, disabled } = item);
            return closure_1_25(closure_1_0(closure_1_2[33]).ActionSheetRow, { icon, arrow, label, onPress, variant, disabled }, index);
          })
        };
        const Group = closure_1_0(closure_1_2[33]).ActionSheetRow.Group;
        return props17(Group, obj, index);
      });
    }
    return <AnalyticsLocationProvider value={analyticsLocations}>{null}</AnalyticsLocationProvider>;
  }
  const isReportToModEnabled = useIsReportToModEnabled(id3);
  GuildStore = tmp(tmp3[32])();
  PermissionStore = obj2.useRef(false);
  if (message.state === props13.SEND_FAILED) {
    const items4 = [];
    if (tmp46) {
      let obj = { label: intl17.string(tmp8(tmp3[39]).t["5911Lb"]), IconComponent: tmp8(tmp3[40]).RetryIcon };
      const push3 = items4.push;
      intl17 = tmp8(tmp3[39]).intl;
      push3(getProps(obj));
    }
    let tmp192 = null != allTextDisplayContent;
    if (tmp192) {
      tmp192 = allTextDisplayContent.length > 0;
    }
    if (tmp192) {
      const push4 = items4.push;
      const obj7 = { label: intl18.string(tmp8(tmp3[39]).t.JrGD7E), IconComponent: tmp8(tmp3[41]).CopyIcon };
      intl18 = tmp8(tmp3[39]).intl;
      push4(getProps(obj7));
    }
    const push5 = items4.push;
    const obj9 = { label: intl19.string(require("intl").t.xwMqD7), IconComponent: require("TrashIcon").TrashIcon, variant: "danger" };
    intl19 = tmp7(tmp2[39]).intl;
    push5(getProps(obj9));
    const items5 = [items4];
    return render(items5);
  } else if (message.state === tmp58.SENDING) {
    let tmp182 = null != allTextDisplayContent;
    if (tmp182) {
      tmp182 = allTextDisplayContent.length > 0;
    }
    const items6 = [];
    if (tmp182) {
      const push = items6.push;
      const obj10 = { label: intl15.string(tmp8(tmp3[39]).t.JrGD7E), IconComponent: tmp8(tmp3[41]).CopyIcon };
      intl15 = tmp8(tmp3[39]).intl;
      push(getProps(obj10));
    }
    const push2 = items6.push;
    const obj11 = { label: intl16.string(tmp8(tmp3[39]).t.xwMqD7), IconComponent: tmp8(tmp3[42]).TrashIcon, variant: "danger" };
    intl16 = tmp8(tmp3[39]).intl;
    push2(getProps(obj11));
    const items7 = [items6];
    return render(items7);
  } else if (message.type === props14.THREAD_STARTER_MESSAGE) {
    const obj12 = { label: intl14.string(tmp8(tmp3[39]).t.k5WiPf), IconComponent: tmp8(tmp3[43]).LinkIcon };
    intl14 = tmp8(tmp3[39]).intl;
    const items8 = [getProps(obj12)];
    const items9 = [items8];
    return render(items9);
  } else {
    let stringResult;
    const obj13 = { label: intl20.string(tmp8(tmp3[39]).t.fsBWmS), IconComponent: tmp8(tmp3[44]).PencilIcon };
    intl20 = tmp8(tmp3[39]).intl;
    props = getProps(obj13);
    const obj14 = { label: intl21.string(tmp8(tmp3[39]).t.Y8ujqr), IconComponent: tmp8(tmp3[44]).PencilIcon };
    intl21 = tmp8(tmp3[39]).intl;
    const props1 = getProps(obj14);
    const obj15 = { label: intl22.string(tmp8(tmp3[39]).t["5IEsGx"]), IconComponent: tmp8(tmp3[45]).ArrowAngleLeftUpIcon };
    intl22 = tmp8(tmp3[39]).intl;
    const props2 = getProps(obj15);
    const obj17 = { label: intl23.string(tmp8(tmp3[39]).t.I3ltXO), IconComponent: tmp(tmp3[46]) };
    intl23 = tmp8(tmp3[39]).intl;
    props3 = getProps(obj17);
    const obj18 = { label: intl24.string(tmp8(tmp3[39]).t.rBIGBL), IconComponent: tmp8(tmp3[47]).ThreadIcon };
    intl24 = tmp8(tmp3[39]).intl;
    props4 = getProps(obj18);
    const obj19 = { label: intl25.string(tmp8(tmp3[39]).t["39d0Wj"]), IconComponent: tmp8(tmp3[47]).ThreadIcon };
    intl25 = tmp8(tmp3[39]).intl;
    const props5 = getProps(obj19);
    const obj20 = { label: intl26.string(tmp8(tmp3[39]).t["+TSRGD"]), IconComponent: tmp8(tmp3[48]).ChatArrowRightIcon };
    intl26 = tmp8(tmp3[39]).intl;
    const props6 = getProps(obj20);
    const obj21 = { label: intl27.string(tmp8(tmp3[39]).t.JrGD7E), IconComponent: tmp8(tmp3[41]).CopyIcon };
    intl27 = tmp8(tmp3[39]).intl;
    const props7 = getProps(obj21);
    const obj22 = { label: intl28.string(tmp8(tmp3[39]).t.RpE9k7), IconComponent: tmp8(tmp3[49]).ChatMarkUnreadIcon };
    intl28 = tmp8(tmp3[39]).intl;
    props8 = getProps(obj22);
    const obj23 = { label: intl29.string(tmp8(tmp3[39]).t.grdwwt), IconComponent: tmp8(tmp3[50]).ClockXIcon };
    intl29 = tmp8(tmp3[39]).intl;
    const props9 = getProps(obj23);
    const obj24 = { label: intl30.string(tmp8(tmp3[39]).t.gHp0C4), IconComponent: tmp8(tmp3[51]).ReactionIcon };
    intl30 = tmp8(tmp3[39]).intl;
    const props10 = getProps(obj24);
    const obj25 = { label: intl31.string(tmp8(tmp3[39]).t.MFGE51), IconComponent: tmp8(tmp3[52]).AnnouncementsIcon };
    intl31 = tmp8(tmp3[39]).intl;
    const props11 = getProps(obj25);
    const obj26 = { label: intl32.string(tmp8(tmp3[39]).t.CvQ18w), IconComponent: tmp8(tmp3[53]).PinIcon };
    intl32 = tmp8(tmp3[39]).intl;
    props12 = getProps(obj26);
    const obj27 = { label: intl33.string(tmp8(tmp3[39]).t["Bse+F/"]), IconComponent: tmp8(tmp3[53]).PinIcon };
    intl33 = tmp8(tmp3[39]).intl;
    props13 = getProps(obj27);
    const obj28 = { label: intl34.string(tmp8(tmp3[39]).t["lE/PG3"]), IconComponent: tmp8(tmp3[54]).StampIcon };
    intl34 = tmp8(tmp3[39]).intl;
    props14 = getProps(obj28);
    const obj29 = { label: intl35.string(tmp8(tmp3[39]).t["2km5Gf"]), IconComponent: tmp8(tmp3[55]).StampXIcon };
    intl35 = tmp8(tmp3[39]).intl;
    const props15 = getProps(obj29);
    const obj30 = { label: intl36.string(tmp8(tmp3[39]).t.tpxJto), IconComponent: tmp8(tmp3[56]).BookmarkOutlineIcon };
    intl36 = tmp8(tmp3[39]).intl;
    props16 = getProps(obj30);
    const obj31 = { label: intl37.string(tmp8(tmp3[39]).t.SvXS1Z), IconComponent: tmp8(tmp3[57]).BookmarkIcon };
    intl37 = tmp8(tmp3[39]).intl;
    const props17 = getProps(obj31);
    const obj32 = { label: intl38.string(tmp8(tmp3[39]).t.mJ3P0N), IconComponent: tmp8(tmp3[58]).ClockIcon, arrow: true };
    intl38 = tmp8(tmp3[39]).intl;
    const props18 = getProps(obj32);
    const obj33 = { label: intl39.string(tmp8(tmp3[39]).t.vrbqs1), IconComponent: tmp8(tmp3[58]).ClockIcon, arrow: true };
    intl39 = tmp8(tmp3[39]).intl;
    const props19 = getProps(obj33);
    const obj34 = { label: intl40.string(tmp8(tmp3[39]).t.PHjkRE), IconComponent: tmp8(tmp3[59]).RobotIcon, arrow: true };
    intl40 = tmp8(tmp3[39]).intl;
    const props20 = getProps(obj34);
    const obj35 = { label: intl41.string(tmp8(tmp3[39]).t["g33r/P"]), IconComponent: tmp8(tmp3[60]).ChatIcon };
    intl41 = tmp8(tmp3[39]).intl;
    const props21 = getProps(obj35);
    const obj37 = { label: intl42.string(tmp8(tmp3[39]).t.P8tvKG), IconComponent: tmp8(tmp3[61]).AtIcon };
    intl42 = tmp8(tmp3[39]).intl;
    const props22 = getProps(obj37);
    const obj38 = { label: intl43.string(tmp8(tmp3[39]).t["S/xNKV"]), IconComponent: tmp8(tmp3[62]).DownloadIcon };
    intl43 = tmp8(tmp3[39]).intl;
    const props23 = getProps(obj38);
    const obj39 = { label: intl44.string(tmp8(tmp3[39]).t.tvUqWn), IconComponent: tmp8(tmp3[41]).CopyIcon };
    intl44 = tmp8(tmp3[39]).intl;
    const props24 = getProps(obj39);
    const obj40 = { label: intl45.string(tmp8(tmp3[39]).t.JVuuz3), IconComponent: tmp8(tmp3[62]).DownloadIcon };
    intl45 = tmp8(tmp3[39]).intl;
    const props25 = getProps(obj40);
    const obj41 = { label: intl46.string(tmp8(tmp3[39]).t.vbAEaA), IconComponent: tmp8(tmp3[62]).DownloadIcon };
    intl46 = tmp8(tmp3[39]).intl;
    const props26 = getProps(obj41);
    let flag = false;
    try {
      let mediaUrl;
      if (selectedMedia != null) {
        mediaUrl = selectedMedia.mediaUrl;
      }
      let uRL = null;
      if (null != mediaUrl) {
        const _URL = URL;
        const self = this;
        const self2 = this;
        uRL = new URL(selectedMedia.mediaUrl);
      }
      let mediaType;
      if (selectedMedia != null) {
        mediaType = selectedMedia.mediaType;
      }
      let isMatch = "image" === mediaType && null != tmp62 && "cdn.discordapp.com" === tmp62.hostname;
      if (isMatch) {
        const obj16 = /\.(png|jpe?g|webp|avif|bmp|svg)(\?|$)/i;
        isMatch = obj16.test(uRL.pathname);
      }
      flag = isMatch;
    } catch (err) {
    }
    const intl = tmp8(tmp3[39]).intl;
    const string = intl.string;
    const t = tmp8(tmp3[39]).t;
    const obj42 = { label: string(flag ? t["8xHmxo"] : t["92CPQ+"]), IconComponent: tmp8(tmp3[43]).LinkIcon };
    const props27 = getProps(obj42);
    const obj43 = { label: intl2.string(tmp8(tmp3[39]).t.Xrt5Po), IconComponent: tmp8(tmp3[43]).LinkIcon };
    intl2 = tmp8(tmp3[39]).intl;
    const props28 = getProps(obj43);
    const obj44 = { label: intl3.string(tmp8(tmp3[39]).t.Rjezbz), IconComponent: tmp8(tmp3[58]).ClockIcon, arrow: true };
    intl3 = tmp8(tmp3[39]).intl;
    const props29 = getProps(obj44);
    const obj45 = { label: intl4.string(tmp8(tmp3[39]).t.zBoHlf), IconComponent: tmp8(tmp3[63]).IdIcon };
    intl4 = tmp8(tmp3[39]).intl;
    const props30 = getProps(obj45);
    if (contentMessage.embeds.length > 1) {
      const intl6 = tmp8(tmp3[39]).intl;
      stringResult = intl6.string(tmp8(tmp3[39]).t.wUIMqa);
    } else {
      const intl5 = tmp8(tmp3[39]).intl;
      stringResult = intl5.string(tmp8(tmp3[39]).t["4sxKOb"]);
    }
    const obj46 = { label: stringResult, IconComponent: tmp8(tmp3[64]).XSmallBoldIcon, variant: "danger" };
    const props31 = getProps(obj46);
    const obj47 = { label: intl7.string(tmp8(tmp3[39]).t.ZbtGBm), IconComponent: tmp8(tmp3[42]).TrashIcon, variant: "danger" };
    intl7 = tmp8(tmp3[39]).intl;
    const props32 = getProps(obj47);
    const obj48 = { label: intl8.string(tmp8(tmp3[39]).t.kFwAsa), IconComponent: tmp8(tmp3[42]).TrashIcon, variant: "danger" };
    intl8 = tmp8(tmp3[39]).intl;
    const props33 = getProps(obj48);
    const obj49 = { label: intl9.string(tmp8(tmp3[39]).t["+78Pfm"]), IconComponent: tmp8(tmp3[65]).FlagIcon, variant: "danger" };
    intl9 = tmp8(tmp3[39]).intl;
    const props34 = getProps(obj49);
    const obj50 = { label: intl10.string(tmp8(tmp3[39]).t.n5EBAJ), variant: "danger", IconComponent: tmp8(tmp3[66]).ClydeIcon };
    intl10 = tmp8(tmp3[39]).intl;
    const props35 = getProps(obj50);
    const obj51 = { label: intl11.string(tmp(tmp3[67])["1D+vqy"]), IconComponent: tmp8(tmp3[65]).FlagIcon, disabled: stateFromStores };
    intl11 = tmp8(tmp3[39]).intl;
    const props36 = getProps(obj51);
    const obj52 = { label: intl12.string(tmp8(tmp3[39]).t.ZH7P2h), IconComponent: tmp8(tmp3[68]).ImageWarningIcon };
    intl12 = tmp8(tmp3[39]).intl;
    const props37 = getProps(obj52);
    const obj53 = { label: intl13.string(tmp8(tmp3[39]).t.xwMqD7), IconComponent: tmp8(tmp3[42]).TrashIcon, variant: "danger" };
    intl13 = tmp8(tmp3[39]).intl;
    const props38 = getProps(obj53);
    set = (() => {
      let hasFlagResult = "Preview" === actionSheetSource;
      if (!hasFlagResult) {
        const obj = FlagUtils;
        hasFlagResult = obj.hasFlag(message.flags, props12.EPHEMERAL);
      }
      const items = [];
      if (hasFlagResult) {
        items.push(props4, props8, props16, props17, props18, props19, props31, props38, props, props1, props22, props21, props20, props32);
      }
      let tmp22 = closure_10;
      if (tmp22) {
        const obj2 = FlagUtils;
        tmp22 = !obj2.hasFlag(message.flags, props12.EPHEMERAL);
      }
      if (!tmp22) {
        items.push(props, props1, props2, props31, props33, props38, props11, props12, props13, props14, props15, props8, props22, props20, props32);
      }
      const obj3 = FlagUtils;
      if (obj3.hasFlag(message.flags, props12.EPHEMERAL)) {
        items.push(props3, props2, props28, props34, props35, props36);
      }
      set = new Set(items);
      return set;
    })();
    const items10 = [];
    if ("Preview" === tmp5) {
      items10.unshift(props6);
    }
    if (canStartPublicThread) {
      items10.unshift(props4);
    } else if (message.hasFlag(tmp28.HAS_THREAD)) {
      items10.unshift(props5);
    }
    items10.unshift(props28);
    if (setting) {
      items10.unshift(props30);
    }
    if (isReportToModEnabled) {
      const tmp8Result24 = tmp8(tmp3[69]);
      if (tmp8Result24.canReportMessageToMods(message)) {
        items10.unshift(props35);
        items10.unshift(props36);
      }
      items10.unshift(props8);
      const tmp109 = tmp14 || tmp13 || channel.isPrivate() || PermissionStore.can(props16.READ_MESSAGE_HISTORY, channel);
      if (tmp109) {
        if (!tmp13) {
          let tmp110 = props16;
          const unshift = items10.unshift;
          if (tmp14) {
            tmp110 = props17;
          }
          unshift(tmp110);
        }
        let tmp112 = props18;
        const unshift2 = items10.unshift;
        if (tmp13) {
          tmp112 = props19;
        }
        unshift2(tmp112);
      }
      if (tmp41) {
        items10.unshift(props31);
      }
      let hasItem1 = !canResult && !message.canDeleteOwnMessage(id2);
      if (!hasItem1) {
        const UNDELETABLE = props15.UNDELETABLE;
        hasItem1 = UNDELETABLE.has(message.type);
      }
      if (!hasItem1) {
        items10.unshift(props38);
      }
      const tmp119 = tmp(tmp3[30])(message, id2) && !isNonModInLockedThread;
      if (tmp119) {
        items10.unshift(props);
      }
      if (tmp31) {
        items10.unshift(props11);
      }
      let tmp124 = channel.isPrivate() && !tmp123;
      if (!tmp124) {
        tmp124 = true === isNonUserBotResult;
      }
      if (!tmp124) {
        const tmp125 = PermissionStore.can(props16.SEND_MESSAGES, channel) || channel.type === props3.GROUP_DM;
        if (tmp125) {
          items10.unshift(props22);
        }
        let id4;
        if (user != null) {
          id4 = user.id;
        }
        if (id2 !== id4) {
          items10.unshift(props21);
        }
      }
      if (tmp30) {
        let tmp129 = props12;
        const unshift3 = items10.unshift;
        if (message.pinned) {
          tmp129 = props13;
        }
        unshift3(tmp129);
      }
      if (canToggleGuildOfficialMessages) {
        const unshift4 = items10.unshift;
        let tmp133 = props14;
        const tmp8Result25 = tmp8(tmp3[27]);
        if (tmp8Result25.hasFlag(message.flags, tmp28.IS_GUILD_OFFICIAL)) {
          tmp133 = props15;
        }
        unshift4(tmp133);
      }
      const tmp135 = null != allTextDisplayContent && allTextDisplayContent.length > 0;
      if (tmp135) {
        items10.unshift(props7);
      }
      if (canReplyToMessage) {
        items10.unshift(props2);
      }
      if (canForwardMessage) {
        items10.unshift(props3);
      }
      let sourceType;
      if (selectedMedia != null) {
        sourceType = selectedMedia.sourceType;
      }
      let tmp140 = "attachment" !== sourceType;
      if (!tmp140) {
        tmp140 = "image" !== selectedMedia.mediaType && "video" !== selectedMedia.mediaType;
        const tmp141 = "image" !== selectedMedia.mediaType && "video" !== selectedMedia.mediaType;
      }
      if (!tmp140) {
        tmp140 = !tmp(tmp3[30])(message, id2);
      }
      if (!tmp140) {
        tmp140 = isNonModInLockedThread;
      }
      if (!tmp140) {
        const attachments = message.attachments;
        tmp140 = !attachments.some((id) => id.id === selectedMedia.source.id);
      }
      if (!tmp140) {
        items10.unshift(props1);
      }
      const tmp144 = null == selectedMedia || tmpResultResult;
      if (!tmp144) {
        items10.unshift(props27);
        if ("image" === selectedMedia.mediaType) {
          items10.unshift(props23, props24);
        } else {
          if ("video" === selectedMedia.mediaType) {
            const tmp8Result26 = tmp8(tmp3[71]);
            if (!tmp8Result26.isWebPlayerVideoUrl(selectedMedia.mediaUrl)) {
              items10.unshift(props25);
            }
          }
          const tmp149 = "audio" !== selectedMedia.mediaType && "file" !== selectedMedia.mediaType;
          if (!tmp149) {
            items10.unshift(props26);
          }
        }
        const tmp8Result27 = tmp8(tmp3[72]);
        if (tmp8Result27.messageHasObscurableMedia(message)) {
          items10.unshift(props37);
        }
        const tmp155 = "attachment" === selectedMedia.sourceType && tmp50;
        if (tmp155) {
          items10.unshift(props33);
        }
      }
      let tmp157 = message.reactions.length > 0;
      if (tmp157) {
        const isPollResult = message.isPoll();
        let hasNonVoteReactionsResult = !isPollResult;
        if (isPollResult) {
          const tmp8Result28 = tmp8(tmp3[73]);
          hasNonVoteReactionsResult = tmp8Result28.hasNonVoteReactions(message);
        }
        tmp157 = hasNonVoteReactionsResult;
      }
      if (tmp157) {
        items10.unshift(props10);
        if (canResult) {
          items10.unshift(props32);
        }
      }
      for (const item10628 of tmp20) {
        if (item10628 === require("usePollMessageContextItemTypes").PollMessageContextItemTypes.END_EARLY) {
          let arr60 = items10.unshift(props9);
        }
        continue;
      }
      items10.unshift(props20);
      const obj36 = require("ApplicationInteractionInfoUtils");
      if (obj36.canViewInteractionInfo(message)) {
        items10.unshift(props29);
      }
      const _Set = Set;
      const self3 = this;
      const self4 = this;
      set = new Set(items10.filter((item) => !set.has(item)));
      const items11 = [props, props1, props2, props3, props4];
      const items12 = [items11, , ];
      const items13 = [props6, props5, props7, props8, props9, props10, props11, props12, props13, props14, props15, props16, props17, props18, props19, props20, props21, props22, props23, props24, props25, props26, props27, props28, props29, props30];
      items12[1] = items13;
      const items14 = [props31, props32, props33, props34, props35, props36, props37, props38];
      items12[2] = items14;
      let mapped = items12.map((arr) => arr.filter((item) => set.has(item)));
      return render(mapped.filter((item) => item.length > 0));
    }
    let canReportUserResult = null != user;
    if (canReportUserResult) {
      const tmp8Result29 = tmp8(tmp3[70]);
      canReportUserResult = tmp8Result29.canReportUser(user);
    }
    if (canReportUserResult) {
      const tmp8Result30 = tmp8(tmp3[70]);
      canReportUserResult = tmp8Result30.canReportMessage(message);
    }
    if (canReportUserResult) {
      items10.unshift(props34);
    }
  }
};
