// Module ID: 19049
// Function ID: 19050
// Name: ConjureViewPlacementSection
// Dependencies: [19, 17, 21, 5238, 575, 7822, 5759, 1113, 4379, 5773, 9555, 6874, 10034, 15210, 6964, 8095, 5975, 2]
// Exports: default

// Module 19049 (ConjureViewPlacementSection)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl11 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import Text_Text from "Text/Text" /* 5759 */;
import components_Button_Button from "components/Button/Button" /* 5773 */;
import TrashIcon from "TrashIcon" /* 5975 */;
import TextInput_TextInput from "TextInput/TextInput" /* 6964 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 7822 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let tmp2;
const ChevronLargeDownIcon = tmp2(15210);
function StatusRow(row) {
  let items1;
  let string;
  let tmp8;
  row = row.row;
  const tmp = closure_8();
  const items = [tmp.statusRow, ];
  const obj = { style: items, accessible: true, children: items1 };
  items[1] = "cant_add" === row.status ? tmp.cantAddRow : tmp.unplacedRow;
  let str = "text-subtle";
  const Text = Text_Text.Text;
  const tmp3 = metroRequire;
  const tmp4 = View;
  if ("cant_add" === row.status) {
    str = "text-default";
  }
  items1 = [, ];
  const obj2 = { variant: "body-sm/medium", color: str, style: tmp.statusName, children: row.name };
  items1[0] = hasOwnProperty(Text, obj2);
  let str2 = "text-muted";
  const Text2 = tmp6(5759).Text;
  if ("cant_add" === row.status) {
    str2 = "text-feedback-warning";
  }
  const obj3 = { variant: "body-xs/medium", color: str2, children: string("cant_add" === row.status ? tmp8.TK2mQq : tmp8.IvElKv) };
  const intl = tmp6(1113).intl;
  string = intl.string;
  tmp8 = _modDef4379;
  items1[1] = hasOwnProperty(Text2, obj3);
  return tmp3(tmp4, obj);
}
function ViewPicker(label) {
  let items1;
  label = label.label;
  const choices = label.choices;
  const value = label.value;
  dependencyMap = value;
  const onChange = label.onChange;
  const disabled = label.disabled;
  label = undefined;
  const missing = label.missing;
  const tmp = closure_8();
  const items = [choices, value, onChange];
  const memo = onChange.useMemo(() => {
    const found = choices.filter((missing) => !missing.missing);
    return found.map((label) => {
      let CheckmarkLargeIcon;
      const obj = {
        label: label.label,
        trailingIndicator: CheckmarkLargeIcon,
        action() {
          return onChange(label.value);
        }
      };
      CheckmarkLargeIcon = undefined;
      if (label.value === closure_2) {
        CheckmarkLargeIcon = label(closure_1_2[11]).CheckmarkLargeIcon;
      }
      return obj;
    });
  }, items);
  label = choices.find((value) => value.value === dependencyMap);
  let obj = { style: tmp.pickerRow, children: items1 };
  let str = "text-strong";
  const Text = label(5759).Text;
  const tmp3 = closure_6;
  const tmp4 = disabled;
  const tmp6 = label;
  if (missing) {
    str = "text-feedback-critical";
  }
  items1 = [, ];
  const obj2 = { variant: "body-sm/medium", color: str, style: tmp.pickerLabel, children: label };
  items1[0] = label(Text, obj2);
  const obj3 = {
    items: memo,
    title: label,
    enabled: !disabled,
    children(arg0) {
      let accessibilityActions;
      let onAccessibilityAction;
      let onPress;
      let ref;
      let str;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, variant: "tertiary", size: "sm", shrink: true, text: str, icon: hasOwnProperty(ChevronLargeDownIcon.ChevronLargeDownIcon, { size: "xs" }), iconPosition: "end", disabled, accessibilityHint: label, onPress, accessibilityActions, onAccessibilityAction };
      str = undefined;
      const Button = components_Button_Button.Button;
      if (label != null) {
        str = label.label;
      }
      if (str == null) {
        str = "";
      }
      return hasOwnProperty(Button, obj);
    }
  };
  items1[1] = label(tmp6(10034).ContextMenu, obj3);
  return tmp3(tmp4, obj);
}
function AppChannel(row) {
  let channelErrorResult;
  let intl2;
  let intl3;
  let intl4;
  let items1;
  let items2;
  let obj5;
  let stringResult;
  let tmp15;
  row = row.row;
  const placement = row.placement;
  const disabled = row.disabled;
  const tmp = closure_8();
  const str = row.name;
  const trimmed = str.trim();
  if ("" === trimmed) {
    const intl = intl11.intl;
    stringResult = intl.string(_modDef4379.xI4N6Q);
  } else {
    const _HermesInternal = HermesInternal;
    stringResult = "#" + trimmed;
  }
  const items = [placement, row.key];
  const obj = { style: tmp.channel, children: items1 };
  const callback = react.useCallback((arg0) => placement.setAppChannelView(row.key, arg0), items);
  const obj2 = {
    label: intl2.string(_modDef4379.RXXA5n),
    value: row.name,
    onChange(arg0) {
      return placement.renameAppChannel(row.key, arg0);
    },
    maxLength: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH,
    disabled: tmp15,
    errorMessage: channelErrorResult
  };
  const TextInput = TextInput_TextInput.TextInput;
  intl2 = intl11.intl;
  tmp15 = disabled || null != row.existing;
  channelErrorResult = placement.channelError(row.key);
  items1 = [hasOwnProperty(TextInput, obj2), ];
  const obj3 = { style: tmp.channelFooter, children: items2 };
  const obj4 = { style: tmp.channelPicker, children: hasOwnProperty(ViewPicker, obj5) };
  obj5 = { label: intl3.formatToPlainString(_modDef4379.oAyECS, { channel: stringResult }), choices: placement.channelChoices(row.view), value: row.view, missing: placement.isMissing(row.view), onChange: callback, disabled };
  intl3 = tmp12(1113).intl;
  items2 = [hasOwnProperty(View, obj4), ];
  const obj6 = {
    variant: "tertiary",
    size: "sm",
    icon: hasOwnProperty(TrashIcon.TrashIcon, { size: "sm" }),
    disabled,
    accessibilityLabel: intl4.formatToPlainString(_modDef4379.B3mNv4, { channel: stringResult }),
    onPress() {
      return placement.removeAppChannel(row.key);
    }
  };
  const IconButton = tmp12(8095).IconButton;
  intl4 = tmp12(1113).intl;
  items2[1] = hasOwnProperty(IconButton, obj6);
  items1[1] = metroRequire(View, obj3);
  return metroRequire(View, obj);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { section: obj2, heading: obj3, pickerRow: obj4, pickerLabel: { flexShrink: 1, minWidth: "40%" }, appChannels: obj5, channel: obj6, channelFooter: obj7, channelPicker: { flex: 1 }, addRow: obj8, addHint: { flexShrink: 1 }, statusRow: obj9, cantAddRow: obj10, unplacedRow: obj11, statusName: { flexShrink: 1 } };
obj2 = { gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_16, minHeight: nativeDefault.space.PX_32 };
obj5 = { gap: nativeDefault.space.PX_8 };
obj6 = { gap: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_8, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj7 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj9 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.sm };
obj10 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING };
obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/views/native/ConjureViewPlacementSection.tsx");

export default function ConjureViewPlacementSection(placement) {
  let appChannelLimitHint;
  let draft;
  let intl;
  let intl10;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let items;
  let items1;
  let items3;
  let items4;
  let rows;
  let tmp8Result4;
  placement = placement.placement;
  let disabled = placement.disabled;
  const tmp = closure_8();
  ({ draft, rows } = placement);
  const found = rows.filter((status) => "cant_add" === status.status);
  const rows1 = placement.rows;
  const found1 = rows1.filter((status) => "unplaced" === status.status);
  const tmp4 = draft.appChannels.length >= placement(7822).CONJURE_MAX_VIEW_APP_CHANNELS || null != placement.appChannelsLimitCaption;
  let obj = { style: tmp.section, children: items1 };
  const obj2 = { style: tmp.heading, children: items };
  const obj3 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl.string(disabled(4379)["zI+Y/G"]) };
  const Text = tmp2(5759).Text;
  intl = tmp2(1113).intl;
  items = [closure_5(Text, obj3), ];
  const obj4 = { variant: "body-xs/normal", color: "text-muted", children: intl2.string(disabled(4379).yUT1lm) };
  const Text2 = tmp2(5759).Text;
  intl2 = tmp2(1113).intl;
  items[1] = closure_5(Text2, obj4);
  items1 = [closure_6(View, obj2), , , , ];
  let tmp8Result = null;
  if (null != placement.missingNotice) {
    const obj5 = { variant: "body-sm/medium", color: "text-feedback-critical", children: placement.missingNotice };
    tmp8Result = tmp8(tmp2(5759).Text, obj5);
  }
  items1[1] = tmp8Result;
  const obj6 = { label: intl3.string(disabled(4379).ZWevfx), choices: placement.surfaceChoices(draft.activity), value: draft.activity, missing: placement.isMissing(draft.activity), onChange: placement.setActivity, disabled };
  intl3 = tmp2(1113).intl;
  items1[2] = closure_5(ViewPicker, obj6);
  const tmp11 = ViewPicker;
  if (placement.personal) {
    const obj7 = { variant: "body-xs/normal", color: "text-muted", children: intl10.string(disabled(4379).Tg4m1p) };
    const Text7 = tmp2(5759).Text;
    intl10 = tmp2(1113).intl;
    tmp8Result4 = tmp8(Text7, obj7);
  } else {
    const obj8 = { label: intl4.string(disabled(4379).gRNv14), choices: placement.surfaceChoices(draft.voiceChannel), value: draft.voiceChannel, missing: placement.isMissing(draft.voiceChannel), onChange: placement.setVoiceChannel, disabled };
    intl4 = tmp2(1113).intl;
    const items2 = [closure_5(tmp11, obj8), ];
    const obj9 = { style: tmp.appChannels, children: items3 };
    const obj10 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: intl5.string(disabled(4379)["8NKFKk"]) };
    const Text3 = tmp2(5759).Text;
    intl5 = tmp2(1113).intl;
    items3 = [closure_5(Text3, obj10), , , , , ];
    let tmp8Result5 = null;
    const tmp12 = closure_7;
    if (0 === draft.appChannels.length) {
      const obj11 = { variant: "body-xs/normal", color: "text-muted", children: intl6.string(disabled(4379)["62VVHK"]) };
      const Text4 = tmp2(5759).Text;
      intl6 = tmp2(1113).intl;
      tmp8Result5 = tmp8(Text4, obj11);
    }
    items3[1] = tmp8Result5;
    const appChannels = draft.appChannels;
    items3[2] = appChannels.map((row) => {
      const obj = { row, placement, disabled };
      return hasOwnProperty(AppChannel, obj, row.key);
    });
    items3[3] = found.map((row) => {
      const obj = { row };
      return closure_1_5(StatusRow, obj, row.view);
    });
    let tmp8Result6 = null;
    if (placement.hasExistingAppChannel) {
      const obj12 = { variant: "body-xs/normal", color: "text-muted", children: intl7.string(disabled(4379).AMgl7V) };
      const Text5 = tmp2(5759).Text;
      intl7 = tmp2(1113).intl;
      tmp8Result6 = tmp8(Text5, obj12);
    }
    items3[4] = tmp8Result6;
    const obj13 = { style: tmp.addRow, children: items4 };
    const obj14 = { variant: "secondary", size: "sm", text: intl8.string(disabled(4379)["3g7BVY"]), icon: closure_5(placement(9555).PlusSmallIcon, { size: "xs" }), disabled, onPress: placement.addAppChannel };
    const Button = tmp2(5773).Button;
    intl8 = tmp2(1113).intl;
    if (!disabled) {
      disabled = !placement.canAddAppChannel;
    }
    items4 = [closure_5(Button, obj14), ];
    let str = "text-muted";
    const Text6 = tmp2(5759).Text;
    if (tmp4) {
      str = "text-feedback-warning";
    }
    const obj15 = { variant: "body-xs/normal", color: str, style: tmp.addHint, children: appChannelLimitHint };
    if (tmp4) {
      let appChannelsLimitCaption = placement.appChannelsLimitCaption;
      if (appChannelsLimitCaption == null) {
        const intl9 = tmp2(1113).intl;
        const formatToPlainString = intl9.formatToPlainString;
        const obj16 = { used: draft.appChannels.length, limit: placement(7822).CONJURE_MAX_VIEW_APP_CHANNELS };
        const ksmlIO = tmp9(4379).ksmlIO;
        appChannelsLimitCaption = formatToPlainString(ksmlIO, obj16);
      }
      appChannelLimitHint = appChannelsLimitCaption;
    } else {
      appChannelLimitHint = placement.appChannelLimitHint;
    }
    const obj17 = { children: items2 };
    items4[1] = closure_5(Text6, obj15);
    items3[5] = closure_6(View, obj13);
    items2[1] = closure_6(View, obj9);
    tmp8Result4 = tmp6(tmp12, obj17);
  }
  items1[3] = tmp8Result4;
  items1[4] = found1.map((row) => {
    const obj = { row };
    return closure_1_5(StatusRow, obj, row.view);
  });
  return closure_6(View, obj);
};
