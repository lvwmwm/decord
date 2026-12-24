// Module ID: 7882
// Function ID: 7883
// Name: VerifiedRoleIcon
// Dependencies: [19, 17, 1071, 21, 5398, 575, 7883, 7866, 7885, 6130, 2]
// Exports: default

// Module 7882 (VerifiedRoleIcon)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import useRoleIconProps2 from "useRoleIconProps" /* 7866 */;
import getIconColorOnRoleColor from "getIconColorOnRoleColor" /* 7883 */;
import RoleIconDefault from "RoleIcon" /* 7885 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let tmp3;
const LinkIcon = tmp3(6130);
const View = react_native.View;
({ DEFAULT_ROLE_COLOR_HEX: closure_4, EMPTY_STRING_SNOWFLAKE_ID: hasOwnProperty } = Constants);
const jsx = Fragment.jsx;
let obj = { iconContainer: obj2 };
obj2 = { alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/connections/native/VerifiedRoleIcon.tsx");

export default function VerifiedRoleIcon(arg0) {
  let displayRoleIcon;
  let guildId;
  let items;
  let role;
  let roleColor;
  let roleId;
  let style;
  ({ role, roleId, roleColor, size } = arg0);
  ({ guildId, style, displayRoleIcon } = arg0);
  const tmp = closure_7();
  if (roleColor == null) {
    let colorString;
    if (role != null) {
      colorString = role.colorString;
    }
    roleColor = colorString;
  }
  if (roleColor == null) {
    roleColor = React3;
  }
  const diff = size - size / 8 * 2;
  const obj = getIconColorOnRoleColor;
  const iconColorOnRoleColor = obj.getIconColorOnRoleColor(roleColor);
  const obj2 = { guildId, roleId, size: diff };
  const useRoleIconProps = useRoleIconProps2.useRoleIconProps;
  useRoleIconProps2;
  if (roleId == null) {
    let id;
    if (role != null) {
      id = role.id;
    }
    roleId = id;
  }
  if (roleId == null) {
    roleId = hasOwnProperty;
  }
  const roleIconProps = useRoleIconProps(obj2);
  const obj3 = { style: items, children: null };
  items = [style, tmp.iconContainer, { width: size, height: size, backgroundColor: roleColor }];
  if (false !== displayRoleIcon) {
    let tmp10Result;
    if (null != roleIconProps) {
      const obj4 = {};
      const tmp14 = RoleIconDefault;
      const merged = Object.assign(roleIconProps);
      tmp10Result = tmp10(tmp14, obj4);
    }
    obj3.children = tmp10Result;
    return <tmp11 {...obj3} />;
  }
  const obj5 = { style: { width: diff, height: diff }, size: "custom", color: iconColorOnRoleColor };
  tmp10Result = tmp10(LinkIcon.LinkIcon, obj5);
};
