// Module ID: 19436
// Function ID: 19437
// Name: ConjurePublishReviewDetails
// Dependencies: [19, 17, 21, 9667, 6893, 5299, 575, 6018, 11023, 19437, 19438, 1114, 4434, 11216, 12731, 19439, 6897, 12732, 19440, 12851, 11025, 7037, 5454, 7522, 6023, 5827, 19441, 6940, 2]
// Exports: default

// Module 19436 (ConjurePublishReviewDetails)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import Text_Text from "Text/Text" /* 5827 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6893 */;
import AppsLockIcon2 from "AppsLockIcon" /* 6897 */;
import ScreenIcon from "ScreenIcon" /* 9667 */;
import ConjureManagedCopyStatusDefault from "ConjureManagedCopyStatus" /* 11023 */;
import ShieldIcon from "ShieldIcon" /* 11216 */;
import conjurePublishReview from "conjurePublishReview" /* 12731 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 12732 */;
import ConjureAddToServerProfileDefault from "ConjureAddToServerProfile" /* 19437 */;
import ConjureAddToServerIncludesDefault from "ConjureAddToServerIncludes" /* 19438 */;
import ConjurePublishRemixRowDefault from "ConjurePublishRemixRow" /* 19439 */;
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox" /* 19440 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj3;
let obj4;
let obj5;
let size;
let tmp7;
const Badge_Badge = tmp7(6940);
function PublishFields(review) {
  let appChannelsPrivate;
  let identity;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items2;
  let nameError;
  let obj7;
  let tmp10Result;
  let tmp19;
  let tmp22;
  let tmp23;
  review = review.review;
  appChannelsPrivate = undefined;
  const onConjureIcon = review.onConjureIcon;
  const tmp = closure_8();
  ({ identity, appChannelsPrivate } = review);
  let tmp2 = null;
  if (null != appChannelsPrivate) {
    tmp2 = null;
    if (!appChannelsPrivate.shared) {
      tmp2 = appChannelsPrivate;
    }
  }
  appChannelsPrivate = tmp2;
  const includes = review.includes;
  let shared;
  const mapped = includes.map((icon) => {
    let tmpResult;
    if ("app_channel" === icon.icon) {
      if (icon.creates) {
        let AppsLockIcon;
        let isPrivate;
        if (appChannelsPrivate != null) {
          isPrivate = appChannelsPrivate.isPrivate;
        }
        if (true === isPrivate) {
          AppsLockIcon = AppsLockIcon2.AppsLockIcon;
        }
        obj = { icon: AppsLockIcon, label: null, isNew: null, trailing: tmpResult };
        ({ label: obj.label, isNew: obj.isNew } = icon);
        tmpResult = null;
        if (icon.creates) {
          tmpResult = null;
          const tmp10 = appChannelsPrivate;
          if (null != appChannelsPrivate) {
            const obj3 = { channelLabel: icon.label, checked: null, onToggle: null, disabled: review.saving };
            ({ isPrivate: obj2.checked, setPrivate: obj2.onToggle } = tmp10);
            tmpResult = tmp(ConjurePrivateAppChannelCheckboxDefault, obj3);
          }
        }
        return React3(tmp2, obj, icon.key);
      }
    }
    AppsLockIcon = conjurePublishIncludeIcons.INCLUDE_ICONS[icon.icon];
  });
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  let tmp5 = null;
  if (true === shared) {
    obj = { label: intl.string(appChannelsPrivate(appChannelsPrivate[12]).Td1mlg), checked: null, onToggle: null };
    const Checkbox = review(appChannelsPrivate[19]).Checkbox;
    intl = review(appChannelsPrivate[11]).intl;
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp5 = closure_4(Checkbox, obj);
  }
  let tmp10 = closure_6;
  let obj2 = { children: null };
  if (review.editable) {
    let obj3 = {
      iconURL: identity.iconURL,
      size: 48,
      radius: 12,
      disabled: review.saving,
      onChange: identity.setIcon,
      onError(text) {
          if (null != text) {
            const obj2 = { text, variant: "critical" };
            obj = appChannelsPrivate(appChannelsPrivate[7]);
            obj.open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
          }
        },
      onConjure: onConjureIcon
    };
    const items = [closure_4(review(appChannelsPrivate[20]).ConjureAppIconTile, obj3), , ];
    const obj4 = { label: intl2.string(appChannelsPrivate(appChannelsPrivate[12]).knevPu), value: null, onChange: null, maxLength: review(appChannelsPrivate[22]).MAX_PROJECT_NAME_LENGTH, disabled: null, errorMessage: nameError };
    const TextInput = review(appChannelsPrivate[21]).TextInput;
    intl2 = review(appChannelsPrivate[11]).intl;
    ({ name: obj9.value, setName: obj9.onChange } = review);
    ({ saving: obj9.disabled, nameError } = review);
    items[1] = closure_4(TextInput, obj4);
    const obj5 = { label: intl3.string(appChannelsPrivate(appChannelsPrivate[12]).ynaGa1), placeholder: intl4.string(appChannelsPrivate(appChannelsPrivate[12])["I+3UTL"]), value: null, onChange: null, maxLength: review(appChannelsPrivate[22]).MAX_APP_DESCRIPTION_LENGTH, disabled: review.saving };
    const TextArea = tmp25(tmp26[23]).TextArea;
    intl3 = tmp25(tmp26[11]).intl;
    intl4 = tmp25(tmp26[11]).intl;
    ({ description: obj10.value, setDescription: obj10.onChange } = identity);
    items[2] = closure_4(TextArea, obj5);
    obj2.children = items;
    tmp10Result = tmp10(tmp11, obj2);
    tmp19 = tmp26;
    tmp22 = tmp25;
    tmp23 = tmp24;
  } else {
    let tmp12 = null;
    if (null != identity.iconURL) {
      const obj6 = { source: obj7, style: tmp.readOnlyIcon, resizeMode: "cover" };
      obj7 = { uri: identity.iconURL };
      tmp12 = closure_4(appChannelsPrivate(appChannelsPrivate[24]), obj6);
    }
    const items1 = [tmp12, ];
    tmp19 = appChannelsPrivate;
    const obj12 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const obj8 = { style: tmp.readOnlyText, children: items2 };
    items2 = [closure_4(review(appChannelsPrivate[25]).Text, obj12), ];
    let tmp17Result = null;
    const tmp16 = View;
    if ("" !== identity.description) {
      const obj13 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp17Result = tmp17(tmp18(tmp19[25]).Text, obj13);
    }
    items2[1] = tmp17Result;
    items1[1] = tmp10(tmp16, obj8);
    obj2.children = items1;
    tmp10Result = tmp10(tmp11, obj2);
    tmp22 = tmp18;
    tmp23 = tmp17;
  }
  const items3 = [tmp10Result, , , ];
  let tmp23Result = null;
  if (null != review.placement) {
    const obj25 = { placement: null, placedChannelsPrivate: null, disabled: null };
    ({ placement: obj11.placement, placedChannelsPrivate: obj11.placedChannelsPrivate, saving: obj11.disabled } = review);
    tmp23Result = tmp23(appChannelsPrivate(tmp19[26]), obj25);
  }
  const obj26 = { children: items3 };
  items3[1] = tmp23Result;
  const obj27 = { title: intl5.string(appChannelsPrivate(tmp19[12]).BqNMms), rows: mapped };
  intl5 = tmp22(tmp19[11]).intl;
  items3[2] = tmp23(RowSection, obj27);
  items3[3] = tmp5;
  return tmp10(closure_5, obj26);
}
function RowSection(rows) {
  let items;
  rows = rows.rows;
  const title = rows.title;
  let tmp2 = null;
  if (0 !== rows.length) {
    obj = { style: tmp.section, children: items };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: title };
    items = [React3(Text_Text.Text, obj2), rows];
    tmp2 = metroRequire(View, obj);
  }
  return tmp2;
}
function ContentRow(isNew) {
  let icon;
  let items;
  let label;
  let flag = isNew.isNew;
  ({ icon, label } = isNew);
  if (flag === undefined) {
    flag = false;
  }
  let trailing = isNew.trailing;
  if (trailing === undefined) {
    trailing = null;
  }
  const tmp2 = closure_8();
  obj = { style: tmp2.row, children: items };
  items = [, , , ];
  const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
  items[0] = React3(icon, obj2);
  const obj3 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, style: tmp2.rowLabel, children: label };
  items[1] = React3(Text_Text.Text, obj3);
  let tmp5Result = null;
  const tmp3 = metroRequire;
  if (flag) {
    tmp5Result = tmp5(Badge_Badge.Badge, { type: "new" });
  }
  items[2] = tmp5Result;
  let tmp5Result2 = null;
  if (null != trailing) {
    const obj4 = { style: tmp2.rowTrailing, children: trailing };
    tmp5Result2 = tmp5(tmp4, obj4);
  }
  items[3] = tmp5Result2;
  return tmp3(View, obj);
}
const View = react_native.View;
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { screen_capture: ScreenIcon.ScreenIcon, connect_user_to_voice: VoiceNormalIcon.VoiceNormalIcon };
let createStyles = createStyles_mod;
let obj2 = { section: obj3, row: obj4, rowLabel: { flexShrink: 1 }, rowTrailing: { marginStart: "auto" }, readOnlyIcon: size, readOnlyText: obj5 };
obj3 = { gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_32 };
size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
obj5 = { gap: nativeDefault.space.PX_8 };
let closure_8 = createStyles(obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishReviewDetails.tsx");

export default function ConjurePublishReviewDetails(onDescriptionSelectionChange) {
  let botPermissions;
  let devicePermissions;
  let intl;
  let intl2;
  let items1;
  let onConjureCover;
  let onConjureIcon;
  let review;
  let tmp11;
  let tmp8Result;
  ({ review, onConjureIcon, onConjureCover } = onDescriptionSelectionChange);
  let tmp = null;
  onDescriptionSelectionChange = onDescriptionSelectionChange.onDescriptionSelectionChange;
  if (review.managedCopy) {
    obj = { projectId: review.projectId };
    tmp = React3(ConjureManagedCopyStatusDefault, obj);
  }
  const items = [tmp, , , , ];
  if (null != onConjureCover) {
    const obj2 = { children: items1 };
    const obj3 = { review, onConjureIcon, onConjureCover, onDescriptionSelectionChange };
    items1 = [React3(ConjureAddToServerProfileDefault, obj3), ];
    const obj4 = { review };
    items1[1] = React3(ConjureAddToServerIncludesDefault, obj4);
    tmp8Result = tmp3(tmp4, obj2);
    tmp11 = tmp8;
  } else {
    const obj5 = { review, onConjureIcon };
    tmp8Result = tmp8(PublishFields, obj5);
    tmp11 = tmp8;
  }
  const obj6 = { children: items };
  items[1] = tmp8Result;
  const obj7 = {
    title: intl.string(_modDef4434.BQlj3j),
    rows: botPermissions.map((label) => {
      obj = { icon: ShieldIcon.ShieldIcon, label };
      return closure_1_4(ContentRow, obj, label);
    })
  };
  intl = intl6.intl;
  botPermissions = review.botPermissions;
  items[2] = tmp11(RowSection, obj7);
  const obj8 = {
    title: intl2.string(_modDef4434.LnqeFd),
    rows: devicePermissions.map((item) => {
      let intl;
      obj = { icon: closure_1_7[item], label: intl.string(conjurePublishReview.CONJURE_REVIEW_PERMISSION_LABELS[item]) };
      intl = intl6.intl;
      return closure_1_4(ContentRow, obj, item);
    })
  };
  intl2 = intl6.intl;
  devicePermissions = review.devicePermissions;
  items[3] = tmp11(RowSection, obj8);
  const obj9 = { remix: review.remix, disabled: review.saving, addingToServer: null != onConjureCover };
  items[4] = tmp11(ConjurePublishRemixRowDefault, obj9);
  return metroRequire(hasOwnProperty, obj6);
};
