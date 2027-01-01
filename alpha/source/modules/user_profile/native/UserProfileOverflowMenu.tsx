// Module ID: 16387
// Function ID: 16388
// Name: UserProfileOverflowMenu
// Dependencies: [32, 19, 17, 5578, 12163, 5250, 5340, 5302, 7888, 1071, 5593, 12160, 21, 504, 12854, 16388, 13609, 12855, 12857, 12862, 16394, 16395, 9094, 7835, 7862, 8999, 16377, 14571, 16396, 16397, 16398, 8202, 5978, 15340, 16404, 1114, 5835, 16405, 8192, 5974, 16409, 2128, 16410, 2769, 12891, 8194, 5226, 7869, 5599, 6116, 2160, 5581, 11227, 13792, 16412, 11172, 1662, 10251, 16402, 8274, 8088, 575, 16413, 2]
// Exports: default

// Module 16387 (UserProfileOverflowMenu)
import react_native from "react-native" /* 17 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import CallConstants from "CallConstants" /* 5593 */;
import UserUtilsDefault from "UserUtils" /* 5599 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import ClipboardUtils from "ClipboardUtils" /* 7869 */;
import Constants2 from "Constants" /* 7888 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8192 */;
import CallActionCreatorsDefault from "CallActionCreators" /* 8194 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12160 */;
import isGameOrganizationInviteRecipientDefault from "isGameOrganizationInviteRecipient" /* 12854 */;
import openGameOrganizationInvitePickerDefault from "openGameOrganizationInvitePicker" /* 12891 */;
import getApplicationInstallURL2 from "getApplicationInstallURL" /* 13792 */;
import GuildInviteUtils from "GuildInviteUtils" /* 16388 */;
import openShopThisLookActionSheet from "openShopThisLookActionSheet" /* 16398 */;
import ShopThisLookAnalyticsUtils from "ShopThisLookAnalyticsUtils" /* 16402 */;
import openShareUserProfileModal from "openShareUserProfileModal" /* 16405 */;
import openUserContextMenuCommandsDefault from "openUserContextMenuCommands" /* 16412 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12163 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_12;
let closure_14;
let closure_17;
let closure_18;
let map1;
let View = react_native.View;
const UserProfileThemeTypes = Constants2.UserProfileThemeTypes;
({ AVATAR_MAX_SIZE: closure_12, ChannelTypesSets: map1, RelationshipTypes: closure_14 } = Constants);
const ParticipantTypes = CallConstants.ParticipantTypes;
let closure_16 = GameOrganizationInviteConstants.GameOrganizationInviteSources;
({ jsx: closure_17, jsxs: closure_18 } = Fragment);
let closure_19 = [];
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileOverflowMenu.tsx");

export default function UserProfileOverflowMenu(user) {
  let arr3;
  let arr4;
  let bannerURL;
  let channel;
  let closure_17;
  let displayProfile;
  let guildId1;
  let id4;
  let id5;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl2;
  let intl3;
  let intl4;
  let intl6;
  let intl7;
  let intl8;
  let isIgnored;
  let isLinkedGameOrganizationInviteRecipient;
  let isVisible;
  let items8;
  let items9;
  let markAsDismissed;
  let obj26;
  let obj27;
  let relationshipType;
  let tmp82;
  user = user.user;
  const currentUser = user.currentUser;
  const application = user.application;
  ({ displayProfile, channel } = user);
  let context;
  let trackUserProfileAction;
  let analyticsLocations;
  let newestAnalyticsLocation;
  let guildId;
  let canRing;
  let userIsInCall;
  let callback1;
  let id2;
  let closure_15;
  let constants;
  let installAppPropsFromProfileApplication;
  let tmp = user;
  const tmp2 = application;
  let obj = user(application[13]);
  let items = [newestAnalyticsLocation];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { relationshipType: RelationshipStore.getRelationshipType(user.id), isIgnored: RelationshipStore.isIgnored(user.id), isLinkedGameOrganizationInviteRecipient: isGameOrganizationInviteRecipientDefault(user, currentUser.id, RelationshipStore) };
    return obj;
  });
  ({ relationshipType, isLinkedGameOrganizationInviteRecipient, isIgnored } = stateFromStoresObject);
  let obj2 = user(application[13]);
  let items1 = [guildId, analyticsLocations];
  const stateFromStoresObject1 = obj2.useStateFromStoresObject(items1, () => {
    const obj = { selectedChannel: analyticsLocations.getChannel(guildId.getChannelId()), selectedVoiceChannelId: guildId.getVoiceChannelId() };
    return obj;
  });
  const selectedChannel = stateFromStoresObject1.selectedChannel;
  const selectedVoiceChannelId = stateFromStoresObject1.selectedVoiceChannelId;
  let obj3 = user(application[15]);
  [arr3, arr4] = channel(obj3.useServerInviteRows(user.id), 2);
  const tmp5 = channel(obj3.useServerInviteRows(user.id), 2);
  const tmp6 = null != newestAnalyticsLocation.getNickname(user.id);
  const tmp8 = currentUser(application[16])(user.id);
  const tmp9 = tmp8 && arr3.length + arr4.length > 0;
  let arr5 = tmp7(tmp2[17])("user_profile_overflow_menu");
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = tmp8;
  }
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = arr5.length > 0;
  }
  const useInvitableGameOrganizationsFetch = tmp(tmp2[18]).useInvitableGameOrganizationsFetch;
  const tmpResult = tmp(tmp2[18]);
  if (!isLinkedGameOrganizationInviteRecipient) {
    arr5 = closure_19;
  }
  const data = useInvitableGameOrganizationsFetch(arr5).data;
  if (isLinkedGameOrganizationInviteRecipient) {
    let length;
    if (data != null) {
      length = data.length;
    }
    isLinkedGameOrganizationInviteRecipient = 0 !== length;
  }
  const items2 = [trackUserProfileAction];
  const tmpResult17 = tmp(tmp2[13]);
  const stateFromStores = tmpResult17.useStateFromStores(items2, () => trackUserProfileAction.getConfigs());
  const tmpResult18 = tmp(tmp2[19]);
  const invitableGameOrganizationsFullSubLabel = tmpResult18.getInvitableGameOrganizationsFullSubLabel(tmp7(tmp2[19])(data), stateFromStores);
  const tmpResult19 = tmp(tmp2[20]);
  let result = tmpResult19.isIarUserReportingEnabled("User Profile Options - Mobile");
  const tmpResult20 = tmp(tmp2[21]);
  const isProfileEmbedShareButtonMobileEnabled = tmpResult20.useIsProfileEmbedShareButtonMobileEnabled("UserProfileOverflowMenu");
  const tmpResult21 = tmp(tmp2[22]);
  const userProfileAnalyticsContext = tmpResult21.useUserProfileAnalyticsContext();
  context = userProfileAnalyticsContext.context;
  trackUserProfileAction = userProfileAnalyticsContext.trackUserProfileAction;
  const tmp7Result = currentUser(tmp2[23]);
  const tmp7ResultResult = tmp7Result(currentUser(tmp2[24]).USER_PROFILE_OVERFLOW_MENU);
  analyticsLocations = tmp7ResultResult.analyticsLocations;
  newestAnalyticsLocation = tmp7ResultResult.newestAnalyticsLocation;
  let guild_id;
  let id = user.id;
  const tmp7Result4 = currentUser(tmp2[25]);
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const tmp7Result1Result = tmp7Result4(id, guild_id);
  guildId = undefined;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  const tmpResult22 = tmp(tmp2[26]);
  const isShopThisLookMobileEnabled = tmpResult22.useIsShopThisLookMobileEnabled("UserProfileOverflowMenu");
  const tmpResult23 = tmp(tmp2[27]);
  const equippedCollectibleSkuIds = tmpResult23.useEquippedCollectibleSkuIds(user.id, guildId);
  let ref = selectedChannel.useRef(null);
  const tmp26 = currentUser(tmp2[28])();
  const tmpResult24 = tmp(tmp2[29]);
  const shopThisLookMarketing = tmpResult24.useShopThisLookMarketing(user.id, guildId, isShopThisLookMobileEnabled);
  const items3 = [user.id, guildId];
  ({ isVisible, markAsDismissed } = shopThisLookMarketing);
  const callback = selectedChannel.useCallback(() => {
    const obj = openShopThisLookActionSheet;
    const obj2 = { userId: user.id, guildId };
    const result = obj.openShopThisLookActionSheet(obj2);
  }, items3);
  const tmpResult25 = tmp(tmp2[31]);
  canRing = tmpResult25.useCanRing(user, selectedVoiceChannelId);
  const items4 = [context];
  const tmpResult26 = tmp(tmp2[13]);
  const stateFromStoresObject2 = tmpResult26.useStateFromStoresObject(items4, () => {
    let ringing;
    let participant = null;
    const tmp = canRing && null != selectedVoiceChannelId;
    if (tmp) {
      participant = ChannelRTCStore.getParticipant(selectedVoiceChannelId, user.id);
    }
    const obj = { userIsInCall: null != participant, isUserRinging: ringing };
    ringing = null != participant && participant.type === ParticipantTypes.USER && participant.ringing;
    return obj;
  });
  userIsInCall = stateFromStoresObject2.userIsInCall;
  const items5 = [user.id, , , ];
  let id1;
  const isUserRinging = stateFromStoresObject2.isUserRinging;
  const useCallback = selectedChannel.useCallback;
  if (channel != null) {
    id1 = channel.id;
  }
  items5[1] = id1;
  items5[2] = context;
  items5[3] = analyticsLocations;
  callback1 = useCallback((showGuildProfile) => {
    let id;
    const obj = { showGuildProfile, userId: user.id, channelId: id, sourceAnalyticsLocations: analyticsLocations, ignoreBlockedSpeedBump: true };
    const tmp = showUserProfileActionSheetDefault;
    const merged = Object.assign(context);
    id = undefined;
    if (channel != null) {
      id = channel.id;
    }
    tmp(obj);
  }, items5);
  id2 = user.id;
  const id3 = currentUser.id;
  if (channel != null) {
    guildId1 = channel.getGuildId();
  }
  let obj4 = { user, channelId: id4, location: newestAnalyticsLocation, analyticsLocations, trackUserProfileAction, showUserProfile: callback1 };
  id4 = undefined;
  const BLOCKED = id2.BLOCKED;
  const tmp34 = id2;
  if (channel != null) {
    id4 = channel.id;
  }
  closure_15 = tmp36;
  let obj5 = { botUser: user, applicationId: id5, shouldFetch: user.bot, entryPoint: "bot_profile", location: "UserProfileOverflowMenu" };
  id5 = undefined;
  const tmp7Result5 = currentUser(tmp2[33]);
  if (application != null) {
    id5 = application.id;
  }
  const tmp7Result2Result = tmp7Result5(obj5);
  let id6;
  const tmp7Result6 = currentUser(tmp2[34]);
  if (application != null) {
    id6 = application.id;
  }
  let guildId2;
  if (displayProfile != null) {
    guildId2 = displayProfile.guildId;
  }
  const tmp7Result3Result = tmp7Result6(user, id6, guildId2);
  let guildId3;
  if (displayProfile != null) {
    guildId3 = displayProfile.guildId;
  }
  const items6 = [];
  if (null != guildId3) {
    let obj6 = {
      label: intl.string(tmp(tmp2[35]).t.GISTta),
      action() {
          const obj = { action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations };
          trackUserProfileAction(obj);
          callback1(false);
        }
    };
    const push = items6.push;
    intl = tmp(tmp2[35]).intl;
    push(obj6);
  }
  let guildId4;
  if (tmp7Result1Result != null) {
    guildId4 = tmp7Result1Result.guildId;
  }
  let tmp47 = null != guildId4;
  if (tmp47) {
    let guildId5;
    if (displayProfile != null) {
      guildId5 = displayProfile.guildId;
    }
    tmp47 = null == guildId5;
  }
  if (tmp47) {
    const push2 = items6.push;
    const obj7 = {
      label: intl2.string(tmp(tmp2[35]).t.DisZzB),
      action() {
          const obj = { action: "PRESS_VIEW_SERVER_PROFILE", analyticsLocations };
          trackUserProfileAction(obj);
          callback1();
        }
    };
    intl2 = tmp(tmp2[35]).intl;
    push2(obj7);
  }
  if (isProfileEmbedShareButtonMobileEnabled) {
    const push3 = items6.push;
    const obj8 = {
      label: intl3.string(tmp(tmp2[35]).t["sFN1/M"]),
      action() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet();
          const obj2 = openShareUserProfileModal;
          const obj3 = { userId: id2 };
          const result = obj2.openShareUserProfileModal(obj3);
        }
    };
    intl3 = tmp(tmp2[35]).intl;
    push3(obj8);
  }
  const items7 = [];
  if (id3 !== id2) {
    let tmp51 = null != channel && !channel.isThread() && channel.isOwner(currentUser.id);
    if (tmp51) {
      const recipients = channel.recipients;
      let hasItem;
      if (recipients != null) {
        hasItem = recipients.includes(id2);
      }
      tmp51 = hasItem;
    }
    if (tmp51) {
      const push4 = items7.push;
      const obj9 = {
        label: intl4.string(tmp(tmp2[35]).t["n5zMI+"]),
        variant: "destructive",
        action() {
              const obj = ChannelActionCreatorsDefault;
              obj.removeRecipient(channel.id, id2);
              const obj2 = ActionSheetActionCreatorsDefault;
              obj2.hideActionSheet();
            }
      };
      intl4 = tmp(tmp2[35]).intl;
      push4(obj9);
    }
    if (relationshipType === tmp34.FRIEND) {
      let stringResult;
      const push5 = items6.push;
      const intl5 = tmp(tmp2[35]).intl;
      const string = intl5.string;
      const t = tmp(tmp2[35]).t;
      if (tmp6) {
        stringResult = string(t["8pOYUE"]);
      } else {
        stringResult = string(t.BGYkaH);
      }
      const obj10 = {
        label: stringResult,
        action() {
              const obj = { action: "PRESS_SET_FRIEND_NICKNAME", analyticsLocations };
              trackUserProfileAction(obj);
              const obj2 = ModalActionCreatorsDefault;
              const obj3 = { userId: id2, showUserProfile: callback1 };
              obj2.pushLazy(asyncRequire(16409, dependencyMap.paths), obj3);
              const obj4 = ActionSheetActionCreatorsDefault;
              obj4.hideActionSheet();
            }
      };
      push5(obj10);
    }
    if (isShopThisLookMobileEnabled && equippedCollectibleSkuIds.length > 0) {
      const push6 = items6.push;
      const obj11 = {
        label: intl6.string(tmp(tmp2[35]).t.xNdRDO),
        action() {
              const obj = openShopThisLookActionSheet;
              const obj2 = { userId: id2, guildId };
              const result = obj.openShopThisLookActionSheet(obj2);
            }
      };
      intl6 = tmp(tmp2[35]).intl;
      push6(obj11);
    }
    const obj12 = { isIgnored, isBlocked: relationshipType === BLOCKED };
    const tmpResult27 = tmp(tmp2[42]);
    const ignoreMenuItem = tmpResult27.getIgnoreMenuItem(obj4, obj12);
    if (null != ignoreMenuItem) {
      items7.push(ignoreMenuItem);
    }
    const push7 = items7.push;
    const obj13 = { isBlocked: relationshipType === BLOCKED };
    const tmpResult28 = tmp(tmp2[42]);
    push7(tmpResult28.getBlockMenuItem(obj4, obj13));
    if (relationshipType !== BLOCKED) {
      const obj14 = { isInIarUserReportingExperiment: result, guildId: guildId1, reportEntrypoint: "UserProfileOverflowMenu" };
      const tmpResult29 = tmp(tmp2[42]);
      const reportMenuItem = tmpResult29.getReportMenuItem(obj4, obj14);
      if (null != reportMenuItem) {
        items7.push(reportMenuItem);
      }
      const tmp63 = !user.bot && tmp9;
      if (tmp63) {
        const push8 = items6.push;
        const obj15 = {
          label: intl7.string(tmp(tmp2[35]).t.Sd8Ixw),
          action() {
                  const obj = { action: "PRESS_INVITE_TO_SERVER", analyticsLocations };
                  trackUserProfileAction(obj);
                  const obj2 = GuildInviteUtils;
                  const result = obj2.showGuildInviteActionSheet(id2, newestAnalyticsLocation);
                }
        };
        intl7 = tmp(tmp2[35]).intl;
        push8(obj15);
      }
      if (isLinkedGameOrganizationInviteRecipient) {
        const push9 = items6.push;
        const obj16 = {
          label: intl8.string(currentUser(tmp2[43])["wkSug+"]),
          subLabel: invitableGameOrganizationsFullSubLabel,
          disabled: null != invitableGameOrganizationsFullSubLabel,
          action() {
                  return openGameOrganizationInvitePickerDefault(id2, constants.USER_PROFILE);
                }
        };
        intl8 = tmp(tmp2[35]).intl;
        push9(obj16);
      }
    }
  }
  let tmp66 = !canRing;
  if (canRing) {
    tmp66 = null == selectedVoiceChannelId;
  }
  if (!tmp66) {
    tmp66 = userIsInCall && !isUserRinging;
  }
  if (!tmp66) {
    let string2Result;
    const push10 = items6.push;
    const intl9 = tmp(tmp2[35]).intl;
    const string2 = intl9.string;
    const t2 = tmp(tmp2[35]).t;
    if (userIsInCall) {
      string2Result = string2(t2.ygslb0);
    } else {
      string2Result = string2(t2.bHa9kN);
    }
    const obj17 = {
      label: string2Result,
      action() {
          let str = "RING";
          const tmp = trackUserProfileAction;
          if (userIsInCall) {
            str = "STOP_RINGING";
          }
          const obj = { action: str, analyticsLocations };
          tmp(obj);
          const obj2 = CallActionCreatorsDefault;
          if (userIsInCall) {
            const items = [user.id];
            obj2.stopRinging(selectedVoiceChannelId, items);
          } else {
            const items1 = [user.id];
            obj2.ring(selectedVoiceChannelId, items1, "user_profile_overflow_menu");
          }
        }
    };
    push10(obj17);
  }
  const DeveloperMode = tmp(tmp2[46]).DeveloperMode;
  const setting = DeveloperMode.getSetting();
  if (!setting) {
    const push11 = items6.push;
    const obj18 = {
      label: intl10.string(tmp(tmp2[35]).t.y5MwJy),
      action() {
          const obj = { action: "COPY_USERNAME", analyticsLocations };
          trackUserProfileAction(obj);
          const copy = ClipboardUtils.copy;
          ClipboardUtils;
          const obj2 = UserUtilsDefault;
          copy(obj2.getUserTag(user, { decoration: "never", identifiable: "always" }));
          const obj3 = ToastUtils;
          const result = obj3.presentUsernameCopied();
        }
    };
    intl10 = tmp(tmp2[35]).intl;
    push11(obj18);
  }
  if (user.bot) {
    if (null != application) {
      const tmpResult30 = tmp(tmp2[50]);
      constants = tmpResult30.supportsEmbeddedSurface(application, tmp(tmp2[51]).EmbeddedSurfaceType.MAIN);
      const tmpResult31 = tmp(tmp2[52]);
      installAppPropsFromProfileApplication = tmpResult31.getInstallAppPropsFromProfileApplication(application);
      const push15 = items6.push;
      const obj19 = {
        label: intl12.string(tmp(tmp2[35]).t.WqhZss),
        action() {
              let activityLaunchURL;
              const obj = { action: "COPY_APP_LINK", analyticsLocations };
              trackUserProfileAction(obj);
              const obj2 = getApplicationInstallURL2;
              if (constants) {
                const obj3 = { applicationId: application.id, referrerId: currentUser.id };
                activityLaunchURL = obj2.getActivityLaunchURL(obj3);
              } else {
                const getApplicationInstallURL = obj2.getApplicationInstallURL;
                const obj4 = { id: application.id };
                const merged = Object.assign(closure_17);
                activityLaunchURL = getApplicationInstallURL(obj4);
              }
              const obj5 = ClipboardUtils;
              obj5.copy(activityLaunchURL);
              const obj6 = ToastUtils;
              obj6.presentLinkCopied();
            }
      };
      intl12 = tmp(tmp2[35]).intl;
      push15(obj19);
    }
  }
  if (setting) {
    const push12 = items6.push;
    let guildId6;
    const getDeveloperCopyMenuItem = tmp(tmp2[42]).getDeveloperCopyMenuItem;
    tmp(tmp2[42]);
    if (displayProfile != null) {
      guildId6 = displayProfile.guildId;
    }
    const obj20 = { avatarGuildId: guildId6, bannerUrl: bannerURL };
    bannerURL = undefined;
    if (displayProfile != null) {
      const obj21 = { canAnimate: true, size: userIsInCall };
      bannerURL = displayProfile.getBannerURL(obj21);
    }
    push12(getDeveloperCopyMenuItem(obj4, obj20));
  }
  let hasItem1 = null != channel && null != selectedChannel;
  if (hasItem1) {
    const TEXTUAL = callback1.TEXTUAL;
    hasItem1 = TEXTUAL.has(selectedChannel.type);
  }
  if (hasItem1) {
    const push13 = items6.push;
    const obj22 = {
      label: intl11.string(tmp(tmp2[35]).t.PHjkRE),
      action() {
          const obj = { userId: id2, selectedChannel, showUserProfile: callback1, analyticsLocations };
          return openUserContextMenuCommandsDefault(obj);
        }
    };
    intl11 = tmp(tmp2[35]).intl;
    push13(obj22);
  }
  if (null != tmp7Result2Result) {
    const push14 = items6.push;
    const obj23 = { label: tmp7Result2Result.label, IconComponent: tmp(tmp2[55]).MagicWandIcon, action: tmp7Result2Result.onEdit };
    push14(obj23);
  }
  if (null != tmp7Result3Result) {
    items6.push(tmp7Result3Result);
  }
  if (0 !== items6.length) {
    const obj24 = { value: analyticsLocations, children: items9 };
    const obj25 = { ref, children: installAppPropsFromProfileApplication(View, obj26) };
    const AnalyticsLocationProvider = tmp(tmp2[23]).AnalyticsLocationProvider;
    obj26 = { style: tmp26, children: installAppPropsFromProfileApplication(tmp(tmp2[57]).ContextMenu, obj27) };
    View = tmp7(tmp2[56]).View;
    obj27 = {
      items: items8,
      onOpen() {
          const tmp = closure_15;
          if (tmp) {
            const obj = ShopThisLookAnalyticsUtils;
            const result = obj.trackShopThisLookMenuAction(ShopThisLookAnalyticsUtils.ShopThisLookMenuAction.MENU_VIEWED, UserProfileThemeTypes.ACTION_SHEET);
          }
        },
      children(ref) {
          let MoreHorizontalIcon;
          let intl;
          let obj2;
          ref = ref.ref;
          const merged = Object.assign(ref, Object.assign({ ref: 0 }));
          const obj = { ref, size: "sm", variant: "secondary-overlay", accessibilityLabel: intl.string(user(application[35]).t["+zofAD"]), icon: closure_17(MoreHorizontalIcon, obj2) };
          const IconButton = user(application[59]).IconButton;
          const merged1 = Object.assign(merged);
          intl = user(application[35]).intl;
          obj2 = { size: "sm", color: currentUser(application[61]).colors.WHITE };
          MoreHorizontalIcon = user(application[60]).MoreHorizontalIcon;
          return closure_17(IconButton, obj);
        }
    };
    items8 = [items6, items7];
    items9 = [installAppPropsFromProfileApplication(selectedVoiceChannelId, obj25), ];
    const obj28 = { targetRef: ref, visible: isVisible, onDismiss: markAsDismissed, onPress: callback };
    items9[1] = installAppPropsFromProfileApplication(currentUser(tmp2[62]), obj28);
    tmp82 = closure_18(AnalyticsLocationProvider, obj24);
  } else {
    tmp82 = null;
  }
  return tmp82;
};
