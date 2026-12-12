// Module ID: 17412
// Function ID: 17413
// Name: GuildRoleSubscriptionMemberPreview
// Dependencies: [19, 17, 1389, 21, 5244, 575, 1113, 504, 5857, 1416, 7700, 5958, 5762, 1089, 1188, 7717, 17413, 2]
// Exports: GuildRoleSubscriptionMemberPreview

// Module 17412 (GuildRoleSubscriptionMemberPreview)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import utils_ColorUtilsAll from "utils/ColorUtils" /* 1089 */;
import intl2 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import Text_Text from "Text/Text" /* 5762 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5857 */;
import FastImageDefault from "FastImage" /* 5958 */;
import RoleIconUtils from "RoleIconUtils" /* 7700 */;
import RoleIconDefault from "RoleIcon" /* 7717 */;
import getGuildRoleSubscriptionPreviewTimeDefault from "getGuildRoleSubscriptionPreviewTime" /* 17413 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, avatar: { width: 40, height: 40, borderRadius: 20 }, content: obj3, contextRow: { flexDirection: "row", alignItems: "center" } };
obj2 = { flexDirection: "row", padding: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.xs, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { marginStart: nativeDefault.space.PX_16 };
let closure_9 = createStyles(obj);
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/listing_elements/GuildRoleSubscriptionMemberPreview.tsx");

export function GuildRoleSubscriptionMemberPreview(content) {
  let currentUser;
  let guildId;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let obj11;
  let obj7;
  let role;
  let style;
  let textStyle;
  content = content.content;
  if (content === undefined) {
    const intl = intl2.intl;
    content = intl.string(intl2.t["6OSasb"]);
  }
  ({ guildId, role } = content);
  ({ style, textStyle } = content);
  const tmp3 = closure_9();
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  NicknameUtilsDefault;
  if (null == role) {
    return null;
  } else {
    let avatarURL;
    const makeSource = AvatarUtilsDefault.makeSource;
    AvatarUtilsDefault;
    if (stateFromStores != null) {
      avatarURL = stateFromStores.getAvatarURL(guildId, 40);
    }
    if (avatarURL == null) {
      const tmp6Result2 = AvatarUtilsDefault;
      avatarURL = tmp6Result2.getDefaultAvatarURL(undefined, undefined);
    }
    const source = makeSource(avatarURL);
    const tmp4Result = RoleIconUtils;
    const roleIconData = tmp4Result.getRoleIconData(role, 16);
    const obj2 = { style: items1, children: items2 };
    items1 = [tmp3.container, style];
    const color = role.color;
    const obj3 = { style: tmp3.avatar, source };
    items2 = [metroRequire(FastImageDefault, obj3), ];
    const obj4 = { style: tmp3.content, children: items5 };
    const obj5 = { style: tmp3.contextRow, children: items3 };
    const obj6 = { variant: "body-md/semibold", color: "interactive-text-active", style: obj7, children: tmp8 };
    obj7 = { color: obj11.int2hex(color) };
    const Text = tmp4(5762).Text;
    obj11 = utils_ColorUtilsAll;
    items3 = [metroRequire(Text, obj6), , , ];
    let tmp12Result = null;
    if (null != roleIconData) {
      const obj8 = { children: items4 };
      items4 = [metroRequire(native.Spacer, { size: 4 }), ];
      const obj9 = { name: role.name, src: null, unicodeEmoji: null, size: 16 };
      ({ customIconSrc: obj13.src, unicodeEmoji: obj13.unicodeEmoji } = roleIconData);
      items4[1] = metroRequire(RoleIconDefault, obj9);
      tmp12Result = tmp12(metroImportDefault, obj8);
    }
    items3[1] = tmp12Result;
    items3[2] = metroRequire(native.Spacer, { size: 8 });
    const obj10 = { variant: "body-xs/medium", color: "text-muted", children: getGuildRoleSubscriptionPreviewTimeDefault() };
    const Text2 = tmp4(5762).Text;
    items3[3] = metroRequire(Text2, obj10);
    items5 = [metroImportAll(View, obj5), ];
    const obj12 = { variant: "body-md/normal", color: "text-default", style: textStyle, children: content };
    items5[1] = metroRequire(Text_Text.Text, obj12);
    items2[1] = metroImportAll(View, obj4);
    return metroImportAll(View, obj2);
  }
}
