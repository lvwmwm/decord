// Module ID: 19504
// Function ID: 19505
// Name: ConjureServerProjectRow
// Dependencies: [19, 17, 21, 575, 5244, 14626, 7820, 19505, 11926, 5299, 1113, 4381, 5762, 1188, 9168, 13920, 6702, 18509, 2]

// Module 19504 (ConjureServerProjectRow)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;

let hasOwnProperty;
let items;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let size;
let size1;
let size2;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
const more = "more";
let createStyles = createStyles_mod;
let obj = { row: obj2, deleting: { opacity: 0.5 }, icon: { flexShrink: 0 }, statusBadge: size, statusSpinner: obj3, body: obj4, caption: obj5, captionTime: { flexShrink: 0 }, captionDot: size1, owner: obj6, ownerName: { flexShrink: 1 }, unreadPill: size2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.md };
createStyles = createStyles.createStyles;
size = { position: "absolute", right: -nativeDefault.space.PX_8, bottom: -nativeDefault.space.PX_6, width: PX_20, height: PX_20, borderRadius: nativeDefault.radii.round, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj3 = { transform: items };
items = [{ scale: 0.7 }];
obj4 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size1 = { width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
size2 = { position: "absolute", left: -nativeDefault.space.PX_16, top: "50%", width: nativeDefault.space.PX_4, height: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_4, borderTopRightRadius: nativeDefault.radii.xs, borderBottomRightRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE };
let closure_8 = createStyles(obj);
const memoResult = react.memo(function ConjureServerProjectRow(project) {
  let deleting;
  let guild_id;
  let intl6;
  let items1;
  let items2;
  let items7;
  let items8;
  let items9;
  let obj12;
  let obj17;
  let onMore;
  let status;
  let stringResult2;
  let stringResult3;
  let tmp37;
  project = project.project;
  ({ onPress: importDefault, onMore } = project);
  const tmp = closure_8();
  const obj = project(onMore[5]);
  const conjureProjectItemState = obj.useConjureProjectItemState(project);
  ({ deleting, status } = conjureProjectItemState);
  const obj2 = project(onMore[6]);
  const conjureProjectBadge = obj2.useConjureProjectBadge(project.id);
  const tmp7 = require("useConjureActivityLine")(project.id);
  const obj3 = project(onMore[8]);
  const messageAuthorUser = obj3.useMessageAuthorUser(project.owner_user_id);
  const obj4 = project(onMore[9]);
  const name = obj4.useName(messageAuthorUser);
  let tmp13 = null;
  if (!deleting) {
    tmp13 = null;
    if (null != conjureProjectBadge) {
      tmp13 = null;
      if (conjureProjectBadge > 0) {
        tmp13 = conjureProjectBadge;
      }
    }
  }
  const tmp2Result = project(onMore[5]);
  const result = tmp2Result.conjureProjectActivityTimeLabel(project, "full");
  if (!deleting) {
    let joined;
    let tmp18Result2;
    let tmp39Result3;
    if (!(!deleting && "in_progress" === status)) {
      const items = [result, ];
      let tmp15 = null;
      if (null != messageAuthorUser) {
        tmp15 = name;
      }
      items[1] = tmp15;
      const _Boolean = Boolean;
      const found = items.filter(Boolean);
      joined = found.join(", ");
      let tmp20 = null;
      const obj5 = { style: tmp.caption, children: items1 };
      if (null != result) {
        const obj6 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.captionTime, children: result };
        tmp20 = closure_5(tmp2(tmp3[12]).Text, obj6);
      }
      items1 = [tmp20, , ];
      let tmp22 = null;
      if (null != result) {
        tmp22 = null;
        if (null != messageAuthorUser) {
          const obj7 = { style: tmp.captionDot };
          tmp22 = closure_5(tmp19, obj7);
        }
      }
      items1[1] = tmp22;
      let tmp18Result = null;
      if (null != messageAuthorUser) {
        const obj8 = { style: tmp.owner, children: items2 };
        const obj9 = { user: messageAuthorUser, guildId: guild_id, size: project(onMore[13]).AvatarSizes.SIZE_16, accessible: false };
        guild_id = project.guild_id;
        const Avatar = tmp2(tmp3[13]).Avatar;
        items2 = [closure_5(Avatar, obj9), ];
        const obj10 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, style: tmp.ownerName, children: name };
        items2[1] = closure_5(project(onMore[12]).Text, obj10);
        tmp18Result = tmp18(tmp19, obj8);
      }
      items1[2] = tmp18Result;
      tmp18Result2 = tmp18(tmp19, obj5);
    }
    const items3 = [project.name, , , ];
    let stringResult = null;
    if (!deleting && "in_progress" === status) {
      stringResult = null;
      if (null != tmp7) {
        const intl3 = tmp2(tmp3[10]).intl;
        stringResult = intl3.string(tmp6(tmp3[11])["Y8pS+n"]);
      }
    }
    items3[1] = stringResult;
    items3[2] = joined;
    let stringResult1 = null;
    if (!deleting && null != conjureProjectBadge) {
      const intl4 = tmp2(tmp3[10]).intl;
      stringResult1 = intl4.string(tmp6(tmp3[11])["N+3Pzk"]);
    }
    items3[3] = stringResult1;
    const _Boolean2 = Boolean;
    const found1 = items3.filter(Boolean);
    const items4 = [onMore, project];
    const joined1 = found1.join(", ");
    const callback = react.useCallback((nativeEvent) => {
      if (nativeEvent.nativeEvent.actionName === more) {
        onMore(project);
      }
    }, items4);
    const items5 = [tmp.row, ];
    let deleting2 = deleting;
    const AnimatedPressableHighlight = tmp2(tmp3[14]).AnimatedPressableHighlight;
    if (deleting) {
      deleting2 = tmp.deleting;
    }
    const obj11 = {
      style: items5,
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
      accessibilityActions: tmp37,
      onAccessibilityAction: callback,
      children: items8
    };
    items5[1] = deleting2;
    stringResult2 = undefined;
    if (null != tmp13) {
      const intl5 = tmp2(tmp3[10]).intl;
      stringResult2 = intl5.string(tmp6(tmp3[11]).hfIuc7);
    }
    tmp37 = undefined;
    obj12 = { disabled: deleting };
    if (!deleting) {
      const obj13 = { name: more, label: intl6.string(project(onMore[10]).t["UKOtz+"]) };
      intl6 = tmp2(tmp3[10]).intl;
      const items6 = [obj13];
      tmp37 = items6;
    }
    const obj14 = { style: tmp.icon, children: items7 };
    const obj15 = { project, size: "card" };
    items7 = [closure_5(require("ConjureProjectIcon"), obj15), ];
    let tmp39Result = null;
    if (!deleting && "in_progress" === status) {
      const obj16 = { style: tmp.statusBadge, children: closure_5(project(onMore[16]).ActivityIndicator, obj17) };
      obj17 = { size: "small", style: tmp.statusSpinner };
      tmp39Result = tmp39(tmp35, obj16);
    }
    items7[1] = tmp39Result;
    items8 = [closure_6(View, obj14), , ];
    let str4 = "text-subtle";
    const obj18 = { style: tmp.body, children: items9 };
    const Text = tmp2(tmp3[12]).Text;
    if (!deleting && null != conjureProjectBadge) {
      str4 = "text-strong";
    }
    const obj19 = { variant: "body-md/medium", color: str4, lineClamp: 1, children: project.name };
    items9 = [closure_5(Text, obj19), tmp18Result2];
    items8[1] = closure_6(View, obj18);
    if (deleting) {
      tmp39Result3 = tmp39(tmp2(tmp3[16]).ActivityIndicator, { size: "small" });
    } else {
      tmp39Result3 = null;
      if (null != tmp13) {
        const obj20 = { value: tmp13 };
        tmp39Result3 = tmp39(tmp6(tmp3[17]), obj20);
      }
    }
    items8[2] = tmp39Result3;
    const items10 = [closure_6(AnimatedPressableHighlight, obj11), ];
    let tmp39Result4 = null;
    if (!deleting && null != conjureProjectBadge) {
      const obj21 = { style: tmp.unreadPill, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no" };
      tmp39Result4 = tmp39(tmp35, obj21);
    }
    const obj22 = { children: items10 };
    items10[1] = tmp39Result4;
    return closure_6(View, obj22);
  }
  if (deleting) {
    const intl2 = tmp2(tmp3[10]).intl;
    stringResult3 = intl2.string(tmp6(tmp3[11]).Yh5pAc);
  } else {
    stringResult3 = tmp7;
    if (tmp7 == null) {
      const intl = tmp2(tmp3[10]).intl;
      stringResult3 = intl.string(tmp6(tmp3[11])["Y8pS+n"]);
    }
  }
  tmp18Result2 = closure_5(tmp2(tmp3[12]).Text, { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: stringResult3 });
  joined = stringResult3;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureServerProjectRow.tsx");

export default memoResult;
