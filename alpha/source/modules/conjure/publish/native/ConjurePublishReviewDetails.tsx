// Module ID: 19388
// Function ID: 19389
// Name: ConjurePublishReviewDetails
// Dependencies: [19, 17, 21, 9679, 6911, 5315, 575, 6037, 6915, 12570, 19389, 12701, 1114, 4454, 19324, 19326, 7055, 5496, 7540, 6042, 5846, 19390, 10984, 12569, 19391, 6958, 2]
// Exports: default

// Module 19388 (ConjurePublishReviewDetails)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5846 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6911 */;
import AppsLockIcon2 from "AppsLockIcon" /* 6915 */;
import ScreenIcon from "ScreenIcon" /* 9679 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 12570 */;
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox" /* 19389 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj3;
let obj4;
let obj5;
let size;
let tmp7;
const Badge_Badge = tmp7(6958);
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

export default function ConjurePublishReviewDetails(review) {
  let appChannelsPrivate;
  let botPermissions;
  let devicePermissions;
  let identity;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items3;
  let nameError;
  let obj8;
  let tmp10Result;
  let tmp21;
  let tmp23;
  let tmp26;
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
    obj = { label: intl.string(appChannelsPrivate(appChannelsPrivate[13]).Td1mlg), checked: null, onToggle: null };
    const Checkbox = review(appChannelsPrivate[11]).Checkbox;
    intl = review(appChannelsPrivate[12]).intl;
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp5 = closure_4(Checkbox, obj);
  }
  let tmp10 = closure_6;
  let tmp12 = null;
  if (review.managedCopy) {
    let obj2 = { projectId: review.projectId };
    tmp12 = closure_4(appChannelsPrivate(appChannelsPrivate[14]), obj2);
  }
  const items = [tmp12, , , , , , , ];
  let obj3 = { children: null };
  if (review.editable) {
    const obj4 = {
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
    const items1 = [closure_4(review(appChannelsPrivate[15]).ConjureAppIconTile, obj4), , ];
    const obj5 = { label: intl2.string(appChannelsPrivate(appChannelsPrivate[13]).knevPu), value: null, onChange: null, maxLength: review(appChannelsPrivate[17]).MAX_PROJECT_NAME_LENGTH, disabled: null, errorMessage: nameError };
    const TextInput = review(appChannelsPrivate[16]).TextInput;
    intl2 = review(appChannelsPrivate[12]).intl;
    ({ name: obj10.value, setName: obj10.onChange } = review);
    ({ saving: obj10.disabled, nameError } = review);
    items1[1] = closure_4(TextInput, obj5);
    const obj6 = { label: intl3.string(appChannelsPrivate(appChannelsPrivate[13]).ynaGa1), placeholder: intl4.string(appChannelsPrivate(appChannelsPrivate[13])["I+3UTL"]), value: null, onChange: null, maxLength: review(appChannelsPrivate[17]).MAX_APP_DESCRIPTION_LENGTH, disabled: review.saving };
    const TextArea = tmp28(tmp29[18]).TextArea;
    intl3 = tmp28(tmp29[12]).intl;
    intl4 = tmp28(tmp29[12]).intl;
    ({ description: obj11.value, setDescription: obj11.onChange } = identity);
    items1[2] = closure_4(TextArea, obj6);
    obj3.children = items1;
    tmp10Result = tmp10(tmp11, obj3);
    tmp23 = tmp29;
    tmp26 = tmp28;
    tmp21 = tmp27;
  } else {
    let tmp16 = null;
    if (null != identity.iconURL) {
      const obj7 = { source: obj8, style: tmp.readOnlyIcon, resizeMode: "cover" };
      obj8 = { uri: identity.iconURL };
      tmp16 = closure_4(appChannelsPrivate(appChannelsPrivate[19]), obj7);
    }
    const items2 = [tmp16, ];
    tmp21 = closure_4;
    tmp23 = appChannelsPrivate;
    const obj13 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const obj9 = { style: tmp.readOnlyText, children: items3 };
    items3 = [closure_4(review(appChannelsPrivate[20]).Text, obj13), ];
    let tmp21Result = null;
    const tmp20 = View;
    if ("" !== identity.description) {
      const obj14 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp21Result = tmp21(tmp22(tmp23[20]).Text, obj14);
    }
    items3[1] = tmp21Result;
    items2[1] = tmp10(tmp20, obj9);
    obj3.children = items2;
    tmp10Result = tmp10(tmp11, obj3);
    tmp26 = tmp22;
  }
  items[1] = tmp10Result;
  let tmp21Result2 = null;
  if (null != review.placement) {
    const obj15 = { placement: null, placedChannelsPrivate: null, disabled: null };
    ({ placement: obj12.placement, placedChannelsPrivate: obj12.placedChannelsPrivate, saving: obj12.disabled } = review);
    tmp21Result2 = tmp21(appChannelsPrivate(tmp23[21]), obj15);
  }
  const obj16 = { children: items };
  items[2] = tmp21Result2;
  const obj17 = { title: intl5.string(appChannelsPrivate(tmp23[13]).BqNMms), rows: mapped };
  intl5 = tmp26(tmp23[12]).intl;
  items[3] = tmp21(RowSection, obj17);
  items[4] = tmp5;
  const obj33 = {
    title: intl6.string(appChannelsPrivate(tmp23[13]).BQlj3j),
    rows: botPermissions.map((label) => {
      obj = { icon: review(appChannelsPrivate[22]).ShieldIcon, label };
      return closure_1_4(ContentRow, obj, label);
    })
  };
  intl6 = tmp26(tmp23[12]).intl;
  botPermissions = review.botPermissions;
  items[5] = tmp21(RowSection, obj33);
  const obj34 = {
    title: intl7.string(appChannelsPrivate(tmp23[13]).LnqeFd),
    rows: devicePermissions.map((item) => {
      let intl;
      obj = { icon: closure_1_7[item], label: intl.string(review(appChannelsPrivate[23]).CONJURE_REVIEW_PERMISSION_LABELS[item]) };
      intl = review(appChannelsPrivate[12]).intl;
      return closure_1_4(ContentRow, obj, item);
    })
  };
  intl7 = tmp26(tmp23[12]).intl;
  devicePermissions = review.devicePermissions;
  items[6] = tmp21(RowSection, obj34);
  const obj35 = { remix: review.remix, disabled: review.saving };
  items[7] = tmp21(appChannelsPrivate(tmp23[24]), obj35);
  return tmp10(closure_5, obj16);
};
