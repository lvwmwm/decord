// Module ID: 16199
// Function ID: 16200
// Name: UserProfileActionSheet
// Dependencies: [32, 19, 17, 5250, 5311, 1392, 8899, 7886, 1071, 7819, 21, 5398, 1637, 16200, 16201, 7161, 1662, 504, 8998, 7834, 7861, 8909, 5226, 9093, 10159, 9076, 16207, 16208, 14382, 9042, 9047, 9027, 9072, 16209, 1503, 7108, 9041, 6214, 5916, 575, 16198, 16210, 8035, 5300, 8995, 1259, 5544, 5547, 16211, 5834, 1509, 5977, 7818, 1189, 11991, 1114, 5431, 16212, 16213, 8441, 16214, 16217, 16317, 9020, 7823, 16436, 1198, 2]

// Module 16199 (UserProfileActionSheet)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _mod1662 from "module_1662" /* 1662 */;
import isChangelogUserDefault from "isChangelogUser" /* 5300 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5977 */;
import BottomSheetModal from "BottomSheetModal" /* 7161 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7819 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import Constants2 from "Constants" /* 7886 */;
import UserActionCreators from "UserActionCreators" /* 8035 */;
import openUserSettings from "openUserSettings" /* 8441 */;
import maybeFetchUserProfileDefault from "maybeFetchUserProfile" /* 8995 */;
import scaleProfileFrameDefault from "scaleProfileFrame" /* 9041 */;
import ProfileFrameDefault from "ProfileFrame" /* 9042 */;
import ProfileFrameLayerOrder from "ProfileFrameLayerOrder" /* 9047 */;
import useConjureBotApplicationDefault from "useConjureBotApplication" /* 16200 */;
import ApplicationPresenceUtils from "ApplicationPresenceUtils" /* 16210 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import UserStore from "UserStore" /* 1392 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8899 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const _modDef1662 = _mod1662;
let constants, navigation, obj1, set;

let closure_12;
let closure_14;
let closure_16;
let closure_17;
let hasOwnProperty;
let map1;
let metroRequire;
let tmp;
const ConjureBotProfileFooterDefault = tmp(16201);
function BotProfileFooter(arg0) {
  let guildId;
  let tmp5Result;
  let user;
  ({ user, guildId } = arg0);
  const tmp3 = closure_19(useSafeAreaInsetsDefault().bottom);
  const tmp4 = useConjureBotApplicationDefault(user, "BotUserProfileContent");
  const obj = { style: tmp3.footer, children: tmp5Result };
  tmp5Result = null != tmp4;
  const tmp6 = metroRequire;
  if (tmp5Result) {
    const obj2 = { application: tmp4, guildId };
    tmp5Result = tmp5(ConjureBotProfileFooterDefault, obj2);
  }
  return authStore3(tmp6, obj);
}
function UseAnimatedPosition(animatedPosition) {
  let tmp;
  let tmp2;
  let tmp3;
  let tmp4;
  animatedPosition = animatedPosition.animatedPosition;
  const obj = BottomSheetModal;
  const animatedPosition2 = obj.useBottomSheet().animatedPosition;
  const items = [closure_21, animatedPosition2];
  let c0;
  [tmp, tmp2] = items;
  const obj2 = _mod1662;
  class UserProfileActionSheetTsx1 {
    constructor() {
      return closure_0.get();
    }
  }
  const items1 = [tmp2];
  UserProfileActionSheetTsx1.__closure = items1;
  UserProfileActionSheetTsx1.__workletHash = 10170177207562;
  UserProfileActionSheetTsx1.__initData = tmp;
  const items2 = [closure_22, animatedPosition];
  c0 = undefined;
  [tmp3, tmp4] = items2;
  class UserProfileActionSheetTsx2 {
    constructor(arg0) {
      return closure_0.set(animatedPosition);
    }
  }
  const items3 = [tmp4];
  UserProfileActionSheetTsx2.__closure = items3;
  UserProfileActionSheetTsx2.__workletHash = 15025652485949;
  UserProfileActionSheetTsx2.__initData = tmp3;
  const animatedReaction = obj2.useAnimatedReaction(UserProfileActionSheetTsx1, UserProfileActionSheetTsx2);
  return null;
}
function ActionSheetAlignedView(arg0) {
  let animatedIndex;
  let animatedPosition;
  let children;
  let items2;
  let safeAreaTop;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  ({ animatedPosition, animatedIndex, safeAreaTop, children } = arg0);
  const CLAMP = _mod1662.Extrapolation.CLAMP;
  let items = [closure_24, animatedPosition, safeAreaTop, , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[3] = _mod1662.interpolate;
  items[4] = animatedIndex;
  items[5] = CLAMP;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8] = items;
  class UserProfileActionSheetTsx3 {
    constructor() {
      obj = { transform: null, opacity: null };
      obj1 = { translateY: closure_0.get() + closure_1 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      obj.opacity = closure_2(closure_3.get(), [-1, 0], [0, 1], closure_4);
      return obj;
    }
  }
  const items1 = [tmp4, tmp5, tmp6, tmp7, tmp8];
  UserProfileActionSheetTsx3.__closure = items1;
  UserProfileActionSheetTsx3.__workletHash = 12373581390592;
  UserProfileActionSheetTsx3.__initData = tmp3;
  const animatedStyle = useAnimatedStyle(UserProfileActionSheetTsx3);
  let obj = { style: items2, pointerEvents: "box-none", children };
  items2 = [hasOwnProperty.absoluteFill, animatedStyle];
  return authStore3(_modDef1662.View, obj);
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
const UserProfileThemeTypes = Constants2.UserProfileThemeTypes;
({ AnalyticEvents: closure_12, EMPTY_STRING_SNOWFLAKE_ID: map1, UserSettingsSections: closure_14 } = Constants);
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let createStyles = createStyles_mod;
let closure_18 = createStyles.createStyles({ container: { flex: 1 }, profileContainer: { position: "relative" }, noPadding: { paddingHorizontal: 0 }, profileEffect: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 1 } });
createStyles = createStyles_mod;
let closure_19 = createStyles.createStyles((minHeight) => {
  const obj = { footer: obj2 };
  return obj;
});
let closure_21 = { code: "(function UserProfileActionSheetTsx1(){let[value]=this.__closure;return value.get();})" };
let closure_22 = { code: "(function UserProfileActionSheetTsx2(prepared){let[animatedPosition]=this.__closure;return animatedPosition.set(prepared);})" };
let closure_24 = { code: "(function UserProfileActionSheetTsx3(){let[animatedPosition,safeAreaTop,interpolate,animatedIndex,workletExtrapolationClamp]=this.__closure;return{transform:[{translateY:animatedPosition.get()+safeAreaTop}],opacity:interpolate(animatedIndex.get(),[-1,0],[0,1],workletExtrapolationClamp)};})" };
let closure_26 = { code: "(function UserProfileActionSheetTsx4(payload,context){let[defaultHandleOnScroll,scrollPosition,animatedScrollableState,workletScrollableStateLocked]=this.__closure;var _defaultHandleOnScrol;(_defaultHandleOnScrol=defaultHandleOnScroll)===null||_defaultHandleOnScrol===void 0||_defaultHandleOnScrol(payload,context);scrollPosition.set(animatedScrollableState.get()===workletScrollableStateLocked?0:payload.contentOffset.y);})" };
let closure_27 = { code: "(function UserProfileActionSheetTsx5(){let[scrollPosition]=this.__closure;const transform=scrollPosition.get()<=0?[{translateY:scrollPosition.get()}]:[];return{transform:transform};})" };
const memoResult = react.memo(function UserProfileActionSheet(userId) {
  let ActionSheetBackdropToast;
  let AnalyticsLocationProvider;
  let BottomSheet2;
  let EmptyState;
  let UserProfileAnalyticsProvider;
  let UserProfileAnalyticsProvider2;
  let _location;
  let avatarDecoration1;
  let collectibleProfileOverrides;
  let disableCalls;
  let disableMessage;
  let fetchEndedAt;
  let fetchEndedAt1;
  let fetchStartedAt;
  let fetchStartedAt1;
  let intl2;
  let isLoaded;
  let isLoaded1;
  let isPreviewingChanges;
  let isVoiceContext;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let messageId;
  let num;
  let obj10;
  let obj11;
  let obj12;
  let obj14;
  let obj15;
  let obj20;
  let obj29;
  let obj33;
  let obj37;
  let obj39;
  let openedAt;
  let pendingAvatarDecoration;
  let pendingProfileEffect;
  let pendingProfileFrame;
  let pendingThemeColors;
  let primaryColor;
  let roleId;
  let secondaryColor;
  let sessionId;
  let showGuildProfile;
  let skuId;
  let theme;
  let tmp24;
  let tmp25;
  let tmp56;
  let tmp77Result6;
  let tmp85;
  userId = userId.userId;
  const channelId = userId.channelId;
  const localUser = userId.localUser;
  const navigationReplace = userId.navigationReplace;
  const onClose = userId.onClose;
  ({ openedAt, isPreviewingChanges } = userId);
  ({ messageId, roleId, sessionId, disableCalls, disableMessage, isVoiceContext, location: _location } = userId);
  if (isPreviewingChanges === undefined) {
    isPreviewingChanges = false;
  }
  ({ collectibleProfileOverrides, showGuildProfile } = userId);
  if (showGuildProfile === undefined) {
    showGuildProfile = true;
  }
  let prop = userId.sourceAnalyticsLocations;
  if (prop === undefined) {
    prop = [];
  }
  let guild_id;
  let stateFromStores2;
  constants = undefined;
  let analyticsLocations;
  let sharedValue2;
  let first;
  closure_18 = undefined;
  let first1;
  let closure_20;
  let avatarDecoration;
  let profileEffect1;
  let profileFrame1;
  let createUserProfileAnalyticsContext;
  let closure_25;
  let width;
  closure_27 = undefined;
  navigation = undefined;
  function handleUserSettingsClose() {
    navigation.goBack();
    const obj = { navigationReplace, sourceAnalyticsLocations: analyticsLocations, localUser };
    const tmp2 = showUserProfileActionSheetDefault;
    const merged = Object.assign(createUserProfileAnalyticsContext);
    tmp2(obj);
  }
  const initialSection = userId.initialSection;
  let tmp2 = closure_18();
  const tmp3 = userId;
  let tmp4 = localUser;
  let obj = userId(localUser[16]);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = userId(localUser[16]);
  const sharedValue1 = obj2.useSharedValue(-1);
  let tmp7 = channelId;
  const top = channelId(localUser[12])().top;
  let obj3 = userId(localUser[17]);
  let items = [top];
  const stateFromStores = obj3.useStateFromStores(items, () => UserStore.getUser(userId));
  let obj4 = stateFromStores;
  if (stateFromStores == null) {
    let id;
    if (localUser != null) {
      id = localUser.id;
    }
    let tmp10;
    if (id === userId) {
      tmp10 = localUser;
    }
    obj4 = tmp10;
  }
  const tmp3Result = tmp3(tmp4[17]);
  let items1 = [sharedValue];
  let items2 = [channelId];
  const stateFromStores1 = tmp3Result.useStateFromStores(items1, () => ChannelStore.getChannel(channelId), items2);
  guild_id = undefined;
  if (stateFromStores1 != null) {
    guild_id = stateFromStores1.guild_id;
  }
  const items3 = [sharedValue1];
  const tmp3Result11 = tmp3(tmp4[17]);
  stateFromStores2 = tmp3Result11.useStateFromStores(items3, () => {
    let member = null;
    if (null != guild_id) {
      member = GuildMemberStore.getMember(tmp, userId);
    }
    return member;
  });
  let id1;
  const tmp7Result = tmp7(tmp4[18]);
  if (obj4 != null) {
    id1 = obj4.id;
  }
  if (id1 == null) {
    id1 = stateFromStores2;
  }
  let tmp16;
  if (showGuildProfile) {
    tmp16 = guild_id;
  }
  const tmp7ResultResult = tmp7Result(id1, tmp16);
  constants = tmp7ResultResult;
  const items4 = [];
  const tmp7Result10 = tmp7(tmp4[19]);
  const arraySpreadResult = HermesBuiltin.arraySpread(items4, prop, 0);
  items4[arraySpreadResult] = tmp7(tmp4[20]).USER_PROFILE_ACTION_SHEET;
  analyticsLocations = tmp7Result10(items4).analyticsLocations;
  const tmp3Result12 = tmp3(tmp4[21]);
  const bottomSheetRef1 = tmp3Result12.useBottomSheetRef();
  const bottomSheetClose = bottomSheetRef1.bottomSheetClose;
  const bottomSheetRef = bottomSheetRef1.bottomSheetRef;
  const ref = onClose.useRef(null);
  const tmp3Result13 = tmp3(tmp4[16]);
  sharedValue2 = tmp3Result13.useSharedValue(0);
  const items5 = [sharedValue2];
  const memo = onClose.useMemo(() => (arg0, arg1, arg2) => {
    let callback;
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    const obj = sharedValue2(localUser[15]);
    const scrollEventsHandlersDefault = obj.useScrollEventsHandlersDefault(arg0, arg1, arg2);
    const obj2 = sharedValue2(localUser[15]);
    const animatedScrollableState = obj2.useBottomSheetInternal().animatedScrollableState;
    const handleOnScroll = scrollEventsHandlersDefault.handleOnScroll;
    const LOCKED = sharedValue2(localUser[15]).SCROLLABLE_STATE.LOCKED;
    const items = [width, handleOnScroll, closure_0, animatedScrollableState, LOCKED];
    let c0;
    let c1;
    let c2;
    let c3;
    [tmp2, tmp3, tmp4, tmp5, tmp6] = items;
    class UserProfileActionSheetTsx4 {
      constructor(arg0, arg1) {
        if (closure_0 != null) {
          tmp2 = arg1;
          tmpResult = tmp(arg0, arg1);
        }
        tmp4 = closure_1;
        set = closure_1.set;
        num = 0;
        if (closure_2.get() !== closure_3) {
          num = arg0.contentOffset.y;
        }
        result = set(num);
        return;
      }
    }
    const items1 = [tmp3, tmp4, tmp5, tmp6];
    UserProfileActionSheetTsx4.__closure = items1;
    UserProfileActionSheetTsx4.__workletHash = 16003464964760;
    UserProfileActionSheetTsx4.__initData = tmp2;
    const items2 = [handleOnScroll, animatedScrollableState, LOCKED];
    const obj3 = { handleOnScroll: callback };
    callback = React.useCallback(UserProfileActionSheetTsx4, items2);
    const merged = Object.assign(scrollEventsHandlersDefault);
    return obj3;
  }, items5);
  const items6 = [closure_27, sharedValue2];
  let c0;
  [tmp24, tmp25] = items6;
  const tmp3Result14 = tmp3(tmp4[16]);
  class UserProfileActionSheetTsx5 {
    constructor() {
      let transform;
      const obj = _undefined;
      if (_undefined.get() <= 0) {
        const items = [{ translateY: obj.get() }];
        transform = items;
        const obj2 = { translateY: obj.get() };
      } else {
        transform = [];
      }
      return { transform };
    }
  }
  const items7 = [tmp25];
  UserProfileActionSheetTsx5.__closure = items7;
  UserProfileActionSheetTsx5.__workletHash = 4107598224583;
  UserProfileActionSheetTsx5.__initData = tmp24;
  const animatedStyle = tmp3Result14.useAnimatedStyle(UserProfileActionSheetTsx5);
  const tmp27 = navigationReplace(onClose.useState(false), 2);
  first = tmp27[0];
  closure_18 = tmp27[1];
  const tmp29 = navigationReplace(onClose.useState(0), 2);
  first1 = tmp29[0];
  closure_20 = tmp29[1];
  let callback = obj8.useCallback((nativeEvent) => {
    closure_20(Math.floor(nativeEvent.nativeEvent.layout.width));
  }, []);
  const ProfileVisibility = tmp3(tmp4[22]).ProfileVisibility;
  const setting = ProfileVisibility.useSetting();
  const items8 = [stateFromStores];
  const tmp3Result15 = tmp3(tmp4[17]);
  const stateFromStoresObject = tmp3Result15.useStateFromStoresObject(items8, () => stateFromStores.getPendingChanges());
  avatarDecoration = undefined;
  ({ pendingThemeColors, pendingAvatarDecoration, pendingProfileEffect, pendingProfileFrame } = stateFromStoresObject);
  if (collectibleProfileOverrides != null) {
    avatarDecoration = collectibleProfileOverrides.avatarDecoration;
  }
  if (avatarDecoration == null) {
    avatarDecoration = pendingAvatarDecoration;
  }
  profileEffect1 = undefined;
  if (collectibleProfileOverrides != null) {
    profileEffect1 = collectibleProfileOverrides.profileEffect;
  }
  if (profileEffect1 == null) {
    profileEffect1 = pendingProfileEffect;
  }
  profileFrame1 = undefined;
  if (collectibleProfileOverrides != null) {
    profileFrame1 = collectibleProfileOverrides.profileFrame;
  }
  if (profileFrame1 == null) {
    profileFrame1 = pendingProfileFrame;
  }
  const tmp3Result16 = tmp3(tmp4[23]);
  createUserProfileAnalyticsContext = tmp3Result16.useCreateUserProfileAnalyticsContext({ layout: "ACTION_SHEET", sourceSessionId: sessionId, userId, guildId: guild_id, channelId, messageId, roleId, showGuildProfile });
  if (isPreviewingChanges) {
    let skuId2;
    if (undefined !== profileFrame1) {
      let skuId1;
      if (profileFrame1 != null) {
        skuId1 = profileFrame1.skuId;
      }
      skuId = skuId1;
    }
    const tmp3Result17 = tmp3(tmp4[24]);
    const isScreenLandscape = tmp3Result17.useIsScreenLandscape();
    let tmp41;
    const tmp7Result11 = tmp7(tmp4[25]);
    if (!isScreenLandscape) {
      tmp41 = skuId;
    }
    const tmp7Result2Result = tmp7Result11(tmp41);
    closure_25 = tmp7Result2Result;
    let tmp44;
    const tmp7Result12 = tmp7(tmp4[26]);
    if (!isScreenLandscape) {
      tmp44 = skuId;
    }
    const obj5 = { skuId: tmp44, openedAt, context: createUserProfileAnalyticsContext, analyticsLocations };
    tmp7Result12(obj5);
    const tmp3Result18 = tmp3(tmp4[27]);
    const isShopThisLookMobileEnabled = tmp3Result18.useIsShopThisLookMobileEnabled("UserProfileActionSheet");
    let tmp48;
    const tmp7Result13 = tmp7(tmp4[28]);
    if (showGuildProfile) {
      tmp48 = guild_id;
    }
    tmp7Result13(userId, tmp48, isShopThisLookMobileEnabled);
    const items9 = [tmp7Result2Result, sharedValue, top, sharedValue1, first1];
    const memo1 = obj8.useMemo(() => {
      let obj2;
      let tmp10;
      let tmp2 = null;
      if (null != closure_25) {
        const obj = { animatedPosition: sharedValue, safeAreaTop: top, animatedIndex: sharedValue1, children: authStore3(tmp10, obj2) };
        obj2 = { frame: tmp, frameOrder: ProfileFrameLayerOrder.ProfileFrameLayerOrder.BACK, profileThemeType: UserProfileThemeTypes.ACTION_SHEET, containerWidth: first1 };
        tmp10 = ProfileFrameDefault;
        tmp2 = authStore3(ActionSheetAlignedView, obj);
      }
      return tmp2;
    }, items9);
    if (isPreviewingChanges) {
      if (undefined !== profileEffect1) {
        let skuId3;
        if (profileEffect1 != null) {
          skuId3 = profileEffect1.skuId;
        }
        skuId2 = skuId3;
      }
      const tmp52Result = tmp52(skuId2);
      const obj6 = { user: obj4, displayProfile: tmp7ResultResult, pendingThemeColors: tmp56 };
      tmp56 = undefined;
      const tmp7Result14 = tmp7(tmp4[32]);
      if (isPreviewingChanges) {
        tmp56 = pendingThemeColors;
      }
      ({ theme, primaryColor, secondaryColor } = tmp7Result14(obj6));
      tmp7Result14(obj6);
      const tmp59 = tmp7(tmp4[33])(analyticsLocations);
      size = tmp7(tmp4[34])();
      width = size.width;
      const diff = size.height - tmp3(tmp4[35]).NAV_BAR_HEIGHT_MULTILINE - top;
      const items10 = [isPreviewingChanges, tmp7Result2Result, width];
      let tmp78Result = null != tmp7Result2Result;
      const memo2 = obj8.useMemo(() => {
        const tmp = isPreviewingChanges;
        if (tmp) {
          if (null != closure_25) {
            const _Math = Math;
            const bound = Math.min(width, ACTION_SHEET_MAX_WIDTH);
            return scaleProfileFrameDefault(tmp2, bound).overflowTop;
          }
        }
        return 0;
      }, items10);
      if (!tmp78Result) {
        tmp78Result = isPreviewingChanges;
      }
      const tmp63 = tmp7(tmp4[37])();
      const tmp3Result19 = tmp3(tmp4[38]);
      const token = tmp3Result19.useToken(tmp7(tmp4[39]).colors.INTERACTIVE_TEXT_HOVER, theme);
      const obj7 = { userId, user: obj4, channelId, guildId: guild_id, displayProfile: tmp7ResultResult, guildMember: stateFromStores2 };
      const tmp65 = tmp7(tmp4[40])(obj7);
      closure_27 = tmp65;
      const items11 = [obj4, channelId];
      const items12 = [stateFromStores, userId];
      const memo3 = obj8.useMemo(() => {
        let result = null != obj4;
        if (result) {
          const obj = ApplicationPresenceUtils;
          result = obj.shouldDisableUserPresenceInChannel(tmp, channelId);
        }
        return result;
      }, items11);
      const effect = obj8.useEffect(() => {
        if (null == stateFromStores) {
          const obj = UserActionCreators;
          const user = obj.getUser(userId);
        }
      }, items12);
      const items13 = [obj4, guild_id, channelId];
      const effect1 = obj8.useEffect(() => {
        let tmp10;
        let tmp = null == obj4;
        if (!tmp) {
          tmp = obj.isNonUserBot() && !isChangelogUserDefault(obj.id);
          const isNonUserBotResult = obj.isNonUserBot() && !isChangelogUserDefault(obj.id);
        }
        if (!tmp) {
          const id = obj.id;
          const obj2 = { type: "action_sheet", withMutualGuilds: true, withMutualFriends: true, guildId: guild_id, channelId: tmp10 };
          const tmp7 = maybeFetchUserProfileDefault;
          const avatarURL = obj.getAvatarURL(guild_id, 80);
          tmp7(id, avatarURL, obj2);
          tmp10 = channelId;
        }
      }, items13);
      const items14 = [tmp65, tmp7ResultResult, guild_id, first, stateFromStores2];
      const effect2 = obj8.useEffect(() => {
        const tmp = first || null == constants;
        if (!tmp) {
          let tmp6 = null == guild_id;
          if (!tmp6) {
            prop = undefined;
            if (stateFromStores2 != null) {
              prop = stateFromStores2.fullProfileLoadedTimestamp;
            }
            tmp6 = null != prop;
          }
          if (tmp6) {
            const obj = AnalyticsUtilsDefault;
            obj.track(guild_id.OPEN_POPOUT, closure_27);
            closure_18(true);
          }
        }
      }, items14);
      let skuId4;
      const useEffect = obj8.useEffect;
      if (avatarDecoration != null) {
        skuId4 = avatarDecoration.skuId;
      }
      const items15 = [skuId4, , , ];
      let skuId5;
      if (profileEffect1 != null) {
        skuId5 = profileEffect1.skuId;
      }
      items15[1] = skuId5;
      let skuId6;
      if (profileFrame1 != null) {
        skuId6 = profileFrame1.skuId;
      }
      items15[2] = skuId6;
      items15[3] = prop;
      const effect3 = useEffect(() => {
        let skuId;
        const atResult = prop.at(-1);
        const tmp = prop;
        if (atResult === AnalyticsLocationDefault.COLLECTIBLES_SHOP_PROFILE_PREVIEW) {
          const obj = { type: "Collectibles Shop Details Modal Expanded", location_stack: tmp, sku_id: skuId };
          skuId = undefined;
          const track = tmp3(1259).track;
          const OPEN_MODAL = guild_id.OPEN_MODAL;
          AnalyticsUtilsDefault;
          if (avatarDecoration != null) {
            skuId = avatarDecoration.skuId;
          }
          if (skuId == null) {
            let skuId1;
            if (profileEffect1 != null) {
              skuId1 = profileEffect1.skuId;
            }
            skuId = skuId1;
          }
          if (skuId == null) {
            let skuId2;
            if (profileFrame1 != null) {
              skuId2 = profileFrame1.skuId;
            }
            skuId = skuId2;
          }
          track(OPEN_MODAL, obj);
        }
      }, items15);
      const items16 = [onClose];
      const effect4 = obj8.useEffect(() => () => {
        if (onClose != null) {
          tmp();
        }
      }, items16);
      const effect5 = obj8.useEffect(() => {
        let isChatLockedOpen;
        let rootNavigationRef;
        function handleNavigationChange() {
          const currentRoute = rootNavigationRef.getCurrentRoute();
          const obj = rootNavigationRef;
          const obj2 = userId(localUser[47]);
          isChatLockedOpen = obj2.getChatLayout().isChatLockedOpen;
          state = obj.getState();
          const tmp4 = !isChatLockedOpen && isChatLockedOpen && channelId(tmp2[48])(state, state);
          if (!tmp4) {
            if (key !== key) {
              const obj3 = channelId(localUser[49]);
              obj3.hideAllActionSheets();
            }
          }
        }
        const tmp2 = isChatLockedOpen;
        let obj = rootNavigationRef(isChatLockedOpen[46]);
        const tmp = rootNavigationRef;
        rootNavigationRef = obj.getRootNavigationRef();
        if (null != rootNavigationRef) {
          if (rootNavigationRef.isReady()) {
            let currentRoute = rootNavigationRef.getCurrentRoute();
            let key;
            if (currentRoute != null) {
              key = currentRoute.key;
            }
            const tmpResult = tmp(tmp2[47]);
            isChatLockedOpen = tmpResult.getChatLayout().isChatLockedOpen;
            let state = rootNavigationRef.getState();
            rootNavigationRef.addListener("state", handleNavigationChange);
            return () => rootNavigationRef.removeListener("state", handleNavigationChange);
          }
        }
      }, []);
      const tmp3Result20 = tmp3(tmp4[50]);
      navigation = tmp3Result20.useNavigation();
      if (null == obj4) {
        const obj9 = { value: analyticsLocations, children: sharedValue2(UserProfileAnalyticsProvider2, obj10) };
        const AnalyticsLocationProvider2 = tmp3(tmp4[19]).AnalyticsLocationProvider;
        obj10 = { value: createUserProfileAnalyticsContext, openedAt, fetchStartedAt, fetchEndedAt, isLoaded, children: sharedValue2(BottomSheet2, obj11) };
        fetchStartedAt = undefined;
        UserProfileAnalyticsProvider2 = tmp3(tmp4[23]).UserProfileAnalyticsProvider;
        if (tmp7ResultResult != null) {
          fetchStartedAt = tmp7ResultResult.fetchStartedAt;
        }
        fetchEndedAt = undefined;
        if (tmp7ResultResult != null) {
          fetchEndedAt = tmp7ResultResult.fetchEndedAt;
        }
        isLoaded = undefined;
        if (tmp7ResultResult != null) {
          isLoaded = tmp7ResultResult.isLoaded;
        }
        obj11 = { children: sharedValue2(EmptyState, obj12) };
        BottomSheet2 = tmp3(tmp4[52]).BottomSheet;
        obj12 = { style: { marginTop: 42 }, Illustration: tmp3(tmp4[54]).NoResults, body: intl2.string(tmp3(tmp4[55]).t.eAn6z2) };
        EmptyState = tmp3(tmp4[53]).EmptyState;
        intl2 = tmp3(tmp4[55]).intl;
        return sharedValue2(AnalyticsLocationProvider2, obj9);
      } else {
        let tmp77Result8 = obj4.bot && !obj4.isNonUserBot();
        const obj13 = { theme, primaryColor, secondaryColor, children: sharedValue2(AnalyticsLocationProvider, obj14) };
        const ThemeContextProvider = tmp3(tmp4[56]).ThemeContextProvider;
        obj14 = { value: analyticsLocations, children: first(UserProfileAnalyticsProvider, obj15) };
        AnalyticsLocationProvider = tmp3(tmp4[19]).AnalyticsLocationProvider;
        obj15 = { value: createUserProfileAnalyticsContext, openedAt, fetchStartedAt: fetchStartedAt1, fetchEndedAt: fetchEndedAt1, isLoaded: isLoaded1, children: items21 };
        fetchStartedAt1 = undefined;
        UserProfileAnalyticsProvider = tmp3(tmp4[23]).UserProfileAnalyticsProvider;
        if (tmp7ResultResult != null) {
          fetchStartedAt1 = tmp7ResultResult.fetchStartedAt;
        }
        fetchEndedAt1 = undefined;
        if (tmp7ResultResult != null) {
          fetchEndedAt1 = tmp7ResultResult.fetchEndedAt;
        }
        isLoaded1 = undefined;
        if (tmp7ResultResult != null) {
          isLoaded1 = tmp7ResultResult.isLoaded;
        }
        let tmp77Result = tmp78Result;
        const obj16 = { ref: bottomSheetRef, handleDisabled: true, scrollable: true, startExpanded: true, maxHeight: diff - memo2, contentStyles: tmp2.noPadding, backdropChildren: memo1, animatedIndex: sharedValue1, children: items17 };
        const BottomSheet = tmp3(tmp4[52]).BottomSheet;
        if (tmp78Result) {
          const obj17 = { animatedPosition: sharedValue };
          tmp77Result = tmp77(profileFrame1, obj17);
        }
        items17 = [tmp77Result, , , ];
        const obj18 = { gradientHeight: diff, bannerHeight: tmp59 };
        items17[1] = sharedValue2(tmp7(tmp4[57]), obj18);
        let str2;
        const obj19 = { scrollsToTop: false, style: tmp2.container, contentContainerStyle: obj20, scrollEventsHandlersHook: memo, ref, children: items20 };
        const BottomSheetScrollView = tmp3(tmp4[15]).BottomSheetScrollView;
        if (isPreviewingChanges) {
          str2 = "none";
        }
        obj20 = { pointerEvents: str2, flexGrow: num };
        num = undefined;
        if (tmp77Result8) {
          num = 1;
        }
        const obj23 = {
          user: obj4,
          channel: stateFromStores1,
          guildId: tmp85,
          displayProfile: tmp7ResultResult,
          disableCalls,
          disableMessage,
          navigationReplace,
          isVoiceContext,
          location: _location,
          disableStatus: memo3,
          scrollViewRef: ref,
          isPreviewingChanges,
          avatarDecorationOverride: avatarDecoration1,
          navigateToShop() {
                  const obj = openUserSettings;
                  const obj2 = { screen: constants.COLLECTIBLES_SHOP, onClose: handleUserSettingsClose };
                  return obj.openUserSettings(obj2);
                },
          navigateToPremium() {
                  const obj = openUserSettings;
                  const obj2 = { screen: constants.PREMIUM, onClose: handleUserSettingsClose };
                  return obj.openUserSettings(obj2);
                },
          showUserProfileActionSheet: function showUserProfileActionSheetWithParams() {
                  const obj = { navigationReplace, sourceAnalyticsLocations: analyticsLocations, localUser };
                  const tmp = showUserProfileActionSheetDefault;
                  const merged = Object.assign(createUserProfileAnalyticsContext);
                  tmp(obj);
                },
          initialSection,
          scrollPosition: sharedValue2
        };
        tmp85 = undefined;
        const obj21 = { style: tmp2.profileContainer, onLayout: callback, children: items18 };
        const obj22 = { value: ref, children: tmp77Result6 };
        const Provider = tmp7(tmp4[58]).Provider;
        if (showGuildProfile) {
          tmp85 = guild_id;
        }
        avatarDecoration1 = undefined;
        if (collectibleProfileOverrides != null) {
          avatarDecoration1 = collectibleProfileOverrides.avatarDecoration;
        }
        if (obj4.isNonUserBot()) {
          const obj24 = {};
          const tmp7Result15 = tmp7(tmp4[60]);
          let merged = Object.assign(obj23);
          tmp77Result6 = tmp77(tmp7Result15, obj24);
        } else if (obj4.bot) {
          const obj25 = {};
          const tmp7Result16 = tmp7(tmp4[61]);
          const merged1 = Object.assign(obj23);
          tmp77Result6 = tmp77(tmp7Result16, obj25);
        } else {
          const obj26 = {};
          const tmp7Result17 = tmp7(tmp4[62]);
          const merged2 = Object.assign(obj23);
          tmp77Result6 = tmp77(tmp7Result17, obj26);
        }
        items18 = [sharedValue2(Provider, obj22), ];
        let tmp77Result7 = null != tmp52Result;
        if (tmp77Result7) {
          const obj27 = { style: items19, pointerEvents: "none", children: sharedValue2(tmp7(tmp4[63]), obj29) };
          items19 = [tmp2.profileEffect, , ];
          const obj28 = { height: diff };
          items19[1] = obj28;
          items19[2] = animatedStyle;
          const View = tmp7(tmp4[16]).View;
          obj29 = { skuId: tmp52Result.skuId, bannerAdjustment: 0 };
          tmp77Result7 = tmp77(View, obj27);
        }
        items18[1] = tmp77Result7;
        const obj30 = { children: first(prop, obj21) };
        items20 = [sharedValue2(prop, obj30), ];
        if (tmp77Result8) {
          const obj31 = { user: obj4, guildId: guild_id };
          const tmp101 = closure_20;
          if (guild_id == null) {
            guild_id = null;
          }
          tmp77Result8 = tmp77(tmp101, obj31);
        }
        items20[1] = tmp77Result8;
        items17[2] = first(BottomSheetScrollView, obj19);
        let tmp77Result9 = !tmp78Result;
        if (tmp77Result9) {
          const obj32 = { variant: "floating", tabStyle: obj33, onPress: bottomSheetClose };
          obj33 = { backgroundColor: token };
          tmp77Result9 = tmp77(tmp3(tmp4[64]).ActionSheetHeaderBar, obj32);
        }
        items17[3] = tmp77Result9;
        items21 = [first(BottomSheet, obj16), , ];
        if (tmp78Result) {
          let tmp77Result10 = null != tmp7Result2Result;
          const obj34 = { animatedPosition: sharedValue, safeAreaTop: top, animatedIndex: sharedValue1, children: items22 };
          const tmp103 = closure_25;
          if (tmp77Result10) {
            const obj35 = { frame: tmp7Result2Result, profileThemeType: obj4.ACTION_SHEET, frameOrder: tmp3(tmp4[30]).ProfileFrameLayerOrder.FRONT, containerWidth: first1 };
            const tmp7Result18 = tmp7(tmp4[29]);
            tmp77Result10 = tmp77(tmp7Result18, obj35);
          }
          items22 = [tmp77Result10, ];
          const obj36 = { variant: "floating", tabStyle: obj37, onPress: bottomSheetClose };
          obj37 = { backgroundColor: token };
          items22[1] = sharedValue2(tmp3(tmp4[64]).ActionSheetHeaderBar, obj36);
          tmp78Result = tmp78(tmp103, obj34);
        }
        items21[1] = tmp78Result;
        if (isPreviewingChanges) {
          let mNZcD8;
          const obj38 = { theme: tmp63, primaryColor: null, secondaryColor: null, children: sharedValue2(ActionSheetBackdropToast, obj39) };
          const ThemeContextProvider2 = tmp3(tmp4[56]).ThemeContextProvider;
          ActionSheetBackdropToast = tmp3(tmp4[65]).ActionSheetBackdropToast;
          const intl = tmp3(tmp4[55]).intl;
          const string = intl.string;
          if (setting === tmp3(tmp4[66]).ProfileVisibility.FRIENDS_ONLY) {
            mNZcD8 = tmp3(tmp4[55]).t.mNZcD8;
          } else {
            mNZcD8 = tmp3(tmp4[55]).t["wSnI/0"];
          }
          obj39 = { text: string(mNZcD8), isExpanded: true };
          isPreviewingChanges = tmp77(ThemeContextProvider2, obj38);
        }
        items21[2] = isPreviewingChanges;
        return sharedValue2(ThemeContextProvider, obj13);
      }
    }
    if (tmp7ResultResult != null) {
      const profileEffect = tmp7ResultResult.profileEffect;
      if (profileEffect != null) {
        skuId2 = profileEffect.skuId;
      }
    }
  }
  if (tmp7ResultResult != null) {
    const profileFrame = tmp7ResultResult.profileFrame;
    if (profileFrame != null) {
      skuId = profileFrame.skuId;
    }
  }
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileActionSheet.tsx");

export default memoResult;
