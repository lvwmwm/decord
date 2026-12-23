// Module ID: 17044
// Function ID: 17045
// Name: UserProfileEditableTileNameplateButton
// Dependencies: [19, 8899, 5311, 21, 504, 8907, 2118, 12284, 5834, 17045, 2128, 17048, 1114, 17049, 9760, 9035, 1189, 2]
// Exports: default

// Module 17044 (UserProfileEditableTileNameplateButton)
import Fragment from "Fragment" /* 21 */;
import utils from "utils" /* 2118 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8899 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileNameplateButton.tsx");

export default function UserProfileEditableTileNameplateButton(user) {
  let guildNameplate;
  let pendingNameplate;
  let tmpResult6;
  user = user.user;
  const guildId = user.guildId;
  guildNameplate = undefined;
  let profilePreviewValue;
  let tmp = user;
  let tmp2 = guildNameplate;
  const disabled = user.disabled;
  let obj = user(guildNameplate[4]);
  const items = [UserProfileSettingsStore, GuildMemberStore];
  const items1 = [guildId, user.id];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let tmp2;
    const obj = { pendingNameplate: UserProfileSettingsStore.getPendingChanges(guildId).pendingNameplate, guildNameplate: tmp2 };
    tmp2 = null;
    const tmp = guildId;
    if (null != guildId) {
      const member = GuildMemberStore.getMember(tmp, user.id);
      let nameplate;
      if (member != null) {
        const collectibles = member.collectibles;
        if (collectibles != null) {
          nameplate = collectibles.nameplate;
        }
      }
      tmp2 = nameplate;
    }
    return obj;
  }, items1);
  ({ pendingNameplate, guildNameplate } = stateFromStoresObject);
  let collectibles = user.collectibles;
  let nameplate;
  if (collectibles != null) {
    nameplate = collectibles.nameplate;
  }
  let tmp5 = pendingNameplate;
  if (undefined === pendingNameplate) {
    let tmp6 = nameplate;
    if (null != guildId) {
      tmp6 = guildNameplate;
    }
    tmp5 = tmp6;
  }
  guildNameplate = tmp5;
  const tmpResult = tmp(tmp2[5]);
  profilePreviewValue = tmpResult.getProfilePreviewValue({ userValue: nameplate, guildValue: guildNameplate, pendingValue: pendingNameplate, guildId });
  const items2 = [profilePreviewValue];
  const memo = profilePreviewValue.useMemo(() => {
    const obj = utils;
    return obj.getNameplateData(profilePreviewValue);
  }, items2);
  let skuId;
  const useFetchCollectiblesProduct = tmp(tmp2[7]).useFetchCollectiblesProduct;
  tmp(tmp2[7]);
  const obj3 = profilePreviewValue;
  if (profilePreviewValue != null) {
    skuId = profilePreviewValue.skuId;
  }
  const items3 = [user, tmp5, guildId];
  const product = useFetchCollectiblesProduct(skuId).product;
  const callback = obj3.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    const obj2 = { user, currentNameplate: guildNameplate, guildId };
    obj.openLazy(asyncRequire(17045, dependencyMap.paths), "Edit Nameplate", obj2);
  }, items3);
  guildId(tmp2[11]);
  const intl = tmp(tmp2[12]).intl;
  const obj4 = { nameplatePreview: profilePreviewValue, productName: tmpResult6.getProductName(product), hasPendingSelection: null != pendingNameplate };
  const getNameplateAccessibleValue = tmp(tmp2[13]).getNameplateAccessibleValue;
  tmp(tmp2[13]);
  tmpResult6 = tmp(tmp2[14]);
  ({ width: 120, avatarSize: tmp(tmp2[16]).AvatarSizes.REFRESH_MEDIUM_32, nameplate: memo });
  const NameplateDummyUserPreview = tmp(tmp2[15]).NameplateDummyUserPreview;
  return <tmp12 variant="bar" onPress={callback} disabled={disabled} accessibilityLabel={intl.string(tmp(tmp2[12]).t.x5CoXR)} accessibilityValue={getNameplateAccessibleValue(obj4)}>{null}</tmp12>;
};
