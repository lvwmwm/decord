// Module ID: 11515
// Function ID: 11516
// Name: ConjureCollaboratorChatBar
// Dependencies: [19, 17, 5399, 5552, 21, 5398, 575, 11516, 504, 7987, 5599, 11517, 1114, 4499, 11521, 1189, 1662, 5926, 7881, 7107, 2]
// Exports: default

// Module 11515 (ConjureCollaboratorChatBar)
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import conjureAgentHiddenMessages from "conjureAgentHiddenMessages" /* 7987 */;
import AvatarPile2 from "AvatarPile" /* 11521 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let StyleSheet;
let c3;
let closure_4;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let size;
({ Pressable: c3, View: closure_4, StyleSheet } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { bar: obj2, copy: obj3, controls: obj4, closeButton: size };
obj2 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: nativeDefault.space.PX_4, rowGap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = { alignItems: "center", justifyContent: "center", width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24 };
let closure_9 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureCollaboratorChatBar.tsx");

export default function ConjureCollaboratorChatBar(projectId) {
  let XSmallIcon;
  let closure_2;
  let durationResult1;
  let intl3;
  let intl4;
  let items4;
  let items5;
  let obj13;
  let useReducedMotion;
  projectId = projectId.projectId;
  let flag = projectId.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let arr;
  let substr;
  let mapped;
  const tmp = closure_9();
  arr = arr(11516)(projectId);
  let obj = projectId(504);
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  dependencyMap = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(projectId);
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    return guild_id;
  }, items1);
  let obj2 = projectId(7987);
  const conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  const obj3 = projectId(7987);
  const conjureAgentHiddenUpsellDismissed = obj3.useConjureAgentHiddenUpsellDismissed();
  const items2 = [AccessibilityStore];
  const obj4 = projectId(504);
  const stateFromStores = obj4.useStateFromStores(items2, () => useReducedMotion.useReducedMotion);
  if (0 !== arr.length) {
    if (!conjureAgentHiddenUpsellDismissed) {
      substr = arr;
      if (arr.length > 3) {
        substr = arr.slice(0, 2);
      }
      mapped = arr.map((item) => {
        const obj = projectId(closure_2[10]);
        return obj.getName(item);
      });
      const tmp4Result = projectId(11517);
      const listSummaryLabel = tmp4Result.getListSummaryLabel(mapped, arr.length);
      const intl = tmp4(1114).intl;
      const obj5 = { users: listSummaryLabel };
      const formatToPlainStringResult = intl.formatToPlainString(arr(4499).U8Rhfl, obj5);
      const intl2 = tmp4(1114).intl;
      const obj6 = {
        users: listSummaryLabel,
        avatarsHook(arg0, arg1) {
              let AvatarPile;
              let guildId;
              let obj2;
              let obj = { children: metroImportDefault(AvatarPile, obj2) };
              obj2 = {
                size: native.AvatarSizes.SIZE_16,
                names: mapped,
                totalCount: arr.length,
                children: substr.map((user) => {
                  const obj = { size: projectId(guildId[15]).AvatarSizes.SIZE_16, user, guildId, animate: false };
                  const Avatar = projectId(guildId[15]).Avatar;
                  return closure_2_7(Avatar, obj, user.id);
                })
              };
              AvatarPile = AvatarPile2.AvatarPile;
              return metroImportDefault(React3, obj, arg1);
            }
      };
      const formatResult = intl2.format(arr(4499).VG39Xm, obj6);
      const _Array = Array;
      let obj8 = formatResult;
      if (!Array.isArray(formatResult)) {
        const items3 = [formatResult];
        obj8 = items3;
      }
      let durationResult;
      const View = tmp2(1662).View;
      if (!stateFromStores) {
        const FadeInDown = tmp4(1662).FadeInDown;
        durationResult = FadeInDown.duration(200);
      }
      const obj7 = { entering: durationResult, exiting: durationResult1, style: tmp.bar, testID: "conjure-collaborator-chat-bar", children: items4 };
      durationResult1 = undefined;
      if (!stateFromStores) {
        const FadeOutDown = tmp4(1662).FadeOutDown;
        durationResult1 = FadeOutDown.duration(150);
      }
      const obj9 = {
        style: tmp.copy,
        accessible: true,
        accessibilityLabel: formatToPlainStringResult,
        children: obj8.flatMap((item, index) => {
              let closure_0 = index;
              mapped = item;
              if (typeof item === "string") {
                const parts = item.split(/\s+/);
                const found = parts.filter((item) => "" !== item);
                mapped = found.map((children, index) => {
                  const obj = { variant: "body-sm/normal", color: "text-default", accessible: false, children };
                  return closure_2_7(projectId(closure_2[17]).Text, obj, "" + index + "-" + index);
                });
              }
              return mapped;
            })
      };
      items4 = [closure_7(mapped, obj9), ];
      const obj10 = { style: tmp.controls, children: items5 };
      const obj11 = {
        value: conjureAgentHiddenMode,
        disabled: flag,
        onValueChange(arg0) {
              const obj = conjureAgentHiddenMessages;
              return obj.setConjureAgentHiddenMode(projectId, arg0);
            },
        accessibilityLabel: intl3.string(arr(4499)["GXR2+3"])
      };
      const FormSwitch = tmp4(7881).FormSwitch;
      intl3 = tmp4(1114).intl;
      items5 = [closure_7(FormSwitch, obj11), ];
      const obj12 = { style: tmp.closeButton, hitSlop: 8, onPress: projectId(7987).dismissConjureAgentHiddenUpsell, accessibilityRole: "button", accessibilityLabel: intl4.string(projectId(1114).t.WAI6xu), testID: "conjure-collaborator-chat-bar-dismiss", children: closure_7(XSmallIcon, obj13) };
      intl4 = tmp4(1114).intl;
      obj13 = { size: "xs", color: arr(575).colors.ICON_MUTED };
      XSmallIcon = tmp4(7107).XSmallIcon;
      items5[1] = closure_7(substr, obj12);
      items4[1] = closure_8(mapped, obj10);
      return closure_8(View, obj7);
    }
  }
  return null;
};
