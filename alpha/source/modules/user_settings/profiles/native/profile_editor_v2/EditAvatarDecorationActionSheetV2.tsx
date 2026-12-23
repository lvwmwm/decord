// Module ID: 8893
// Function ID: 8894
// Name: EditAvatarDecorationActionSheetV2
// Dependencies: [19, 21, 8892, 1189, 8894, 8898, 8904, 8905, 8906, 8907, 2121, 8908, 1114, 7861, 15286, 9030, 2]
// Exports: default

// Module 8893 (EditAvatarDecorationActionSheetV2)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1189 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2121 */;
import useShopProductItems from "useShopProductItems" /* 8906 */;
import ProfileCustomizationUtils from "ProfileCustomizationUtils" /* 8907 */;
import CutoutableAvatarDecorationDefault from "CutoutableAvatarDecoration" /* 9030 */;
import CollectiblesProductOptionTile2 from "CollectiblesProductOptionTile" /* 15286 */;
import react_mod from "react" /* 19 */;
import AvatarDecorationUtils from "avatar_decorations/AvatarDecorationUtils" /* 8892 */;
import size from "module_2" /* 2 */;

let react = react_mod;
let jsx = Fragment.jsx;
const decorationSizeForAvatarSize = AvatarDecorationUtils.getDecorationSizeForAvatarSize(native.AvatarSizes.XXLARGE);
const OptionComponent = react.memo(function AvatarDecorationOption(item) {
  let isSelected;
  let onSelect;
  item = item.item;
  ({ size, isSelected, onSelect } = item);
  const items = [onSelect, item];
  const callback = react.useCallback(() => onSelect(item), items);
  const CollectiblesProductOptionTile = CollectiblesProductOptionTile2.CollectiblesProductOptionTile;
  ({ avatarDecoration: item, size: Math.min(closure_5, size), animate: isSelected });
  CutoutableAvatarDecorationDefault;
  return <CollectiblesProductOptionTile skuId={item.skuId} size={size} isSelected={isSelected} onSelect={callback} imageDescription={item.label}>{null}</CollectiblesProductOptionTile>;
});
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/EditAvatarDecorationActionSheetV2.tsx");

export default function EditAvatarDecorationActionSheetV2(arg0) {
  let analyticsLocations;
  let closure_3;
  let closure_4;
  let guildId;
  let user;
  ({ user, guildId, analyticsLocations } = arg0);
  let applySelection;
  let revertSelection;
  const tmp3 = applySelection(revertSelection[4])();
  const tmp4 = applySelection(revertSelection[5])({ user, guildId });
  const selectedSkuId = tmp4.selectedSkuId;
  const tmp = applySelection;
  applySelection = tmp4.applySelection;
  revertSelection = tmp4.revertSelection;
  const selectAvatarDecoration = tmp4.selectAvatarDecoration;
  const tmp5 = applySelection(revertSelection[6])(analyticsLocations);
  react = tmp5;
  const tmp6 = null != guildId && null != applySelection(revertSelection[7])(user.avatarDecoration);
  jsx = tmp6;
  const items = [revertSelection];
  const effect = react.useEffect(() => revertSelection, items);
  const items1 = [applySelection, selectedSkuId, tmp6, tmp5];
  const callback = react.useCallback((arg0) => {
    const obj = useShopProductItems;
    const purchasedItem = obj.getPurchasedItem(arg0, "firstAvatarDecoration");
    applySelection(purchasedItem);
    let skuId;
    if (purchasedItem != null) {
      skuId = purchasedItem.skuId;
    }
    if (skuId == null) {
      skuId = selectedSkuId;
    }
    const tmpResult = ProfileCustomizationUtils;
    const result = tmpResult.announceAvatarDecorationChange(null != skuId, closure_4);
    if (null != skuId) {
      const obj2 = { type: CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION, skuId };
      closure_3(obj2);
    }
  }, items1);
  const CollectiblesSelectionGridActionSheet = selectedSkuId(tmp2[11]).CollectiblesSelectionGridActionSheet;
  const intl = selectedSkuId(tmp2[12]).intl;
  return <CollectiblesSelectionGridActionSheet title={intl.string(selectedSkuId(revertSelection[12]).t["7v0T9P"])} user={user} guildId={guildId} analyticsLocations={analyticsLocations} analyticsSource={tmp(revertSelection[13]).EDIT_AVATAR_DECORATION_SHEET} sections={tmp3} selectedSkuId={selectedSkuId} onSelect={selectAvatarDecoration} onApply={callback} onClose={revertSelection} OptionComponent={OptionComponent} />;
};
