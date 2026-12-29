// Module ID: 6186
// Function ID: 6187
// Name: handleSupportedURL
// Dependencies: [109, 5, 5979, 6037, 5980, 6187, 10561, 502, 1071, 5256, 5984, 6748, 12925, 8520, 6152, 15737, 8661, 3, 14196, 5974, 5544, 15738, 5978, 8444, 14488, 14464, 9715, 12833, 2027, 12359, 1259, 12361, 7904, 12632, 10754, 10627, 10628, 6795, 7862, 13154, 15744, 14229, 8075, 2128, 12965, 12964, 15746, 15748, 1634, 6755, 15757, 6114, 15759, 5262, 9207, 9355, 9480, 9809, 12598, 14976, 5543, 6044, 1100, 572, 7858, 15762, 15763, 15764, 1384, 9448, 15850, 15865, 1383, 5834, 15874, 10927, 13144, 15891, 6157, 15892, 8524, 9550, 15983, 9938, 6277, 9929, 12212, 6278, 10678, 15984, 6259, 10111, 15985, 9610, 9605, 11269, 5791, 15583, 15581, 6146, 2]
// Exports: default

// Module 6186 (handleSupportedURL)
import LoggerDefault from "Logger" /* 3 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2027 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5791 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import PostConnectionCallbackStore from "PostConnectionCallbackStore" /* 5979 */;
import Constants2 from "Constants" /* 5984 */;
import PaymentConstants from "PaymentConstants" /* 6152 */;
import PremiumPlanPurchasedStore from "PremiumPlanPurchasedStore" /* 6187 */;
import BoostingActionCreators from "BoostingActionCreators" /* 6259 */;
import QuestContent from "QuestContent" /* 6277 */;
import AdPlacement from "AdPlacement" /* 6278 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6748 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import openUserSettings from "openUserSettings" /* 8444 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8520 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8524 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9448 */;
import SecureFramesPlatformUtilsDefault from "SecureFramesPlatformUtils" /* 9550 */;
import GameProfileActionCreators from "GameProfileActionCreators" /* 9605 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9610 */;
import DisplayedInviteActionCreators from "DisplayedInviteActionCreators" /* 9715 */;
import QuestUtils from "QuestUtils" /* 9929 */;
import AnalyticsActions from "AnalyticsActions" /* 9938 */;
import closeVoicePanelsDefault from "closeVoicePanels" /* 10111 */;
import instant_invite_InstantInviteUtils from "instant_invite/InstantInviteUtils" /* 10927 */;
import BountyActionCreators from "BountyActionCreators" /* 12212 */;
import guild_templates_GuildTemplateActionCreatorsDefault from "guild_templates/GuildTemplateActionCreators" /* 12833 */;
import Constants3 from "Constants" /* 12925 */;
import ApplicationUtils from "ApplicationUtils" /* 12964 */;
import openConjureProjectLinkSheetDefault from "openConjureProjectLinkSheet" /* 15583 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15737 */;
import MidjourneyOnboardingUtils from "MidjourneyOnboardingUtils" /* 15744 */;
import GuildSettingsPickerActionCreators from "GuildSettingsPickerActionCreators" /* 15865 */;
import AgeKeyReturnHandler from "AgeKeyReturnHandler" /* 15983 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 6037 */;
import NewUserStore from "NewUserStore" /* 5980 */;
import PremiumNitroNavigationStore from "PremiumNitroNavigationStore" /* 10561 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c10, c4, c9;

let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let map1;
let tmp;
let tmp3;
const authorizeCallbackDefault = tmp(12965);
const FamilyCenterNativeUtils = tmp3(13154);
const CreateGuildModalActionCreatorsDefault = tmp(14229);
let closure_4 = ["code", "state"];
PostConnectionCallbackStore.addPostConnectionCallback;
let closure_10 = PremiumPlanPurchasedStore.handleMobileWebCheckoutStatus;
({ AnalyticEvents: map1, LinkingTypes: closure_14, Routes: closure_15, UserSettingsSections: closure_16, PlatformTypes: closure_17, ME: closure_18 } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const StreamTypes = Constants2.StreamTypes;
const NativePermissionTypes = NativePermissionConstants.NativePermissionTypes;
let closure_22 = Constants3.OAUTH2_AUTHORIZE_MODAL_KEY;
let closure_23 = FamilyCenterConstants.FAMILY_CENTER_LINK_REQUEST_REGEX;
let closure_24 = PaymentConstants.MobileWebRedirectCheckoutDeepLinkActions;
const SHARE_SCREEN_MODAL_KEY = ShareScreenConstants.SHARE_SCREEN_MODAL_KEY;
const MobileUserSettings = SettingsConstants.MobileUserSettings;
tmp3 = new LoggerDefault("SteamContactSync");
let closure_27 = tmp3;
let result = size.fileFinishedImporting("modules/links/native/handleSupportedURL.tsx");

export default function handleSupportedURL(payload) {
  let channelId;
  let channelId2;
  let conversationId;
  let diceCount;
  let diceSides;
  let fingerprint;
  let flag;
  let guildId2;
  let isAppStartupNavigation;
  let messageId;
  let navigationReplace;
  let nonce;
  let obj16;
  let obj30;
  let obj42;
  let obj48;
  let regex;
  let safe;
  let skipMessageFetch;
  let summaryId;
  let userProfileNavigationReplace;
  let waitForConnection;
  function handleSteamCallback() {
    return closure_0(...arguments);
  }
  payload = payload.payload;
  ({ safe, navigationReplace, waitForConnection, skipMessageFetch, isAppStartupNavigation, userProfileNavigationReplace } = payload);
  let rootNavigationRef1;
  let rootNavigationRef2;
  let inviteCode;
  let username;
  let deeplinkAttemptId;
  let guildTemplateCode;
  let pathname;
  let remoteAuthFingerprint;
  let handleConnectionCallback;
  let state;
  let deepLinkAction;
  let gameId;
  let rootNavigationRef3;
  let applicationId;
  let ticket;
  const type = payload.type;
  let tmp = applicationId;
  if (applicationId.CONTACT_SYNC === type) {
    const obj54 = payload(inviteCode[18]);
    let result = obj54.openContactSyncModalDeeplink();
    flag = true;
  } else if (tmp.COMPOSE_MESSAGE === type) {
    const obj50 = rootNavigationRef1(inviteCode[19]);
    const popAllResult = obj50.popAll();
    const obj51 = payload(inviteCode[20]);
    const rootNavigationRef = obj51.getRootNavigationRef();
    flag = true;
    if (null != rootNavigationRef) {
      let obj6 = { screen: "new-message", params: { sourcePage: "Deeplink" } };
      rootNavigationRef.navigate("friends", obj6);
      flag = true;
    }
  } else if (tmp.ADD_FRIENDS === type) {
    const obj45 = rootNavigationRef1(inviteCode[19]);
    obj45.popAll();
    const obj46 = payload(inviteCode[20]);
    const tmp181 = rootNavigationRef1;
    rootNavigationRef1 = obj46.getRootNavigationRef();
    const tmp182 = inviteCode;
    if (null == rootNavigationRef1) {
      const tmp181Result = tmp181(tmp182[21]);
      let result1 = tmp181Result.openAddFriendModalDeeplink();
      flag = true;
    } else if (rootNavigationRef1.isReady()) {
      let obj15 = { screen: "add-friends", params: { sourcePage: "Deeplink" } };
      rootNavigationRef1.navigate("friends", obj15);
      flag = true;
    } else {
      pathname(() => rootNavigationRef1.navigate("friends", { screen: "add-friends", params: { sourcePage: "Deeplink" } }));
      flag = true;
    }
  } else if (tmp.FRIENDS === type) {
    const obj40 = rootNavigationRef1(inviteCode[19]);
    obj40.popAll();
    const obj41 = payload(inviteCode[20]);
    rootNavigationRef2 = obj41.getRootNavigationRef();
    const tmp173 = inviteCode;
    const tmp175 = payload;
    if (null != rootNavigationRef2) {
      if (rootNavigationRef2.isReady()) {
        rootNavigationRef2.navigate("friends");
      } else {
        pathname(() => {
          rootNavigationRef2.navigate("friends");
        });
      }
    }
    flag = true;
    if (null != payload.userId) {
      let obj20 = { userId: payload.userId, navigationReplace: userProfileNavigationReplace };
      const tmp175Result = tmp175(tmp173[22]);
      const result2 = tmp175Result.showUserProfileActionSheetPostConnection(obj20);
      flag = true;
    }
  } else if (tmp.EDIT_PROFILE === type) {
    pathname(() => {
      const obj = rootNavigationRef1(inviteCode[19]);
      obj.popAll();
      const obj2 = payload(inviteCode[23]);
      const obj3 = { screen: constants2.PROFILE_CUSTOMIZATION };
      obj2.openUserSettings(obj3);
    });
    flag = true;
  } else if (tmp.BADGE_DIRECTORY === type) {
    pathname(() => {
      const obj = rootNavigationRef1(inviteCode[19]);
      obj.popAll();
      const obj2 = payload(inviteCode[24]);
      const result = obj2.trackOwnBadgeDirectoryOpened("link");
      const obj3 = payload(inviteCode[25]);
      const result1 = obj3.openBadgeDirectoryScreen();
    });
    flag = true;
  } else if (tmp.INVITE === type) {
    inviteCode = payload.inviteCode;
    username = payload.username;
    deeplinkAttemptId = payload.deeplinkAttemptId;
    if (!gameId.isAuthenticated()) {
      if (null != inviteCode) {
        let obj23 = { deeplinkAttemptId, location: "Deep Link" };
        const obj38 = payload(inviteCode[26]);
        obj38.showInvite(inviteCode, username, obj23);
        flag = true;
      }
    }
    pathname(() => {
      const obj = guild_templates_GuildTemplateActionCreatorsDefault;
      obj.hideModal();
      if (null != inviteCode) {
        const obj2 = KeyboardManagerUtils;
        const result = obj2.dismissGlobalKeyboard();
        const obj4 = { deeplinkAttemptId, location: "Deep Link" };
        const obj3 = DisplayedInviteActionCreators;
        obj3.showInvite(tmp3, username, obj4);
      }
    });
    flag = true;
  } else if (tmp.GUILD_TEMPLATE === type) {
    guildTemplateCode = payload.guildTemplateCode;
    pathname(() => {
      const obj = DisplayedInviteActionCreators;
      obj.clearDisplayedInvite();
      if (null != guildTemplateCode) {
        const tmpResult = KeyboardManagerUtils;
        const result = tmpResult.dismissGlobalKeyboard();
        const obj3 = guild_templates_GuildTemplateActionCreatorsDefault;
        obj3.showModal(tmp4);
      }
    });
    flag = true;
  } else if (tmp.GIFT_CODE === type) {
    let giftCode = payload.giftCode;
    let flag5 = null != giftCode;
    if (flag5) {
      const obj37 = payload(inviteCode[29]);
      const giftCode1 = obj37.resolveGiftCode(giftCode, { withGiftSubscriptionAgreement: true });
      let nextPromise = giftCode1.then((giftCode) => {
        giftCode = giftCode.giftCode;
        const obj = rootNavigationRef1(inviteCode[30]);
        obj.track(rootNavigationRef3.OPEN_MODAL, { type: "gift_accept", location: null });
        const obj2 = payload(inviteCode[31]);
        const result = obj2.openGiftCodeRedeemModal(giftCode.code);
      });
      nextPromise.catch(() => {

      });
      flag5 = true;
    }
    flag = flag5;
  } else if (tmp.ROLL_DICE === type) {
    ({ guildId: guildId2, channelId: channelId2 } = payload);
    let flag4 = null != guildId2;
    ({ diceCount, diceSides } = payload);
    if (flag4) {
      flag4 = null != channelId2;
    }
    if (flag4) {
      const obj34 = payload(inviteCode[32]);
      obj34.startDiceRoll(channelId2, diceCount, diceSides);
      let obj25 = { guildId: guildId2, channelId: channelId2, messageId: "t", navigationSettings: obj30 };
      obj30 = { safe, navigationReplace, waitForConnection, skipMessageFetch, isAppStartupNavigation };
      rootNavigationRef1(inviteCode[33])(obj25);
      flag4 = true;
    }
    flag = flag4;
  } else if (tmp.SOCIAL_LAYER_STOREFRONT === type) {
    let tmp146 = pathname;
    let tmp147 = guildTemplateCode;
    pathname(guildTemplateCode(function*(arg0, value) {
      let c3;
      let closure_0;
      let closure_1;
      let items;
      let skuId;
      if (inviteCode === 2) {
        inviteCode = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
          let tmp;
          let openSocialLayerStorefrontUnsupportedOnMobileAlert;
          inviteCode = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              inviteCode = 3;
              throw value;
            } else if (arg0 === 2) {
              inviteCode = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              tmp = undefined;
              rootNavigationRef2 = undefined;
              const obj7 = tmp(inviteCode[19]);
              obj7.popAll();
              const tmp40 = tmp2(inviteCode[34]);
              openSocialLayerStorefrontUnsupportedOnMobileAlert = tmp40.openSocialLayerStorefrontUnsupportedOnMobileAlert;
              tmp = tmp40.openSocialLayerStorefrontProductDetailsModal;
              if (null != payload.skuId) {
                const fetchSocialLayerStorefrontSku = tmp38(inviteCode[35]).fetchSocialLayerStorefrontSku;
                const _default = tmp2(inviteCode[36]).default;
                rootNavigationRef2 = tmp38(inviteCode[37]).default;
                ({ guildId, skuId } = payload);
                c2 = 1;
                inviteCode = 1;
                const obj4 = { value: fetchSocialLayerStorefrontSku(guildId, skuId, _default()), done: false };
                return obj4;
              } else {
                const result = openSocialLayerStorefrontUnsupportedOnMobileAlert();
              }
            }
          } else if (arg0 === 1) {
            inviteCode = 3;
            throw value;
          } else if (arg0 === 2) {
            inviteCode = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            if (null != rootNavigationRef2.get(closure_129_0.skuId)) {
              if (!rootNavigationRef2.didFetchingSkuFail(closure_129_0.skuId)) {
                const obj = { skuId: closure_129_0.skuId, analyticsLocations: items };
                items = [tmp(inviteCode[38]).URI_SCHEME];
                tmp(obj);
              }
            }
            openSocialLayerStorefrontUnsupportedOnMobileAlert();
            inviteCode = 3;
            const obj6 = { value: undefined, done: true };
            return obj6;
          }
          inviteCode = 3;
          return { value: "JSON", done: null };
        } catch (tmp26) {
          inviteCode = 3;
          throw tmp26;
        }
      }
    }));
    flag = true;
  } else {
    if (tmp.CHANNEL !== type) {
      if (tmp.MESSAGE !== type) {
        if (tmp.SESSION_MANAGEMENT === type) {
          pathname(() => {
            const obj = rootNavigationRef1(inviteCode[19]);
            obj.popAll();
            const obj2 = payload(inviteCode[23]);
            const obj3 = { screen: constants2.SESSIONS };
            obj2.openUserSettings(obj3);
          });
          flag = true;
        } else if (tmp.FAMILY_CENTER === type) {
          const tmp135 = null;
          let obj31 = payload;
          if (payload == null) {
            obj31 = {};
          }
          pathname = obj31.pathname;
          let tmp136 = null;
          if (undefined !== pathname) {
            tmp136 = pathname;
          }
          pathname = tmp136;
          pathname(() => {
            const obj = ModalActionCreatorsDefault;
            obj.popAll();
            const obj2 = openUserSettings;
            const obj3 = { screen: constants.FAMILY_CENTER };
            obj2.openUserSettings(obj3);
            let isMatch = null != pathname;
            if (isMatch) {
              isMatch = regex.test(tmp5);
            }
            if (isMatch) {
              const tmp3Result = FamilyCenterNativeUtils;
              const result = tmp3Result.handleFamilyCenterQRCodeScan(tmp5, "NativeCameraScan");
            }
          });
          flag = true;
        } else if (tmp.OAUTH2_AUTHORIZE === type) {
          let tmp133 = pathname;
          const tmp134 = pathname(() => {
            let type;
            const tmp = importDefault;
            let obj = ModalActionCreatorsDefault;
            obj.popAll();
            let obj2 = MidjourneyOnboardingUtils;
            if (obj2.isMidjourneyOnboardingFlow()) {
              const tmpResult = CreateGuildModalActionCreatorsDefault;
              tmpResult.openCreateGuildModal(function openOAuth2Modal(guildId) {
                if (type.type === applicationId.OAUTH2_AUTHORIZE) {
                  let obj = rootNavigationRef1(inviteCode[19]);
                  obj.popAll();
                  const pushLazy = rootNavigationRef1(inviteCode[19]).pushLazy;
                  const obj2 = {
                    guildId,
                    callback: rootNavigationRef1(inviteCode[44]),
                    dismissOAuthModal() {
                        const obj = closure_1_1(closure_1_3[19]);
                        obj.popWithKey(closure_1_22);
                      }
                  };
                  rootNavigationRef1(inviteCode[19]);
                  const tmp8 = payload(inviteCode[43])(inviteCode[42], inviteCode.paths);
                  const merged = Object.assign(tmp.props);
                  pushLazy(tmp8, obj2, closure_2_22);
                }
              });
            } else {
              const obj3 = { callback: authorizeCallbackDefault };
              const openOAuth2Modal = tmp4(12964).openOAuth2Modal;
              ApplicationUtils;
              let merged = Object.assign(payload.props);
              openOAuth2Modal(obj3);
            }
          });
          flag = true;
        } else if (tmp.ONE_TIME_LOGIN === type) {
          let obj28 = rootNavigationRef1(inviteCode[19]);
          obj28.popAll();
          let obj29 = rootNavigationRef1(inviteCode[19]);
          const tmp131 = payload;
          const obj32 = { token: payload.token };
          obj29.pushLazy(payload(inviteCode[43])(inviteCode[46], inviteCode.paths), obj32, "ONE_TIME_LOGIN_MODAL");
          flag = true;
        } else if (tmp.REMOTE_AUTH === type) {
          remoteAuthFingerprint = payload.remoteAuthFingerprint;
          pathname(null != remoteAuthFingerprint ? (() => {
            const obj = ModalActionCreatorsDefault;
            const obj2 = { remoteAuthFingerprint };
            obj.pushLazy(asyncRequire(15748, dependencyMap.paths), obj2, "REMOTE_AUTH_MODAL");
          }) : (() => {
            let paths;
            let tmp = inviteCode;
            let obj = payload(inviteCode[48]);
            const tmp3 = obj.isMetaQuest() ? NativePermissionTypes.HEADSET_CAMERA : NativePermissionTypes.CAMERA;
            const obj2 = rootNavigationRef1(tmp[49]);
            const permission = obj2.requestPermission(tmp3);
            const nextPromise = permission.then((result) => {
              const tmp = result;
              if (tmp) {
                const obj = rootNavigationRef1(paths[19]);
                obj.pushLazy(payload(paths[43])(paths[50], paths.paths), { showHelp: true });
              }
            });
            nextPromise.catch(() => {

            });
          }));
          flag = true;
        } else if (tmp.PROMOTIONS === type) {
          let obj27 = rootNavigationRef1(inviteCode[51]);
          obj27.performURLNavigation(payload.url);
          flag = true;
        } else if (tmp.FEATURE_PROMO_URL === type) {
          let obj26 = rootNavigationRef1(inviteCode[51]);
          obj26.openURLExternally(payload.promoUrl);
          flag = true;
        } else if (tmp.USER_PROFILE === type) {
          flag = true;
          if (null != payload.userId) {
            let obj24 = payload(inviteCode[22]);
            const obj33 = { userId: payload.userId, navigationReplace: userProfileNavigationReplace };
            const result3 = obj24.showUserProfileActionSheetPostConnection(obj33);
            flag = true;
          }
        } else if (tmp.BUILD_OVERRIDE === type) {
          let tmp111 = rootNavigationRef1;
          const overrideUrl = payload.overrideUrl;
          let obj21 = rootNavigationRef1(inviteCode[19]);
          obj21.popAll();
          let obj22 = rootNavigationRef1(inviteCode[19]);
          const obj35 = { overrideUrl };
          obj22.pushLazy(payload(inviteCode[43])(inviteCode[52], inviteCode.paths), obj35);
          flag = true;
        } else if (tmp.GUILD_EVENT_DETAILS === type) {
          pathname(guildTemplateCode(function*(arg0, value) {
            let c0;
            let c1;
            let closure_1;
            let guildScheduledEvent;
            let paths;
            if (c4 === 2) {
              c4 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp4 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj4 = { value, done: true };
                return obj4;
              } else {
                return { value: "JSON", done: null };
              }
            } else {
              try {
                let event;
                c4 = 2;
                if (0 === inviteCode) {
                  if (arg0 === 1) {
                    c4 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c4 = 3;
                    const obj6 = { value, done: true };
                    return obj6;
                  } else {
                    c0 = undefined;
                    c1 = undefined;
                    event = undefined;
                    const obj11 = tmp2(inviteCode[19]);
                    obj11.popAll();
                    ({ guildId: c0, guildEventId: c1 } = payload);
                    inviteCode = 1;
                    c4 = 1;
                    const obj7 = { value: guildScheduledEvent(inviteCode[43])(inviteCode[53], inviteCode.paths), done: false };
                    return obj7;
                  }
                } else {
                  if (1 === tmp5) {
                    if (arg0 === 1) {
                      c4 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c4 = 3;
                      const obj8 = { value, done: true };
                      return obj8;
                    } else {
                      const _default = value.default;
                      if (null != _default.getGuild(c0)) {
                        const obj2 = guildScheduledEvent(inviteCode[54]);
                        obj2.transitionToGuild(c0);
                      }
                      guildScheduledEvent = guildScheduledEvent.getGuildScheduledEvent(c1);
                      if (guildScheduledEvent == null) {
                        const obj5 = tmp2(inviteCode[55]);
                        const guildEvent = obj5.fetchGuildEvent(c0, c1, { priority: "foreground" });
                        inviteCode = 2;
                        c4 = 1;
                        const obj9 = { value: guildEvent.catch(() => null), done: false };
                        return obj9;
                      }
                    }
                  } else if (arg0 === 1) {
                    c4 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c4 = 3;
                    const obj = { value, done: true };
                    return obj;
                  } else {
                    guildScheduledEvent = value;
                  }
                  event = guildScheduledEvent;
                  if (null != event) {
                    const obj10 = { eventId: event.id, event };
                    const obj3 = guildScheduledEvent(inviteCode[56]);
                    const result = obj3.openGuildEventDetails(obj10);
                  }
                  c4 = 3;
                  return { value: "JSON", done: null };
                }
              } catch (tmp34) {
                c4 = 3;
                throw tmp34;
              }
            }
          }));
          flag = true;
        } else if (tmp.MOBILE_WEB_HANDOFF === type) {
          const redirectUrl = payload.redirectUrl;
          ({ nonce, fingerprint } = payload);
          let obj19 = rootNavigationRef1(inviteCode[57]);
          const _HermesInternal = HermesInternal;
          const obj36 = { nonce, fingerprint, skipLoginRedirect: true };
          const result4 = obj19.redirectWithHandoffToken("" + redirectUrl.pathname + redirectUrl.search, obj36);
          flag = true;
        } else if (tmp.VOICE_CHANNEL === type) {
          pathname(guildTemplateCode(function*(arg0, value) {
            let closure_0;
            let v1;
            if (c2 === 2) {
              c2 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp2 === 3) {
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
                c2 = 2;
                if (0 === rootNavigationRef1) {
                  if (arg0 === 1) {
                    c2 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c2 = 3;
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    const tmp18 = null != payload.guildId && null != payload.channelId && null != payload.userId;
                    if (tmp18) {
                      const obj5 = rootNavigationRef1(paths[19]);
                      obj5.popAll();
                      rootNavigationRef1 = 1;
                      c2 = 1;
                      const obj6 = { value: tmp3(paths[43])(paths[53], paths.paths), done: false };
                      return obj6;
                    }
                  }
                } else if (arg0 === 1) {
                  c2 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 3;
                  const obj7 = { value, done: true };
                  return obj7;
                } else {
                  const _default = value.default;
                  if (null != _default.getGuild(closure_128_0.guildId)) {
                    const obj = tmp3(paths[54]);
                    obj.transitionToGuild(closure_128_0.guildId);
                  }
                  const obj8 = { streamType: constants.GUILD, ownerId: closure_128_0.userId, guildId: closure_128_0.guildId, channelId: closure_128_0.channelId };
                  rootNavigationRef1(paths[58])(obj8);
                }
                const tmp22 = "transfer_cancelled" === closure_128_0.action && "xbox" === closure_128_0.via;
                if (tmp22) {
                  const obj4 = tmp3(paths[59]);
                  obj4.disconnectRemote();
                }
                c2 = 3;
                return { value: "JSON", done: null };
              } catch (tmp36) {
                c2 = 3;
                throw tmp36;
              }
            }
          }));
          flag = true;
        } else if (tmp.ICYMI === type) {
          pathname(() => {
            const obj = payload(inviteCode[60]);
            obj.navigateToRootTab({ screen: "icymi" });
          });
          flag = true;
        } else if (tmp.GUILD_HOME === type) {
          flag = true;
          if (null != payload.guildId) {
            let tmp91;
            if (null != payload.highlightChannelId) {
              if (null != payload.highlightMessageId) {
                const obj39 = { search: obj16.stringify(obj42) };
                obj16 = payload(inviteCode[61]);
                obj42 = { highlight_channel_id: null, highlight_message_id: null };
                ({ highlightChannelId: obj17.highlight_channel_id, highlightMessageId: obj17.highlight_message_id } = payload);
                tmp91 = obj39;
              }
            }
            let obj18 = payload(inviteCode[62]);
            obj18.transitionTo(ticket.CHANNEL(payload.guildId, StaticChannelRoute.GUILD_HOME), tmp91);
            flag = true;
          }
        } else if (tmp.USER_CONNECTIONS_LINK_CALLBACK === type) {
          pathname(() => {
            let hasItem = null != payload.callbackCode && null != tmp.callbackState && null != tmp.provider;
            if (hasItem) {
              const items = [, , , ];
              ({ XBOX: arr[0], PLAYSTATION: arr[1], PLAYSTATION_STAGING: arr[2], CRUNCHYROLL: arr[3] } = closure_17);
              hasItem = items.includes(tmp.provider);
            }
            if (hasItem) {
              const obj3 = { type: "USER_CONNECTIONS_LINK_CALLBACK", provider: null, callbackCode: null, callbackState: null };
              ({ provider: obj2.provider, callbackCode: obj2.callbackCode, callbackState: obj2.callbackState } = payload);
              const obj = DispatcherDefault;
              obj.dispatch(obj3);
            }
          });
          flag = true;
        } else if (tmp.USER_CONNECTIONS_CALLBACK === type) {
          let closure_0 = guildTemplateCode(function*(arg0, value) {
            let obj10;
            let obj16;
            let obj2;
            let obj21;
            if (c10 === 2) {
              c10 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp3 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj3 = { value, done: true };
                return obj3;
              } else {
                return { value: "JSON", done: null };
              }
            } else {
              let c8;
              try {
                let openid_params;
                let c0;
                let c1;
                let c2;
                let code;
                let closure_5;
                let obj6;
                let closure_8;
                let body;
                let closure_11;
                let id;
                c10 = 2;
                switch (c9) {
                  case 0:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj4 = { value, done: true };
                      return obj4;
                    } else {
                      let closure_7 = tmp;
                      openid_params = tmp4;
                      c0 = undefined;
                      let tmp73 = userId;
                      if (userId === undefined) {
                        tmp73 = null;
                      }
                      c0 = tmp73;
                      c1 = undefined;
                      c2 = undefined;
                      code = undefined;
                      state = undefined;
                      closure_5 = undefined;
                      openid_params = undefined;
                      obj6 = undefined;
                      closure_8 = undefined;
                      body = undefined;
                      closure_10 = undefined;
                      closure_11 = undefined;
                      id = undefined;
                      c9 = 1;
                      c10 = 1;
                      return { value: "formatToPlainString", done: true };
                    }
                    break;
                  }
                  case 1:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj5 = { value, done: true };
                      return obj5;
                    } else {
                      ({ provider: c1, searchParams: c2 } = userId);
                      code = c2.code;
                      state = c2.state;
                      closure_5 = deeplinkAttemptId(c2, username);
                      if (null == state) {
                        c10 = 3;
                        return { value: "JSON", done: null };
                      } else {
                        let closure_3;
                        let closure_1;
                        obj6 = { code, state };
                        let closure_2 = closure_5;
                        const keys = Object.keys();
                        const tmp133 = closure_5;
                        if (keys === undefined) {
                          closure_4 = tmp135;
                          closure_3 = tmp134;
                          closure_2 = tmp131;
                          closure_1 = keys;
                        } else {
                          closure_4 = tmp135;
                          closure_3 = tmp134;
                          closure_2 = tmp133;
                          closure_1 = keys;
                          while (closure_1[closure_3] !== undefined) {
                            closure_5 = tmp36;
                            closure_4 = tmp34;
                            closure_3 = tmp33;
                            closure_2 = tmp32;
                            closure_1 = tmp31;
                            closure_8 = tmp36;
                            if (!closure_8.startsWith("openid.")) {
                              continue;
                            } else {
                              if (null == openid_params) {
                                openid_params = {};
                              }
                              openid_params[closure_8] = c2[closure_8];
                              continue;
                            }
                            continue;
                          }
                          closure_5 = tmp36;
                          closure_4 = tmp34;
                          closure_3 = tmp33;
                          closure_2 = tmp32;
                          closure_1 = tmp31;
                        }
                        if (null != openid_params) {
                          obj6.openid_params = openid_params;
                        }
                        if (null == c0) {
                          const obj18 = rootNavigationRef1(paths[19]);
                          obj18.popAll();
                          const obj7 = { screen: constants.CONNECTIONS };
                          const obj19 = userId(paths[23]);
                          obj19.openUserSettings(obj7);
                          c9 = 2;
                          c10 = 1;
                          const obj8 = { value: obj21.callback(c1, obj6), done: false };
                          obj21 = rootNavigationRef1(paths[64]);
                          return obj8;
                        } else if (c0.userId !== gameId.getId()) {
                          c10 = 3;
                          return { value: "JSON", done: null };
                        } else {
                          obj6.friend_sync = true;
                          c8 = 1;
                          c9 = 5;
                          c10 = 1;
                          const obj11 = { value: obj16.callback(c1, obj6), done: false };
                          obj16 = rootNavigationRef1(paths[64]);
                          return obj11;
                        }
                      }
                    }
                    break;
                  }
                  case 2:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj12 = { value, done: true };
                      return obj12;
                    } else {
                      body = value;
                      const bodyValue = body.body;
                      let redirect;
                      const toURLSafe = rootNavigationRef1(paths[68]).toURLSafe;
                      const tmp111 = rootNavigationRef1(paths[68]);
                      if (bodyValue != null) {
                        redirect = body.redirect;
                      }
                      closure_10 = toURLSafe(redirect);
                      if (null != closure_10) {
                        const obj28 = rootNavigationRef1(paths[51]);
                        obj28.openURL(closure_10.toString());
                      }
                    }
                    break;
                  }
                  case 3:
                  {
                    c8 = 0;
                    const onComplete2 = c0.onComplete;
                    let onComplete2Result;
                    if (onComplete2 != null) {
                      onComplete2Result = onComplete2(false);
                    }
                    c9 = 6;
                    c10 = 1;
                    const obj13 = { value: onComplete2Result, done: false };
                    return obj13;
                  }
                  case 4:
                  {
                    c8 = 0;
                    const onComplete = c0.onComplete;
                    let onCompleteResult;
                    if (onComplete != null) {
                      onCompleteResult = onComplete(true);
                    }
                    c9 = 8;
                    c10 = 1;
                    const obj14 = { value: onCompleteResult, done: false };
                    return obj14;
                  }
                  case 5:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c8 = 0;
                      c10 = 3;
                      const obj15 = { value, done: true };
                      return obj15;
                    } else if (c0.userId !== gameId.getId()) {
                      c8 = 0;
                      c10 = 3;
                      return { value: "JSON", done: null };
                    } else {
                      const obj9 = userId(paths[65]);
                      const result = obj9.setSteamContactSyncConnectionLinked(c0.userId, true);
                      c8 = 2;
                      c9 = 7;
                      c10 = 1;
                      const obj17 = { value: obj10.fetch(), done: false };
                      obj10 = rootNavigationRef1(paths[64]);
                      return obj17;
                    }
                    break;
                  }
                  case 6:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj20 = { value, done: true };
                      return obj20;
                    } else {
                      c10 = 3;
                      const obj22 = { value: undefined, done: true };
                      return obj22;
                    }
                    break;
                  }
                  case 7:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c8 = 0;
                      c10 = 3;
                      const obj23 = { value, done: true };
                      return obj23;
                    } else {
                      c8 = 0;
                    }
                    break;
                  }
                  case 8:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj24 = { value, done: true };
                      return obj24;
                    } else {
                      closure_11 = value;
                      if (true !== closure_11) {
                        const obj27 = userId(paths[65]);
                        if (!obj27.hasAppliedSteamContactSyncSettings(state)) {
                          c8 = 3;
                          c9 = 10;
                          c10 = 1;
                          const obj25 = { value: obj2.saveSteamContactSyncSettings(() => userId.userId === id.getId(), undefined, state), done: false };
                          obj2 = userId(paths[66]);
                          return obj25;
                        }
                      }
                      if (true !== closure_11) {
                        if (null != handleConnectionCallback.getType()) {
                          c9 = 11;
                          c10 = 1;
                          const obj26 = { value: userId(paths[43])(paths[67], paths.paths), done: false };
                          return obj26;
                        }
                      }
                    }
                    break;
                  }
                  case 9:
                  {
                    c8 = 0;
                    logger.info("Steam connection settings could not be saved");
                    break;
                  }
                  case 10:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c8 = 0;
                      c10 = 3;
                      const obj = { value, done: true };
                      return obj;
                    } else {
                      c8 = 0;
                    }
                    break;
                  }
                  default:
                  {
                    if (arg0 === 1) {
                      c10 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c10 = 3;
                      const obj29 = { value, done: true };
                      return obj29;
                    } else {
                      id = value.default;
                      const tmp78 = c0.userId === gameId.getId() && null != handleConnectionCallback.getType();
                      if (tmp78) {
                        id.startOnboarding();
                      }
                    }
                    break;
                  }
                }
              } catch (tmp84) {
                if (0 === c8) {
                  c10 = 3;
                  throw tmp84;
                } else if (1 === c8) {
                  c9 = 3;
                } else if (2 === c8) {
                  c9 = 4;
                } else {
                  c9 = 9;
                }
              }
            }
          });
          handleConnectionCallback = function handleConnectionCallback() {
            return closure_0(...arguments);
          };
          state = payload.searchParams.state;
          const tmp82 = guildTemplateCode;
          if (payload.provider === constants3.STEAM) {
            const tmp84 = null;
            if (null != state) {
              closure_0 = tmp82(function*(arg0, value) {
                let obj2;
                let obj5;
                if (c4 === 2) {
                  c4 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp3 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    return { value: "JSON", done: null };
                  }
                } else {
                  let c2;
                  try {
                    c4 = 2;
                    if (0 === c3) {
                      if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c4 = 3;
                        const obj4 = { value, done: true };
                        return obj4;
                      } else {
                        let closure_1 = tmp;
                        closure_0 = undefined;
                        c3 = 1;
                        c4 = 1;
                        const obj6 = { value: obj5.takeSteamContactSyncConnection(closure_0.provider, state), done: false };
                        obj5 = closure_0(inviteCode[65]);
                        return obj6;
                      }
                    } else {
                      if (1 === c3) {
                        if (arg0 === 1) {
                          c4 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c4 = 3;
                          const obj7 = { value, done: true };
                          return obj7;
                        } else {
                          closure_0 = value;
                          if (null != closure_0) {
                            c2 = 1;
                            c3 = 3;
                            c4 = 1;
                            const obj8 = { value: obj2.queueSteamContactSyncSave(() => closure_2_9(closure_1_0)), done: false };
                            obj2 = closure_0(inviteCode[66]);
                            return obj8;
                          } else {
                            pathname(() => closure_1_9());
                          }
                        }
                      } else if (2 === c3) {
                        c2 = 0;
                        logger.info("Steam connection callback could not be completed");
                      } else if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c2 = 0;
                        c4 = 3;
                        const obj = { value, done: true };
                        return obj;
                      } else {
                        c2 = 0;
                      }
                      c4 = 3;
                      return { value: "JSON", done: null };
                    }
                  } catch (tmp20) {
                    if (0 === c2) {
                      c4 = 3;
                      throw tmp20;
                    } else {
                      c3 = 2;
                    }
                  }
                }
              });
              handleSteamCallback();
              flag = true;
            }
          }
          pathname(() => handleConnectionCallback());
          flag = true;
        } else if (tmp.CONNECTIONS === type) {
          pathname(() => {
            const obj = rootNavigationRef1(inviteCode[19]);
            obj.popAll();
            const obj2 = payload(inviteCode[23]);
            const obj3 = { screen: constants2.CONNECTIONS };
            obj2.openUserSettings(obj3);
          });
          flag = true;
        } else if (tmp.GUILD_SETTINGS === type) {
          let tmp78 = pathname;
          pathname(() => {
            if (null != payload.guildId) {
              const obj = GuildSettingsActionCreatorsDefault;
              obj.open(payload.guildId, payload.settingsSection, undefined, payload.settingsSubsection);
            }
          });
          flag = true;
        } else if (tmp.ACTIVATE_DEVICE === type) {
          let obj14 = rootNavigationRef1(inviteCode[70]);
          obj14.showModal(payload.userCode);
          flag = true;
        } else if (tmp.GUILD_SETTINGS_PICKER === type) {
          let tmp73 = pathname;
          pathname(() => {
            const obj = GuildSettingsPickerActionCreators;
            const obj2 = { section: payload.settingsSection, subsection: payload.settingsSubsection, feature: payload.feature };
            const result = obj.openGuildSettingsPickerModal(obj2);
          });
          flag = true;
        } else if (tmp.SHARE === type) {
          let obj9 = payload(inviteCode[72]);
          flag = true;
          const tmp64 = payload;
          if (obj9.isIOS()) {
            let obj10 = rootNavigationRef1(tmp65[19]);
            obj10.popAll();
            let obj11 = rootNavigationRef1(tmp65[73]);
            obj11.closeAll();
            let obj12 = rootNavigationRef1(tmp65[19]);
            const obj43 = { text: null, channelId: null, shareId: null, attachmentManifest: null };
            ({ text: obj13.text, channelId: obj13.channelId, shareId: obj13.shareId, attachmentManifest: obj13.attachmentManifest } = payload);
            obj12.pushLazy(tmp64(inviteCode[43])(inviteCode[74], inviteCode.paths), obj43, SHARE_SCREEN_MODAL_KEY, { presentation: "modal" });
            flag = true;
          }
        } else {
          if (tmp.CREATE_VOICE_INVITE !== type) {
            if (tmp.SEND_VOICE_HANGOUT_WAVE !== type) {
              if (tmp.ACCOUNT_STANDING === type) {
                pathname(() => {
                  const obj = rootNavigationRef1(inviteCode[19]);
                  obj.popAll();
                  const obj2 = payload(inviteCode[76]);
                  obj2.openAccountStanding();
                });
                flag = true;
              } else if (tmp.MOBILE_NATIVE_UPDATE === type) {
                let obj8 = rootNavigationRef2(inviteCode[77]);
                const result5 = obj8.openBuildInstallerUrl(payload.url);
                flag = true;
              } else if (tmp.MOBILE_WEB_REDIRECT_CHECKOUT === type) {
                deepLinkAction = payload.deepLinkAction;
                pathname(guildTemplateCode(function*(arg0, value) {
                  let closure_0;
                  let closure_1;
                  let paths;
                  if (inviteCode === 2) {
                    inviteCode = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp4 === 3) {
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
                      let tmp;
                      inviteCode = 2;
                      if (0 === c2) {
                        if (arg0 === 1) {
                          inviteCode = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          inviteCode = 3;
                          const obj4 = { value, done: true };
                          return obj4;
                        } else {
                          guildId = undefined;
                          tmp = undefined;
                          if (deepLinkAction === constants.PREMIUM_CHECKOUT_SUCCESS) {
                            state("succeeded");
                          } else if (deepLinkAction === constants.PREMIUM_SUBSCRIPTION_UPDATE) {
                            const obj3 = tmp2(inviteCode[78]);
                            const subscriptions = obj3.fetchSubscriptions();
                          } else if (deepLinkAction === constants.GUILD_BOOST_CHECKOUT_SUCCESS) {
                            const obj7 = tmp(inviteCode[19]);
                            obj7.popAll();
                            guildId = payload.guildId;
                            c2 = 1;
                            inviteCode = 1;
                            const obj5 = { value: tmp2(inviteCode[43])(inviteCode[53], inviteCode.paths), done: false };
                            return obj5;
                          }
                        }
                      } else if (arg0 === 1) {
                        inviteCode = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        inviteCode = 3;
                        const obj = { value, done: true };
                        return obj;
                      } else {
                        const _default = value.default;
                        tmp = _default.getGuild(guildId);
                        if (null != tmp) {
                          const obj6 = tmp2(inviteCode[54]);
                          obj6.transitionToGuild(guildId);
                          tmp(inviteCode[79])(tmp);
                        }
                      }
                      inviteCode = 3;
                      return { value: "JSON", done: null };
                    } catch (tmp15) {
                      inviteCode = 3;
                      throw tmp15;
                    }
                  }
                }));
                flag = true;
              } else if (tmp.SHOP === type) {
                pathname(() => {
                  let items;
                  const obj = { analyticsLocations: items, analyticsSource: AnalyticsLocationDefault.DEEPLINK, screen: null, initialProductSkuId: null };
                  const openCollectiblesShopMobile = CollectiblesActionCreators.openCollectiblesShopMobile;
                  items = [];
                  CollectiblesActionCreators;
                  items[0] = AnalyticsLocationDefault.DEEPLINK;
                  ({ screen: obj.screen, skuId: obj.initialProductSkuId } = payload);
                  const result = openCollectiblesShopMobile(obj);
                });
                flag = true;
              } else if (tmp.AUTHORIZED_APPS === type) {
                pathname(() => {
                  const obj = rootNavigationRef1(inviteCode[19]);
                  obj.popAll();
                  const obj2 = payload(inviteCode[23]);
                  const obj3 = { screen: constants2.AUTHORIZED_APPS };
                  obj2.openUserSettings(obj3);
                });
                flag = true;
              } else if (tmp.DAVE_PROTOCOL_VERIFICATION === type) {
                pathname(() => {
                  let fingerprint;
                  const obj = { userId: payload.userId, fingerprint: fingerprint.replaceAll(" ", "+") };
                  fingerprint = payload.fingerprint;
                  const handleSecureFramesUserVerificationLink = SecureFramesPlatformUtilsDefault.handleSecureFramesUserVerificationLink;
                  SecureFramesPlatformUtilsDefault;
                  const result = handleSecureFramesUserVerificationLink(obj);
                });
                flag = true;
              } else if (tmp.AGE_VERIFICATION_AGEKEY_RETURN === type) {
                pathname(() => {
                  const obj = AgeKeyReturnHandler;
                  const obj2 = { result: payload.result, ageKeySaved: payload.ageKeySaved, verificationId: payload.verificationId };
                  obj.handleAgeKeyReturn(obj2);
                });
                flag = true;
              } else if (tmp.QUESTS === type) {
                let tmp44 = pathname;
                pathname(() => {
                  let obj2;
                  let tmp11;
                  let tmp12;
                  if (null != payload.questId) {
                    const obj = { questId: payload.questId, event: map1.QUEST_SHARE_LINK_DEEP_LINKED_INTO_MOBILE_CLIENT, sourceQuestContent: QuestContent.QuestContent.QUEST_EMBED_MOBILE, properties: obj2 };
                    const trackQuestEvent = AnalyticsActions.trackQuestEvent;
                    AnalyticsActions;
                    obj2 = { referrer_id: payload.referrerId };
                    trackQuestEvent(obj);
                  }
                  let sort;
                  if (payload != null) {
                    sort = arr.sort;
                  }
                  let filter;
                  if (payload != null) {
                    filter = arr.filter;
                  }
                  const obj3 = { scrollToQuestId: payload.questId, sort: tmp11, filter: tmp12, fromContent: QuestContent.QuestContent.QUEST_SHARE_LINK };
                  tmp11 = null;
                  const openQuestHome = QuestUtils.openQuestHome;
                  QuestUtils;
                  if (null != sort) {
                    tmp11 = null;
                    if ("" !== sort) {
                      tmp11 = sort;
                    }
                  }
                  tmp12 = null;
                  if (null != filter) {
                    tmp12 = null;
                    if ("" !== filter) {
                      tmp12 = filter;
                    }
                  }
                  openQuestHome(obj3);
                });
                flag = true;
              } else if (tmp.QUEST_HOME_PREVIEW === type) {
                let tmp42 = pathname;
                let tmp43 = pathname(() => {
                  let obj3;
                  const obj2 = { screen: constants.QUESTS, params: obj3 };
                  obj3 = { previewAdCreativeIds: payload.adCreativeIds };
                  const obj = openUserSettings;
                  obj.openUserSettings(obj2);
                });
                flag = true;
              } else if (tmp.QUEST_BAR_PREVIEW === type) {
                let tmp40 = pathname;
                let tmp41 = pathname(() => {
                  const obj = ModalActionCreatorsDefault;
                  obj.popAll();
                  const obj2 = NavigationRouteUtils;
                  const obj3 = { screen: "guilds", guildId };
                  obj2.navigateToRootTab(obj3);
                  const obj4 = BountyActionCreators;
                  const questBarCreativePreview = obj4.fetchQuestBarCreativePreview(payload.adCreativeId, AdPlacement.AdPlacement.MOBILE_HOME_DOCK_AREA);
                });
                flag = true;
              } else if (tmp.GIFT === type) {
                let tmp38 = pathname;
                let tmp39 = pathname(() => {
                  let items;
                  const obj = { analyticsLocations: items };
                  const openGiftModal = payload(inviteCode[88]).openGiftModal;
                  items = [];
                  payload(inviteCode[88]);
                  items[0] = rootNavigationRef1(inviteCode[38]).DEEPLINK;
                  openGiftModal(obj);
                });
                flag = true;
              } else if (tmp.NITRO_HOME === type) {
                const tmp36 = pathname;
                let tmp37 = pathname(() => {
                  const section = payload.section;
                  const setState = PremiumNitroNavigationStore.setState;
                  setState({ scrollToSectionId: section });
                  const obj = openUserSettings;
                  const obj2 = { screen: constants.PREMIUM };
                  obj.openUserSettings(obj2);
                });
                flag = true;
              } else if (tmp.ACTIVITY === type) {
                const tmp33 = rootNavigationRef1;
                const tmp34 = inviteCode;
                const obj44 = { applicationId: null, referrerId: null, customId: null, linkId: null, channelId: null, isDeepLink: null };
                ({ applicationId: obj7.applicationId, referrerId: obj7.referrerId, customId: obj7.customId, linkId: obj7.linkId, channelId: obj7.channelId, isDeepLink: obj7.isDeepLink } = payload);
                rootNavigationRef1(inviteCode[89])(obj44);
                flag = true;
              } else if (tmp.CONNECTED_GAMES === type) {
                const tmp31 = pathname;
                const tmp32 = pathname(() => {
                  let obj4;
                  const obj = rootNavigationRef1(inviteCode[19]);
                  obj.popAll();
                  const obj3 = { screen: constants2.CONTENT_AND_SOCIAL, params: obj4 };
                  obj4 = { tab: constants.CONNECTED_GAMES };
                  const obj2 = payload(inviteCode[23]);
                  obj2.openUserSettings(obj3);
                });
                flag = true;
              } else if (tmp.BOOST_MARKETING === type) {
                pathname(() => {
                  const obj = BoostingActionCreators;
                  obj.openApplyBoostModal(payload.guildId);
                });
                flag = true;
              } else if (tmp.BOOST_SETTINGS === type) {
                pathname(() => {
                  const obj = rootNavigationRef1(inviteCode[19]);
                  obj.popAll();
                  const obj2 = payload(inviteCode[23]);
                  const obj3 = { screen: constants2.GUILD_BOOSTING };
                  obj2.openUserSettings(obj3);
                });
                flag = true;
              } else if (tmp.QUEST_PREVIEW_TOOL === type) {
                const tmp26 = pathname(() => {
                  let questId;
                  let obj = ModalActionCreatorsDefault;
                  obj.popAll();
                  closeVoicePanelsDefault();
                  const timerId = setTimeout(() => {
                    let obj3;
                    const obj2 = { screen: constants2.QUEST_PREVIEW_TOOL_2, params: obj3 };
                    obj3 = { questId: questId.questId };
                    const obj = payload(inviteCode[23]);
                    obj.openUserSettings(obj2);
                  }, 1);
                });
                flag = true;
              } else if (tmp.SUBSCRIPTION_SETTINGS === type) {
                pathname(() => {
                  const obj = rootNavigationRef1(inviteCode[19]);
                  obj.popAll();
                  const obj2 = payload(inviteCode[92]);
                  const result = obj2.openSubscriptionSettingsFromDeepLink();
                });
                flag = true;
              } else if (tmp.GAME_PROFILE === type) {
                gameId = payload.gameId;
                let tmp22 = pathname(() => {
                  const obj = ModalActionCreatorsDefault;
                  obj.popAll();
                  const GameProfileSources = GameProfileAnalyticUtils.GameProfileSources;
                  const _default = GameProfileActionCreators.default;
                  const obj2 = { gameId, source: GameProfileSources.Deeplink, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId } };
                  _default.openGameProfileModal(obj2);
                });
                flag = true;
              } else if (tmp.MESSAGE_REQUESTS === type) {
                let obj4 = rootNavigationRef1(inviteCode[19]);
                obj4.popAll();
                let obj5 = payload(inviteCode[20]);
                rootNavigationRef3 = obj5.getRootNavigationRef();
                flag = true;
                if (null != rootNavigationRef3) {
                  if (rootNavigationRef3.isReady()) {
                    rootNavigationRef3.navigate("message-requests");
                    flag = true;
                  } else {
                    let tmp18 = pathname;
                    pathname(() => {
                      rootNavigationRef3.navigate("message-requests");
                    });
                    flag = true;
                  }
                }
              } else if (tmp.CONJURE === type) {
                let tmp8 = rootNavigationRef1;
                let obj2 = rootNavigationRef1(inviteCode[19]);
                obj2.popAll();
                let tmp11 = payload;
                let obj3 = payload(inviteCode[95]);
                const result6 = obj3.openConjureHomeScreenWhenReady(payload.projectId);
                flag = true;
              } else if (tmp.CONJURE_PROJECT_LINK === type) {
                let flag3;
                applicationId = payload.applicationId;
                ticket = payload.ticket;
                if (true === isAppStartupNavigation) {
                  let tmp6 = pathname;
                  const tmp7 = pathname(() => {
                    const obj = ConjureGuildExperiment;
                    if (obj.hasConjureGuildWithoutExposure("handleSupportedURL")) {
                      openConjureProjectLinkSheetDefault(applicationId, ticket);
                    }
                  });
                  flag3 = true;
                } else {
                  const tmp2 = payload;
                  let tmp3 = inviteCode;
                  let obj = payload(inviteCode[96]);
                  flag3 = obj.hasConjureGuildWithoutExposure("handleSupportedURL");
                  if (flag3) {
                    const tmp4 = rootNavigationRef1;
                    const tmp5 = rootNavigationRef1(tmp3[97])(applicationId, ticket);
                    flag3 = true;
                  }
                }
                flag = flag3;
              } else {
                flag = false;
                if (tmp.CHECKPOINT === type) {
                  const obj56 = payload(inviteCode[98]);
                  const result7 = obj56.openCheckpointFromLink();
                  flag = true;
                }
              }
            }
          }
          pathname(() => {
            const obj = instant_invite_InstantInviteUtils;
            const result = obj.showInstantInviteActionSheetForChannel(payload.channelId);
          });
          flag = true;
        }
      }
    }
    ({ guildId, channelId } = payload);
    let tmp141 = null;
    conversationId = null;
    if (payload.type === tmp.MESSAGE) {
      ({ messageId, summaryId, conversationId } = payload);
    }
    let tmp142 = null != guildId && null != channelId;
    flag = true;
    if (tmp142) {
      let tmp143 = rootNavigationRef1;
      let tmp144 = inviteCode;
      const obj47 = { guildId, channelId, messageId, navigationSettings: obj48, summaryId, conversationId };
      obj48 = { safe, navigationReplace, waitForConnection, skipMessageFetch, isAppStartupNavigation };
      let tmp145 = rootNavigationRef1(inviteCode[33])(obj47);
      flag = true;
    }
  }
  if (flag) {
    const obj55 = payload(inviteCode[99]);
    const result8 = obj55.browserManagerCloseBrowser();
  }
  return flag;
};
