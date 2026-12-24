// Module ID: 8912
// Function ID: 8913
// Name: CollectiblesNoneOptionTile
// Dependencies: [19, 21, 5396, 575, 1114, 8913, 1189, 8915, 5923, 2]
// Exports: CollectiblesNoneOptionTile

// Module 8912 (CollectiblesNoneOptionTile)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import AssetRegistryDefault from "AssetRegistry" /* 8915 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { icon: { flexShrink: 1 }, label: obj2 };
obj2 = { flexShrink: 0, marginTop: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_4, textAlign: "center" };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesNoneOptionTile.tsx");

export function CollectiblesNoneOptionTile(isGuildProfile) {
  let isSelected;
  let items;
  let onSelect;
  let stringResult;
  let tmp6;
  let flag = isGuildProfile.isGuildProfile;
  ({ size, isSelected, onSelect } = isGuildProfile);
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_5();
  const intl = intl2.intl;
  const string = intl.string;
  const t = intl2.t;
  if (flag) {
    stringResult = string(t.CHf9iJ);
    tmp6 = tmp2;
  } else {
    stringResult = string(t.PoWNfe);
    tmp6 = tmp2;
  }
  const obj = { size, isSelected, onSelect, name: stringResult, children: items };
  const CollectiblesOptionTile = tmp6(8913).CollectiblesOptionTile;
  const obj2 = { source: AssetRegistryDefault, size: tmp6(1189).IconSizes.LARGE, style: tmp.icon, resizeMode: "contain" };
  const Icon = tmp6(1189).Icon;
  items = [_false(Icon, obj2), ];
  const obj3 = { variant: "body-sm/medium", color: "mobile-text-heading-primary", style: tmp.label, maxFontSizeMultiplier: 2, children: stringResult };
  items[1] = _false(tmp6(5923).Text, obj3);
  return React3(CollectiblesOptionTile, obj);
}
