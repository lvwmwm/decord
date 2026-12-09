// Module ID: 16481
// Function ID: 16482
// Name: UserProfilePrimaryGuildEditButton
// Dependencies: [19, 17, 5057, 8375, 21, 5186, 575, 504, 16482, 14553, 8645, 8644, 5617, 16483, 2124, 1113, 16484, 9306, 5708, 1381, 16485, 6651, 2]
// Exports: default

// Module 16481 (UserProfilePrimaryGuildEditButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import GuildTagConstants from "GuildTagConstants" /* 8375 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
const View = react_native.View;
const GuildTagBadgeSize = GuildTagConstants.GuildTagBadgeSize;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { tag: obj2, refreshTag: obj3, refreshName: { flexShrink: 1 } };
obj2 = { paddingHorizontal: 6, paddingVertical: 2, columnGap: 4, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, columnGap: nativeDefault.space.PX_4, borderWidth: 1, borderRadius: nativeDefault.radii.sm, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePrimaryGuildEditButton.tsx");

export default function UserProfilePrimaryGuildEditButton(tagStyle) {
  let disabled;
  let intl2;
  let intl3;
  let isUserProfileEditingRefresh;
  let items2;
  let items3;
  let obj12;
  let obj5;
  let obj9;
  let pendingPrimaryGuildId;
  let tmp23Result;
  let tmp23Result2;
  let tmp31;
  let tmp33;
  let user;
  ({ user, disabled, pendingPrimaryGuildId, isUserProfileEditingRefresh } = tagStyle);
  tagStyle = tagStyle.tagStyle;
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  pendingPrimaryGuildId = undefined;
  let userAvailableGuildsWithTags;
  function handleSelectPrimaryGuild(primaryGuildId) {
    const obj = isUserProfileEditingRefresh(userAvailableGuildsWithTags[11]);
    const obj2 = { primaryGuildId };
    obj.setPendingChanges(obj2);
  }
  const containerRef = tagStyle.containerRef;
  const tmp = closure_8();
  if (undefined === pendingPrimaryGuildId) {
    const primaryGuild = user.primaryGuild;
    let identityEnabled;
    if (primaryGuild != null) {
      identityEnabled = primaryGuild.identityEnabled;
    }
    let tmp4 = null;
    if (identityEnabled) {
      const primaryGuild2 = user.primaryGuild;
      let identityGuildId;
      if (primaryGuild2 != null) {
        identityGuildId = primaryGuild2.identityGuildId;
      }
      tmp4 = identityGuildId;
    }
    pendingPrimaryGuildId = tmp4;
  }
  let obj = isUserProfileEditingRefresh(userAvailableGuildsWithTags[7]);
  const items = [GuildStore];
  const items1 = [pendingPrimaryGuildId];
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(pendingPrimaryGuildId), items1);
  let obj2 = isUserProfileEditingRefresh(userAvailableGuildsWithTags[8]);
  userAvailableGuildsWithTags = obj2.useUserAvailableGuildsWithTags();
  const obj3 = isUserProfileEditingRefresh(userAvailableGuildsWithTags[9]);
  userAvailableGuildsWithTags.length > 0 || obj3.useGuildTagCreationUpsell("UserProfilePrimaryGuildEditButton").isUpsellVisible;
  const tmp6Result = isUserProfileEditingRefresh(userAvailableGuildsWithTags[10]);
  const userPrimaryGuild = tmp6Result.getUserPrimaryGuild(user.primaryGuild);
  if (null != user) {
    let name;
    let profile;
    if (stateFromStores != null) {
      profile = stateFromStores.profile;
    }
    let tag;
    if (profile != null) {
      tag = profile.tag;
    }
    if (tag == null) {
      let tag1;
      if (null == stateFromStores && null != pendingPrimaryGuildId && pendingPrimaryGuildId === userPrimaryGuild.guildId) {
        tag1 = userPrimaryGuild.tag;
      }
      tag = tag1;
    }
    let badge;
    if (profile != null) {
      badge = profile.badge;
    }
    if (badge == null) {
      let badge1;
      if (null == stateFromStores && null != pendingPrimaryGuildId && pendingPrimaryGuildId === userPrimaryGuild.guildId) {
        badge1 = userPrimaryGuild.badge;
      }
      badge = badge1;
    }
    let guildTagBadgeUrl = null != pendingPrimaryGuildId;
    if (guildTagBadgeUrl) {
      const tmp6Result3 = isUserProfileEditingRefresh(userAvailableGuildsWithTags[10]);
      guildTagBadgeUrl = tmp6Result3.getGuildTagBadgeUrl(pendingPrimaryGuildId, badge, GuildTagBadgeSize.SIZE_24);
    }
    if (null != stateFromStores) {
      name = stateFromStores.name;
    } else {
      const intl = tmp6(tmp7[15]).intl;
      const string = intl.string;
      const t = tmp6(tmp7[15]).t;
      if (null == stateFromStores && null != pendingPrimaryGuildId && pendingPrimaryGuildId === userPrimaryGuild.guildId) {
        name = string(t.dtwqPR);
      } else {
        name = string(t.ECv270);
      }
    }
    let combined = name;
    if (null != tag) {
      const _HermesInternal = HermesInternal;
      combined = "" + name + ", " + tag;
    }
    function handleOpenSelectPrimaryGuild() {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { availableGuilds: userAvailableGuildsWithTags, selectedGuildId: pendingPrimaryGuildId, onSelectGuild: handleSelectPrimaryGuild, isUserProfileEditingRefresh };
      obj.openLazy(asyncRequire(16483, dependencyMap.paths), "UserPrimaryGuildListBottomSheet", obj2);
    }
    if (isUserProfileEditingRefresh) {
      let str3;
      const obj4 = { ref: containerRef, children: tmp31(tmp33, obj5) };
      obj5 = { label: intl3.string(isUserProfileEditingRefresh(userAvailableGuildsWithTags[15]).t["DUD+5n"]), onPress: handleOpenSelectPrimaryGuild, accessibilityValueText: combined, disabled, children: items2 };
      tmp33 = pendingPrimaryGuildId(userAvailableGuildsWithTags[16]);
      intl3 = tmp6(tmp7[15]).intl;
      let tmp29Result = null;
      const tmp30 = handleSelectPrimaryGuild;
      tmp31 = closure_7;
      if (null != tag) {
        const obj6 = { containerStyles: tmp.refreshTag, guildTag: tag, guildBadge: guildTagBadgeUrl, badgeSize: GuildTagBadgeSize.SIZE_14, textVariant: "body-xs/medium", textColor: "text-default" };
        tmp29Result = tmp29(tmp6(tmp7[17]).BaseGuildTagChiplet, obj6);
      }
      items2 = [tmp29Result, ];
      const Text = tmp6(tmp7[18]).Text;
      if (null != stateFromStores) {
        str3 = "text-default";
      } else {
        str3 = "input-placeholder-text-default";
      }
      const obj7 = { variant: "body-md/medium", color: str3, lineClamp: 1, style: tmp.refreshName, children: name };
      items2[1] = closure_6(Text, obj7);
      return closure_6(tmp30, obj4);
    } else {
      let num = 4;
      const tmp6Result4 = isUserProfileEditingRefresh(userAvailableGuildsWithTags[19]);
      if (tmp6Result4.isAndroid()) {
        num = 1;
      }
      const sum = tmp6(tmp7[18]).TextStyleSheet["body-md/semibold"].fontSize + num;
      const obj8 = { label: intl2.string(isUserProfileEditingRefresh(userAvailableGuildsWithTags[15]).t["DUD+5n"]), buttonText: name, accessibilityValue: obj9, onPress: handleOpenSelectPrimaryGuild, leading: tmp23Result, trailing: tmp23Result2, disabled };
      const UserProfileEditFormButton = tmp6(tmp7[20]).UserProfileEditFormButton;
      intl2 = tmp6(tmp7[15]).intl;
      tmp23Result = null;
      obj9 = { text: combined };
      if (null != stateFromStores) {
        const obj10 = { guild: stateFromStores, size: isUserProfileEditingRefresh(userAvailableGuildsWithTags[21]).GuildIconSizes.LARGE };
        const tmp26 = pendingPrimaryGuildId(userAvailableGuildsWithTags[21]);
        tmp23Result = tmp23(tmp26, obj10);
      }
      tmp23Result2 = null;
      if (null != tag) {
        const obj11 = { containerStyles: items3, textStyle: obj12, guildTag: tag, guildBadge: guildTagBadgeUrl, badgeSize: GuildTagBadgeSize.SIZE_16, textVariant: "body-md/semibold", textColor: "text-default" };
        items3 = [tmp.tag, tagStyle];
        obj12 = { lineHeight: sum };
        tmp23Result2 = tmp23(tmp6(tmp7[17]).BaseGuildTagChiplet, obj11);
      }
      return closure_6(UserProfileEditFormButton, obj8);
    }
  }
  return null;
};
