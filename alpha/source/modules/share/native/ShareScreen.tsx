// Module ID: 15688
// Function ID: 15689
// Name: ShareScreen
// Dependencies: [5, 32, 19, 17, 13717, 15689, 5154, 5151, 5231, 1391, 1071, 9103, 9104, 21, 5299, 575, 1114, 15690, 15692, 11834, 12, 504, 15693, 15694, 9105, 15695, 15691, 1259, 9127, 5867, 1382, 9091, 10068, 15054, 2127, 5749, 15696, 6959, 9165, 6933, 15697, 1189, 1633, 14167, 7476, 15700, 2]
// Exports: default

// Module 15688 (ShareScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import Pressables from "Pressables" /* 6933 */;
import ForwardConstants from "ForwardConstants" /* 9103 */;
import UserRowConstants from "UserRowConstants" /* 9104 */;
import EditableShareAttachmentsDefault from "EditableShareAttachments" /* 15690 */;
import ShareAttachmentsDefault from "ShareAttachments" /* 15692 */;
import ShareEmbedDefault from "ShareEmbed" /* 15696 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import MultiAccountStore from "MultiAccountStore" /* 13717 */;
import MultiAccountSwitchStore from "MultiAccountSwitchStore" /* 15689 */;
import ChannelRecord from "ChannelRecord" /* 5154 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c4, channelId, destination;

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
function ShareScreenAttachments(editableAttachmentsProps) {
  let tmp6;
  editableAttachmentsProps = editableAttachmentsProps.editableAttachmentsProps;
  if (null != editableAttachmentsProps) {
    const obj2 = { disabled: tmp2 };
    const tmp10 = EditableShareAttachmentsDefault;
    const merged = Object.assign(editableAttachmentsProps);
    tmp6 = closure_19(tmp10, obj2);
  } else {
    const obj = { attachments: tmp, isRevamp: true };
    tmp6 = closure_19(ShareAttachmentsDefault, obj);
  }
  return tmp6;
}
function ShareAttachmentDrafts(sharedContent) {
  let attachments;
  let closure_4;
  let memo;
  sharedContent = sharedContent.sharedContent;
  const appEntryKey = sharedContent.appEntryKey;
  let openImageDescriptionModal = sharedContent.onEditDescription;
  if (openImageDescriptionModal === undefined) {
    let tmp = sharedContent;
    openImageDescriptionModal = sharedContent(openImageDescriptionModal[19]).openImageDescriptionModal;
  }
  let merged = Object.assign(sharedContent, Object.assign({ sharedContent: 0, appEntryKey: 0, onEditDescription: 0 }));
  attachments = undefined;
  _slicedToArray = undefined;
  let onUpdate;
  [attachments, _slicedToArray] = onUpdate.useState(() => {
    attachments = sharedContent.attachments;
    return attachments.map((item) => {
      let obj2;
      const obj = { id: obj2.uniqueId("share-attachment-") };
      const merged = Object.assign(item);
      obj2 = appEntryKey(openImageDescriptionModal[20]);
      return obj;
    });
  });
  onUpdate = onUpdate.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let tmp = closure_4((arr) => arr.map((id) => {
      let tmp = id;
      if (id.id === closure_1_0) {
        const obj = {};
        const merged = Object.assign(id);
        const merged1 = Object.assign(closure_1_1);
        tmp = obj;
      }
      return tmp;
    }));
  }, []);
  const callback1 = onUpdate.useCallback((arg0) => {
    let closure_0 = arg0;
    closure_4((arr) => arr.filter((id) => id.id !== closure_1_0));
  }, []);
  const items = [attachments, onUpdate, callback1, openImageDescriptionModal, appEntryKey];
  let obj = { sharedContent, appEntryKey, attachments, allowEmptyMessage: false, editableAttachmentsProps: memo };
  memo = onUpdate.useMemo(() => ({ attachments, onUpdate, onRemove: callback1, onEditDescription: openImageDescriptionModal, appEntryKey }), items);
  let merged1 = Object.assign(merged);
  return closure_19(ShareScreenContent, obj);
}
function ShareScreenContent(appEntryKey) {
  let PX_8;
  let fn;
  let formatToPlainStringResult;
  let intl5;
  let items7;
  let stringResult;
  let tmp12Result10;
  let tmp31Result;
  let tmp36;
  let tmp39;
  let tmp4;
  let tmp43;
  let tmp6;
  appEntryKey = appEntryKey.appEntryKey;
  const sharedContent = appEntryKey.sharedContent;
  const onClose = appEntryKey.onClose;
  const attachments = appEntryKey.attachments;
  let editableAttachmentsProps = appEntryKey.editableAttachmentsProps;
  let initialSelectedDestinations;
  let stateFromStores;
  let id;
  let ref;
  let closure_10;
  let first2;
  let closure_12;
  let currentUser;
  let str2;
  let embed;
  let isLoading;
  let allowEmptyMessage;
  let obj = initialSelectedDestinations;
  let items = [sharedContent];
  let tmp = closure_22();
  const tmp3 = editableAttachmentsProps(initialSelectedDestinations.useState(initialSelectedDestinations.useMemo(() => {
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
  }, items)), 2);
  initialSelectedDestinations = tmp3[0];
  let closure_6 = tmp3[1];
  let tmp5 = attachments.length > isLoading;
  if (tmp5) {
    let tmp10 = appEntryKey;
    let tmp11 = onClose;
    let intl2 = appEntryKey(onClose[16]).intl;
    let obj2 = { limit: tmp4 };
    formatToPlainStringResult = intl2.formatToPlainString(appEntryKey(onClose[16]).t["qqyp/e"], obj2);
  } else if (initialSelectedDestinations.length >= allowEmptyMessage) {
    let tmp9 = onClose;
    let intl = appEntryKey(onClose[16]).intl;
    let obj3 = { count: tmp6 };
    formatToPlainStringResult = intl.formatToPlainString(appEntryKey(onClose[16]).t["3Fbkir"], obj3);
  }
  let tmp12 = appEntryKey;
  let tmp13 = onClose;
  let obj4 = appEntryKey(onClose[21]);
  const items1 = [currentUser];
  stateFromStores = obj4.useStateFromStores(items1, () => currentUser.getCurrentUser());
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items2 = [stateFromStores];
  const tmp12Result = tmp12(tmp13[21]);
  let stateFromStores1 = tmp12Result.useStateFromStores(items2, () => stateFromStores.getCanUseMultiAccountMobile());
  const tmp12Result6 = tmp12(tmp13[22]);
  if (stateFromStores1) {
    let num = 1;
    stateFromStores1 = tmp12Result6.useMultiAccountUsers().multiAccountUsers.length > 1;
  }
  ref = obj.useRef(id);
  const items3 = [id];
  const effect = obj.useEffect(() => {
    if (ref.current !== id) {
      ref.current = id;
      closure_6([]);
    }
  }, items3);
  const callback = obj.useCallback((arg0) => {
    closure_6(arg0);
  }, []);
  const tmp2Result = editableAttachmentsProps(obj.useState(0), 2);
  closure_10 = tmp2Result[1];
  const first1 = tmp2Result[0];
  const tmp2Result3 = editableAttachmentsProps(obj.useState(false), 2);
  first2 = tmp2Result3[0];
  closure_12 = tmp2Result3[1];
  currentUser = obj.useRef(first2);
  if (initialSelectedDestinations.length <= 1) {
    const intl4 = tmp12(tmp13[16]).intl;
    stringResult = intl4.string(tmp12(tmp13[16]).t.TXNS7S);
  } else {
    let intl3 = tmp12(tmp13[16]).intl;
    let obj5 = { count: initialSelectedDestinations.length };
    stringResult = intl3.formatToPlainString(tmp12(tmp13[16]).t.jWtYUm, obj5);
  }
  const items4 = [id];
  const tmp12Result7 = tmp12(tmp13[21]);
  const stateFromStores2 = tmp12Result7.useStateFromStores(items4, () => id.getIsSwitchingAccount());
  let str = sharedContent.text;
  const useState = obj.useState;
  if (str == null) {
    str = "";
  }
  const tmp2Result4 = editableAttachmentsProps(useState(str), 2);
  str2 = tmp2Result4[0];
  let tmp27 = sharedContent;
  let tmp26 = tmp2Result4[1];
  let tmp28 = sharedContent(tmp13[23])(str2);
  embed = tmp28.embed;
  isLoading = tmp28.isLoading;
  if (!allowEmptyMessage) {
    allowEmptyMessage = attachments.length > 0;
  }
  if (!allowEmptyMessage) {
    allowEmptyMessage = str2.trim().length > 0;
  }
  const items5 = [appEntryKey, onClose, initialSelectedDestinations, attachments, str2, allowEmptyMessage];
  const items6 = [embed, isLoading, attachments, editableAttachmentsProps, first2];
  const callback1 = obj.useCallback(attachments(function*(arg0, value) {
    let closure_2;
    let intl;
    let intl2;
    let obj14;
    if (initialSelectedDestinations === 2) {
      initialSelectedDestinations = 3;
      let str = "Generator functions may not be called on executing generators";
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
      let c3;
      let paths;
      try {
        let tmp;
        let closure_3;
        let sentDestinations;
        let failedDestinations;
        let transitionChannelId;
        let uploadErrorToAlert;
        let closure_9;
        initialSelectedDestinations = 2;
        const tmp4 = c4;
        if (0 === c4) {
          if (arg0 === 1) {
            initialSelectedDestinations = 3;
            throw value;
          } else if (arg0 === 2) {
            initialSelectedDestinations = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            appEntryKey = undefined;
            tmp = undefined;
            paths = undefined;
            closure_3 = undefined;
            editableAttachmentsProps = undefined;
            sentDestinations = undefined;
            failedDestinations = undefined;
            transitionChannelId = undefined;
            uploadErrorToAlert = undefined;
            closure_9 = undefined;
            if (!ref.current) {
              const tmp95 = allowEmptyMessage;
              if (tmp95) {
                ref.current = true;
                closure_12(true);
                c3 = 1;
                c4 = 2;
                initialSelectedDestinations = 1;
                let obj4 = { value: Promise.all(first.map(appEntryKey(paths[24]).getOrResolveChannelIdFromDestinationId)), done: false };
                return obj4;
              }
            }
          }
        } else if (1 === tmp4) {
          c3 = 0;
          closure_129_12(false);
          closure_129_13.current = false;
          throw paths;
        } else if (2 === tmp4) {
          if (arg0 === 1) {
            initialSelectedDestinations = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_12(false);
            closure_129_13.current = false;
            initialSelectedDestinations = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            appEntryKey = value;
            const obj21 = appEntryKey(paths[25]);
            tmp = obj21.pairDestinationsWithChannels(closure_129_5, appEntryKey);
            if (0 === tmp.length) {
              const showInformationToast = appEntryKey(paths[26]).showInformationToast;
              const tmp75 = appEntryKey(paths[26]);
              const intl3 = appEntryKey(paths[16]).intl;
              showInformationToast(intl3.string(appEntryKey(paths[16]).t.wFcUiF));
              c3 = 0;
              closure_129_12(false);
              closure_129_13.current = false;
              initialSelectedDestinations = 3;
              const obj7 = { value: undefined, done: true };
              return obj7;
            } else {
              paths = closure_129_3.map((mimeType) => {
                let str = mimeType.mimeType;
                if (str == null) {
                  str = "unknown";
                }
                return str;
              });
              c4 = 3;
              initialSelectedDestinations = 1;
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
                                    return { value: "JSON", done: null };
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
                                        return { value: "formatToPlainString", done: true };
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
                                          const obj9 = { attachments, channel: tmp, comment };
                                          const obj10 = { value: obj6.sendShareMessage(obj9), done: false };
                                          obj6 = closure_3_0(paths[26]);
                                          return obj10;
                                        }
                                      }
                                    } else if (2 === c5) {
                                      c4 = 0;
                                      const obj11 = { status: "failed", destination, uploadError: obj4.getShareUploadError(closure_3) };
                                      c6 = 3;
                                      obj4 = closure_3_0(paths[25]);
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
                                      const obj15 = { guild_id: tmp.guild_id, channel_id: tmp.id, channel_type: tmp.type, num_attachments: attachments.length, attachment_mimetypes: tmp };
                                      const obj14 = closure_3_1(paths[27]);
                                      obj14.track(constants.SHARE_MESSAGE_SENT, obj15);
                                      c6 = 3;
                                      return { value: { status: "sent", destination, channelId }, done: true };
                                    }
                                  } catch (tmp23) {
                                    closure_3 = tmp23;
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
            initialSelectedDestinations = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_12(false);
            closure_129_13.current = false;
            initialSelectedDestinations = 3;
            let obj9 = { value, done: true };
            return obj9;
          } else {
            closure_3 = value;
            const obj18 = appEntryKey(paths[25]);
            editableAttachmentsProps = obj18.resolveShareSendOutcome(closure_3);
            sentDestinations = editableAttachmentsProps.sentDestinations;
            failedDestinations = editableAttachmentsProps.failedDestinations;
            transitionChannelId = editableAttachmentsProps.transitionChannelId;
            uploadErrorToAlert = editableAttachmentsProps.uploadErrorToAlert;
            if (0 === failedDestinations.length) {
              if (null != transitionChannelId) {
                let obj6 = tmp(paths[28]);
                let obj10 = { channelId: transitionChannelId };
                c4 = 4;
                initialSelectedDestinations = 1;
                let obj11 = { value: obj6.fetchMessages(obj10), done: false };
                return obj11;
              }
            }
            const tmp23 = sentDestinations;
            if (sentDestinations.length > 0) {
              const tmp27 = closure_129_6((arr) => {
                const obj = appEntryKey(onClose[25]);
                return obj.withoutSentDestinations(arr, React);
              });
              const tmp29 = closure_129_10((arg0) => arg0 + 1);
            }
            if (null != uploadErrorToAlert) {
              const obj12 = { file: uploadErrorToAlert.file, guildId: uploadErrorToAlert.guildId, analyticsLocations: [], code: uploadErrorToAlert.code, reason: uploadErrorToAlert.reason, appEntryKey: closure_129_0 };
              const obj19 = appEntryKey(paths[32]);
              if (obj19.handleUploadMessageAttachmentsErrors(obj12)) {
                c3 = 0;
                closure_129_12(false);
                closure_129_13.current = false;
                initialSelectedDestinations = 3;
                return { value: "JSON", done: null };
              }
            }
            closure_9 = initialSelectedDestinations.lazy(() => closure_1_0(paths[34])(paths[33], paths.paths));
            const tmp37 = appEntryKey(paths[35]);
            const obj13 = { title: intl.string(appEntryKey(paths[16]).t.dA1gbw), content: intl2.formatToPlainString(appEntryKey(paths[16]).t.thm88D, obj14), failedDestinations };
            const openAlert = tmp37.openAlert;
            intl = appEntryKey(paths[16]).intl;
            intl2 = appEntryKey(paths[16]).intl;
            obj14 = { count: failedDestinations.length };
            openAlert("share-failed-alert-modal", closure_1_19(closure_9, obj13));
            c3 = 0;
            closure_129_12(false);
            closure_129_13.current = false;
          }
        } else if (arg0 === 1) {
          initialSelectedDestinations = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          const tmp18 = closure_129_12(false);
          closure_129_13.current = false;
          initialSelectedDestinations = 3;
          let obj15 = { value, done: true };
          return obj15;
        } else {
          const obj16 = appEntryKey(paths[29]);
          obj16.transitionToChannel(transitionChannelId, { navigationReplace: true, openTextInVoiceIfVoiceChannel: true });
          const obj17 = appEntryKey(paths[30]);
          if (obj17.isAndroid()) {
            let obj = tmp(paths[31]);
            obj.launchApp();
          }
          const tmp11 = closure_129_2();
          c3 = 0;
          const tmp14 = closure_129_12(false);
          closure_129_13.current = false;
          initialSelectedDestinations = 3;
          const obj20 = { value: undefined, done: true };
          return obj20;
        }
        initialSelectedDestinations = 3;
        return { value: "JSON", done: null };
      } catch (tmp102) {
        paths = tmp102;
        if (0 === c3) {
          initialSelectedDestinations = 3;
          throw tmp102;
        } else {
          c4 = 1;
        }
      }
    }
  }), items5);
  let tmp31 = closure_19;
  const memo = obj.useMemo(() => {
    let tmp4Result;
    if (null != embed) {
      const obj = { attachments, editableAttachmentsProps, disabled: first2 };
      const items = [closure_19(ShareScreenAttachments, obj), ];
      embed = undefined;
      const tmp13 = ShareEmbedDefault;
      const tmp4 = closure_21;
      const tmp5 = closure_20;
      const tmp6 = closure_19;
      if (embed != null) {
        embed = tmp.embed;
      }
      const obj2 = { children: items };
      const obj3 = { embed, isLoadingEmbed: isLoading, isRevamp: true };
      items[1] = tmp6(tmp13, obj3);
      tmp4Result = tmp4(tmp5, obj2);
    } else {
      tmp4Result = null;
    }
    return tmp4Result;
  }, items6);
  let obj6 = { style: tmp.container, children: items7 };
  const SafeAreaProviderCompat = tmp12(tmp13[37]).SafeAreaProviderCompat;
  let tmp32 = closure_21;
  let tmp33 = closure_6;
  let obj7 = { title: intl5.string(tmp12(tmp13[16]).t["MR7/kg"]), subtitle: formatToPlainStringResult, subtitleColor: "text-feedback-warning", headerStatusBarHeight: PX_8, headerRight: fn, onClose: tmp36 };
  const tmp27Result = tmp27(tmp13[38]);
  intl5 = tmp12(tmp13[16]).intl;
  PX_8 = undefined;
  const tmp12Result8 = tmp12(tmp13[30]);
  if (tmp12Result8.isIOS()) {
    PX_8 = tmp27(tmp13[15]).space.PX_8;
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
            const obj = appEntryKey(onClose[40]);
            return obj.showShareAccountSwitcher(closure_1_0);
          },
          androidRippleConfig: { borderless: true, foreground: true },
          children: closure_19(Avatar, obj2)
        };
        const PressableOpacity = Pressables.PressableOpacity;
        intl = intl6.intl;
        const merged = Object.assign(arg0);
        obj2 = { user: stateFromStores, size: native.AvatarSizes.XSMALL, guildId: "backgroundColor" };
        Avatar = native.Avatar;
        return closure_19(PressableOpacity, obj);
      };
    }
  }
  tmp36 = undefined;
  const tmp12Result9 = tmp12(tmp13[42]);
  if (!tmp12Result9.isMetaQuest()) {
    tmp36 = onClose;
  }
  items7 = [tmp31(tmp27Result, obj7), , ];
  if (stateFromStores2) {
    tmp31Result = tmp31(tmp12(tmp13[44]).SceneLoadingIndicator, {});
  } else {
    let obj8 = { rowMode: UserRowModes.TOGGLE, initialSelectedDestinations, onSelectedDestinationChange: callback, getRowIsUnavailable: tmp39, insetEnd: 0, disableGradient: true, disableStickySections: true, disableSelection: initialSelectedDestinations.length >= allowEmptyMessage || tmp5, disableLongPress: tmp12Result10.isAndroid() };
    let tmp38 = UserRowModes;
    tmp39 = undefined;
    const tmp27Result3 = tmp27(tmp13[43]);
    if (attachments.length > 0) {
      tmp39 = getAttachmentsRestriction;
    }
    tmp12Result10 = tmp12(tmp13[30]);
    tmp31Result = tmp31(tmp27Result3, obj8, first1);
  }
  items7[1] = tmp31Result;
  let obj9 = { text: str2, setText: tmp26, preview: memo, sendLabel: stringResult, canSend: tmp43, isSending: first2, onSend: callback1, disabled: tmp5, appEntryKey };
  tmp43 = length > 0;
  const tmp27Result4 = tmp27(tmp13[45]);
  if (tmp43) {
    tmp43 = !tmp5;
  }
  if (tmp43) {
    tmp43 = !stateFromStores2;
  }
  if (tmp43) {
    tmp43 = allowEmptyMessage;
  }
  let obj10 = { children: tmp32(tmp33, obj6) };
  items7[2] = tmp31(tmp27Result4, obj9);
  return tmp31(SafeAreaProviderCompat, obj10);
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

export default function ShareScreen(attachmentEditingEnabled) {
  let tmp2Result;
  attachmentEditingEnabled = attachmentEditingEnabled.attachmentEditingEnabled;
  const merged = Object.assign(attachmentEditingEnabled, Object.assign({ attachmentEditingEnabled: 0 }));
  if (attachmentEditingEnabled) {
    const obj2 = {};
    const merged1 = Object.assign(merged);
    tmp2Result = tmp2(ShareAttachmentDrafts, obj2);
  } else {
    const obj = { attachments: merged.sharedContent.attachments, allowEmptyMessage: true };
    const merged2 = Object.assign(merged);
    tmp2Result = tmp2(ShareScreenContent, obj);
  }
  return tmp2Result;
};
