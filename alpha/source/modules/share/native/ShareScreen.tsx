// Module ID: 15461
// Function ID: 15462
// Name: ShareScreen
// Dependencies: [5, 32, 19, 17, 13509, 15462, 5165, 5162, 5242, 1390, 1071, 9103, 9104, 21, 5310, 575, 1114, 504, 15463, 15464, 9105, 15465, 15466, 1259, 9127, 5871, 1382, 9091, 10067, 14865, 2126, 5753, 15467, 15468, 6962, 9165, 6936, 15469, 1189, 1632, 13961, 7479, 15472, 2]
// Exports: default

// Module 15461 (ShareScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import Pressables from "Pressables" /* 6936 */;
import ForwardConstants from "ForwardConstants" /* 9103 */;
import UserRowConstants from "UserRowConstants" /* 9104 */;
import ShareAttachmentsDefault from "ShareAttachments" /* 15467 */;
import ShareEmbedDefault from "ShareEmbed" /* 15468 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import MultiAccountStore from "MultiAccountStore" /* 13509 */;
import MultiAccountSwitchStore from "MultiAccountSwitchStore" /* 15462 */;
import ChannelRecord from "ChannelRecord" /* 5165 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let attachment_mimetypes, c4, channelId, closure_0, closure_1, closure_4, destination;

let c10;
let c9;
let closure_14;
let closure_15;
let closure_16;
let closure_19;
let closure_20;
let closure_21;
let obj2;
function getAttachmentsRestriction(type) {
  let intl;
  if (type instanceof React4) {
    if (authStore(type.type)) {
      let tmp4;
      if (!PermissionStore.can(constants.ATTACH_FILES, type)) {
        const obj = { label: intl.string(intl6.t.P7yvbm) };
        intl = intl6.intl;
        tmp4 = obj;
      }
      return tmp4;
    }
  }
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
({ ChannelRecordBase: c9, isGuildChannelType: c10 } = ChannelRecord);
({ AnalyticEvents: closure_14, Permissions: closure_15, MAX_UPLOAD_COUNT: closure_16 } = Constants);
const MAX_DESTINATION_COUNT = ForwardConstants.MAX_DESTINATION_COUNT;
const UserRowModes = UserRowConstants.UserRowModes;
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = Fragment);
let obj = { container: obj2 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
let closure_22 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/share/native/ShareScreen.tsx");

export default function ShareScreen(appEntryKey) {
  let PX_8;
  let _undefined;
  let c9;
  let fn;
  let formatToPlainStringResult;
  let initialSelectedDestinations;
  let intl5;
  let items7;
  let stringResult;
  let tmp12Result10;
  let tmp22;
  let tmp32Result;
  let tmp37;
  let tmp4;
  let tmp40;
  let tmp44;
  let tmp6;
  appEntryKey = appEntryKey.appEntryKey;
  const sharedContent = appEntryKey.sharedContent;
  const onClose = appEntryKey.onClose;
  initialSelectedDestinations = undefined;
  _slicedToArray = undefined;
  let stateFromStores;
  let id;
  let ref;
  let isSwitchingAccount;
  c9 = undefined;
  let closure_10;
  let first2;
  let embed;
  let isLoading;
  let obj = stateFromStores;
  let items = [sharedContent];
  let tmp = closure_22();
  [initialSelectedDestinations, _slicedToArray] = stateFromStores.useState(stateFromStores.useMemo(() => {
    const items = [];
    if (null != sharedContent.targetUserId) {
      const obj = { type: "user", id: sharedContent.targetUserId };
      items.push(obj);
    }
    if (null != sharedContent.targetChannelId) {
      const obj2 = { type: "channel", id: sharedContent.targetChannelId };
      items.push(obj2);
    }
    return items;
  }, items));
  let tmp5 = sharedContent.attachments.length > closure_16;
  if (tmp5) {
    let tmp10 = appEntryKey;
    let tmp11 = onClose;
    let intl2 = appEntryKey(onClose[16]).intl;
    let obj2 = { limit: tmp4 };
    formatToPlainStringResult = intl2.formatToPlainString(appEntryKey(onClose[16]).t["qqyp/e"], obj2);
  } else if (initialSelectedDestinations.length >= MAX_DESTINATION_COUNT) {
    let tmp9 = onClose;
    let intl = appEntryKey(onClose[16]).intl;
    let obj3 = { count: tmp6 };
    formatToPlainStringResult = intl.formatToPlainString(appEntryKey(onClose[16]).t["3Fbkir"], obj3);
  }
  let tmp12 = appEntryKey;
  let tmp13 = onClose;
  let obj4 = appEntryKey(onClose[17]);
  const items1 = [isLoading];
  stateFromStores = obj4.useStateFromStores(items1, () => isLoading.getCurrentUser());
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items2 = [ref];
  const tmp12Result = tmp12(tmp13[17]);
  let stateFromStores1 = tmp12Result.useStateFromStores(items2, () => ref.getCanUseMultiAccountMobile());
  const tmp12Result6 = tmp12(tmp13[18]);
  if (stateFromStores1) {
    let num = 1;
    stateFromStores1 = tmp12Result6.useMultiAccountUsers().multiAccountUsers.length > 1;
  }
  ref = obj.useRef(id);
  const items3 = [id];
  const effect = obj.useEffect(() => {
    if (ref.current !== id) {
      ref.current = id;
      closure_4([]);
    }
  }, items3);
  const callback = obj.useCallback((arg0) => {
    closure_4(arg0);
  }, []);
  const tmp2Result = _slicedToArray(obj.useState(0), 2);
  isSwitchingAccount = tmp2Result[1];
  const first1 = tmp2Result[0];
  [tmp22, c9] = _slicedToArray(obj.useState(false), 2);
  _slicedToArray(obj.useState(false), 2);
  closure_10 = obj.useRef(tmp22);
  if (initialSelectedDestinations.length <= 1) {
    const intl4 = tmp12(tmp13[16]).intl;
    stringResult = intl4.string(tmp12(tmp13[16]).t.TXNS7S);
  } else {
    let intl3 = tmp12(tmp13[16]).intl;
    let obj5 = { count: initialSelectedDestinations.length };
    stringResult = intl3.formatToPlainString(tmp12(tmp13[16]).t.jWtYUm, obj5);
  }
  const items4 = [isSwitchingAccount];
  const tmp12Result7 = tmp12(tmp13[17]);
  const stateFromStores2 = tmp12Result7.useStateFromStores(items4, () => isSwitchingAccount.getIsSwitchingAccount());
  let str = sharedContent.text;
  const useState = obj.useState;
  if (str == null) {
    str = "";
  }
  const tmp2Result4 = _slicedToArray(useState(str), 2);
  first2 = tmp2Result4[0];
  let tmp28 = sharedContent;
  let tmp27 = tmp2Result4[1];
  let tmp29 = sharedContent(tmp13[19])(first2);
  embed = tmp29.embed;
  isLoading = tmp29.isLoading;
  const items5 = [appEntryKey, onClose, initialSelectedDestinations, sharedContent.attachments, first2];
  const items6 = [embed, isLoading, sharedContent.attachments];
  const callback1 = obj.useCallback(initialSelectedDestinations(function*(arg0, value) {
    let closure_2;
    let intl;
    let intl2;
    let obj14;
    let paths;
    if (stateFromStores === 2) {
      stateFromStores = 3;
      let str = "Generator functions may not be called on executing generators";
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
        let tmp;
        let attachments;
        let sentDestinations;
        let failedDestinations;
        let transitionChannelId;
        let uploadErrorToAlert;
        stateFromStores = 2;
        const tmp4 = c4;
        if (0 === c4) {
          if (arg0 === 1) {
            stateFromStores = 3;
            throw value;
          } else if (arg0 === 2) {
            stateFromStores = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            appEntryKey = undefined;
            tmp = undefined;
            attachments = undefined;
            let closure_3;
            closure_4 = undefined;
            stateFromStores = undefined;
            sentDestinations = undefined;
            failedDestinations = undefined;
            transitionChannelId = undefined;
            uploadErrorToAlert = undefined;
            ref = undefined;
            if (!ref.current) {
              ref.current = true;
              _undefined(true);
              c3 = 1;
              c4 = 2;
              stateFromStores = 1;
              let obj4 = { value: Promise.all(first.map(appEntryKey(paths[20]).getOrResolveChannelIdFromDestinationId)), done: false };
              return obj4;
            }
          }
        } else if (1 === tmp4) {
          c3 = 0;
          closure_129_9(false);
          closure_129_10.current = false;
          throw paths;
        } else if (2 === tmp4) {
          if (arg0 === 1) {
            stateFromStores = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_9(false);
            closure_129_10.current = false;
            stateFromStores = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            appEntryKey = value;
            const obj21 = appEntryKey(paths[21]);
            tmp = obj21.pairDestinationsWithChannels(closure_129_3, appEntryKey);
            if (0 === tmp.length) {
              const showInformationToast = appEntryKey(paths[22]).showInformationToast;
              const tmp76 = appEntryKey(paths[22]);
              const intl3 = appEntryKey(paths[16]).intl;
              showInformationToast(intl3.string(appEntryKey(paths[16]).t.wFcUiF));
              c3 = 0;
              closure_129_9(false);
              closure_129_10.current = false;
              stateFromStores = 3;
              const obj7 = { value: undefined, done: true };
              return obj7;
            } else {
              attachments = closure_129_1.attachments;
              closure_3 = attachments.map((mimeType) => {
                let str = mimeType.mimeType;
                if (str == null) {
                  str = "unknown";
                }
                return str;
              });
              c4 = 3;
              stateFromStores = 1;
              const obj8 = {
                value: Promise.all(tmp.map((() => {
                            let comment;
                            closure_0 = c3((destination) => {
                              let c5 = 0;
                              let c6 = 0;
                              c4 = 0;
                              const iter = (function*(arg0, value) {
                                let c0;
                                let c1;
                                let obj4;
                                let obj6;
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
                                    let tmp;
                                    c6 = 2;
                                    if (0 === c5) {
                                      if (arg0 === 1) {
                                        c6 = 3;
                                        throw value;
                                      } else if (arg0 === 2) {
                                        c6 = 3;
                                        return { value, done: true };
                                      } else {
                                        closure_1 = tmp4;
                                        destination = undefined;
                                        channelId = undefined;
                                        ({ destination: c0, channelId: c1 } = closure_0);
                                        tmp = undefined;
                                        c5 = 1;
                                        c6 = 1;
                                        return { value: "format", done: true };
                                      }
                                    } else if (1 === c5) {
                                      if (arg0 === 1) {
                                        c6 = 3;
                                        throw value;
                                      } else if (arg0 === 2) {
                                        c6 = 3;
                                        return { value, done: true };
                                      } else {
                                        tmp = channel.getChannel(channelId);
                                        if (null == tmp) {
                                          c6 = 3;
                                          return { value: { status: "failed", destination, uploadError: null }, done: true };
                                        } else {
                                          c4 = 1;
                                          c5 = 3;
                                          c6 = 1;
                                          const obj9 = { attachments: tmp, channel: tmp, comment };
                                          const obj10 = { value: obj6.sendShareMessage(obj9), done: false };
                                          obj6 = closure_3_0(paths[22]);
                                          return obj10;
                                        }
                                      }
                                    } else if (2 === c5) {
                                      c4 = 0;
                                      const obj11 = { status: "failed", destination, uploadError: obj4.getShareUploadError(attachment_mimetypes) };
                                      c6 = 3;
                                      obj4 = closure_3_0(paths[21]);
                                      return { value: obj11, done: true };
                                    } else if (arg0 === 1) {
                                      c6 = 3;
                                      throw value;
                                    } else if (arg0 === 2) {
                                      c4 = 0;
                                      c6 = 3;
                                      return { value, done: true };
                                    } else {
                                      c4 = 0;
                                      const obj15 = { guild_id: tmp.guild_id, channel_id: tmp.id, channel_type: tmp.type, num_attachments: tmp.length, attachment_mimetypes };
                                      const obj14 = closure_3_1(paths[23]);
                                      obj14.track(constants.SHARE_MESSAGE_SENT, obj15);
                                      c6 = 3;
                                      return { value: { status: "sent", destination, channelId }, done: true };
                                    }
                                  } catch (tmp23) {
                                    attachment_mimetypes = tmp23;
                                    if (0 === c4) {
                                      c6 = 3;
                                      throw tmp23;
                                    } else {
                                      c5 = 2;
                                    }
                                  }
                                }
                              })();
                              iter.next();
                              return iter;
                            });
                            return function() {
                              return closure_0(...arguments);
                            };
                          })())),
                done: false
              };
              return obj8;
            }
          }
        } else if (3 === tmp4) {
          if (arg0 === 1) {
            stateFromStores = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_9(false);
            closure_129_10.current = false;
            stateFromStores = 3;
            let obj9 = { value, done: true };
            return obj9;
          } else {
            closure_4 = value;
            const obj18 = appEntryKey(paths[21]);
            stateFromStores = obj18.resolveShareSendOutcome(closure_4);
            sentDestinations = stateFromStores.sentDestinations;
            failedDestinations = stateFromStores.failedDestinations;
            transitionChannelId = stateFromStores.transitionChannelId;
            uploadErrorToAlert = stateFromStores.uploadErrorToAlert;
            if (0 === failedDestinations.length) {
              if (null != transitionChannelId) {
                let obj6 = tmp(paths[24]);
                let obj10 = { channelId: transitionChannelId };
                c4 = 4;
                stateFromStores = 1;
                let obj11 = { value: obj6.fetchMessages(obj10), done: false };
                return obj11;
              }
            }
            const tmp23 = sentDestinations;
            if (sentDestinations.length > 0) {
              const tmp27 = closure_129_4((arr) => {
                const obj = appEntryKey(onClose[21]);
                return obj.withoutSentDestinations(arr, closure_1_6);
              });
              const tmp29 = closure_129_8((arg0) => arg0 + 1);
            }
            if (null != uploadErrorToAlert) {
              const obj12 = { file: uploadErrorToAlert.file, guildId: uploadErrorToAlert.guildId, analyticsLocations: [], code: uploadErrorToAlert.code, reason: uploadErrorToAlert.reason, appEntryKey: closure_129_0 };
              const obj19 = appEntryKey(paths[28]);
              if (obj19.handleUploadMessageAttachmentsErrors(obj12)) {
                c3 = 0;
                closure_129_9(false);
                closure_129_10.current = false;
                stateFromStores = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            }
            ref = stateFromStores.lazy(() => closure_1_0(paths[30])(paths[29], paths.paths));
            const tmp37 = appEntryKey(paths[31]);
            const obj13 = { title: intl.string(appEntryKey(paths[16]).t.dA1gbw), content: intl2.formatToPlainString(appEntryKey(paths[16]).t.thm88D, obj14), failedDestinations };
            const openAlert = tmp37.openAlert;
            intl = appEntryKey(paths[16]).intl;
            intl2 = appEntryKey(paths[16]).intl;
            obj14 = { count: failedDestinations.length };
            openAlert("share-failed-alert-modal", closure_1_19(ref, obj13));
            c3 = 0;
            closure_129_9(false);
            closure_129_10.current = false;
          }
        } else if (arg0 === 1) {
          stateFromStores = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          const tmp18 = closure_129_9(false);
          closure_129_10.current = false;
          stateFromStores = 3;
          let obj15 = { value, done: true };
          return obj15;
        } else {
          const obj16 = appEntryKey(paths[25]);
          obj16.transitionToChannel(transitionChannelId, { navigationReplace: true, openTextInVoiceIfVoiceChannel: true });
          const obj17 = appEntryKey(paths[26]);
          if (obj17.isAndroid()) {
            let obj = tmp(paths[27]);
            obj.launchApp();
          }
          const tmp11 = closure_129_2();
          c3 = 0;
          const tmp14 = closure_129_9(false);
          closure_129_10.current = false;
          stateFromStores = 3;
          const obj20 = { value: undefined, done: true };
          return obj20;
        }
        stateFromStores = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp102) {
        paths = tmp102;
        if (0 === c3) {
          stateFromStores = 3;
          throw tmp102;
        } else {
          c4 = 1;
        }
      }
    }
  }), items5);
  let tmp32 = closure_19;
  const memo = obj.useMemo(() => {
    let tmp4Result;
    if (null != embed) {
      const obj = { attachments: sharedContent.attachments, isRevamp: true };
      const items = [closure_19(ShareAttachmentsDefault, obj), ];
      embed = undefined;
      const tmp10 = ShareEmbedDefault;
      const tmp4 = closure_21;
      const tmp5 = closure_20;
      const tmp6 = closure_19;
      if (embed != null) {
        embed = tmp.embed;
      }
      const obj2 = { children: items };
      const obj3 = { embed, isLoadingEmbed: isLoading, isRevamp: true };
      items[1] = tmp6(tmp10, obj3);
      tmp4Result = tmp4(tmp5, obj2);
    } else {
      tmp4Result = null;
    }
    return tmp4Result;
  }, items6);
  let obj6 = { style: tmp.container, children: items7 };
  const SafeAreaProviderCompat = tmp12(tmp13[34]).SafeAreaProviderCompat;
  let tmp33 = closure_21;
  let tmp34 = id;
  let obj7 = { title: intl5.string(tmp12(tmp13[16]).t["MR7/kg"]), subtitle: formatToPlainStringResult, subtitleColor: "text-feedback-warning", headerStatusBarHeight: PX_8, headerRight: fn, onClose: tmp37 };
  let tmp35 = sharedContent(tmp13[35]);
  intl5 = tmp12(tmp13[16]).intl;
  PX_8 = undefined;
  const tmp12Result8 = tmp12(tmp13[26]);
  if (tmp12Result8.isIOS()) {
    PX_8 = tmp28(tmp13[15]).space.PX_8;
  }
  fn = undefined;
  if (stateFromStores1) {
    if (null != stateFromStores) {
      fn = (arg0) => {
        let Avatar;
        let intl;
        let obj2;
        let obj = {
          accessibilityRole: "button",
          accessibilityLabel: intl.string(intl6.t.WbFpq4),
          onPress() {
            const obj = appEntryKey(onClose[37]);
            return obj.showShareAccountSwitcher(closure_1_0);
          },
          androidRippleConfig: { borderless: true, foreground: true },
          children: closure_19(Avatar, obj2)
        };
        const PressableOpacity = Pressables.PressableOpacity;
        intl = intl6.intl;
        const merged = Object.assign(arg0);
        obj2 = { user: stateFromStores, size: native.AvatarSizes.XSMALL, guildId: "t" };
        Avatar = native.Avatar;
        return closure_19(PressableOpacity, obj);
      };
    }
  }
  tmp37 = undefined;
  const tmp12Result9 = tmp12(tmp13[39]);
  if (!tmp12Result9.isMetaQuest()) {
    tmp37 = onClose;
  }
  items7 = [tmp32(tmp35, obj7), , ];
  if (stateFromStores2) {
    tmp32Result = tmp32(tmp12(tmp13[41]).SceneLoadingIndicator, {});
  } else {
    let obj8 = { rowMode: UserRowModes.TOGGLE, initialSelectedDestinations, onSelectedDestinationChange: callback, getRowIsUnavailable: tmp40, insetEnd: 0, disableGradient: true, disableStickySections: true, disableSelection: initialSelectedDestinations.length >= MAX_DESTINATION_COUNT || tmp5, disableLongPress: tmp12Result10.isAndroid() };
    let tmp39 = UserRowModes;
    tmp40 = undefined;
    const tmp28Result = tmp28(tmp13[40]);
    if (sharedContent.attachments.length > 0) {
      tmp40 = getAttachmentsRestriction;
    }
    let tmp41 = MAX_DESTINATION_COUNT;
    tmp12Result10 = tmp12(tmp13[26]);
    tmp32Result = tmp32(tmp28Result, obj8, first1);
  }
  items7[1] = tmp32Result;
  let obj9 = { text: first2, setText: tmp27, preview: memo, sendLabel: stringResult, canSend: tmp44, isSending: tmp22, onSend: callback1, disabled: tmp5, appEntryKey };
  tmp44 = length > 0;
  const tmp28Result2 = tmp28(tmp13[42]);
  if (tmp44) {
    tmp44 = !tmp5;
  }
  if (tmp44) {
    tmp44 = !stateFromStores2;
  }
  let obj10 = { children: tmp33(tmp34, obj6) };
  items7[2] = tmp32(tmp28Result2, obj9);
  return tmp32(SafeAreaProviderCompat, obj10);
};
