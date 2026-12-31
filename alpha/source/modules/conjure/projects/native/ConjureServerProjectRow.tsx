// Module ID: 19938
// Function ID: 19939
// Name: ConjureServerProjectRow
// Dependencies: [19, 17, 1392, 21, 575, 5398, 15195, 7997, 15208, 504, 11026, 5599, 11516, 1114, 4499, 5926, 1189, 9363, 11323, 6868, 19059, 19066, 2]

// Module 19938 (ConjureServerProjectRow)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let currentUser;

let items;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
let size1;
let size2;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
const more = "more";
let createStyles = createStyles_mod;
let obj = { row: obj2, deleting: { opacity: 0.5 }, icon: { flexShrink: 0 }, statusBadge: size, statusSpinner: obj3, body: obj4, name: { flexShrink: 1 }, caption: obj5, captionTime: { flexShrink: 0 }, captionDot: size1, owner: obj6, ownerName: { flexShrink: 1 }, trailing: obj7, unreadPill: size2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.md };
createStyles = createStyles.createStyles;
size = { position: "absolute", right: -nativeDefault.space.PX_8, bottom: -nativeDefault.space.PX_6, width: PX_20, height: PX_20, borderRadius: nativeDefault.radii.round, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj3 = { transform: items };
items = [{ scale: 0.7 }];
obj4 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size1 = { width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size2 = { position: "absolute", left: -nativeDefault.space.PX_16, top: "50%", width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_4, borderTopRightRadius: nativeDefault.radii.xs, borderBottomRightRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE };
let closure_9 = createStyles(obj);
const memoResult = react.memo(function ConjureServerProjectRow(project) {
  let deleting;
  let guild_id;
  let guild_id2;
  let intl6;
  let items10;
  let items11;
  let items2;
  let items3;
  let items8;
  let items9;
  let messageAuthorUser;
  let obj12;
  let obj17;
  let onMore;
  let status;
  let stringResult2;
  let stringResult3;
  let tmp38;
  project = project.project;
  ({ onPress: importDefault, onMore } = project);
  const tmp = closure_9();
  const obj = project(onMore[6]);
  const conjureProjectItemState = obj.useConjureProjectItemState(project);
  ({ deleting, status } = conjureProjectItemState);
  const obj2 = project(onMore[7]);
  const conjureProjectBadge = obj2.useConjureProjectBadge(project.id);
  const tmp7 = require("useConjureActivityLine")(project.id);
  const items = [UserStore];
  const obj3 = project(onMore[9]);
  const stateFromStores = obj3.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj4 = project(onMore[10]);
  if (null == stateFromStores) {
    messageAuthorUser = obj4.useMessageAuthorUser(project.owner_user_id);
  } else {
    messageAuthorUser = null;
  }
  const tmp2Result = project(onMore[11]);
  const name = tmp2Result.useName(messageAuthorUser);
  const arr2 = require("useConjureOtherActiveUsers")(project.id, project.guild_id, { subscribePresence: true });
  let result = null;
  if (!deleting) {
    const tmp2Result3 = project(onMore[12]);
    result = tmp2Result3.formatConjureActiveUsersAriaLabel(arr2);
  }
  let tmp14 = null;
  if (!deleting) {
    tmp14 = null;
    if (null != conjureProjectBadge) {
      tmp14 = null;
      if (conjureProjectBadge > 0) {
        tmp14 = conjureProjectBadge;
      }
    }
  }
  const tmp2Result4 = project(onMore[6]);
  const result1 = tmp2Result4.conjureProjectActivityTimeLabel(project, "full");
  if (!deleting) {
    let joined;
    let tmp19Result2;
    let tmp40Result4;
    if (!(!deleting && "in_progress" === status)) {
      const items1 = [result1, ];
      let tmp16 = null;
      if (null != messageAuthorUser) {
        tmp16 = name;
      }
      items1[1] = tmp16;
      const _Boolean = Boolean;
      const found = items1.filter(Boolean);
      joined = found.join(", ");
      let tmp21 = null;
      const obj5 = { style: tmp.caption, children: items2 };
      if (null != result1) {
        const obj6 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.captionTime, children: result1 };
        tmp21 = closure_6(tmp2(tmp3[15]).Text, obj6);
      }
      items2 = [tmp21, , ];
      let tmp23 = null;
      if (null != result1) {
        tmp23 = null;
        if (null != messageAuthorUser) {
          const obj7 = { style: tmp.captionDot };
          tmp23 = closure_6(tmp20, obj7);
        }
      }
      items2[1] = tmp23;
      let tmp19Result = null;
      if (null != messageAuthorUser) {
        const obj8 = { style: tmp.owner, children: items3 };
        const obj9 = { user: messageAuthorUser, guildId: guild_id, size: project(onMore[16]).AvatarSizes.SIZE_16, accessible: false };
        guild_id = project.guild_id;
        const Avatar = tmp2(tmp3[16]).Avatar;
        items3 = [closure_6(Avatar, obj9), ];
        const obj10 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, style: tmp.ownerName, children: name };
        items3[1] = closure_6(project(onMore[15]).Text, obj10);
        tmp19Result = tmp19(tmp20, obj8);
      }
      items2[2] = tmp19Result;
      tmp19Result2 = tmp19(tmp20, obj5);
    }
    const items4 = [project.name, , , , ];
    let stringResult = null;
    if (!deleting && "in_progress" === status) {
      stringResult = null;
      if (null != tmp7) {
        const intl3 = tmp2(tmp3[13]).intl;
        stringResult = intl3.string(tmp6(tmp3[14])["Y8pS+n"]);
      }
    }
    items4[1] = stringResult;
    items4[2] = joined;
    items4[3] = result;
    let stringResult1 = null;
    if (!deleting && null != conjureProjectBadge) {
      const intl4 = tmp2(tmp3[13]).intl;
      stringResult1 = intl4.string(tmp6(tmp3[14])["N+3Pzk"]);
    }
    items4[4] = stringResult1;
    const _Boolean2 = Boolean;
    const found1 = items4.filter(Boolean);
    const items5 = [onMore, project];
    const joined1 = found1.join(", ");
    const callback = react.useCallback((nativeEvent) => {
      if (nativeEvent.nativeEvent.actionName === more) {
        onMore(project);
      }
    }, items5);
    const items6 = [tmp.row, ];
    let deleting2 = deleting;
    const AnimatedPressableHighlight = tmp2(tmp3[17]).AnimatedPressableHighlight;
    if (deleting) {
      deleting2 = tmp.deleting;
    }
    const obj11 = {
      style: items6,
      disabled: deleting,
      onPress() {
          return importDefault(project);
        },
      onLongPress() {
          return onMore(project);
        },
      accessibilityLabel: joined1,
      accessibilityHint: stringResult2,
      accessibilityState: obj12,
      accessibilityActions: tmp38,
      onAccessibilityAction: callback,
      children: items9
    };
    items6[1] = deleting2;
    stringResult2 = undefined;
    if (null != tmp14) {
      const intl5 = tmp2(tmp3[13]).intl;
      stringResult2 = intl5.string(tmp6(tmp3[14]).hfIuc7);
    }
    tmp38 = undefined;
    obj12 = { disabled: deleting };
    if (!deleting) {
      const obj13 = { name: more, label: intl6.string(project(onMore[13]).t["UKOtz+"]) };
      intl6 = tmp2(tmp3[13]).intl;
      const items7 = [obj13];
      tmp38 = items7;
    }
    const obj14 = { style: tmp.icon, children: items8 };
    const obj15 = { project, size: "card" };
    items8 = [closure_6(require("ConjureProjectIcon"), obj15), ];
    let tmp40Result = null;
    if (!deleting && "in_progress" === status) {
      const obj16 = { style: tmp.statusBadge, children: closure_6(project(onMore[19]).ActivityIndicator, obj17) };
      obj17 = { size: "small", style: tmp.statusSpinner };
      tmp40Result = tmp40(tmp36, obj16);
    }
    items8[1] = tmp40Result;
    items9 = [closure_7(View, obj14), , ];
    let str4 = "text-subtle";
    const obj18 = { style: tmp.body, children: items10 };
    const Text = tmp2(tmp3[15]).Text;
    if (!deleting && null != conjureProjectBadge) {
      str4 = "text-strong";
    }
    const obj19 = { variant: "body-md/medium", color: str4, lineClamp: 1, style: tmp.name, children: project.name };
    items10 = [closure_6(Text, obj19), tmp19Result2];
    items9[1] = closure_7(View, obj18);
    if (deleting) {
      tmp40Result4 = tmp40(tmp2(tmp3[19]).ActivityIndicator, { size: "small" });
    } else if (arr2.length > 0) {
      const obj21 = { users: arr2, guildId: guild_id2, size: "sm", maxAvatars: 3, accessible: false };
      guild_id2 = project.guild_id;
      const obj20 = { style: tmp.trailing, children: items11 };
      const ConjureBouncingAvatarPile = tmp2(tmp3[20]).ConjureBouncingAvatarPile;
      items11 = [closure_6(ConjureBouncingAvatarPile, obj21), ];
      let tmp40Result5 = null;
      if (null != tmp14) {
        const obj22 = { value: tmp14 };
        tmp40Result5 = tmp40(tmp6(tmp3[21]), obj22);
      }
      items11[1] = tmp40Result5;
      tmp40Result4 = tmp35(tmp36, obj20);
    } else {
      tmp40Result4 = null;
    }
    items9[2] = tmp40Result4;
    const items12 = [closure_7(AnimatedPressableHighlight, obj11), ];
    let tmp40Result6 = null;
    if (!deleting && null != conjureProjectBadge) {
      const obj23 = { style: tmp.unreadPill, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no" };
      tmp40Result6 = tmp40(tmp36, obj23);
    }
    const obj24 = { children: items12 };
    items12[1] = tmp40Result6;
    return closure_7(View, obj24);
  }
  if (deleting) {
    const intl2 = tmp2(tmp3[13]).intl;
    stringResult3 = intl2.string(tmp6(tmp3[14]).Yh5pAc);
  } else {
    stringResult3 = tmp7;
    if (tmp7 == null) {
      const intl = tmp2(tmp3[13]).intl;
      stringResult3 = intl.string(tmp6(tmp3[14])["Y8pS+n"]);
    }
  }
  tmp19Result2 = closure_6(tmp2(tmp3[15]).Text, { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: stringResult3 });
  joined = stringResult3;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureServerProjectRow.tsx");

export default memoResult;
