// Module ID: 21100
// Function ID: 21101
// Name: GuildSettingsRoleItem
// Dependencies: [5, 19, 17, 1071, 21, 5398, 575, 5925, 6899, 7866, 21101, 5833, 1114, 12472, 6800, 5957, 8275, 6141, 21102, 21103, 9431, 7885, 7882, 671, 1089, 7883, 5952, 1258, 7022, 6979, 1189, 11565, 6985, 2771, 2]

// Module 21100 (GuildSettingsRoleItem)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import Text_Text from "Text/Text" /* 5925 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let c1, c2;

let StyleSheet;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
({ View: hasOwnProperty, StyleSheet } = react_native);
const DEFAULT_ROLE_COLOR_HEX = Constants.DEFAULT_ROLE_COLOR_HEX;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let c9 = "body-md/semibold";
let createStyles = createStyles_mod;
let obj = { row: { flexDirection: "row", gap: 4, alignItems: "center" }, everyone: obj2, label: obj3, sparkleIcon: obj4, container: size, gradient: obj5 };
obj2 = { tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: 20, padding: 8 };
createStyles = createStyles.createStyles;
let prop = Text_Text.TextStyleSheet["body-md/semibold"];
let num;
if (prop != null) {
  num = prop.lineHeight;
}
if (num == null) {
  num = 20;
}
obj3 = { lineHeight: num + 1 };
obj4 = { tintColor: nativeDefault.colors.ICON_MUTED };
size = { width: 32, height: 32, borderRadius: nativeDefault.radii.round, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" };
obj5 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_10 = createStyles(obj);
const memoResult = react.memo(function GuildSettingsRoleItem(guildId) {
  let TrashIcon;
  let flag;
  let flag2;
  let found;
  let handlePress;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl7;
  let isEveryoneRole;
  let isFirstRole;
  let isLastRole;
  let items3;
  let items4;
  let items5;
  let locked;
  let numMembers;
  let obj18;
  let obj21;
  let obj22;
  let obj6;
  let obj8;
  let obj9;
  let onLongPress;
  let onMoveUp;
  let sortHandlers;
  let sorting;
  let stringResult;
  let tmp44;
  let tmp5Result8;
  let tmp = importDefault;
  const tmp3 = require("useHasEnhancedRoleColors")(guildId.guildId, null);
  const tmp4 = closure_10();
  let role = guildId.role;
  ({ sorting, locked, onPress: importDefault, onMoveUp } = guildId);
  const onMoveDown = guildId.onMoveDown;
  ({ sortHandlers, isEveryoneRole, guildId } = guildId);
  ({ onLongPress, numMembers, isLastRole, isFirstRole } = guildId);
  let obj = role(onMoveUp[9]);
  let obj2 = { guildId, roleId: role.id, size: 32 };
  const roleIconProps = obj.useRoleIconProps(obj2);
  const tmp7 = require("useGameOrganizationRoleSource")(guildId, role);
  const tags = role.tags;
  let guild_connections;
  if (tags != null) {
    guild_connections = tags.guild_connections;
  }
  let closure_5 = tmp9;
  const items = [];
  if (null != onMoveUp) {
    let obj3 = { name: "moveup", label: intl.string(tmp5(tmp2[12]).t.Yl8E4h) };
    const push = items.push;
    intl = tmp5(tmp2[12]).intl;
    push(obj3);
  }
  if (null != onMoveDown) {
    let obj4 = { name: "movedown", label: intl2.string(tmp5(tmp2[12]).t["5PbXSy"]) };
    const push2 = items.push;
    intl2 = tmp5(tmp2[12]).intl;
    push2(obj4);
  }
  const items1 = [onMoveUp, onMoveDown];
  if (sorting) {
    let tmp17;
    let tmp18;
    let ShieldUserIcon;
    let tmp25;
    let tmp26;
    if (!locked) {
      let obj5 = { accessibilityLabel: intl3.formatToPlainString(tmp5(tmp2[12]).t.Zazao2, obj6), accessibilityHint: intl4.string(tmp5(tmp2[12]).t.BGMUFB), accessibilityActions: items, onAccessibilityAction: tmp12 };
      intl3 = tmp5(tmp2[12]).intl;
      obj6 = { name: role.name };
      intl4 = tmp5(tmp2[12]).intl;
      const merged = Object.assign(sortHandlers);
      flag = false;
      flag2 = true;
      tmp17 = obj5;
      const tmp16 = role.managed && null !== guild_connections;
      if (!tmp16) {
        let tmp19 = closure_7;
        const obj7 = {
          icon: closure_7(TrashIcon, obj8),
          accessibilityLabel: intl5.formatToPlainString(role(onMoveUp[12]).t.FiMFTZ, obj9),
          size: "sm",
          variant: "destructive",
          onPress: function handleDeleteRow() {
                  let closure_0;
                  let intl;
                  let intl2;
                  let intl3;
                  let intl4;
                  let obj2;
                  const tmp = require("actions/AlertActionCreators");
                  let obj = {
                    title: intl.formatToPlainString(role(onMoveUp[12]).t.FiMFTZ, obj2),
                    body: intl2.string(role(onMoveUp[12]).t.qALKny),
                    cancelText: intl3.string(role(onMoveUp[12]).t.gm1Vej),
                    confirmText: intl4.string(role(onMoveUp[12]).t.p89ACt),
                    onConfirm() {
                      return closure_0(...arguments);
                    },
                    confirmColor: require("Alert").Colors.RED
                  };
                  const show = tmp.show;
                  intl = role(onMoveUp[12]).intl;
                  obj2 = { name: role.name };
                  intl2 = role(onMoveUp[12]).intl;
                  intl3 = role(onMoveUp[12]).intl;
                  intl4 = role(onMoveUp[12]).intl;
                  role = onMoveDown(function*(arg0, value) {
                    let obj3;
                    if (c2 === 2) {
                      c2 = 3;
                      throw new TypeError("Generator functions may not be called on executing generators");
                    } else if (tmp3 === 3) {
                      if (arg0 === 1) {
                        throw value;
                      } else if (arg0 === 2) {
                        const obj4 = { value, done: true };
                        return obj4;
                      } else {
                        return { value: "JSON", done: null };
                      }
                    } else {
                      try {
                        c2 = 2;
                        if (0 === c1) {
                          if (arg0 === 1) {
                            c2 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c2 = 3;
                            const obj5 = { value, done: true };
                            return obj5;
                          } else {
                            const tmp19 = closure_1_5;
                            if (tmp19) {
                              c1 = 1;
                              c2 = 1;
                              const obj6 = { value: obj3.putRoleConnectionsConfigurations(guildId, tmp.id, []), done: false };
                              obj3 = tmp(onMoveUp[13]);
                              return obj6;
                            }
                          }
                        } else if (arg0 === 1) {
                          c2 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c2 = 3;
                          const obj = { value, done: true };
                          return obj;
                        }
                        const obj2 = require("GuildActionCreators");
                        obj2.deleteRole(guildId, tmp.id);
                        c2 = 3;
                        return { value: "JSON", done: null };
                      } catch (tmp15) {
                        c2 = 3;
                        throw tmp15;
                      }
                    }
                  });
                  show(obj);
                }
        };
        const IconButton = tmp5(tmp2[16]).IconButton;
        obj8 = { size: "xs", color: tmp(onMoveUp[6]).colors.CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT };
        TrashIcon = tmp5(tmp2[17]).TrashIcon;
        intl5 = tmp5(tmp2[12]).intl;
        obj9 = { name: role.name };
        flag = false;
        flag2 = true;
        tmp17 = obj5;
        tmp18 = closure_7(IconButton, obj7);
      }
    }
    const tmp5Result = role(onMoveUp[18]);
    if (tmp5Result.isGameOrganizationRole(role)) {
      ShieldUserIcon = tmp5(tmp2[19]).ExperimentalBannerIcon;
    } else {
      ShieldUserIcon = tmp5(tmp2[20]).ShieldUserIcon;
    }
    const intl6 = tmp5(tmp2[12]).intl;
    const formatToPlainString = intl6.formatToPlainString;
    const _HermesInternal = HermesInternal;
    const obj10 = { count: "" + numMembers };
    const AWmdd9 = tmp5(tmp2[12]).t.AWmdd9;
    const formatToPlainStringResult = formatToPlainString(AWmdd9, obj10);
    if (null != roleIconProps) {
      const obj11 = {};
      const tmpResult = tmp(onMoveUp[21]);
      const merged1 = Object.assign(roleIconProps);
      tmp25 = closure_7(tmpResult, obj11);
      tmp26 = closure_7;
    } else {
      const tags3 = role.tags;
      let guild_connections1;
      if (tags3 != null) {
        guild_connections1 = tags3.guild_connections;
      }
      if (null === guild_connections1) {
        const obj12 = { size: 32, guildId, role };
        tmp25 = closure_7(tmp(tmp2[22]), obj12);
        tmp26 = closure_7;
      } else {
        if (tmp3) {
          if (null != role.colors) {
            if (null != role.colors.secondary_color) {
              const mix = tmp(onMoveUp[23]).mix;
              const tmpResult3 = tmp(onMoveUp[23]);
              const tmp5Result5 = role(onMoveUp[24]);
              const int2hexResult = tmp5Result5.int2hex(role.colors.primary_color);
              const tmp5Result6 = role(onMoveUp[24]);
              const mixResult = mix(int2hexResult, tmp5Result6.int2hex(role.colors.secondary_color), 0.5, "rgb");
              const hexResult = mixResult.hex();
              const obj13 = { style: tmp4.container, children: items3 };
              const tmp5Result7 = role(onMoveUp[25]);
              const iconColorOnRoleColor = tmp5Result7.getIconColorOnRoleColor(hexResult);
              const items2 = [role.colors.primary_color, role.colors.secondary_color, role.colors.tertiary_color];
              const obj14 = {
                colors: found.map((item) => {
                              const obj = role(onMoveUp[24]);
                              return obj.int2hex(item);
                            }),
                start: { x: 0, y: 0 },
                end: { x: 1, y: 0 },
                style: tmp4.gradient
              };
              const tmpResult4 = tmp(onMoveUp[26]);
              found = items2.filter(tmp5(tmp2[27]).isNotNullish);
              items3 = [closure_7(tmpResult4, obj14), ];
              const obj15 = { size: "md", color: iconColorOnRoleColor };
              items3[1] = closure_7(ShieldUserIcon, obj15);
              tmp25 = closure_8(closure_5, obj13);
              tmp26 = closure_7;
            }
          }
        }
        let colorString = role.colorString;
        if (colorString == null) {
          colorString = DEFAULT_ROLE_COLOR_HEX;
        }
        const obj16 = { style: items4, children: closure_7(ShieldUserIcon, obj18) };
        items4 = [tmp4.container, ];
        const obj17 = { backgroundColor: colorString };
        items4[1] = obj17;
        obj18 = { size: "md", color: tmp5Result8.getIconColorOnRoleColor(colorString) };
        tmp5Result8 = role(onMoveUp[25]);
        tmp25 = closure_7(closure_5, obj16);
        tmp26 = closure_7;
      }
    }
    const obj19 = { onLongPress, onPress: handlePress, disabled: sorting, draggable: flag2, dragHandlePressableProps: tmp17, trailing: tmp18, arrow: flag, icon: tmp26(closure_5, obj21), label: tmp44(closure_5, obj22), subLabel: stringResult, start: isFirstRole, end: isLastRole };
    handlePress = undefined;
    const TableRow = tmp5(tmp2[28]).TableRow;
    if (!sorting) {
      handlePress = function handlePress() {
        if (importDefault != null) {
          tmp(role);
        }
      };
    }
    if (sorting) {
      sorting = !flag2;
    }
    if (isEveryoneRole) {
      obj21 = { style: tmp4.everyone, children: tmp26(role(onMoveUp[29]).GroupIcon, {}) };
      const obj20 = { style: tmp4.everyone, children: tmp26(role(onMoveUp[29]).GroupIcon, {}) };
    } else {
      obj21 = { children: tmp25 };
    }
    obj22 = { style: tmp4.row, children: items5 };
    const obj23 = { lineClamp: 1, style: tmp4.label, variant, color: "interactive-text-active", children: role.name };
    items5 = [tmp26(tmp5(tmp2[7]).Text, obj23), , ];
    const tags2 = role.tags;
    let prop;
    tmp44 = closure_8;
    if (tags2 != null) {
      prop = tags2.subscription_listing_id;
    }
    let tmp26Result = null;
    if (null != prop) {
      const obj24 = { size: role(onMoveUp[30]).Icon.Sizes.REFRESH_SMALL_16, source: tmp(onMoveUp[31]), "aria-label": intl7.string(role(onMoveUp[12]).t.a2Ak8b), style: tmp4.sparkleIcon };
      const Icon = tmp5(tmp2[30]).Icon;
      intl7 = tmp5(tmp2[12]).intl;
      tmp26Result = tmp26(Icon, obj24);
    }
    items5[1] = tmp26Result;
    let tmp26Result2 = null;
    if (locked) {
      tmp26Result2 = tmp26(tmp5(tmp2[32]).LockIcon, { size: "xxs", color: "icon-subtle" });
    }
    items5[2] = tmp26Result2;
    if (isEveryoneRole) {
      const intl9 = tmp5(tmp2[12]).intl;
      stringResult = intl9.string(tmp5(tmp2[12]).t["72gF3G"]);
    } else {
      stringResult = formatToPlainStringResult;
      if (null != tmp7) {
        const intl8 = tmp5(tmp2[12]).intl;
        const _HermesInternal2 = HermesInternal;
        const obj25 = { gameName: tmp7.gameName };
        stringResult = "" + formatToPlainStringResult + " \u2022 " + intl8.formatToPlainString(tmp(tmp2[33]).mXhr51, obj25);
      }
    }
    return tmp26(TableRow, obj19);
  }
  flag = false;
  flag2 = false;
  if (!sorting) {
    flag = true;
    flag2 = false;
  }
});
size = size_mod;
const result = size.fileFinishedImporting("modules/guild_settings/roles/native/GuildSettingsRoleItem.tsx");

export default memoResult;
