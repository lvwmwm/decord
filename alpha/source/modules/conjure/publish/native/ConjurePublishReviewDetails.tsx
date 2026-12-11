// Module ID: 19066
// Function ID: 19067
// Name: ConjurePublishReviewDetails
// Dependencies: [19, 17, 21, 9585, 6825, 6830, 5426, 12125, 18760, 19067, 10873, 13894, 5242, 575, 5953, 6829, 19069, 12485, 1113, 4381, 19070, 19072, 6969, 7454, 5958, 5762, 19076, 19051, 19077, 6872, 2]
// Exports: default

// Module 19066 (ConjurePublishReviewDetails)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import Text_Text from "Text/Text" /* 5762 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6825 */;
import AppsLockIcon2 from "AppsLockIcon" /* 6829 */;
import AppsIcon from "AppsIcon" /* 6830 */;
import ScreenIcon from "ScreenIcon" /* 9585 */;
import ShieldIcon from "ShieldIcon" /* 10873 */;
import RobotIcon from "RobotIcon" /* 12125 */;
import WindowTopIcon from "WindowTopIcon" /* 13894 */;
import ActivitiesIcon from "ActivitiesIcon" /* 18760 */;
import BadgeIcon from "BadgeIcon" /* 19067 */;
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox" /* 19069 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj4;
let obj5;
let obj6;
let size;
let tmp7;
const Badge_Badge = tmp7(6872);
function RowSection(rows) {
  let items;
  rows = rows.rows;
  const title = rows.title;
  let tmp2 = null;
  if (0 !== rows.length) {
    obj = { style: tmp.section, children: items };
    obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: title };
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
  const tmp2 = closure_9();
  obj = { style: tmp2.row, children: items };
  items = [, , , ];
  obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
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
let obj2 = { app_channel: AppsIcon.AppsIcon };
obj2[ConjureProjectTypes.ConjureSupportedSurface.BOT] = RobotIcon.RobotIcon;
obj2[ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY] = ActivitiesIcon.ActivitiesIcon;
obj2[ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL] = VoiceNormalIcon.VoiceNormalIcon;
obj2[ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET] = BadgeIcon.BadgeIcon;
obj2[ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD] = ShieldIcon.ShieldIcon;
obj2[ConjureProjectTypes.ConjureSupportedSurface.OVERLAY] = WindowTopIcon.WindowTopIcon;
let createStyles = createStyles_mod;
let obj3 = { section: obj4, row: obj5, rowLabel: { flexShrink: 1 }, rowTrailing: { marginStart: "auto" }, readOnlyIcon: size, readOnlyText: obj6 };
obj4 = { gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_32 };
size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
obj6 = { gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj3);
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
  const tmp = closure_9();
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
          const tmp9 = appChannelsPrivate;
          if (null != appChannelsPrivate) {
            const obj3 = { channelLabel: icon.label, checked: null, onToggle: null, disabled: review.saving };
            ({ isPrivate: obj2.checked, setPrivate: obj2.onToggle } = tmp9);
            tmpResult = tmp(ConjurePrivateAppChannelCheckboxDefault, obj3);
          }
        }
        return React3(tmp2, obj, icon.key);
      }
    }
    AppsLockIcon = obj2[icon.icon];
  });
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  let tmp5 = null;
  if (true === shared) {
    obj = { label: intl.string(appChannelsPrivate(appChannelsPrivate[19]).Td1mlg), checked: null, onToggle: null };
    const Checkbox = review(appChannelsPrivate[17]).Checkbox;
    intl = review(appChannelsPrivate[18]).intl;
    let tmp9 = appChannelsPrivate;
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp5 = closure_4(Checkbox, obj);
  }
  let tmp12 = null;
  if (review.managedCopy) {
    obj2 = { projectId: review.projectId };
    tmp12 = closure_4(appChannelsPrivate(appChannelsPrivate[20]), obj2);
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
            obj2 = { text, variant: "critical" };
            obj = appChannelsPrivate(appChannelsPrivate[14]);
            obj.open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
          }
        },
      onConjure: onConjureIcon
    };
    const items1 = [closure_4(review(appChannelsPrivate[21]).ConjureAppIconTile, obj4), , ];
    const obj5 = { label: intl2.string(appChannelsPrivate(appChannelsPrivate[19]).knevPu), value: null, onChange: null, maxLength: review(appChannelsPrivate[6]).MAX_PROJECT_NAME_LENGTH, disabled: null, errorMessage: nameError };
    const TextInput = review(appChannelsPrivate[22]).TextInput;
    intl2 = review(appChannelsPrivate[18]).intl;
    ({ name: obj10.value, setName: obj10.onChange } = review);
    ({ saving: obj10.disabled, nameError } = review);
    items1[1] = closure_4(TextInput, obj5);
    const obj6 = { label: intl3.string(appChannelsPrivate(appChannelsPrivate[19]).ynaGa1), placeholder: intl4.string(appChannelsPrivate(appChannelsPrivate[19])["I+3UTL"]), value: null, onChange: null, maxLength: review(appChannelsPrivate[6]).MAX_APP_DESCRIPTION_LENGTH, disabled: review.saving };
    const TextArea = tmp28(tmp29[23]).TextArea;
    intl3 = tmp28(tmp29[18]).intl;
    intl4 = tmp28(tmp29[18]).intl;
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
      tmp16 = closure_4(appChannelsPrivate(appChannelsPrivate[24]), obj7);
    }
    const items2 = [tmp16, ];
    tmp21 = closure_4;
    tmp23 = appChannelsPrivate;
    const obj13 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    const obj9 = { style: tmp.readOnlyText, children: items3 };
    items3 = [closure_4(review(appChannelsPrivate[25]).Text, obj13), ];
    let tmp21Result = null;
    const tmp20 = View;
    if ("" !== identity.description) {
      const obj14 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp21Result = tmp21(tmp22(tmp23[25]).Text, obj14);
    }
    items3[1] = tmp21Result;
    items2[1] = closure_6(tmp20, obj9);
    obj3.children = items2;
    tmp10Result = tmp10(tmp11, obj3);
    tmp26 = tmp22;
  }
  items[1] = tmp10Result;
  let tmp21Result2 = null;
  if (null != review.placement) {
    const obj15 = { placement: null, placedChannelsPrivate: null, disabled: null };
    ({ placement: obj12.placement, placedChannelsPrivate: obj12.placedChannelsPrivate, saving: obj12.disabled } = review);
    tmp21Result2 = tmp21(appChannelsPrivate(tmp23[26]), obj15);
  }
  const obj16 = { children: items };
  items[2] = tmp21Result2;
  const obj17 = { title: intl5.string(appChannelsPrivate(tmp23[19]).BqNMms), rows: mapped };
  intl5 = tmp26(tmp23[18]).intl;
  items[3] = tmp21(RowSection, obj17);
  items[4] = tmp5;
  const obj33 = {
    title: intl6.string(appChannelsPrivate(tmp23[19]).BQlj3j),
    rows: botPermissions.map((label) => {
      obj = { icon: review(appChannelsPrivate[10]).ShieldIcon, label };
      return closure_1_4(ContentRow, obj, label);
    })
  };
  intl6 = tmp26(tmp23[18]).intl;
  botPermissions = review.botPermissions;
  items[5] = tmp21(RowSection, obj33);
  const obj34 = {
    title: intl7.string(appChannelsPrivate(tmp23[19]).LnqeFd),
    rows: devicePermissions.map((item) => {
      let intl;
      obj = { icon: closure_1_7[item], label: intl.string(review(appChannelsPrivate[27]).CONJURE_REVIEW_PERMISSION_LABELS[item]) };
      intl = review(appChannelsPrivate[18]).intl;
      return closure_1_4(ContentRow, obj, item);
    })
  };
  intl7 = tmp26(tmp23[18]).intl;
  devicePermissions = review.devicePermissions;
  items[6] = tmp21(RowSection, obj34);
  const obj35 = { remix: review.remix, disabled: review.saving };
  items[7] = tmp21(appChannelsPrivate(tmp23[28]), obj35);
  return closure_6(closure_5, obj16);
};
