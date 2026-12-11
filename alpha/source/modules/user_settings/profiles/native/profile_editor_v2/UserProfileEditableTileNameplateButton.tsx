// Module ID: 16563
// Function ID: 16564
// Name: UserProfileEditableTileNameplateButton
// Dependencies: [19, 8700, 21, 504, 8706, 2115, 11833, 5668, 16564, 2125, 16567, 1113, 16568, 9551, 8830, 1188, 2]
// Exports: default

// Module 16563 (UserProfileEditableTileNameplateButton)
import Fragment from "Fragment" /* 21 */;
import utils from "utils" /* 2115 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8700 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileNameplateButton.tsx");

export default function UserProfileEditableTileNameplateButton(user) {
  let pendingChanges;
  let tmpResult6;
  user = user.user;
  let profilePreviewValue;
  const disabled = user.disabled;
  let obj = user(profilePreviewValue[3]);
  const items = [UserProfileSettingsStore];
  let stateFromStores = obj.useStateFromStores(items, () => pendingChanges.getPendingChanges().pendingNameplate);
  const collectibles = user.collectibles;
  let nameplate;
  if (collectibles != null) {
    nameplate = collectibles.nameplate;
  }
  let tmp5 = nameplate;
  if (undefined !== stateFromStores) {
    tmp5 = stateFromStores;
  }
  stateFromStores = tmp5;
  const tmpResult = user(profilePreviewValue[4]);
  profilePreviewValue = tmpResult.getProfilePreviewValue({ userValue: nameplate, pendingValue: stateFromStores });
  const items1 = [profilePreviewValue];
  const memo = react.useMemo(() => {
    const obj = utils;
    return obj.getNameplateData(profilePreviewValue);
  }, items1);
  let skuId;
  const useFetchCollectiblesProduct = user(profilePreviewValue[6]).useFetchCollectiblesProduct;
  user(profilePreviewValue[6]);
  const obj3 = react;
  if (profilePreviewValue != null) {
    skuId = profilePreviewValue.skuId;
  }
  const items2 = [user, tmp5];
  const product = useFetchCollectiblesProduct(skuId).product;
  const callback = obj3.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    const obj2 = { user, currentNameplate: stateFromStores };
    obj.openLazy(asyncRequire(16564, dependencyMap.paths), "Edit Nameplate", obj2);
  }, items2);
  stateFromStores(profilePreviewValue[10]);
  const intl = tmp(tmp2[11]).intl;
  const obj4 = { nameplatePreview: profilePreviewValue, productName: tmpResult6.getProductName(product), hasPendingSelection: null != stateFromStores };
  const getNameplateAccessibleValue = user(profilePreviewValue[12]).getNameplateAccessibleValue;
  user(profilePreviewValue[12]);
  tmpResult6 = user(profilePreviewValue[13]);
  ({ width: 120, avatarSize: user(profilePreviewValue[15]).AvatarSizes.REFRESH_MEDIUM_32, nameplate: memo });
  const NameplateDummyUserPreview = tmp(tmp2[14]).NameplateDummyUserPreview;
  return <tmp11 variant="bar" onPress={callback} disabled={disabled} accessibilityLabel={intl.string(user(profilePreviewValue[11]).t.x5CoXR)} accessibilityValue={getNameplateAccessibleValue(obj4)}>{null}</tmp11>;
};
