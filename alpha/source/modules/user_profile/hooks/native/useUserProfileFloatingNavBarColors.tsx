// Module ID: 9622
// Function ID: 9623
// Name: useUserProfileFloatingNavBarColors
// Dependencies: [19, 8717, 5193, 5698, 575, 671, 2]
// Exports: default

// Module 9622 (useUserProfileFloatingNavBarColors)
import _modDef671 from "module_671" /* 671 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

const result = size.fileFinishedImporting("modules/user_profile/hooks/native/useUserProfileFloatingNavBarColors.tsx");

export default function useUserProfileFloatingNavBarColors(arg0) {
  let c1;
  let containerBackground;
  let containerBorderColor;
  let items;
  let items1;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp5;
  ({ theme, primaryColor, secondaryColor } = arg0);
  let gradientSecondaryBackground;
  importDefault = undefined;
  let token;
  let obj = gradientSecondaryBackground(token[1]);
  const userProfileColors = obj.useUserProfileColors({ theme, primaryColor, secondaryColor });
  const tmp = gradientSecondaryBackground;
  gradientSecondaryBackground = userProfileColors.gradientSecondaryBackground;
  ({ containerBackground, containerBorderColor } = userProfileColors);
  let obj2 = gradientSecondaryBackground(token[2]);
  if (!obj2.isThemeLight(theme)) {
    tmp5 = containerBackground;
  } else {
    let tmp4 = null;
    tmp5 = null;
    if (null != primaryColor) {
      tmp5 = null;
    }
  }
  importDefault = tmp5;
  const tmpResult = tmp(token[3]);
  token = tmpResult.useToken(require("native").colors.BACKGROUND_SURFACE_HIGH);
  const obj3 = {
    baseColor: react.useMemo(() => {
      let hexResult1;
      if (null == c1) {
        hexResult1 = token;
      } else {
        const mix = _modDef671.mix;
        const obj = _modDef671(c1);
        const hexResult = obj.hex("rgb");
        const obj2 = _modDef671(c1);
        const mixResult = mix(gradientSecondaryBackground, hexResult, obj2.alpha(), "rgb");
        hexResult1 = mixResult.hex("rgb");
      }
      return hexResult1;
    }, items),
    borderColor: containerBorderColor,
    gradientProps: react.useMemo(() => {
      let items;
      const obj = { start: { x: 0, y: 0 }, end: { x: 0, y: 1 }, colors: items };
      items = [, ];
      const obj2 = _modDef671(gradientSecondaryBackground);
      const alphaResult = obj2.alpha(0);
      items[0] = alphaResult.hex();
      const obj4 = _modDef671(gradientSecondaryBackground);
      const alphaResult1 = obj4.alpha(1);
      items[1] = alphaResult1.hex();
      return obj;
    }, items1)
  };
  items = [token, gradientSecondaryBackground, tmp5];
  items1 = [gradientSecondaryBackground];
  return obj3;
};
