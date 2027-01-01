// Module ID: 19664
// Function ID: 19665
// Name: ConjurePreviewPresenceChip
// Dependencies: [19, 17, 21, 5398, 575, 19076, 5978, 19075, 16441, 1114, 4499, 5599, 15332, 1189, 5926, 2]
// Exports: default

// Module 19664 (ConjurePreviewPresenceChip)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, rowInSheet: { alignItems: "flex-start" }, chip: obj3, chipInline: obj4, avatarWrap: { position: "relative" }, dot: size, label: { flexShrink: 1 } };
obj2 = { alignItems: "center", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, maxWidth: "100%", minHeight: nativeDefault.space.PX_32, paddingStart: nativeDefault.space.PX_6, paddingEnd: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj4 = { flexShrink: 1, maxWidth: "50%", minHeight: nativeDefault.space.PX_40 };
size = { position: "absolute", right: nativeDefault.space.PX_0, bottom: nativeDefault.space.PX_0, width: nativeDefault.space.PX_8, height: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round, borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/presence/native/ConjurePreviewPresenceChip.tsx");

export default function ConjurePreviewPresenceChip(project) {
  let collaborators;
  let currentUser;
  let items2;
  let items3;
  let localActivity;
  let tmp2Result2;
  project = project.project;
  const previewApplicationId = project.previewApplicationId;
  const previewFrameId = project.previewFrameId;
  let flag = project.inline;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = project.inSheet;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const onBeforeOpen = project.onBeforeOpen;
  currentUser = undefined;
  localActivity = undefined;
  const tmp = closure_7();
  let tmp2 = project;
  let obj = project(previewFrameId[5]);
  const conjurePreviewPresences = obj.useConjurePreviewPresences(project.id, previewApplicationId);
  ({ currentUser, localActivity, collaborators } = conjurePreviewPresences);
  let closure_4 = tmp5;
  if (!(null != localActivity && null != currentUser)) {
    const first = collaborators[0];
    let user;
    if (first != null) {
      user = first.user;
    }
    currentUser = user;
  }
  if (!(null != localActivity && null != currentUser)) {
    const first1 = collaborators[0];
    let activity;
    if (first1 != null) {
      activity = first1.activity;
    }
    if (activity == null) {
      activity = null;
    }
    localActivity = activity;
  }
  const items = [null != localActivity && null != currentUser, onBeforeOpen, previewApplicationId, previewFrameId, project.id, localActivity, currentUser];
  if (null != currentUser) {
    if (null != localActivity) {
      let combined;
      const text = previewApplicationId(tmp3[8])(localActivity).text;
      tmp2(previewFrameId[5]);
      if (null != localActivity && null != currentUser) {
        let str2 = "";
        if (null != text) {
          str2 = "";
          if ("" !== text) {
            const _HermesInternal = HermesInternal;
            str2 = "" + text + " ";
          }
        }
        const _HermesInternal2 = HermesInternal;
        combined = "" + str2 + tmp24;
      } else {
        const intl = tmp2(tmp3[9]).intl;
        const formatToPlainString = intl.formatToPlainString;
        const obj2 = { name: tmp2Result2.getName(currentUser) };
        const prop = tmp22(tmp3[10])["N+hGq1"];
        tmp2Result2 = tmp2(previewFrameId[11]);
        combined = formatToPlainString(prop, obj2);
      }
      const intl2 = tmp2(tmp3[9]).intl;
      const items1 = [tmp.chip, ];
      let chipInline = flag;
      const obj3 = { summary: combined };
      const formatToPlainStringResult = intl2.formatToPlainString(previewApplicationId(previewFrameId[10]).kVsMwh, obj3);
      const tmp22Result = previewApplicationId(previewFrameId[12]);
      if (flag) {
        chipInline = tmp.chipInline;
      }
      const obj4 = { style: items1, onPress: tmp10, accessibilityRole: "button", accessibilityLabel: formatToPlainStringResult, children: items3 };
      items1[1] = chipInline;
      const obj5 = { style: tmp.avatarWrap, children: items2 };
      const obj6 = { size: tmp2(previewFrameId[13]).AvatarSizes.XXSMALL, user: currentUser, guildId: project.guild_id, animate: false };
      const Avatar = tmp2(tmp3[13]).Avatar;
      items2 = [currentUser(Avatar, obj6), ];
      const obj7 = { style: tmp.dot };
      items2[1] = currentUser(closure_4, obj7);
      items3 = [localActivity(closure_4, obj5), ];
      const obj8 = { variant: "body-xs/semibold", color: "text-default", lineClamp: 1, maxFontSizeMultiplier: 2, style: tmp.label, children: combined };
      items3[1] = currentUser(tmp2(previewFrameId[14]).Text, obj8);
      const tmp16Result = localActivity(tmp22Result, obj4);
      let tmp19Result = tmp16Result;
      const tmp18 = closure_4;
      const tmp19 = currentUser;
      if (!flag) {
        const obj9 = { style: flag2 ? tmp.rowInSheet : tmp.row, children: tmp16Result };
        tmp19Result = tmp19(tmp18, obj9);
      }
      return tmp19Result;
    }
  }
  return null;
};
