// Module ID: 19715
// Function ID: 19716
// Name: ConjureAddToServerIncludes
// Dependencies: [32, 19, 17, 7021, 5250, 21, 575, 5398, 5926, 1114, 4499, 9436, 8008, 7114, 6997, 7023, 504, 6023, 19716, 6996, 13072, 7880, 2]
// Exports: default

// Module 19715 (ConjureAddToServerIncludes)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import useChannelNameDefault from "useChannelName" /* 6023 */;
import AppsLockIcon2 from "AppsLockIcon" /* 6996 */;
import AppsIcon2 from "AppsIcon" /* 6997 */;
import TableRowConstants from "TableRowConstants" /* 7021 */;
import TableRow2 from "TableRow" /* 7023 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 8008 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 13072 */;
import ConjurePrivateAppChannelCheckboxDefault from "ConjurePrivateAppChannelCheckbox" /* 19716 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, channels, missing;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let size;
function ChannelName(placement) {
  let c2;
  let tmp3;
  placement = placement.placement;
  const channel = placement.channel;
  c2 = undefined;
  let name;
  const disabled = placement.disabled;
  const tmp = closure_10();
  [tmp3, c2] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  const intl = intl4.intl;
  const stringResult = intl.string(_modDef4499.RXXA5n);
  const channelErrorResult = placement.channelError(channel.key);
  if ("" !== channel.name) {
    name = channel.name;
  }
  const obj = {
    accessibilityLabel: stringResult,
    placeholder: stringResult,
    style: tmp.name,
    value: tmp3,
    autoCapitalize: "none",
    autoCorrect: false,
    maxLength: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH,
    editable: !disabled,
    onFocus() {
      return _undefined(name);
    },
    onChangeText(arg0) {
      _undefined(arg0);
      placement.renameAppChannel(channel.key, arg0, { rememberName: true });
    },
    onBlur() {
      return _undefined(null);
    }
  };
  const BottomSheetTextInput = tmp4(9436).BottomSheetTextInput;
  const children = [metroImportDefault(BottomSheetTextInput, obj), ];
  let tmp10Result = null;
  const tmp8 = React4;
  const tmp9 = metroImportAll;
  if (null != channelErrorResult) {
    const obj2 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: channelErrorResult };
    tmp10Result = tmp10(tmp4(5926).Text, obj2);
  }
  children[1] = tmp10Result;
  return tmp8(tmp9, { children });
}
function IncludeRowGroup(children) {
  let Children1;
  let divider;
  let obj2;
  let toArrayResult;
  children = children.children;
  _require = closure_10();
  const Children = react.Children;
  let obj = { hasIcons: true, children: closure_7(View, obj2) };
  obj2 = {
    children: Children1.map(toArrayResult, (arg0, arg1) => {
      let items;
      let tmp3 = null;
      const tmp = React4;
      const tmp2 = metroImportAll;
      if (arg1 > 0) {
        const obj = { style: divider.divider };
        tmp3 = metroImportDefault(View, obj);
      }
      const obj2 = { children: items };
      items = [tmp3, arg0];
      return tmp(tmp2, obj2);
    })
  };
  Children1 = react.Children;
  toArrayResult = Children.toArray(children);
  const TableRowGroup = require("TableRowGroup").TableRowGroup;
  return closure_7(TableRowGroup, obj);
}
function NOOP() {

}
function IncludeRow(icon) {
  let items;
  let label;
  let obj2;
  let obj4;
  let tmp7;
  let trailing;
  let AppsIcon = icon.icon;
  if (AppsIcon === undefined) {
    AppsIcon = AppsIcon2.AppsIcon;
  }
  let children = icon.children;
  ({ label, trailing } = icon);
  const tmp3 = closure_10();
  const obj = { accessible: false, arrow: false, trailing, label: tmp7(View, obj2) };
  obj2 = { style: tmp3.content, children: items };
  const obj3 = { style: tmp3.iconSlot, "aria-hidden": true, children: metroImportDefault(AppsIcon, obj4) };
  obj4 = { size: "custom", style: tmp3.icon, color: nativeDefault.colors.ICON_MUTED };
  const TableRow = TableRow2.TableRow;
  items = [metroImportDefault(View, obj3), ];
  const obj5 = { style: tmp3.label, children };
  tmp7 = React4;
  if (children == null) {
    const obj6 = { variant: "body-md/medium", color: "text-strong", children: label };
    children = tmp4(Text_Text.Text, obj6);
  }
  items[1] = metroImportDefault(View, obj5);
  return metroImportDefault(TableRow, obj);
}
function MountedChannelRow(id) {
  id = id.id;
  const recordedName = id.recordedName;
  const items = [ChannelStore];
  const items1 = [id];
  const obj = id(504);
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(id), items1);
  let label = useChannelNameDefault(stateFromStores);
  const tmp3 = closure_7;
  const tmp4 = IncludeRow;
  if (label == null) {
    label = recordedName;
  }
  return tmp3(tmp4, { label });
}
const View = react_native.View;
const TABLE_DIVIDER_WIDTH = TableRowConstants.TABLE_DIVIDER_WIDTH;
const TABLE_ROW_PADDING = TableRowConstants.TABLE_ROW_PADDING;
({ jsx: metroImportDefault, Fragment: metroImportAll, jsxs: c9 } = Fragment);
const PX_24 = nativeDefault.space.PX_24;
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { section: obj2, content: { flexDirection: "row", alignItems: "center", gap: PX_8 }, divider: obj3, iconSlot: { width: PX_24, height: PX_24, alignItems: "center", justifyContent: "center" }, icon: size, label: { flex: 1 }, name: obj4 };
obj2 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { marginStart: TABLE_ROW_PADDING + PX_24 + PX_8, marginTop: -TABLE_DIVIDER_WIDTH, height: TABLE_DIVIDER_WIDTH, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20 };
obj4 = { color: nativeDefault.colors.TEXT_STRONG, alignSelf: "stretch", padding: 0 };
const merged = Object.assign(Text_Text.TextStyleSheet["body-md/medium"]);
let closure_10 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerIncludes.tsx");

export default function ConjureAddToServerIncludes(review) {
  let Z36A4Q;
  let appChannelsPrivateDenied;
  let c4;
  let formatToPlainString;
  let includes;
  let intl;
  let intl2;
  let isPrivate;
  let items;
  let items1;
  let mapped1;
  let obj8;
  let saving;
  review = review.review;
  saving = undefined;
  c4 = undefined;
  appChannelsPrivateDenied = undefined;
  let shared;
  const placement = review.placement;
  ({ includes, saving } = review);
  const appChannelsPrivate = review.appChannelsPrivate;
  ({ placedChannelsPrivate: c4, appChannelsPrivateDenied } = review);
  let num;
  const tmp = closure_10();
  if (placement != null) {
    num = placement.rows.length;
  }
  if (num == null) {
    num = 0;
  }
  if (0 === num) {
    if (0 === includes.length) {
      return null;
    }
  }
  let num2 = 0;
  if (null == placement) {
    num2 = includes.filter((creates) => creates.creates).length;
  }
  shared = undefined;
  if (appChannelsPrivate != null) {
    shared = appChannelsPrivate.shared;
  }
  if (shared == null) {
    if (appChannelsPrivateDenied) {
      appChannelsPrivateDenied = num2 > 1;
    }
    shared = appChannelsPrivateDenied;
  }
  let tmp3 = closure_9;
  let obj = { style: tmp.section, children: items };
  let tmp5 = closure_7;
  let tmp6 = review;
  const tmp7 = saving;
  let obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl.string(placement(saving[10]).qXebuS) };
  let Text = review(saving[8]).Text;
  intl = review(saving[9]).intl;
  let tmp8 = placement;
  items = [closure_7(Text, obj2), , , , ];
  let mapped;
  const tmp9 = IncludeRowGroup;
  const tmp4 = appChannelsPrivateDenied;
  if (placement != null) {
    const rows = placement.rows;
    mapped = rows.map((missing) => {
      let intl2;
      let mapped;
      let obj3;
      let tmp5Result;
      if (missing.missing) {
        const tmp19 = closure_1_7;
        let obj2 = { label: intl2.formatToPlainString(placement(saving[10]).qRfT8T, obj3) };
        let tmp21 = review;
        intl2 = review(saving[9]).intl;
        obj3 = { view: missing.name };
        mapped = closure_1_7(IncludeRow, obj2, missing.view);
      } else if (0 === missing.appChannels.length) {
        let obj = { label: missing.name, children: tmp5Result };
        tmp5Result = null;
        const tmp2 = closure_1_7;
        const tmp3 = IncludeRow;
        if (null != missing.status) {
          let IvElKv;
          let tmp6 = closure_1_8;
          let obj4 = { variant: "body-md/medium", color: "text-strong", children: missing.name };
          const items = [closure_1_7(review(saving[8]).Text, obj4), ];
          let tmp10 = closure_1_7;
          const Text = review(saving[8]).Text;
          const intl = review(saving[9]).intl;
          const string = intl.string;
          const tmp5 = closure_1_9;
          if ("cant_add" === missing.status) {
            let tmp17 = placement;
            let tmp18 = saving;
            IvElKv = placement(saving[10]).TK2mQq;
          } else {
            IvElKv = placement(saving[10]).IvElKv;
          }
          let obj5 = { children: items };
          const obj6 = { variant: "body-sm/normal", color: "text-subtle", children: string(IvElKv) };
          items[1] = tmp10(Text, obj6);
          tmp5Result = tmp5(tmp6, obj5);
        }
        mapped = tmp2(tmp3, obj, missing.view);
      } else {
        let appChannels = missing.appChannels;
        mapped = appChannels.map((key) => {
          let _private;
          let obj4;
          let obj7;
          let tmp10;
          let tmp21;
          missing = key;
          let found;
          if (placement != null) {
            const appChannels = tmp.draft.appChannels;
            found = appChannels.find((key) => key.key === key.key);
          }
          let existing;
          if (found != null) {
            existing = found.existing;
          }
          if (null != existing) {
            const obj2 = { id: found.existing.id, recordedName: found.existing.recordedName };
            return metroImportDefault(MountedChannelRow, obj2, key.key);
          } else {
            let name;
            let obj;
            let AppsIcon;
            if ("" === key.name) {
              name = missing.name;
            } else {
              name = key.name;
            }
            missing = key;
            if (key.creates) {
              let obj8;
              if (null != channels) {
                channels = channels.channels;
                const found1 = channels.find((key) => key.key === closure_0.key);
                if (null != found1) {
                  const obj3 = { isPrivate: found1.isPrivate, trailing: metroImportDefault(ConjurePrivateAppChannelCheckboxDefault, obj4) };
                  obj4 = {
                    channelLabel: null,
                    checked: null,
                    onToggle(arg0) {
                              return _private.setPrivate(closure_0.key, arg0);
                            },
                    disabled: saving
                  };
                  ({ label: obj6.channelLabel, isPrivate: obj6.checked } = found1);
                  obj = obj3;
                }
              }
              const tmp6 = appChannelsPrivateDenied;
              if (tmp6) {
                const obj5 = { isPrivate: false, trailing: metroImportDefault(tmp10, obj7) };
                const _HermesInternal = HermesInternal;
                obj7 = { channelLabel: "#" + name, checked: false, onToggle: NOOP, disabled: true };
                obj8 = obj5;
                tmp10 = ConjurePrivateAppChannelCheckboxDefault;
              } else {
                obj8 = { isPrivate: false };
              }
              obj = obj8;
            } else {
              obj = { isPrivate: false };
            }
            const tmp17 = metroImportDefault;
            const tmp18 = IncludeRow;
            if (obj.isPrivate) {
              AppsIcon = tmp19(6996).AppsLockIcon;
            } else {
              AppsIcon = tmp19(6997).AppsIcon;
            }
            const obj9 = { icon: AppsIcon, label: name, trailing: obj.trailing, children: tmp21 };
            tmp21 = null;
            if (null != placement) {
              tmp21 = null;
              if (review.canNameAppChannels) {
                tmp21 = null;
                if (key.creates) {
                  tmp21 = null;
                  if (null != found) {
                    const obj17 = { placement, channel: key, value: found.name, disabled: saving };
                    tmp21 = metroImportDefault(ChannelName, obj17);
                  }
                }
              }
            }
            return tmp17(tmp18, obj9, key.key);
          }
        });
      }
      return mapped;
    });
  }
  let obj3 = { children: items1 };
  items1 = [
    mapped,
    includes.map((icon) => {
      let label;
      let tmp8;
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
          const obj = { icon: AppsLockIcon, label: null, trailing: tmp8 };
          ({ label: obj.label, label } = icon);
          tmp8 = undefined;
          if (icon.creates) {
            if (null == placement) {
              if (!shared) {
                let tmpResult;
                const tmp12 = appChannelsPrivate;
                if (null != appChannelsPrivate) {
                  const obj2 = { channelLabel: label, checked: null, onToggle: null, disabled: saving };
                  ({ isPrivate: obj3.checked, setPrivate: obj3.onToggle } = tmp12);
                  tmpResult = tmp(ConjurePrivateAppChannelCheckboxDefault, obj2);
                } else if (appChannelsPrivateDenied) {
                  const obj5 = { channelLabel: label, checked: false, onToggle: NOOP, disabled: true };
                  tmpResult = tmp(ConjurePrivateAppChannelCheckboxDefault, obj5);
                }
                tmp8 = tmpResult;
              }
            }
          }
          return metroImportDefault(tmp2, obj, icon.key);
        }
      }
      AppsLockIcon = conjurePublishIncludeIcons.INCLUDE_ICONS[icon.icon];
    })
  ];
  items[1] = tmp3(tmp9, obj3);
  let tmp5Result = null;
  if (null == placement) {
    tmp5Result = null;
    if (shared) {
      const TableRowGroup = tmp6(tmp7[13]).TableRowGroup;
      let obj4 = {
        label: intl2.string(tmp8(tmp7[10]).Ibrgwj),
        value: true === isPrivate,
        disabled: saving,
        onValueChange(arg0) {
              let setPrivateResult;
              const obj = appChannelsPrivate;
              if (appChannelsPrivate != null) {
                setPrivateResult = obj.setPrivate(arg0);
              }
              return setPrivateResult;
            }
      };
      const TableSwitchRow = tmp6(tmp7[21]).TableSwitchRow;
      intl2 = tmp6(tmp7[9]).intl;
      isPrivate = undefined;
      if (appChannelsPrivate != null) {
        isPrivate = appChannelsPrivate.isPrivate;
      }
      if (!saving) {
        saving = null == appChannelsPrivate;
      }
      let obj5 = { hasIcons: false, children: tmp5(TableSwitchRow, obj4) };
      tmp5Result = tmp5(TableRowGroup, obj5);
    }
  }
  items[2] = tmp5Result;
  let prop;
  if (placement != null) {
    prop = placement.appChannelsLimitCaption;
  }
  let tmp5Result3 = null;
  if (null != prop) {
    let obj6 = { variant: "body-sm/normal", color: "text-feedback-warning", children: placement.appChannelsLimitCaption };
    tmp5Result3 = tmp5(tmp6(tmp7[8]).Text, obj6);
  }
  items[3] = tmp5Result3;
  let missingNotice;
  if (placement != null) {
    missingNotice = placement.missingNotice;
  }
  let tmp5Result4 = null;
  if (null != missingNotice) {
    let obj7 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: formatToPlainString(Z36A4Q, obj8) };
    const Text2 = tmp6(tmp7[8]).Text;
    const intl3 = tmp6(tmp7[9]).intl;
    formatToPlainString = intl3.formatToPlainString;
    obj8 = { views: mapped1.join(", ") };
    const rows1 = placement.rows;
    Z36A4Q = tmp8(tmp7[10]).Z36A4Q;
    let found = rows1.filter((missing) => missing.missing);
    mapped1 = found.map((name) => name.name);
    const str = ", ";
    tmp5Result4 = tmp5(Text2, obj7);
  }
  items[4] = tmp5Result4;
  return tmp3(tmp4, obj);
};
