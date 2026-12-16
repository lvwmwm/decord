// Module ID: 17043
// Function ID: 17044
// Name: FamilyCenterActivityBanner
// Dependencies: [19, 17, 21, 17044, 17045, 17046, 17047, 5310, 8418, 12744, 17048, 575, 12743, 1114, 2889, 6027, 7027, 5831, 2]
// Exports: default

// Module 17043 (FamilyCenterActivityBanner)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import _modDef2889 from "module_2889" /* 2889 */;
import Text_Text from "Text/Text" /* 5831 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native2 from "react-native" /* 7027 */;
import useUserLinks from "useUserLinks" /* 8418 */;
import useAgeSpecificText3 from "useAgeSpecificText" /* 12743 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12744 */;
import _modDef17044 from "module_17044" /* 17044 */;
import _modDef17045 from "module_17045" /* 17045 */;
import _modDef17046 from "module_17046" /* 17046 */;
import _modDef17047 from "module_17047" /* 17047 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let tmp2;
const FamilyCenterBannerButton = tmp2(17048);
function FamilyCenterActivityBannerButton() {
  let tmp2Result;
  const tmp = closure_8();
  obj = useUserLinks;
  const hasActiveLinks = obj.useHasActiveLinks();
  const tmp5 = useIsParentExperienceDefault();
  let tmp7Result = null;
  const obj2 = useUserLinks;
  if (!obj2.useHasMaxConnections()) {
    if (!tmp5) {
      const obj3 = { style: tmp.container, children: React3(tmp5 ? tmp2Result.FamilyCenterParentQRCodeButton : tmp2Result.FamilyCenterTeenQRCodeButton, {}) };
      tmp2Result = FamilyCenterBannerButton;
      tmp7Result = tmp7(View, obj3);
    } else {
      tmp7Result = null;
    }
  }
  return tmp7Result;
}
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17044 };
obj[1] = obj2;
let obj3 = { uri: _modDef17044 };
obj[2] = obj3;
let obj4 = { uri: _modDef17045 };
obj[3] = obj4;
let obj5 = { 1: null, 2: { uri: _modDef17046 }, 3: null };
({ uri: _modDef17046 });
obj5[2] = { uri: _modDef17046 };
({ uri: _modDef17046 });
obj5[3] = { uri: _modDef17047 };
({ uri: _modDef17047 });
let createStyles = createStyles_mod;
let closure_8 = createStyles.createStyles({ container: { width: "100%" } });
createStyles = createStyles_mod;
createStyles = createStyles.createStyles;
const obj9 = { container: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, marginTop: 16, padding: 24, alignItems: "center", borderRadius: nativeDefault.radii.md, elevation: 2 }, art: { maxWidth: 243, maxHeight: 119, marginBottom: nativeDefault.space.PX_8 }, header: { marginBottom: nativeDefault.space.PX_8, textAlign: "center" }, description: { textAlign: "center" } };
({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, marginTop: 16, padding: 24, alignItems: "center", borderRadius: nativeDefault.radii.md, elevation: 2 });
({ maxWidth: 243, maxHeight: 119, marginBottom: nativeDefault.space.PX_8 });
({ marginBottom: nativeDefault.space.PX_8, textAlign: "center" });
let closure_10 = createStyles(obj9);
let size = size_mod;
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterActivityBanner.tsx");

export default function FamilyCenterActivityBanner() {
  let items;
  let num;
  let num2;
  const tmp2 = useIsParentExperienceDefault();
  const tmp3 = closure_10();
  obj = useUserLinks;
  const hasMaxConnections = obj.useHasMaxConnections();
  const useAgeSpecificText = useAgeSpecificText3.useAgeSpecificText;
  useAgeSpecificText3;
  const intl = intl5.intl;
  const stringResult = intl.string(_modDef2889["T7GyW+"]);
  const intl2 = intl5.intl;
  const ageSpecificText = useAgeSpecificText(stringResult, intl2.string(_modDef2889.goKE2b));
  const useAgeSpecificText2 = useAgeSpecificText3.useAgeSpecificText;
  useAgeSpecificText3;
  const intl3 = intl5.intl;
  const formatResult = intl3.format(_modDef2889.MXjDSv, { articleLink: "https://support.discord.com/hc/articles/14155060633623" });
  const intl4 = intl5.intl;
  const obj2 = { style: tmp3.container, children: items };
  const ageSpecificText2 = useAgeSpecificText2(formatResult, intl4.format(_modDef2889.EMCf6j, { articleLink: "https://support.discord.com/hc/articles/14155043715735" }));
  const tmp15 = FastImageDefault;
  const obj3 = react_native2;
  size = { source: obj3.getAssetSource(tmp2 ? obj : obj5), style: tmp3.art, width: num, height: num2 };
  num = 243;
  const tmp12 = hasOwnProperty;
  const tmp13 = View;
  if (tmp2) {
    num = 185;
  }
  num2 = 119;
  if (tmp2) {
    num2 = 125;
  }
  items = [React3(tmp15, size), , , ];
  const obj4 = { style: tmp3.header, variant: "heading-lg/semibold", children: ageSpecificText };
  items[1] = React3(Text_Text.Text, obj4);
  obj5 = { style: tmp3.description, variant: "body-sm/medium", color: "text-muted", children: ageSpecificText2 };
  items[2] = React3(Text_Text.Text, obj5);
  let tmp14Result = null;
  if (!hasMaxConnections) {
    tmp14Result = tmp14(FamilyCenterActivityBannerButton, {});
  }
  items[3] = tmp14Result;
  return tmp12(tmp13, obj2);
};
