// Module ID: 19713
// Function ID: 19714
// Name: ConjurePublishReviewDetails
// Dependencies: [19, 17, 21, 9787, 6992, 5398, 575, 6117, 11168, 19714, 19715, 1114, 4499, 11387, 13071, 19717, 11153, 6996, 13072, 19716, 13183, 11170, 5926, 7136, 5553, 7621, 6122, 19718, 7039, 2]
// Exports: default

// Module 19713 (ConjurePublishReviewDetails)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6992 */;
import AppsLockIcon2 from "AppsLockIcon" /* 6996 */;
import ScreenIcon from "ScreenIcon" /* 9787 */;
import captureConjureAppCoverDefault from "captureConjureAppCover" /* 11153 */;
import ConjureManagedCopyStatusDefault from "ConjureManagedCopyStatus" /* 11168 */;
import ShieldIcon from "ShieldIcon" /* 11387 */;
import conjurePublishReview from "conjurePublishReview" /* 13071 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 13072 */;
import ConjureAddToServerProfileDefault from "ConjureAddToServerProfile" /* 19714 */;
import ConjureAddToServerIncludesDefault from "ConjureAddToServerIncludes" /* 19715 */;
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox" /* 19716 */;
import ConjurePublishRemixRowDefault from "ConjurePublishRemixRow" /* 19717 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
let tmp7;
const Badge_Badge = tmp7(7039);
function PublishFields(review) {
  let appChannelsPrivate;
  let identity;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items1;
  let items4;
  let nameError;
  let obj10;
  let obj13;
  let tmp11Result;
  let tmp22;
  let tmp23;
  let tmp24;
  review = review.review;
  appChannelsPrivate = undefined;
  const onConjureIcon = review.onConjureIcon;
  const tmp = closure_9();
  ({ identity, appChannelsPrivate } = review);
  const items = [review.projectId];
  let tmp3 = null;
  const callback = react.useCallback(() => captureConjureAppCoverDefault(review.projectId, { refresh: true, skipClientCapture: true }), items);
  if (null != appChannelsPrivate) {
    tmp3 = null;
    if (!appChannelsPrivate.shared) {
      tmp3 = appChannelsPrivate;
    }
  }
  appChannelsPrivate = tmp3;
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
        return hasOwnProperty(tmp2, obj, icon.key);
      }
    }
    AppsLockIcon = conjurePublishIncludeIcons.INCLUDE_ICONS[icon.icon];
  });
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  let tmp6 = null;
  if (true === shared) {
    obj = { label: intl.string(appChannelsPrivate(appChannelsPrivate[12]).Td1mlg), checked: null, onToggle: null };
    const Checkbox = review(appChannelsPrivate[20]).Checkbox;
    intl = review(appChannelsPrivate[11]).intl;
    let tmp10 = appChannelsPrivate;
    ({ isPrivate: obj.checked, setPrivate: obj.onToggle } = appChannelsPrivate);
    tmp6 = closure_5(Checkbox, obj);
  }
  let obj2 = { children: null };
  if (review.editable) {
    let obj3 = { style: tmp.coverBlock, children: items1 };
    const obj4 = {
      coverURL: identity.coverURL,
      disabled: null,
      loading: null,
      onChange: null,
      onScreenshotCover: null,
      onCaptureCover: callback,
      onRemove: identity.clearCover,
      onError(text) {
          if (null != text) {
            const obj2 = { text, variant: "critical" };
            obj = appChannelsPrivate(appChannelsPrivate[7]);
            obj.open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
          }
        }
    };
    ({ saving: obj11.disabled, autoCoverLoading: obj11.loading } = review);
    ({ setCover: obj11.onChange, setScreenshotCover: obj11.onScreenshotCover } = identity);
    items1 = [closure_5(review(appChannelsPrivate[21]).ConjureAppCoverTile, obj4), ];
    let tmp28Result = null;
    const tmp27 = View;
    if (identity.coverFromScreenshot) {
      const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: intl2.string(appChannelsPrivate(appChannelsPrivate[12]).eQFG7M) };
      const Text = tmp29(tmp30[22]).Text;
      intl2 = tmp29(tmp30[11]).intl;
      tmp28Result = tmp28(Text, obj5);
    }
    items1[1] = tmp28Result;
    const items2 = [tmp11(tmp27, obj3), , , ];
    const obj6 = {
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
    items2[1] = closure_5(review(appChannelsPrivate[21]).ConjureAppIconTile, obj6);
    const obj7 = { label: intl3.string(appChannelsPrivate(appChannelsPrivate[12]).knevPu), value: null, onChange: null, maxLength: review(appChannelsPrivate[24]).MAX_PROJECT_NAME_LENGTH, disabled: null, errorMessage: nameError };
    const TextInput = tmp29(tmp30[23]).TextInput;
    intl3 = tmp29(tmp30[11]).intl;
    ({ name: obj14.value, setName: obj14.onChange } = review);
    ({ saving: obj14.disabled, nameError } = review);
    items2[2] = closure_5(TextInput, obj7);
    const obj8 = { label: intl4.string(appChannelsPrivate(appChannelsPrivate[12]).ynaGa1), placeholder: intl5.string(appChannelsPrivate(appChannelsPrivate[12])["I+3UTL"]), value: null, onChange: null, maxLength: review(appChannelsPrivate[24]).MAX_APP_DESCRIPTION_LENGTH, disabled: review.saving };
    const TextArea = tmp29(tmp30[25]).TextArea;
    intl4 = tmp29(tmp30[11]).intl;
    intl5 = tmp29(tmp30[11]).intl;
    ({ description: obj15.value, setDescription: obj15.onChange } = identity);
    items2[3] = closure_5(TextArea, obj8);
    obj2.children = items2;
    tmp11Result = tmp11(tmp12, obj2);
    tmp24 = tmp30;
    tmp23 = tmp29;
    tmp22 = tmp28;
  } else {
    let tmp13 = null;
    if (null != identity.coverURL) {
      const obj9 = { source: obj10, style: tmp.readOnlyCover, resizeMode: "cover" };
      obj10 = { uri: identity.coverURL };
      tmp13 = closure_5(appChannelsPrivate(appChannelsPrivate[26]), obj9);
    }
    const items3 = [tmp13, , ];
    let tmp17 = null;
    if (null != identity.iconURL) {
      const obj12 = { source: obj13, style: tmp.readOnlyIcon, resizeMode: "cover" };
      obj13 = { uri: identity.iconURL };
      tmp17 = closure_5(appChannelsPrivate(appChannelsPrivate[26]), obj12);
    }
    items3[1] = tmp17;
    tmp22 = closure_5;
    tmp23 = review;
    tmp24 = appChannelsPrivate;
    const obj17 = { style: tmp.readOnlyText, children: items4 };
    const obj18 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: review.name };
    items4 = [closure_5(review(appChannelsPrivate[22]).Text, obj18), ];
    let tmp22Result = null;
    const tmp21 = View;
    if ("" !== identity.description) {
      const obj35 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: identity.description };
      tmp22Result = tmp22(tmp23(tmp24[22]).Text, obj35);
    }
    items4[1] = tmp22Result;
    items3[2] = closure_7(tmp21, obj17);
    obj2.children = items3;
    tmp11Result = tmp11(tmp12, obj2);
  }
  const items5 = [tmp11Result, , , ];
  let tmp22Result2 = null;
  if (null != review.placement) {
    const obj36 = { placement: null, placedChannelsPrivate: null, disabled: null };
    ({ placement: obj16.placement, placedChannelsPrivate: obj16.placedChannelsPrivate, saving: obj16.disabled } = review);
    tmp22Result2 = tmp22(appChannelsPrivate(tmp24[27]), obj36);
  }
  const obj37 = { children: items5 };
  items5[1] = tmp22Result2;
  const obj38 = { title: intl6.string(appChannelsPrivate(tmp24[12]).BqNMms), rows: mapped };
  intl6 = tmp23(tmp24[11]).intl;
  items5[2] = tmp22(RowSection, obj38);
  items5[3] = tmp6;
  return closure_7(closure_6, obj37);
}
function RowSection(rows) {
  let items;
  rows = rows.rows;
  const title = rows.title;
  let tmp2 = null;
  if (0 !== rows.length) {
    obj = { style: tmp.section, children: items };
    const obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: title };
    items = [hasOwnProperty(Text_Text.Text, obj2), rows];
    tmp2 = metroImportDefault(View, obj);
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
  const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
  items[0] = hasOwnProperty(icon, obj2);
  const obj3 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, style: tmp2.rowLabel, children: label };
  items[1] = hasOwnProperty(Text_Text.Text, obj3);
  let tmp5Result = null;
  const tmp3 = metroImportDefault;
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
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { screen_capture: ScreenIcon.ScreenIcon, connect_user_to_voice: VoiceNormalIcon.VoiceNormalIcon };
let createStyles = createStyles_mod;
let obj2 = { section: obj3, row: obj4, rowLabel: { flexShrink: 1 }, rowTrailing: { marginStart: "auto" }, readOnlyIcon: size, readOnlyCover: obj5, coverBlock: obj6, readOnlyText: obj7 };
obj3 = { gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_32 };
size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
obj5 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
obj6 = { gap: nativeDefault.space.PX_8 };
obj7 = { gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishReviewDetails.tsx");

export default function ConjurePublishReviewDetails(onConjureIcon) {
  let addingToServer;
  let botPermissions;
  let devicePermissions;
  let intl;
  let intl2;
  let items1;
  let review;
  let tmp10;
  let tmp7Result;
  ({ review, addingToServer } = onConjureIcon);
  if (addingToServer === undefined) {
    addingToServer = false;
  }
  onConjureIcon = onConjureIcon.onConjureIcon;
  let tmp3 = null;
  const onDescriptionSelectionChange = onConjureIcon.onDescriptionSelectionChange;
  if (review.managedCopy) {
    obj = { projectId: review.projectId };
    tmp3 = hasOwnProperty(ConjureManagedCopyStatusDefault, obj);
  }
  const items = [tmp3, , , , ];
  if (addingToServer) {
    const obj2 = { children: items1 };
    const obj3 = { review, onConjureIcon, onDescriptionSelectionChange };
    items1 = [hasOwnProperty(ConjureAddToServerProfileDefault, obj3), ];
    const obj4 = { review };
    items1[1] = hasOwnProperty(ConjureAddToServerIncludesDefault, obj4);
    tmp7Result = tmp(tmp2, obj2);
    tmp10 = tmp7;
  } else {
    const obj5 = { review, onConjureIcon };
    tmp7Result = tmp7(PublishFields, obj5);
    tmp10 = tmp7;
  }
  const obj6 = { children: items };
  items[1] = tmp7Result;
  const obj7 = {
    title: intl.string(_modDef4499.BQlj3j),
    rows: botPermissions.map((label) => {
      obj = { icon: ShieldIcon.ShieldIcon, label };
      return closure_1_5(ContentRow, obj, label);
    })
  };
  intl = intl7.intl;
  botPermissions = review.botPermissions;
  items[2] = tmp10(RowSection, obj7);
  const obj8 = {
    title: intl2.string(_modDef4499.LnqeFd),
    rows: devicePermissions.map((item) => {
      let intl;
      obj = { icon: closure_1_8[item], label: intl.string(conjurePublishReview.CONJURE_REVIEW_PERMISSION_LABELS[item]) };
      intl = intl7.intl;
      return closure_1_5(ContentRow, obj, item);
    })
  };
  intl2 = intl7.intl;
  devicePermissions = review.devicePermissions;
  items[3] = tmp10(RowSection, obj8);
  const obj9 = { remix: review.remix, disabled: review.saving, addingToServer };
  items[4] = tmp10(ConjurePublishRemixRowDefault, obj9);
  return metroImportDefault(metroRequire, obj6);
};
