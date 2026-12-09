// Module ID: 19637
// Function ID: 19638
// Name: YouScreenUserProfileContent
// Dependencies: [32, 19, 17, 5044, 7762, 7808, 8738, 7679, 5050, 16598, 21, 9679, 18643, 1381, 8848, 8833, 15806, 15839, 5716, 575, 8852, 5036, 15714, 5739, 10010, 6662, 1113, 19638, 19643, 19645, 19646, 15786, 15787, 17799, 9668, 15789, 14753, 19647, 15790, 19648, 1507, 8757, 8834, 8838, 504, 8831, 8742, 5952, 19650, 15036, 15831, 14956, 15852, 8825, 14744, 19651, 15855, 15864, 15716, 14763, 15859, 19653, 15775, 15870, 15879, 15885, 9234, 1659, 7621, 14740, 9210, 13573, 2]
// Exports: default

// Module 19637 (YouScreenUserProfileContent)
import react_native from "react-native" /* 17 */;
import intl5 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import dismissible_content from "dismissible_content" /* 5036 */;
import DismissibleContentShownStateStore from "DismissibleContentShownStateStore" /* 5044 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5050 */;
import Constants from "Constants" /* 7679 */;
import Constants2 from "Constants" /* 8738 */;
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 8833 */;
import UserProfileAvatarDefault from "UserProfileAvatar" /* 8848 */;
import useSelectedDismissibleContent from "useSelectedDismissibleContent" /* 9668 */;
import Tracking from "Tracking" /* 9679 */;
import getRandomCustomStatusPromptDefault from "getRandomCustomStatusPrompt" /* 14744 */;
import UserProfilePrimaryInfoDefault from "UserProfilePrimaryInfo" /* 14753 */;
import UserProfileAboutMeCardDefault from "UserProfileAboutMeCard" /* 14763 */;
import UserProfileActivityDefault from "UserProfileActivity" /* 15716 */;
import UserProfileNoteDefault from "UserProfileNote" /* 15775 */;
import useBadgeDirectoryNuxCoachmarkVariant from "useBadgeDirectoryNuxCoachmarkVariant" /* 15786 */;
import useBadgeDirectoryNuxPopoverVariant from "useBadgeDirectoryNuxPopoverVariant" /* 15787 */;
import useBadgeDirectoryNuxEntryPoint from "useBadgeDirectoryNuxEntryPoint" /* 15789 */;
import UserProfileWidgetsBoardTabDefault from "UserProfileWidgetsBoardTab" /* 15806 */;
import UserProfileActivityTabDefault from "UserProfileActivityTab" /* 15839 */;
import UserProfileConnections from "UserProfileConnections" /* 15859 */;
import CheckpointProfileEntrypointDefault from "CheckpointProfileEntrypoint" /* 15864 */;
import UserProfileWishlistGrid from "UserProfileWishlistGrid" /* 15870 */;
import UserProfileWishlistSuggestionsGridDefault from "UserProfileWishlistSuggestionsGrid" /* 15879 */;
import UserProfileEditConstants from "UserProfileEditConstants" /* 16598 */;
import BalanceWidgetMenu from "BalanceWidgetMenu" /* 17799 */;
import showYouAccountActionSheet from "showYouAccountActionSheet" /* 18643 */;
import useOwnsAnyBadgeDefault from "useOwnsAnyBadge" /* 19645 */;
import useIsNitroBadgeAutoUnhiddenDefault from "useIsNitroBadgeAutoUnhidden" /* 19646 */;
import NitroBadgeUnhiddenCoachmarkDefault from "NitroBadgeUnhiddenCoachmark" /* 19647 */;
import OrbWalletProfileIntroductionCoachmarkDefault from "OrbWalletProfileIntroductionCoachmark" /* 19648 */;
import YouExpiringTrialOfferCardDefault from "YouExpiringTrialOfferCard" /* 19651 */;
import UserProfileYourFriendsCardDefault from "UserProfileYourFriendsCard" /* 19653 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import SelfPresenceStore from "SelfPresenceStore" /* 7762 */;
import UserProfileStore from "UserProfileStore" /* 7808 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const UserProfileWishlistGridDefault = UserProfileWishlistGrid;
let navigation;

let closure_14;
let closure_15;
let map1;
function YouAvatar(arg0) {
  const callback = react.useCallback(() => {
    const obj = Tracking;
    const result = obj.trackYouTabAvatarPress();
    const obj2 = showYouAccountActionSheet;
    const result1 = obj2.showYouAccountActionSheet();
  }, []);
  let obj = PlatformUtils;
  const isAndroidResult = obj.isAndroid();
  let obj2 = { onPress: callback, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: isAndroidResult, accessible: !isAndroidResult && undefined };
  const tmp4 = UserProfileAvatarDefault;
  const merged = Object.assign(arg0);
  return map1(tmp4, obj2);
}
function YouScreenWidgetsBoardContainer(arg0) {
  let activeSection;
  let containerBackground;
  let containerBorderColor;
  let userId;
  ({ userId, activeSection, containerBackground, containerBorderColor } = arg0);
  const items = [UserProfileSharedStylesDefault().card, { backgroundColor: containerBackground, borderColor: containerBorderColor, borderWidth: 1 }];
  const obj = { userId, isVisible: activeSection === UserProfileSections.WIDGETS, cardStyle: items, isCurrentUser: true };
  return map1(UserProfileWidgetsBoardTabDefault, obj);
}
function YouScreenActivityTabContainer(user) {
  let containerBackground;
  let containerBorderColor;
  let items1;
  user = user.user;
  ({ containerBackground, containerBorderColor } = user);
  const items = [, ];
  const tmp = UserProfileSharedStylesDefault();
  items[0] = UserProfileSharedStylesDefault().card;
  items[1] = { backgroundColor: containerBackground, borderColor: containerBorderColor, borderWidth: 1 };
  const obj = { style: items1, children: map1(UserProfileActivityTabDefault, { user, currentUser: user, cardStyle: items }) };
  items1 = [, ];
  ({ cards: arr2[0], profileContent: arr2[1] } = tmp);
  return map1(View, obj);
}
function EditSection(navigateToProfileCustomization) {
  let Button;
  let closure_4;
  let constants;
  let intl;
  let intl2;
  let isProfileLoaded;
  let items2;
  let markAsDismissed;
  let obj4;
  let tmp13Result;
  let tmp16;
  let visibleContent;
  navigateToProfileCustomization = navigateToProfileCustomization.navigateToProfileCustomization;
  const initialEditingTab = navigateToProfileCustomization.initialEditingTab;
  ({ isProfileLoaded, visibleContent, markAsDismissed } = navigateToProfileCustomization);
  react = undefined;
  let tmp4 = navigateToProfileCustomization;
  const tmp3 = initialEditingTab(markAsDismissed[15])();
  let obj = navigateToProfileCustomization(markAsDismissed[18]);
  const token = obj.useToken(initialEditingTab(markAsDismissed[19]).colors.WHITE);
  let obj2 = navigateToProfileCustomization(markAsDismissed[20]);
  const trackUserProfileAction = obj2.useUserProfileAnalyticsContext().trackUserProfileAction;
  const ref = react.useRef(null);
  const tmp7 = visibleContent === navigateToProfileCustomization(markAsDismissed[21]).DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_PROFILE_COACHMARK;
  react = tmp7;
  const tmp8 = visibleContent === navigateToProfileCustomization(markAsDismissed[21]).DismissibleContent.BADGE_CUSTOMIZATION_COACHMARK;
  let closure_5 = tmp8;
  const items = [navigateToProfileCustomization, initialEditingTab, trackUserProfileAction, tmp7, tmp8, markAsDismissed];
  const items1 = [navigateToProfileCustomization];
  const callback = react.useCallback(() => {
    trackUserProfileAction({ action: "EDIT_PROFILE" });
    const obj = Tracking;
    const result = obj.trackYouTabEditProfilePress();
    const obj2 = { initialTab: initialEditingTab };
    navigateToProfileCustomization(obj2);
    const tmp4 = closure_4 || closure_5;
    if (tmp4) {
      markAsDismissed(ContentDismissActionType.TAKE_ACTION);
    }
  }, items);
  const callback1 = react.useCallback(() => {
    const obj = { autoFocusElement: constants.BADGES };
    navigateToProfileCustomization(obj);
  }, items1);
  const obj3 = { style: tmp3.primaryButtons, secondaryButton: closure_13(Button, obj4) };
  obj4 = { ref, variant: "primary", icon: tmp13Result, text: intl.string(tmp4(markAsDismissed[26]).t.AAjhgi), onPress: callback, accessibilityValue: tmp16, grow: true };
  const tmp14 = initialEditingTab(markAsDismissed[22]);
  Button = navigateToProfileCustomization(markAsDismissed[23]).Button;
  const tmp11 = closure_15;
  const tmp12 = closure_14;
  if (isProfileLoaded) {
    const obj5 = { size: "sm", color: token };
    tmp13Result = tmp13(tmp4(tmp2[24]).PencilIcon, obj5);
  } else {
    const obj6 = { size: "small", color: token, accessible: false };
    tmp13Result = tmp13(tmp4(tmp2[25]).ActivityIndicator, obj6);
  }
  intl = tmp4(tmp2[26]).intl;
  tmp16 = undefined;
  if (!isProfileLoaded) {
    const obj7 = { text: intl2.string(tmp4(markAsDismissed[26]).t.ZTNur7) };
    intl2 = tmp4(tmp2[26]).intl;
    tmp16 = obj7;
  }
  const obj8 = { children: items2 };
  items2 = [closure_13(tmp14, obj3), closure_13(tmp(markAsDismissed[27]), { targetRef: ref, visible: tmp7, markAsDismissed }), closure_13(tmp(markAsDismissed[28]), { targetRef: ref, visible: tmp8, markAsDismissed, onTryItOut: callback1 })];
  return tmp11(tmp12, obj8);
}
function YouScreenPrimaryInfoSection(arg0) {
  let initialEditingTab;
  let isMainTabActive;
  let isProfileLoaded;
  let items1;
  let items2;
  let navigateToProfileCustomization;
  let orbWalletEntryRowRef;
  let primaryInfoProps;
  let tmp23;
  let tmp24;
  ({ isProfileLoaded, primaryInfoProps } = arg0);
  ({ orbWalletEntryRowRef, isMainTabActive, navigateToProfileCustomization, initialEditingTab } = arg0);
  const id = primaryInfoProps.user.id;
  const tmp3 = UserProfileSharedStylesDefault();
  const tmp4 = useOwnsAnyBadgeDefault();
  const tmp5 = useIsNitroBadgeAutoUnhiddenDefault();
  const obj = useBadgeDirectoryNuxCoachmarkVariant;
  const badgeDirectoryNuxCoachmarkVariant = obj.useBadgeDirectoryNuxCoachmarkVariant({ userId: id, enabled: true });
  const obj2 = useBadgeDirectoryNuxPopoverVariant;
  const tmp8 = badgeDirectoryNuxCoachmarkVariant.isPending || obj2.useBadgeDirectoryNuxPopoverState({ currentUserId: id, fetchCatalog: false }).isPending;
  const tmp9 = useIsContentShown(dismissible_content.DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS);
  const tmp6Result = BalanceWidgetMenu;
  const isOrbWalletEntryRowShown = tmp6Result.useIsOrbWalletEntryRowShown();
  let tmp11 = isProfileLoaded;
  const tmp6Result4 = BalanceWidgetMenu;
  const openOrbWallet = tmp6Result4.useOpenOrbWalletFromYouScreen().openOrbWallet;
  if (isProfileLoaded) {
    tmp11 = tmp5;
  }
  const items = [];
  if (tmp11) {
    items.push(dismissible_content.DismissibleContent.NITRO_BADGE_UNHIDDEN_NOTICE);
  }
  let tmp13 = !isProfileLoaded;
  if (isProfileLoaded) {
    tmp13 = tmp9;
  }
  if (!tmp13) {
    tmp13 = tmp8;
  }
  if (!tmp13) {
    items.push(dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_PROFILE_COACHMARK);
  }
  const tmp15 = isProfileLoaded && null != badgeDirectoryNuxCoachmarkVariant.variantProps;
  if (tmp15) {
    items.push(dismissible_content.DismissibleContent.BADGE_DIRECTORY_NUX_POPOVER);
  }
  const tmp18 = isProfileLoaded && tmp4 && !tmp8;
  if (tmp18) {
    items.push(dismissible_content.DismissibleContent.BADGE_CUSTOMIZATION_COACHMARK);
  }
  const tmp20 = isProfileLoaded && isOrbWalletEntryRowShown && !tmp8;
  if (tmp20) {
    items.push(dismissible_content.DismissibleContent.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK);
  }
  const tmp6Result5 = useSelectedDismissibleContent;
  [tmp23, tmp24] = tmp6Result5.useSelectedDismissibleContent(items);
  _slicedToArray(tmp6Result5.useSelectedDismissibleContent(items), 2);
  const tmp25 = tmp23 === dismissible_content.DismissibleContent.BADGE_DIRECTORY_NUX_POPOVER;
  const tmp6Result6 = useBadgeDirectoryNuxEntryPoint;
  const badgeDirectoryNuxEntryPoint = tmp6Result6.useBadgeDirectoryNuxEntryPoint(tmp25, tmp24);
  const entryPointRef = badgeDirectoryNuxEntryPoint.entryPointRef;
  const obj3 = { style: items1, children: items2 };
  items1 = [, ];
  ({ primaryInfo: arr2[0], profileContent: arr2[1] } = tmp3);
  const onOpenBadgeDirectory = badgeDirectoryNuxEntryPoint.onOpenBadgeDirectory;
  const obj4 = { badgeDirectoryEntryPointRef: entryPointRef, onOpenBadgeDirectory };
  const tmpResult = UserProfilePrimaryInfoDefault;
  const merged = Object.assign(primaryInfoProps);
  items2 = [map1(tmpResult, obj4), , , , ];
  const obj5 = { targetRef: entryPointRef, visible: tmp23 === dismissible_content.DismissibleContent.NITRO_BADGE_UNHIDDEN_NOTICE, markAsDismissed: tmp24 };
  const tmpResult3 = NitroBadgeUnhiddenCoachmarkDefault;
  items2[1] = map1(tmpResult3, obj5);
  let tmp29Result = null != badgeDirectoryNuxCoachmarkVariant.variantProps;
  const tmp27 = closure_15;
  const tmp28 = View;
  if (tmp29Result) {
    const obj6 = { targetRef: entryPointRef, userId: id, variantProps: badgeDirectoryNuxCoachmarkVariant.variantProps, visible: tmp25, markAsDismissed: tmp24 };
    tmp29Result = tmp29(tmp(15790), obj6);
  }
  items2[2] = tmp29Result;
  items2[3] = map1(EditSection, { navigateToProfileCustomization, initialEditingTab, isProfileLoaded, visibleContent: tmp23, markAsDismissed: tmp24 });
  const obj7 = { targetRef: orbWalletEntryRowRef, visible: tmp23 === dismissible_content.DismissibleContent.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK && isMainTabActive, markAsDismissed: tmp24, onSeeChallenges: openOrbWallet };
  const tmpResult4 = OrbWalletProfileIntroductionCoachmarkDefault;
  tmp23 === dismissible_content.DismissibleContent.ORB_WALLET_PROFILE_INTRODUCTION_COACHMARK && isMainTabActive;
  items2[4] = map1(tmpResult4, obj7);
  return tmp27(tmp28, obj3);
}
let react = react_mod;
let View = react_native.View;
const useIsContentShown = DismissibleContentShownStateStore.useIsContentShown;
const UserProfileSections = Constants2.UserProfileSections;
let UserProfileThemeTypes = Constants.UserProfileThemeTypes;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let closure_12 = UserProfileEditConstants.UserProfileEditAutoFocusElement;
({ jsx: map1, Fragment: closure_14, jsxs: closure_15 } = Fragment);
let result = size.fileFinishedImporting("modules/user_profile/native/YouScreenUserProfileContent.tsx");

export default function YouScreenUserProfileContent(user) {
  let LayerScope;
  let Tabs;
  let activeProfileTabSectionIndex;
  let activityTabIndex;
  let avatarBackground;
  let boardTabIndex;
  let formatToPlainStringResult;
  let handleTabChange;
  let hasCustomProfileTheme;
  let intl2;
  let items;
  let items12;
  let items13;
  let items14;
  let items15;
  let navigateToProfileCustomization;
  let obj21;
  let obj25;
  let obj26;
  let obj8;
  let onLayout;
  let pageHeights;
  let pronouns;
  let ref;
  let scrollPosition;
  let scrollViewRef;
  let secondaryColor;
  let statusBackground;
  let str;
  let style;
  let theme;
  let tmp17;
  let tmp4Result12;
  let wishlistTabIndex;
  user = user.user;
  const navigateToFriends = user.navigateToFriends;
  const navigateToPremium = user.navigateToPremium;
  const navigateToShop = user.navigateToShop;
  const initialTab = user.initialTab;
  let flag = user.animateAvatar;
  ({ style, scrollViewRef, scrollPosition, navigateToProfileCustomization } = user);
  if (flag === undefined) {
    flag = true;
  }
  let MAIN;
  let num;
  let activeProfileTabSection;
  let setActiveProfileTabSection;
  let restoreActiveIndex;
  let isVisible;
  let callback2;
  let callback3;
  let callback4;
  let segmentedControlState;
  let tmp = navigateToFriends;
  let tmp2 = navigateToPremium;
  let tmp3 = navigateToFriends(navigateToPremium[15])();
  let closure_5 = tmp3;
  let tmp4 = user;
  let obj = user(navigateToPremium[40]);
  navigation = obj.useNavigation();
  let obj2 = user(navigateToPremium[20]);
  const trackUserProfileAction = obj2.useUserProfileAnalyticsContext().trackUserProfileAction;
  let tmp6 = navigateToFriends(navigateToPremium[41])(user.id);
  const displayProfile = tmp6;
  let obj3 = user(navigateToPremium[42]);
  const customStatusActivity = obj3.useCustomStatusActivity();
  let tmp8 = navigateToFriends(navigateToPremium[43])(tmp6);
  let obj4 = user(navigateToPremium[44]);
  let items1 = [trackUserProfileAction];
  const stateFromStores = obj4.useStateFromStores(items1, () => trackUserProfileAction.getStatus());
  const tmp10 = navigateToFriends(navigateToPremium[45])({ user, displayProfile: tmp6 });
  const primaryColor = tmp10.primaryColor;
  UserProfileThemeTypes = tmp11;
  ({ theme, secondaryColor } = tmp10);
  let obj5 = user(navigateToPremium[46]);
  const userProfileColors = obj5.useUserProfileColors({ theme, primaryColor, secondaryColor });
  const containerBackground = userProfileColors.containerBackground;
  const containerBorderColor = userProfileColors.containerBorderColor;
  let obj6 = initialTab;
  ({ avatarBackground, statusBackground } = userProfileColors);
  const ref1 = initialTab.useRef(null);
  const ref2 = initialTab.useRef(null);
  let items2 = [trackUserProfileAction];
  const callback = initialTab.useCallback(() => {
    trackUserProfileAction({ action: "PRESS_SET_STATUS" });
    const obj = showYouAccountActionSheet;
    const result = obj.showYouAccountActionSheet();
  }, items2);
  let obj7 = user(navigateToPremium[47]);
  const enabled = obj7.useVirtualCurrencyMobileEnabled().enabled;
  [obj8, tmp17] = navigateToShop(initialTab.useState(null), 2);
  let c15 = tmp17;
  navigateToShop(initialTab.useState(null), 2);
  let obj9 = user(navigateToPremium[48]);
  const shouldShowExpiringTrialOfferCard = obj9.useShouldShowExpiringTrialOfferCard();
  let obj10 = user(navigateToPremium[44]);
  const items3 = [displayProfile];
  const stateFromStores1 = obj10.useStateFromStores(items3, () => UserProfileStore.getFirstWishlistId(user.id));
  let obj11 = user(navigateToPremium[49]);
  let tmp20 = obj11.useDisplayableBoardWidgets(user.id).length > 0;
  const obj12 = user(navigateToPremium[50]);
  const canConjureCustomWidget = obj12.useCanConjureCustomWidget("YouScreenUserProfileContent");
  const obj13 = user(navigateToPremium[51]);
  let isMobileWidgetEditingEnabled = obj13.useIsMobileWidgetEditingEnabled("YouScreenUserProfileContent");
  if (!tmp20) {
    tmp20 = canConjureCustomWidget;
  }
  if (!tmp20) {
    tmp20 = isMobileWidgetEditingEnabled;
  }
  isMobileWidgetEditingEnabled = tmp20;
  let tmp4Result = tmp4(tmp2[52]);
  const profileTabIndices = tmp4Result.useProfileTabIndices(tmp20, true, true);
  ({ boardTabIndex, activityTabIndex, wishlistTabIndex } = profileTabIndices);
  MAIN = initialTab;
  if (null != initialTab) {
    MAIN = initialTab;
    const obj14 = { wishlistTabIndex, boardTabIndex, activityTabIndex };
    const tmp4Result7 = tmp4(tmp2[52]);
    if (tmp4Result7.getProfileTabSectionIndex(initialTab, obj14) < 0) {
      MAIN = customStatusActivity.MAIN;
    }
  }
  const tmp25 = tmp(tmp2[53])();
  const width = tmp25.width;
  num = 0;
  ({ ref, onLayout } = tmp25);
  if (undefined !== width) {
    num = width;
  }
  const items4 = [trackUserProfileAction, navigation, initialTab];
  const callback1 = obj6.useCallback((section) => {
    const obj = { action: "PRESS_SECTION", section };
    trackUserProfileAction(obj);
    if (section !== initialTab) {
      const obj2 = { initialTab: section };
      navigation.setParams(obj2);
    }
  }, items4);
  const tmp4Result8 = tmp4(tmp2[52]);
  const profileSectionTabs = tmp4Result8.useProfileSectionTabs({ initialUserProfileSection: MAIN, wishlistTabIndex, boardTabIndex, activityTabIndex, onTabChange: callback1 });
  activeProfileTabSection = profileSectionTabs.activeProfileTabSection;
  setActiveProfileTabSection = profileSectionTabs.setActiveProfileTabSection;
  restoreActiveIndex = profileSectionTabs.restoreActiveIndex;
  isVisible = tmp29;
  let WIDGETS;
  ({ handleTabChange, activeProfileTabSectionIndex } = profileSectionTabs);
  const MAIN2 = customStatusActivity.MAIN;
  if (activeProfileTabSection === customStatusActivity.WIDGETS) {
    if (isMobileWidgetEditingEnabled) {
      WIDGETS = tmp28.WIDGETS;
    }
  }
  const items5 = [customStatusActivity, tmp17];
  callback2 = obj6.useCallback(() => {
    let tmp2 = null;
    const tmp = c15;
    if (null == customStatusActivity) {
      tmp2 = getRandomCustomStatusPromptDefault();
    }
    tmp(tmp2);
  }, items5);
  const items6 = [callback2];
  const effect = obj6.useEffect(() => {
    setImmediate(() => {
      callback2();
    });
  }, items6);
  let labelResult;
  if (null != obj8) {
    labelResult = obj8.label();
  }
  const items7 = [containerBackground, containerBorderColor, tmp3, navigateToPremium, shouldShowExpiringTrialOfferCard, navigateToShop, tmp11, enabled, user, tmp6, navigateToFriends];
  callback3 = obj6.useCallback(() => {
    let items1;
    let items2;
    const items = [closure_5.card, ];
    const obj = { backgroundColor: containerBackground, borderColor: containerBorderColor, borderWidth: 1 };
    items[1] = obj;
    const obj2 = { style: items1, children: items2 };
    items1 = [, ];
    ({ cards: arr2[0], profileContent: arr2[1] } = closure_5);
    items2 = [, , , , , , , , , ];
    const obj3 = { navigateToPremium, style: items };
    items2[0] = map1(YouExpiringTrialOfferCardDefault, obj3);
    let tmp3Result = !shouldShowExpiringTrialOfferCard;
    const tmp = closure_15;
    const tmp2 = View;
    const tmp6 = navigateToPremium;
    if (tmp3Result) {
      const obj4 = { navigateToPremium: tmp6, navigateToShop, hasCustomProfileTheme, dismissOnBlur: true };
      tmp3Result = tmp3(tmp4(15855), obj4);
    }
    items2[1] = tmp3Result;
    items2[2] = map1(CheckpointProfileEntrypointDefault, { source: "user_profile" });
    let tmp3Result2 = enabled;
    if (tmp3Result2) {
      const obj5 = { orbWalletEntryRowRef: ref2 };
      tmp3Result2 = tmp3(tmp4(17799), obj5);
    }
    items2[3] = tmp3Result2;
    const obj6 = { user, currentUser: user, style: items };
    items2[4] = map1(UserProfileActivityDefault, obj6);
    const obj7 = { userId: user.id, displayProfile };
    items2[5] = map1(UserProfileAboutMeCardDefault, obj7);
    const obj8 = { userId: user.id };
    items2[6] = map1(UserProfileConnections.UserProfileAccountConnectionsCard, obj8);
    const obj9 = { userId: user.id };
    items2[7] = map1(UserProfileConnections.UserProfileApplicationRoleConnectionsCard, obj9);
    const obj10 = { userId: user.id, navigateToFriends };
    items2[8] = map1(UserProfileYourFriendsCardDefault, obj10);
    const obj11 = { userId: user.id };
    items2[9] = map1(UserProfileNoteDefault, obj11);
    return tmp(tmp2, obj2);
  }, items7);
  const items8 = [tmp3.profileContent, stateFromStores1, num, activeProfileTabSection === customStatusActivity.WISHLIST, user.id];
  callback4 = obj6.useCallback(() => {
    let items;
    let tmp15;
    let tmp4;
    let tmp4Result;
    let tmp8;
    const obj = { style: closure_5.profileContent, children: items };
    const tmp = closure_15;
    const tmp2 = View;
    if (null == stateFromStores1) {
      tmp4Result = map1(UserProfileWishlistGrid.WishlistEmptyState, {});
      tmp4 = map1;
    } else {
      tmp4 = map1;
      const obj2 = { wishlistId: stateFromStores1, containerWidth: tmp8, isVisible };
      tmp8 = undefined;
      const tmp7 = UserProfileWishlistGridDefault;
      if (0 > 0) {
        tmp8 = num;
      }
      tmp4Result = tmp4(tmp7, obj2);
    }
    items = [tmp4Result, ];
    const obj3 = { userId: user.id, wishlistId: stateFromStores1, containerWidth: tmp15 };
    tmp15 = undefined;
    const tmp14 = UserProfileWishlistSuggestionsGridDefault;
    if (num > 0) {
      tmp15 = num;
    }
    items[1] = tmp4(tmp14, obj3);
    return tmp(tmp2, obj);
  }, items8);
  const items9 = [callback3, callback4, tmp20, user, activeProfileTabSection, containerBackground, containerBorderColor];
  const memo = obj6.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let obj3;
    let obj5;
    const obj = { id: "main", label: intl.string(intl5.t.LXw470), page: callback3() };
    intl = intl5.intl;
    const items = [obj];
    const tmp3 = isMobileWidgetEditingEnabled;
    if (tmp3) {
      const push = items.push;
      const obj2 = { id: "board", label: intl2.string(intl5.t.laViwx), page: map1(YouScreenWidgetsBoardContainer, obj3) };
      intl2 = tmp(1113).intl;
      obj3 = { userId: user.id, activeSection: activeProfileTabSection, containerBackground, containerBorderColor };
      push(obj2);
    }
    const push2 = items.push;
    const obj4 = { id: "activity", label: intl3.string(intl5.t.chq59f), page: map1(YouScreenActivityTabContainer, obj5) };
    intl3 = tmp(1113).intl;
    obj5 = { user, containerBackground, containerBorderColor };
    push2(obj4);
    const push3 = items.push;
    const obj6 = { id: "wishlist", label: intl4.string(intl5.t["7lZ31J"]), page: callback4() };
    intl4 = tmp(1113).intl;
    push3(obj6);
    return items;
  }, items9);
  const tmp4Result9 = tmp4(tmp2[65]);
  const measuredTabItems = tmp4Result9.useMeasuredTabItems(memo);
  ({ items, pageHeights } = measuredTabItems);
  const tmp4Result10 = tmp4(tmp2[66]);
  const obj15 = { pageWidth: num, defaultIndex: activeProfileTabSectionIndex, itemSpacing: tmp(tmp2[19]).space.PX_24, items, onPageChange: handleTabChange };
  segmentedControlState = tmp4Result10.useSegmentedControlState(obj15);
  const items10 = [segmentedControlState, restoreActiveIndex];
  const layoutEffect = obj6.useLayoutEffect(() => {
    restoreActiveIndex(segmentedControlState);
  }, items10);
  const items11 = [MAIN, activeProfileTabSection, navigation, setActiveProfileTabSection];
  const tmp4Result11 = tmp4(tmp2[40]);
  const focusEffect = tmp4Result11.useFocusEffect(obj6.useCallback(() => {
    let closure_0;
    const tmp2 = undefined !== MAIN && tmp !== activeProfileTabSection;
    if (tmp2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        setActiveProfileTabSection(MAIN);
      }, 80);
    }
    return () => {
      if (null != closure_0) {
        const _clearTimeout = clearTimeout;
        clearTimeout(tmp);
      }
      if (!navigation.isFocused()) {
        const parent = obj.getParent();
        let isFocusedResult;
        if (parent != null) {
          isFocusedResult = parent.isFocused();
        }
        if (isFocusedResult) {
          const obj2 = { initialTab: UserProfileSections.MAIN };
          navigation.setParams(obj2);
        }
      }
    };
  }, items11));
  const obj16 = { style, children: ref2(LayerScope, obj26) };
  View = tmp(tmp2[67]).View;
  const obj17 = { style: items12, children: items13 };
  items12 = [tmp3.profileContentWrapper, { paddingTop: 0 }];
  const obj18 = { user, backgroundColor: avatarBackground, statusStyle: { backgroundColor: statusBackground }, animate: flag };
  LayerScope = tmp4(tmp2[68]).LayerScope;
  items13 = [ref2(shouldShowExpiringTrialOfferCard, obj18), , , ];
  const obj19 = { ref: ref1, customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: items14, emojiOnlyStyle: tmp3.emojiOnlyCustomStatusBubble, editEnabled: true, placeholderText: labelResult, prompt: obj8 };
  items14 = [, ];
  ({ customStatusBubble: arr14[0], customStatusBubbleInset: arr14[1] } = tmp3);
  items13[1] = ref2(tmp(tmp2[69]), obj19);
  let isLoaded;
  const tmp44 = num;
  if (tmp6 != null) {
    isLoaded = tmp6.isLoaded;
  }
  const obj20 = { isProfileLoaded: true === isLoaded, orbWalletEntryRowRef: ref2, isMainTabActive: activeProfileTabSection === MAIN2, navigateToProfileCustomization, initialEditingTab: WIDGETS, primaryInfoProps: obj21 };
  obj21 = { user, pronouns, badges: tmp8, badgeContainerBackground: containerBackground, onPressDisplayName: callback, displayNameAccessibilityHint: "" + formatToPlainStringResult + ", " + intl2.string(tmp4(tmp2[26]).t.C6COaT), themeType: UserProfileThemeTypes.YOU_SCREEN, showChevron: true, canOpenBadgeDirectory: true };
  pronouns = undefined;
  if (tmp6 != null) {
    pronouns = tmp6.pronouns;
  }
  let intl = tmp4(tmp2[26]).intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj22 = { status: tmp4Result12.getStatusLabel(stateFromStores) };
  const prop = tmp4(tmp2[26]).t["er+FRD"];
  tmp4Result12 = tmp4(tmp2[70]);
  formatToPlainStringResult = formatToPlainString(prop, obj22);
  intl2 = tmp4(tmp2[26]).intl;
  items13[2] = ref2(tmp44, obj20);
  const obj23 = { style: { flex: 1 }, ref, onLayout, children: items15 };
  const obj24 = { style: tmp3.profileTablist, children: ref2(Tabs, obj25) };
  obj25 = { state: segmentedControlState, variant: str };
  str = undefined;
  Tabs = tmp4(tmp2[71]).Tabs;
  if (null != primaryColor) {
    str = "overlay";
  }
  obj26 = { zIndex: 1, children: c15(closure_5, obj17) };
  items15 = [ref2(closure_5, obj24), ref2(tmp(tmp2[65]), { state: segmentedControlState, pageHeights, scrollPosition, scrollViewRef })];
  items13[3] = c15(closure_5, obj23);
  return ref2(View, obj16);
};
