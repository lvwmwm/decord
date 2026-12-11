// Module ID: 15739
// Function ID: 15740
// Name: BotUserProfileContent
// Dependencies: [5, 19, 17, 1389, 7718, 7653, 21, 8880, 15731, 15737, 1634, 8899, 504, 5857, 5297, 15740, 13113, 13129, 12474, 8885, 14813, 8878, 8789, 7700, 5952, 15738, 1659, 15741, 8895, 14801, 5671, 14812, 2125, 14814, 1113, 15772, 15773, 12257, 15774, 5776, 6795, 575, 5809, 8012, 15775, 14824, 7696, 15831, 15834, 2]

// Module 15739 (BotUserProfileContent)
import react_native from "react-native" /* 17 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7653 */;
import ClipboardUtils from "ClipboardUtils" /* 7700 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 7718 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c4, c5, navigationReplace;

let c10;
let closure_12;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
let react = react_mod;
let View = react_native.View;
({ PROFILE_CONTENT_BOTTOM_PADDING: metroImportDefault, PROFILE_CONTENT_WITHOUT_STATUS_TOP_PADDING: metroImportAll } = Constants);
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
const memoResult = react.memo(function BotUserProfileContent(user) {
  let Button;
  let ChatIcon;
  let bannerAnimatedStyle;
  let bannerImageAnimatedStyle;
  let blurAnimatedProps;
  let closure_4;
  let contentAnimatedStyle;
  let currentUser;
  let disableMessage;
  let displayProfile;
  let formatToPlainString;
  let guildId1;
  let handleCopyUsername;
  let handlePressPronouns;
  let id1;
  let intl;
  let intl2;
  let items3;
  let items4;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj18;
  let obj19;
  let obj20;
  let obj5;
  let obj8;
  let primaryColor;
  let pronouns;
  let scrollPosition;
  let secondaryColor;
  let showBlur;
  let showUserProfileActionSheet;
  let theme;
  let tmp36;
  let tmp37;
  let tmp45Result;
  let tmpResult11;
  let zFfSFQ;
  user = user.user;
  const channel = user.channel;
  ({ displayProfile, showUserProfileActionSheet, navigationReplace: dependencyMap } = user);
  react = undefined;
  let guild_id;
  const tmp = channel;
  let tmp2 = dependencyMap;
  ({ disableMessage, scrollPosition } = user);
  const tmp3 = channel(8880)();
  const tmp4 = ACTION_SHEET_MAX_WIDTH;
  const tmp5 = channel(15731)(ACTION_SHEET_MAX_WIDTH);
  ({ bannerAnimatedStyle, bannerImageAnimatedStyle, contentAnimatedStyle, blurAnimatedProps, showBlur } = channel(15737)({ scrollPosition, bannerHeight: tmp5 }));
  const tmp6 = channel(15737)({ scrollPosition, bannerHeight: tmp5 });
  const bottom = channel(1634)().bottom;
  let obj = user(8899);
  const trackUserProfileAction = obj.useUserProfileAnalyticsContext().trackUserProfileAction;
  let obj2 = user(504);
  let items = [UserStore];
  const stateFromStores = obj2.useStateFromStores(items, () => currentUser.getCurrentUser());
  let guildId;
  const useName = channel(5857).useName;
  const tmp9 = channel(5857);
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  let id;
  if (channel != null) {
    id = channel.id;
  }
  const name = useName(guildId, id, user);
  const tmpResult = tmp(5297);
  react = tmpResult.useUserTag(user);
  let application;
  if (displayProfile != null) {
    application = displayProfile.application;
  }
  tmp(15740)(user, "BotUserProfileContent");
  let result = tmp(13113)(application);
  guild_id = undefined;
  const tmpResult7 = tmp(13129);
  const tmpResult1Result = tmpResult7(channel);
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const items1 = [guild_id, user];
  const memo = react.useMemo(() => {
    if (null != guild_id) {
      if (null != user) {
        const items = [tmp2.id];
        const obj = {};
        obj[tmp] = items;
      }
      return {};
    }
  }, items1);
  const tmp7Result = user(12474);
  const subscribeGuildMembers = tmp7Result.useSubscribeGuildMembers(memo, "BotUserProfileContent");
  const tmp22 = tmp(8885)(displayProfile);
  const tmp23 = tmp(14813)(user.id);
  ({ primaryColor, theme, secondaryColor } = tmp(8878)({ user, displayProfile }));
  const tmp24 = tmp(8878)({ user, displayProfile });
  const tmp7Result3 = user(8789);
  const userProfileColors = tmp7Result3.useUserProfileColors({ theme, primaryColor, secondaryColor });
  const containerBackground = userProfileColors.containerBackground;
  if (null != user) {
    if (null != stateFromStores) {
      let obj3 = { user, displayProfile, bannerHeight: tmp5, bannerAnimatedStyle, bannerImageAnimatedStyle, blurAnimatedProps, showBlur };
      const items2 = [closure_10(tmp(15738), obj3), , ];
      let obj4 = { style: items3, children: closure_10(tmp(15741), obj5) };
      items3 = [tmp3.bannerButtons, bannerAnimatedStyle];
      View = tmp(1659).View;
      obj5 = { user, currentUser: stateFromStores, application, displayProfile, channel };
      items2[1] = closure_10(View, obj4);
      let obj6 = { style: contentAnimatedStyle, children: items4 };
      const View2 = tmp(1659).View;
      let obj7 = { user, guildId: guildId1, backgroundColor: tmp26, statusStyle: obj8 };
      guildId1 = undefined;
      const OpenableUserProfileAvatar = tmp7(8895).OpenableUserProfileAvatar;
      if (displayProfile != null) {
        guildId1 = displayProfile.guildId;
      }
      obj8 = { backgroundColor: tmp27 };
      items4 = [closure_10(OpenableUserProfileAvatar, obj7), ];
      const items5 = [, , ];
      ({ profileContentWrapper: arr4[0], profileContent: arr4[1] } = tmp3);
      let num = 0;
      if (null == tmp23) {
        num = closure_8;
      }
      const obj10 = { style: items5, children: items6 };
      const obj11 = { paddingTop: num, paddingBottom: bottom + closure_7 };
      items5[2] = obj11;
      const obj12 = {
        customStatusActivity: tmp23,
        hasCustomProfileTheme: null != primaryColor,
        onPressTruncatedStatus: function handlePressTruncatedStatus() {
              let id;
              const openLazy = ActionSheetActionCreatorsDefault.openLazy;
              ActionSheetActionCreatorsDefault;
              const obj = { user, guildId: guild_id, channelId: id };
              id = undefined;
              const tmp2 = asyncRequire(14812, dependencyMap.paths);
              if (channel != null) {
                id = channel.id;
              }
              openLazy(tmp2, "UserProfileCustomStatusActionSheet", obj, "stack");
            },
        style: null,
        emojiOnlyStyle: null
      };
      ({ customStatusBubble: obj9.style, emojiOnlyCustomStatusBubble: obj9.emojiOnlyStyle } = tmp3);
      items6 = [closure_10(tmp(14801), obj12), , ];
      const obj13 = { style: tmp3.primaryInfo, children: items7 };
      const obj14 = { user, guildId: guild_id, displayName: name, pronouns, badges: tmp22, badgeContainerBackground: containerBackground, displayNameAccessibilityHint: intl.string(user(1113).t.y5MwJy), onPressDisplayName: handleCopyUsername, onPressUserTag: handleCopyUsername, onPressPronouns: handlePressPronouns, showBadgeToastOnPress: true };
      pronouns = undefined;
      const tmpResult8 = tmp(14814);
      if (displayProfile != null) {
        pronouns = displayProfile.pronouns;
      }
      handleCopyUsername = function handleCopyUsername() {
        trackUserProfileAction({ action: "COPY_USERNAME" });
        const obj = ClipboardUtils;
        obj.copy(closure_4);
        const obj2 = ToastUtils;
        const result = obj2.presentUsernameCopied();
      };
      handlePressPronouns = function handlePressPronouns() {
        trackUserProfileAction({ action: "PRESS_PRONOUNS" });
        const obj = ToastUtils;
        obj.presentUserPronouns();
      };
      intl = tmp7(1113).intl;
      items7 = [closure_10(tmpResult8, obj14), , ];
      const obj15 = { user };
      items7[1] = closure_10(tmp(15772), obj15);
      const obj16 = { style: tmp3.primaryButtons, maxWidth: tmp4, primaryButton: tmp45Result, secondaryButton: closure_10(Button, obj18) };
      tmp45Result = undefined;
      const tmpResult9 = tmp(15773);
      if (null != application) {
        if (tmpResult1Result) {
          const tmp7Result4 = user(12257);
          result = tmp7Result4.hasInstallConfiguration(application);
        }
        if (result) {
          const obj17 = { application, botUserId: user.id, channel: tmp36, guildId: tmp37 };
          const tmpResult10 = tmp(15774);
          tmp45Result = tmp45(tmpResult10, obj17);
          tmp36 = channel;
          tmp37 = guild_id;
        }
      }
      obj18 = {
        icon: closure_10(ChatIcon, obj19),
        text: intl2.string(user(1113).t.zROXEV),
        variant: "secondary",
        disabled: disableMessage,
        grow: true,
        accessibilityHint: formatToPlainString(zFfSFQ, obj20),
        onPress: trackUserProfileAction(function*(arg0, value) {
              let closure_0;
              let closure_1;
              let closure_2;
              let obj8;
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
                      const obj4 = { value, done: true };
                      return obj4;
                    } else {
                      user = tmp4;
                      trackUserProfileAction({ action: "SEND_MESSAGE" });
                      const obj6 = tmp(navigationReplace[30]);
                      obj6.hideAllActionSheets();
                      const obj7 = tmp(navigationReplace[42]);
                      obj7.popAll();
                      c3 = 1;
                      const obj5 = { recipientIds: user.id, navigationReplace: dependencyMap };
                      c4 = 2;
                      c5 = 1;
                      const obj9 = { value: obj8.openPrivateChannel(obj5), done: false };
                      obj8 = tmp(navigationReplace[43]);
                      return obj9;
                    }
                  } else {
                    if (1 === c4) {
                      c3 = 0;
                      user = navigationReplace;
                      const obj2 = user(navigationReplace[24]);
                      const result = obj2.presentPrivateChannelOpenFailed(user);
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
                } catch (tmp13) {
                  navigationReplace = tmp13;
                  if (0 === c3) {
                    c5 = 3;
                    throw tmp13;
                  } else {
                    c4 = 1;
                  }
                }
              }
            })
      };
      Button = tmp7(5776).Button;
      obj19 = { size: "sm", color: tmp(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
      ChatIcon = tmp7(6795).ChatIcon;
      intl2 = tmp7(1113).intl;
      const intl3 = tmp7(1113).intl;
      formatToPlainString = intl3.formatToPlainString;
      obj20 = { name: tmpResult11.getName(user) };
      zFfSFQ = tmp7(1113).t.zFfSFQ;
      tmpResult11 = tmp(5297);
      items7[2] = closure_10(tmpResult9, obj16);
      items6[1] = closure_11(guild_id, obj13);
      let tmp43Result2 = null;
      if (null != stateFromStores) {
        const obj22 = { user, currentUser: stateFromStores, guildId: guild_id, style: items8 };
        items8 = [tmp3.card, ];
        const obj21 = { style: tmp3.cards, children: items9 };
        const obj23 = { backgroundColor: containerBackground };
        items8[1] = obj23;
        items9 = [closure_10(tmp(15775), obj22), , , ];
        const obj24 = { userId: user.id, displayProfile, channel };
        items9[1] = closure_10(tmp(14824), obj24);
        let tmp43Result = null != guild_id;
        if (tmp43Result) {
          const obj25 = { userId: user.id, guildId: guild_id };
          const items10 = [closure_10(tmp(7696), obj25), ];
          const obj26 = { user, currentUser: stateFromStores, guildId: guild_id, channelId: id1, showUserProfile: showUserProfileActionSheet };
          id1 = undefined;
          const tmpResult12 = tmp(15831);
          if (channel != null) {
            id1 = channel.id;
          }
          const obj27 = { children: items10 };
          items10[1] = closure_10(tmpResult12, obj26);
          tmp43Result = tmp43(tmp44, obj27);
        }
        items9[2] = tmp43Result;
        const obj28 = { userId: user.id, onBack: showUserProfileActionSheet };
        items9[3] = closure_10(tmp(15834), obj28);
        tmp43Result2 = tmp43(tmp29, obj21);
      }
      const obj29 = { children: items2 };
      items6[2] = tmp43Result2;
      items4[1] = closure_11(guild_id, obj10);
      items2[2] = closure_11(View2, obj6);
      return closure_11(closure_12, obj29);
    }
  }
  return null;
});
let result = size.fileFinishedImporting("modules/user_profile/native/BotUserProfileContent.tsx");

export default memoResult;
