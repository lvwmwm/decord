// Module ID: 16757
// Function ID: 16758
// Name: UserProfileEditableTileBannerColorButton
// Dependencies: [19, 17, 21, 5315, 8895, 16755, 8788, 8978, 575, 12706, 8806, 16745, 1114, 1089, 2]
// Exports: default

// Module 16757 (UserProfileEditableTileBannerColorButton)
import Fragment from "Fragment" /* 21 */;
import showCustomColorPickerActionSheetDefault from "showCustomColorPickerActionSheet" /* 12706 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let closure_4;
let obj2;
({ View: closure_4, StyleSheet } = react_native);
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { preview: obj2 };
createStyles = createStyles.createStyles;
obj2 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerColorButton.tsx");

export default function UserProfileEditableTileBannerColorButton(user) {
  let obj6;
  user = user.user;
  let automaticColor;
  let avatarColors;
  const disabled = user.disabled;
  let tmp = closure_6();
  let tmp2 = automaticColor(avatarColors[4])(user.id);
  const tmp3 = automaticColor(avatarColors[5])(user, tmp2);
  const bannerColor = tmp3.bannerColor;
  automaticColor = tmp3.automaticColor;
  const pendingAvatarSrc = tmp3.pendingAvatarSrc;
  const useAvatarColors = bannerColor(avatarColors[6]).useAvatarColors;
  bannerColor(avatarColors[6]);
  let obj = bannerColor(avatarColors[7]);
  const profileAvatarURL = obj.getProfileAvatarURL(user, undefined, pendingAvatarSrc);
  avatarColors = useAvatarColors(profileAvatarURL, automaticColor(avatarColors[8]).unsafe_rawColors.PRIMARY_530, false);
  const items = [automaticColor, avatarColors, bannerColor];
  const callback = react.useCallback(() => {
    const obj = {
      color: bannerColor,
      suggestedColors: avatarColors,
      onSelect(arg0) {
        let tmp2 = null;
        const setPendingChanges = bannerColor(avatarColors[10]).setPendingChanges;
        bannerColor(avatarColors[10]);
        if (arg0 !== automaticColor) {
          tmp2 = arg0;
        }
        setPendingChanges({ accentColor: tmp2 });
      },
      onDismiss() {

      }
    };
    const tmp = showCustomColorPickerActionSheetDefault(obj);
  }, items);
  automaticColor(avatarColors[11]);
  const intl = bannerColor(avatarColors[12]).intl;
  const items1 = [tmp.preview, ];
  const obj3 = bannerColor(avatarColors[13]);
  const obj5 = { backgroundColor: obj6.int2hex(bannerColor) };
  items1[1] = obj5;
  obj6 = bannerColor(avatarColors[13]);
  return <tmp8 variant="bar" onPress={callback} disabled={disabled} accessibilityLabel={intl.string(bannerColor(avatarColors[12]).t["/X3fkf"])} accessibilityValue={obj3.int2hex(bannerColor)}>{null}</tmp8>;
};
