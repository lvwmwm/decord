// Module ID: 15441
// Function ID: 15442
// Name: UserProfileOverflowMenu
// Dependencies: [32, 19, 17, 5348, 5003, 5096, 5057, 7620, 1071, 5362, 11333, 21, 504, 11893, 15442, 12653, 11894, 11896, 11901, 15448, 15449, 8792, 7569, 7596, 8696, 15430, 13719, 15450, 15451, 15452, 7933, 5723, 15458, 1112, 5581, 15459, 7917, 5719, 15463, 2123, 15464, 2707, 11928, 7919, 4979, 7602, 5210, 5860, 2154, 5351, 11991, 12846, 15466, 1657, 9927, 15456, 8003, 7813, 575, 15467, 2]
// Exports: default

// Module 15441 (UserProfileOverflowMenu)
import react_native from "react-native" /* 17 */;
import asyncRequire from "asyncRequire" /* 2123 */;
import UserUtilsDefault from "UserUtils" /* 5210 */;
import CallConstants from "CallConstants" /* 5362 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5723 */;
import ToastUtils from "ToastUtils" /* 5860 */;
import ClipboardUtils from "ClipboardUtils" /* 7602 */;
import Constants2 from "Constants" /* 7620 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 7917 */;
import CallActionCreatorsDefault from "CallActionCreators" /* 7919 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11333 */;
import isGameOrganizationInviteRecipientDefault from "isGameOrganizationInviteRecipient" /* 11893 */;
import openGameOrganizationInvitePickerDefault from "openGameOrganizationInvitePicker" /* 11928 */;
import getApplicationInstallURL2 from "getApplicationInstallURL" /* 12846 */;
import GuildInviteUtils from "GuildInviteUtils" /* 15442 */;
import openShopThisLookActionSheet from "openShopThisLookActionSheet" /* 15452 */;
import ShopThisLookAnalyticsUtils from "ShopThisLookAnalyticsUtils" /* 15456 */;
import openShareUserProfileModal from "openShareUserProfileModal" /* 15459 */;
import openUserContextMenuCommandsDefault from "openUserContextMenuCommands" /* 15466 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5348 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import RelationshipStore from "RelationshipStore" /* 5096 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5057 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let constants;

let closure_12;
let closure_16;
let closure_17;
let map1;
let unpackModuleId;
let View = react_native.View;
const UserProfileThemeTypes = Constants2.UserProfileThemeTypes;
({ AVATAR_MAX_SIZE: unpackModuleId, ChannelTypesSets: closure_12, RelationshipTypes: map1 } = Constants);
const ParticipantTypes = CallConstants.ParticipantTypes;
let closure_15 = GameOrganizationInviteConstants.GameOrganizationInviteSources;
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let closure_18 = [];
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
  let items7;
  let items8;
  let markAsDismissed;
  let obj24;
  let obj25;
  let relationshipType;
  let tmp76;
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
  constants = undefined;
  let closure_16;
  let installAppPropsFromProfileApplication;
  let tmp = user;
  const tmp2 = application;
  let obj = user(application[12]);
  let items = [analyticsLocations];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { relationshipType: RelationshipStore.getRelationshipType(user.id), isIgnored: RelationshipStore.isIgnored(user.id), isLinkedGameOrganizationInviteRecipient: isGameOrganizationInviteRecipientDefault(user, currentUser.id, RelationshipStore) };
    return obj;
  });
  ({ relationshipType, isLinkedGameOrganizationInviteRecipient, isIgnored } = stateFromStoresObject);
  let obj2 = user(application[12]);
  let items1 = [newestAnalyticsLocation, trackUserProfileAction];
  const stateFromStoresObject1 = obj2.useStateFromStoresObject(items1, () => {
    const obj = { selectedChannel: trackUserProfileAction.getChannel(newestAnalyticsLocation.getChannelId()), selectedVoiceChannelId: newestAnalyticsLocation.getVoiceChannelId() };
    return obj;
  });
  const selectedChannel = stateFromStoresObject1.selectedChannel;
  const selectedVoiceChannelId = stateFromStoresObject1.selectedVoiceChannelId;
  let obj3 = user(application[14]);
  [arr3, arr4] = channel(obj3.useServerInviteRows(user.id), 2);
  const tmp5 = channel(obj3.useServerInviteRows(user.id), 2);
  const tmp6 = null != analyticsLocations.getNickname(user.id);
  const tmp8 = currentUser(application[15])(user.id);
  const tmp9 = tmp8 && arr3.length + arr4.length > 0;
  let arr5 = tmp7(tmp2[16])("user_profile_overflow_menu");
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = tmp8;
  }
  if (isLinkedGameOrganizationInviteRecipient) {
    isLinkedGameOrganizationInviteRecipient = arr5.length > 0;
  }
  const useInvitableGameOrganizationsFetch = tmp(tmp2[17]).useInvitableGameOrganizationsFetch;
  const tmpResult = tmp(tmp2[17]);
  if (!isLinkedGameOrganizationInviteRecipient) {
    arr5 = closure_18;
  }
  const data = useInvitableGameOrganizationsFetch(arr5).data;
  const tmpResult16 = tmp(tmp2[18]);
  const invitableGameOrganizationsFullSubLabel = tmpResult16.getInvitableGameOrganizationsFullSubLabel(tmp7(tmp2[18])(data));
  const tmpResult17 = tmp(tmp2[19]);
  let result = tmpResult17.isIarUserReportingEnabled("User Profile Options - Mobile");
  const tmpResult18 = tmp(tmp2[20]);
  const isProfileEmbedShareButtonMobileEnabled = tmpResult18.useIsProfileEmbedShareButtonMobileEnabled("UserProfileOverflowMenu");
  const tmpResult19 = tmp(tmp2[21]);
  const userProfileAnalyticsContext = tmpResult19.useUserProfileAnalyticsContext();
  context = userProfileAnalyticsContext.context;
  trackUserProfileAction = userProfileAnalyticsContext.trackUserProfileAction;
  const tmp7Result = currentUser(tmp2[22]);
  const tmp7ResultResult = tmp7Result(currentUser(tmp2[23]).USER_PROFILE_OVERFLOW_MENU);
  analyticsLocations = tmp7ResultResult.analyticsLocations;
  newestAnalyticsLocation = tmp7ResultResult.newestAnalyticsLocation;
  let guild_id;
  let id = user.id;
  const tmp7Result3 = currentUser(tmp2[24]);
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const tmp7Result1Result = tmp7Result3(id, guild_id);
  guildId = undefined;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  const tmpResult20 = tmp(tmp2[25]);
  const isShopThisLookMobileEnabled = tmpResult20.useIsShopThisLookMobileEnabled("UserProfileOverflowMenu");
  const tmpResult21 = tmp(tmp2[26]);
  const equippedCollectibleSkuIds = tmpResult21.useEquippedCollectibleSkuIds(user.id, guildId);
  let ref = selectedChannel.useRef(null);
  const tmp24 = currentUser(tmp2[27])();
  const tmpResult22 = tmp(tmp2[28]);
  const shopThisLookMarketing = tmpResult22.useShopThisLookMarketing(user.id, guildId, isShopThisLookMobileEnabled);
  const items2 = [user.id, guildId];
  ({ isVisible, markAsDismissed } = shopThisLookMarketing);
  const callback = selectedChannel.useCallback(() => {
    const obj = openShopThisLookActionSheet;
    const obj2 = { userId: user.id, guildId };
    const result = obj.openShopThisLookActionSheet(obj2);
  }, items2);
  const tmpResult23 = tmp(tmp2[30]);
  canRing = tmpResult23.useCanRing(user, selectedVoiceChannelId);
  const items3 = [context];
  const tmpResult24 = tmp(tmp2[12]);
  const stateFromStoresObject2 = tmpResult24.useStateFromStoresObject(items3, () => {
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
  const items4 = [user.id, , , ];
  let id1;
  const isUserRinging = stateFromStoresObject2.isUserRinging;
  const useCallback = selectedChannel.useCallback;
  if (channel != null) {
    id1 = channel.id;
  }
  items4[1] = id1;
  items4[2] = context;
  items4[3] = analyticsLocations;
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
  }, items4);
  id2 = user.id;
  const id3 = currentUser.id;
  if (channel != null) {
    guildId1 = channel.getGuildId();
  }
  let obj4 = { user, channelId: id4, location: newestAnalyticsLocation, analyticsLocations, trackUserProfileAction, showUserProfile: callback1 };
  id4 = undefined;
  const BLOCKED = callback1.BLOCKED;
  const tmp32 = callback1;
  if (channel != null) {
    id4 = channel.id;
  }
  constants = tmp34;
  let id5;
  const tmp7Result4 = currentUser(tmp2[32]);
  if (application != null) {
    id5 = application.id;
  }
  let guildId2;
  if (displayProfile != null) {
    guildId2 = displayProfile.guildId;
  }
  const tmp7Result2Result = tmp7Result4(user, id5, guildId2);
  let guildId3;
  if (displayProfile != null) {
    guildId3 = displayProfile.guildId;
  }
  const items5 = [];
  if (null != guildId3) {
    let obj5 = {
      label: intl.string(tmp(tmp2[33]).t.GISTta),
      action() {
          const obj = { action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations };
          trackUserProfileAction(obj);
          callback1(false);
        }
    };
    const push = items5.push;
    intl = tmp(tmp2[33]).intl;
    push(obj5);
  }
  let guildId4;
  if (tmp7Result1Result != null) {
    guildId4 = tmp7Result1Result.guildId;
  }
  let tmp42 = null != guildId4;
  if (tmp42) {
    let guildId5;
    if (displayProfile != null) {
      guildId5 = displayProfile.guildId;
    }
    tmp42 = null == guildId5;
  }
  if (tmp42) {
    let obj6 = {
      label: intl2.string(tmp(tmp2[33]).t.DisZzB),
      action() {
          const obj = { action: "PRESS_VIEW_SERVER_PROFILE", analyticsLocations };
          trackUserProfileAction(obj);
          callback1();
        }
    };
    const push2 = items5.push;
    intl2 = tmp(tmp2[33]).intl;
    push2(obj6);
  }
  if (isProfileEmbedShareButtonMobileEnabled) {
    const push3 = items5.push;
    const obj7 = {
      label: intl3.string(tmp(tmp2[33]).t["sFN1/M"]),
      action() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet();
          const obj2 = openShareUserProfileModal;
          const obj3 = { userId: id2 };
          const result = obj2.openShareUserProfileModal(obj3);
        }
    };
    intl3 = tmp(tmp2[33]).intl;
    push3(obj7);
  }
  const items6 = [];
  if (id3 !== id2) {
    let tmp46 = null != channel && !channel.isThread() && channel.isOwner(currentUser.id);
    if (tmp46) {
      const recipients = channel.recipients;
      let hasItem;
      if (recipients != null) {
        hasItem = recipients.includes(id2);
      }
      tmp46 = hasItem;
    }
    if (tmp46) {
      const push4 = items6.push;
      const obj8 = {
        label: intl4.string(tmp(tmp2[33]).t["n5zMI+"]),
        variant: "destructive",
        action() {
              const obj = ChannelActionCreatorsDefault;
              obj.removeRecipient(channel.id, id2);
              const obj2 = ActionSheetActionCreatorsDefault;
              obj2.hideActionSheet();
            }
      };
      intl4 = tmp(tmp2[33]).intl;
      push4(obj8);
    }
    if (relationshipType === tmp32.FRIEND) {
      let stringResult;
      const push5 = items5.push;
      const intl5 = tmp(tmp2[33]).intl;
      const string = intl5.string;
      const t = tmp(tmp2[33]).t;
      if (tmp6) {
        stringResult = string(t["8pOYUE"]);
      } else {
        stringResult = string(t.BGYkaH);
      }
      const obj9 = {
        label: stringResult,
        action() {
              const obj = { action: "PRESS_SET_FRIEND_NICKNAME", analyticsLocations };
              trackUserProfileAction(obj);
              const obj2 = ModalActionCreatorsDefault;
              const obj3 = { userId: id2, showUserProfile: callback1 };
              obj2.pushLazy(asyncRequire(15463, dependencyMap.paths), obj3);
              const obj4 = ActionSheetActionCreatorsDefault;
              obj4.hideActionSheet();
            }
      };
      push5(obj9);
    }
    if (isShopThisLookMobileEnabled && equippedCollectibleSkuIds.length > 0) {
      const push6 = items5.push;
      const obj10 = {
        label: intl6.string(tmp(tmp2[33]).t.xNdRDO),
        action() {
              const obj = openShopThisLookActionSheet;
              const obj2 = { userId: id2, guildId };
              const result = obj.openShopThisLookActionSheet(obj2);
            }
      };
      intl6 = tmp(tmp2[33]).intl;
      push6(obj10);
    }
    const obj11 = { isIgnored, isBlocked: relationshipType === BLOCKED };
    const tmpResult25 = tmp(tmp2[40]);
    const ignoreMenuItem = tmpResult25.getIgnoreMenuItem(obj4, obj11);
    if (null != ignoreMenuItem) {
      items6.push(ignoreMenuItem);
    }
    const push7 = items6.push;
    const obj12 = { isBlocked: relationshipType === BLOCKED };
    const tmpResult26 = tmp(tmp2[40]);
    push7(tmpResult26.getBlockMenuItem(obj4, obj12));
    if (relationshipType !== BLOCKED) {
      const obj13 = { isInIarUserReportingExperiment: result, guildId: guildId1, reportEntrypoint: "UserProfileOverflowMenu" };
      const tmpResult27 = tmp(tmp2[40]);
      const reportMenuItem = tmpResult27.getReportMenuItem(obj4, obj13);
      if (null != reportMenuItem) {
        items6.push(reportMenuItem);
      }
      const tmp58 = !user.bot && tmp9;
      if (tmp58) {
        const push8 = items5.push;
        const obj14 = {
          label: intl7.string(tmp(tmp2[33]).t.Sd8Ixw),
          action() {
                  const obj = { action: "PRESS_INVITE_TO_SERVER", analyticsLocations };
                  trackUserProfileAction(obj);
                  const obj2 = GuildInviteUtils;
                  const result = obj2.showGuildInviteActionSheet(id2, newestAnalyticsLocation);
                }
        };
        intl7 = tmp(tmp2[33]).intl;
        push8(obj14);
      }
      if (isLinkedGameOrganizationInviteRecipient) {
        const push9 = items5.push;
        const obj15 = {
          label: intl8.string(currentUser(tmp2[41])["wkSug+"]),
          subLabel: invitableGameOrganizationsFullSubLabel,
          disabled: null != invitableGameOrganizationsFullSubLabel,
          action() {
                  return openGameOrganizationInvitePickerDefault(id2, constants.USER_PROFILE);
                }
        };
        intl8 = tmp(tmp2[33]).intl;
        push9(obj15);
      }
    }
  }
  let tmp61 = !canRing;
  if (canRing) {
    tmp61 = null == selectedVoiceChannelId;
  }
  if (!tmp61) {
    tmp61 = userIsInCall && !isUserRinging;
  }
  if (!tmp61) {
    let string2Result;
    const push10 = items5.push;
    const intl9 = tmp(tmp2[33]).intl;
    const string2 = intl9.string;
    const t2 = tmp(tmp2[33]).t;
    if (userIsInCall) {
      string2Result = string2(t2.ygslb0);
    } else {
      string2Result = string2(t2.bHa9kN);
    }
    const obj16 = {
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
    push10(obj16);
  }
  const DeveloperMode = tmp(tmp2[44]).DeveloperMode;
  const setting = DeveloperMode.getSetting();
  if (!setting) {
    const push11 = items5.push;
    const obj17 = {
      label: intl10.string(tmp(tmp2[33]).t.y5MwJy),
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
    intl10 = tmp(tmp2[33]).intl;
    push11(obj17);
  }
  if (user.bot) {
    if (null != application) {
      const tmpResult28 = tmp(tmp2[48]);
      closure_16 = tmpResult28.supportsEmbeddedSurface(application, tmp(tmp2[49]).EmbeddedSurfaceType.MAIN);
      const tmpResult29 = tmp(tmp2[50]);
      installAppPropsFromProfileApplication = tmpResult29.getInstallAppPropsFromProfileApplication(application);
      const push14 = items5.push;
      const obj18 = {
        label: intl12.string(tmp(tmp2[33]).t.WqhZss),
        action() {
              let activityLaunchURL;
              const obj = { action: "COPY_APP_LINK", analyticsLocations };
              trackUserProfileAction(obj);
              const obj2 = getApplicationInstallURL2;
              if (closure_16) {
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
      intl12 = tmp(tmp2[33]).intl;
      push14(obj18);
    }
  }
  if (setting) {
    const push12 = items5.push;
    let guildId6;
    const getDeveloperCopyMenuItem = tmp(tmp2[40]).getDeveloperCopyMenuItem;
    tmp(tmp2[40]);
    if (displayProfile != null) {
      guildId6 = displayProfile.guildId;
    }
    const obj19 = { avatarGuildId: guildId6, bannerUrl: bannerURL };
    bannerURL = undefined;
    if (displayProfile != null) {
      const obj20 = { canAnimate: true, size: canRing };
      bannerURL = displayProfile.getBannerURL(obj20);
    }
    push12(getDeveloperCopyMenuItem(obj4, obj19));
  }
  let hasItem1 = null != channel && null != selectedChannel;
  if (hasItem1) {
    const TEXTUAL = userIsInCall.TEXTUAL;
    hasItem1 = TEXTUAL.has(selectedChannel.type);
  }
  if (hasItem1) {
    const push13 = items5.push;
    const obj21 = {
      label: intl11.string(tmp(tmp2[33]).t.PHjkRE),
      action() {
          const obj = { userId: id2, selectedChannel, showUserProfile: callback1, analyticsLocations };
          return openUserContextMenuCommandsDefault(obj);
        }
    };
    intl11 = tmp(tmp2[33]).intl;
    push13(obj21);
  }
  if (null != tmp7Result2Result) {
    items5.push(tmp7Result2Result);
  }
  if (0 !== items5.length) {
    const obj22 = { value: analyticsLocations, children: items8 };
    const obj23 = { ref, children: closure_16(View, obj24) };
    const AnalyticsLocationProvider = tmp(tmp2[22]).AnalyticsLocationProvider;
    obj24 = { style: tmp24, children: closure_16(tmp(tmp2[54]).ContextMenu, obj25) };
    View = tmp7(tmp2[53]).View;
    obj25 = {
      items: items7,
      onOpen() {
          const tmp = constants;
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
          const obj = { ref, size: "sm", variant: "secondary-overlay", accessibilityLabel: intl.string(user(application[33]).t["+zofAD"]), icon: closure_16(MoreHorizontalIcon, obj2) };
          const IconButton = user(application[56]).IconButton;
          const merged1 = Object.assign(merged);
          intl = user(application[33]).intl;
          obj2 = { size: "sm", color: currentUser(application[58]).colors.WHITE };
          MoreHorizontalIcon = user(application[57]).MoreHorizontalIcon;
          return closure_16(IconButton, obj);
        }
    };
    items7 = [items5, items6];
    items8 = [closure_16(selectedVoiceChannelId, obj23), ];
    const obj26 = { targetRef: ref, visible: isVisible, onDismiss: markAsDismissed, onPress: callback };
    items8[1] = closure_16(currentUser(tmp2[59]), obj26);
    tmp76 = installAppPropsFromProfileApplication(AnalyticsLocationProvider, obj22);
  } else {
    tmp76 = null;
  }
  return tmp76;
};
