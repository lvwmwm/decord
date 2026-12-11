// Module ID: 20104
// Function ID: 20105
// Name: VoicePanelUserSheet
// Dependencies: [5, 19, 17, 5091, 5184, 1389, 1071, 21, 5242, 575, 7666, 7693, 15750, 8899, 504, 12913, 5066, 15748, 5813, 1113, 15764, 8012, 5952, 1659, 10045, 7908, 5857, 15820, 20103, 8864, 7652, 1188, 5958, 5762, 15775, 15823, 2]
// Exports: default

// Module 20104 (VoicePanelUserSheet)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5813 */;
import UserProfileActivity from "UserProfileActivity" /* 15775 */;
import VoicePanelUserActionCreators from "VoicePanelUserActionCreators" /* 20103 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let c4, c5, dependencyMap;

let closure_12;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let unpackModuleId;
function OverflowMenu(userId) {
  let ContextMenu;
  let View;
  let intl;
  let intl2;
  let isIgnored;
  let obj13;
  let obj14;
  let obj15;
  let relationshipType;
  let tmp22;
  userId = userId.userId;
  const channelId = userId.channelId;
  const guildId = userId.guildId;
  let analyticsLocations;
  let trackUserProfileAction;
  let closure_7;
  const currentUserId = userId.currentUserId;
  let tmp = channelId;
  const tmp3 = channelId(analyticsLocations[10]);
  const tmp3Result = tmp3(channelId(analyticsLocations[11]).VOICE_PANEL_USER_SHEET_OVERFLOW_MENU);
  analyticsLocations = tmp3Result.analyticsLocations;
  const newestAnalyticsLocation = tmp3Result.newestAnalyticsLocation;
  const ref = trackUserProfileAction.useRef(null);
  const tmp6 = channelId(analyticsLocations[12])();
  let obj = userId(analyticsLocations[13]);
  const userProfileAnalyticsContext = obj.useUserProfileAnalyticsContext();
  const context = userProfileAnalyticsContext.context;
  trackUserProfileAction = userProfileAnalyticsContext.trackUserProfileAction;
  let obj2 = userId(analyticsLocations[14]);
  const items = [RelationshipStore];
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    const obj = { relationshipType: RelationshipStore.getRelationshipType(userId), isIgnored: RelationshipStore.isIgnored(userId) };
    return obj;
  });
  ({ relationshipType, isIgnored } = stateFromStoresObject);
  const BLOCKED = RelationshipTypes.BLOCKED;
  let obj3 = userId(analyticsLocations[14]);
  const items1 = [UserStore];
  const stateFromStores = obj3.useStateFromStores(items1, () => UserStore.getUser(userId));
  const tmp11 = channelId(analyticsLocations[15])(userId, guildId);
  const DeveloperMode = userId(analyticsLocations[16]).DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj4 = userId(analyticsLocations[17]);
  const items2 = [userId, channelId, context, analyticsLocations];
  let result = obj4.isIarUserReportingEnabled("VoicePanelUserSheet - Mobile");
  const showUserProfile = trackUserProfileAction.useCallback((showGuildProfile) => {
    const obj = { showGuildProfile, userId, channelId, sourceAnalyticsLocations: analyticsLocations, ignoreBlockedSpeedBump: true };
    const tmp = showUserProfileActionSheetDefault;
    const merged = Object.assign(context);
    tmp(obj);
  }, items2);
  if (null == stateFromStores) {
    return null;
  } else {
    let items7;
    let obj5 = { user: stateFromStores, channelId, location: newestAnalyticsLocation, analyticsLocations, trackUserProfileAction, showUserProfile };
    const items3 = [];
    const items4 = [];
    let obj6 = {
      label: intl2.string(tmp7(tmp2[19]).t.GISTta),
      action() {
          const obj = { action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations };
          trackUserProfileAction(obj);
          callback(false);
        }
    };
    const push3 = items3.push;
    intl2 = tmp7(tmp2[19]).intl;
    push3(obj6);
    if (currentUserId !== userId) {
      let obj7 = { isIgnored, isBlocked: tmp24 };
      const tmp7Result = userId(analyticsLocations[20]);
      const ignoreMenuItem = tmp7Result.getIgnoreMenuItem(obj5, obj7);
      if (null != ignoreMenuItem) {
        items4.push(ignoreMenuItem);
      }
      const push = items4.push;
      let obj8 = { isBlocked: tmp24 };
      const tmp7Result4 = userId(analyticsLocations[20]);
      push(tmp7Result4.getBlockMenuItem(obj5, obj8));
      if (relationshipType !== BLOCKED) {
        const obj9 = { isInIarUserReportingExperiment: result, guildId, reportEntrypoint: "VoicePanelUserSheet" };
        const tmp7Result5 = userId(analyticsLocations[20]);
        const reportMenuItem = tmp7Result5.getReportMenuItem(obj5, obj9);
        if (null != reportMenuItem) {
          items4.push(reportMenuItem);
        }
      }
    }
    if (setting) {
      const push2 = items3.push;
      const obj10 = { avatarGuildId: guildId };
      const tmp7Result6 = userId(analyticsLocations[20]);
      push2(tmp7Result6.getDeveloperCopyMenuItem(obj5, obj10));
    }
    const obj11 = {
      label: intl.string(userId(analyticsLocations[19]).t.oeb1vg),
      action() {
          return closure_7(...arguments);
        }
    };
    intl = tmp7(tmp2[19]).intl;
    closure_7 = context(function*(arg0, value) {
      let closure_0;
      let closure_1;
      let closure_2;
      let obj4;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              userId = tmp4;
              const obj6 = { action: "SEND_MESSAGE", analyticsLocations };
              trackUserProfileAction(obj6);
              c3 = 1;
              const obj7 = { recipientIds: stateFromStores.id };
              c4 = 2;
              c5 = 1;
              const obj8 = { value: obj4.openPrivateChannel(obj7), done: false };
              obj4 = tmp(analyticsLocations[21]);
              return obj8;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              userId = analyticsLocations;
              const obj2 = userId(analyticsLocations[22]);
              const result = obj2.presentPrivateChannelOpenFailed(userId);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp19) {
          analyticsLocations = tmp19;
          if (0 === c3) {
            c5 = 3;
            throw tmp19;
          } else {
            c4 = 1;
          }
        }
      }
    });
    const items5 = [obj11];
    const obj12 = { value: analyticsLocations, children: closure_11(tmp22, obj13) };
    obj13 = { ref, children: closure_11(View, obj14) };
    const AnalyticsLocationProvider = tmp7(tmp2[10]).AnalyticsLocationProvider;
    obj14 = { style: tmp6, children: closure_11(ContextMenu, obj15) };
    View = tmp(tmp2[23]).View;
    ContextMenu = tmp7(tmp2[24]).ContextMenu;
    tmp22 = stateFromStores;
    if (tmp11) {
      const items6 = [items5, items3, items4];
      items7 = items6;
    } else {
      items7 = [items3, items4];
    }
    obj15 = {
      items: items7,
      children(ref) {
          let MoreHorizontalIcon;
          let intl;
          let obj2;
          const obj = { ref: ref.ref, accessibilityLabel: intl.string(userId(analyticsLocations[19]).t["+zofAD"]), children: closure_1_11(MoreHorizontalIcon, obj2) };
          const merged = Object.assign(Object.assign(ref, Object.assign({ ref: 0 })));
          intl = userId(analyticsLocations[19]).intl;
          obj2 = { size: "sm", color: channelId(analyticsLocations[9]).colors.WHITE };
          MoreHorizontalIcon = userId(analyticsLocations[25]).MoreHorizontalIcon;
          return closure_1_11(callback, obj);
        }
    };
    return closure_11(AnalyticsLocationProvider, obj12);
  }
}
({ View: hasOwnProperty, Pressable: metroRequire } = react_native);
const RelationshipTypes = Constants.RelationshipTypes;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { wrapper: { gap: 12, padding: 16 }, card: obj2, header: { display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 16 }, user: { display: "flex", gap: 8, flexDirection: "row", alignItems: "center", flex: 1, minWidth: 0 }, avatar: obj3, username: { flexShrink: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, padding: 16, borderRadius: nativeDefault.radii.lg };
createStyles = createStyles.createStyles;
obj3 = { maxWidth: 48, maxHeight: 48, borderRadius: nativeDefault.radii.round };
let closure_13 = createStyles(obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelUserSheet.tsx");

export default function VoicePanelUserSheet(userId) {
  let card;
  let channelId;
  let currentUser;
  let guildId;
  let items4;
  let items5;
  let items6;
  ({ guildId, channelId } = userId);
  userId = userId.userId;
  let tmp = closure_13();
  dependencyMap = tmp;
  let obj = channelId(504);
  const items = [UserStore];
  const stateFromStores = obj.useStateFromStores(items, () => UserStore.getUser(userId));
  const items1 = [ChannelStore];
  const obj3 = channelId(504);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  const items2 = [UserStore];
  const obj4 = channelId(504);
  const stateFromStores2 = obj4.useStateFromStores(items2, () => currentUser.getCurrentUser());
  const obj5 = channelId(5857);
  const name = obj5.useName(guildId, channelId, stateFromStores);
  const live = userId(15820)(userId).live;
  let closure_5 = tmp8;
  const items3 = [null == stateFromStores || null == stateFromStores1 || null == stateFromStores2];
  const effect = stateFromStores2.useEffect(() => {
    const tmp = closure_5;
    if (tmp) {
      const obj = VoicePanelUserActionCreators;
      const result = obj.closeVoicePanelUserActionSheet();
    }
  }, items3);
  if (null != stateFromStores) {
    if (null != stateFromStores1) {
      if (null != stateFromStores2) {
        let cachedSourceFromURI;
        let tmp11Result;
        const avatarURL = stateFromStores.getAvatarURL(guildId, 48, false);
        if (null != avatarURL) {
          const tmp2Result = channelId(8864);
          cachedSourceFromURI = tmp2Result.getCachedSourceFromURI(avatarURL);
        }
        const avatarDecoration = stateFromStores.avatarDecoration;
        const obj2 = { style: tmp.wrapper, children: items6 };
        const obj6 = { style: tmp.header, children: items5 };
        const obj7 = { style: tmp.user, children: items4 };
        const BottomSheet = tmp2(7652).BottomSheet;
        if (null != avatarDecoration) {
          const obj8 = { source: cachedSourceFromURI, size: channelId(1188).AvatarSizes.LARGE_48, avatarDecoration };
          const Avatar = tmp2(1188).Avatar;
          tmp11Result = tmp11(Avatar, obj8);
        } else {
          size = { source: cachedSourceFromURI, resizeMode: "stretch", width: 48, height: 48, style: tmp.avatar };
          const tmp7Result = userId(5958);
          tmp11Result = tmp11(tmp7Result, size);
        }
        items4 = [tmp11Result, ];
        const obj10 = { variant: "body-md/semibold", style: tmp.username, lineClamp: 1, children: name };
        const obj9 = { children: closure_12(closure_5, obj2) };
        items4[1] = closure_11(channelId(5762).Text, obj10);
        items5 = [closure_12(closure_5, obj7), ];
        const obj11 = { userId: stateFromStores.id, currentUserId: stateFromStores2.id, channelId, guildId };
        items5[1] = closure_11(OverflowMenu, obj11);
        items6 = [
          closure_12(closure_5, obj6),
          live.map((activity, index) => {
                  let application_id = activity.application_id;
                  const obj = { user: stateFromStores, currentUser: stateFromStores2, activity, style: card.card };
                  const ActivityCard = UserProfileActivity.ActivityCard;
                  const tmp = unpackModuleId;
                  if (application_id == null) {
                    application_id = index;
                  }
                  return tmp(ActivityCard, obj, application_id);
                }),

        ];
        const obj12 = { user: stateFromStores, channel: stateFromStores1, currentUser: stateFromStores2, style: tmp.card };
        items6[2] = closure_11(userId(15823), obj12);
        return closure_11(BottomSheet, obj9);
      }
    }
  }
  return null;
};
