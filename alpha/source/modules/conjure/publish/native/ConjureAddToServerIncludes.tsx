// Module ID: 19430
// Function ID: 19431
// Name: ConjureAddToServerIncludes
// Dependencies: [32, 19, 17, 6922, 5151, 21, 575, 5299, 5827, 1114, 4434, 9316, 7899, 7015, 6898, 6924, 504, 5924, 12684, 2]
// Exports: default

// Module 19430 (ConjureAddToServerIncludes)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import Text_Text from "Text/Text" /* 5827 */;
import useChannelNameDefault from "useChannelName" /* 5924 */;
import AppsIcon2 from "AppsIcon" /* 6898 */;
import TableRowConstants from "TableRowConstants" /* 6922 */;
import TableRow2 from "TableRow" /* 6924 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 7899 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, missing;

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
  const intl = intl3.intl;
  const stringResult = intl.string(_modDef4434.RXXA5n);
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
  const BottomSheetTextInput = tmp4(9316).BottomSheetTextInput;
  const children = [metroImportDefault(BottomSheetTextInput, obj), ];
  let tmp10Result = null;
  const tmp8 = React4;
  const tmp9 = metroImportAll;
  if (null != channelErrorResult) {
    const obj2 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: channelErrorResult };
    tmp10Result = tmp10(tmp4(5827).Text, obj2);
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
function IncludeRow(icon) {
  let items;
  let obj3;
  let AppsIcon = icon.icon;
  if (AppsIcon === undefined) {
    AppsIcon = AppsIcon2.AppsIcon;
  }
  let children = icon.children;
  const label = icon.label;
  const tmp3 = closure_10();
  const obj = { style: tmp3.content, children: items };
  const obj2 = { style: tmp3.iconSlot, "aria-hidden": true, children: metroImportDefault(AppsIcon, obj3) };
  obj3 = { size: "custom", style: tmp3.icon, color: nativeDefault.colors.ICON_MUTED };
  const TableRow = TableRow2.TableRow;
  items = [metroImportDefault(View, obj2), ];
  const obj4 = { style: tmp3.label, children };
  const tmp7 = React4;
  if (children == null) {
    const obj5 = { variant: "body-md/medium", color: "text-strong", children: label };
    children = tmp4(Text_Text.Text, obj5);
  }
  const obj6 = { accessible: false, arrow: false, label: tmp7(View, obj) };
  items[1] = metroImportDefault(View, obj4);
  return metroImportDefault(TableRow, obj6);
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
  let _undefined;
  let c2;
  let formatToPlainString;
  let includes;
  let intl;
  let items;
  let items1;
  let mapped1;
  let obj6;
  let tmp3Result;
  review = review.review;
  dependencyMap = undefined;
  const placement = review.placement;
  ({ includes, saving: c2 } = review);
  let num;
  const tmp = closure_10();
  if (placement != null) {
    num = placement.rows.length;
  }
  if (num == null) {
    num = 0;
  }
  if (0 !== num) {
    let tmp3 = closure_9;
    let obj = { style: tmp.section, children: items };
    let tmp5 = closure_7;
    let tmp6 = review;
    let obj2 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl.string(placement(4434).qXebuS) };
    let Text = review(5827).Text;
    intl = review(1114).intl;
    const tmp8 = placement;
    items = [closure_7(Text, obj2), , , ];
    let mapped;
    const tmp9 = IncludeRowGroup;
    const tmp4 = View;
    if (placement != null) {
      const rows = placement.rows;
      mapped = rows.map((missing) => {
        let disabled;
        let intl2;
        let mapped;
        let obj3;
        let tmp5Result;
        if (missing.missing) {
          let obj2 = { label: intl2.formatToPlainString(placement(c2[10]).qRfT8T, obj3) };
          intl2 = review(c2[9]).intl;
          obj3 = { view: missing.name };
          mapped = closure_1_7(IncludeRow, obj2, missing.view);
        } else if (0 === missing.appChannels.length) {
          let obj = { label: missing.name, children: tmp5Result };
          tmp5Result = null;
          const tmp2 = closure_1_7;
          const tmp3 = IncludeRow;
          if (null != missing.status) {
            let IvElKv;
            let tmp5 = closure_1_9;
            const obj4 = { variant: "body-md/medium", color: "text-strong", children: missing.name };
            const items = [closure_1_7(review(c2[8]).Text, obj4), ];
            let tmp13 = review;
            let tmp14 = c2;
            const Text = review(c2[8]).Text;
            const intl = review(c2[9]).intl;
            const string = intl.string;
            const tmp10 = closure_1_7;
            const tmp6 = closure_1_8;
            if ("cant_add" === missing.status) {
              IvElKv = placement(c2[10]).TK2mQq;
            } else {
              IvElKv = placement(c2[10]).IvElKv;
            }
            const obj5 = { children: items };
            const obj6 = { variant: "body-sm/normal", color: "text-subtle", children: string(IvElKv) };
            items[1] = tmp10(Text, obj6);
            tmp5Result = tmp5(tmp6, obj5);
          }
          mapped = tmp2(tmp3, obj, missing.view);
        } else {
          let appChannels = missing.appChannels;
          mapped = appChannels.map((key) => {
            let tmp13Result;
            let tmp5;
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
              tmp13Result = metroImportDefault(MountedChannelRow, obj2, key.key);
            } else {
              let name;
              const tmp13 = metroImportDefault;
              const tmp14 = IncludeRow;
              if ("" === key.name) {
                name = missing.name;
              } else {
                name = key.name;
              }
              const obj = { label: name, children: tmp5 };
              tmp5 = null;
              if (null != placement) {
                tmp5 = null;
                if (review.canNameAppChannels) {
                  tmp5 = null;
                  if (key.creates) {
                    tmp5 = null;
                    if (null != found) {
                      const obj3 = { placement, channel: key, value: found.name, disabled };
                      tmp5 = metroImportDefault(ChannelName, obj3);
                    }
                  }
                }
              }
              tmp13Result = tmp13(tmp14, obj, key.key);
            }
            return tmp13Result;
          });
        }
        return mapped;
      });
    }
    let obj3 = { children: items1 };
    items1 = [
      mapped,
      includes.map((label) => {
          const obj = { icon: review(c2[18]).INCLUDE_ICONS[label.icon], label: label.label };
          return closure_1_7(IncludeRow, obj, label.key);
        })
    ];
    items[1] = tmp3(tmp9, obj3);
    let prop;
    if (placement != null) {
      prop = placement.appChannelsLimitCaption;
    }
    let tmp5Result = null;
    if (null != prop) {
      let obj4 = { variant: "body-sm/normal", color: "text-feedback-warning", children: placement.appChannelsLimitCaption };
      tmp5Result = tmp5(tmp6(5827).Text, obj4);
    }
    items[2] = tmp5Result;
    let missingNotice;
    if (placement != null) {
      missingNotice = placement.missingNotice;
    }
    let tmp5Result2 = null;
    if (null != missingNotice) {
      let obj5 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: formatToPlainString(Z36A4Q, obj6) };
      const Text2 = tmp6(5827).Text;
      let intl2 = tmp6(1114).intl;
      formatToPlainString = intl2.formatToPlainString;
      obj6 = { views: mapped1.join(", ") };
      const rows1 = placement.rows;
      Z36A4Q = tmp8(4434).Z36A4Q;
      let found = rows1.filter((missing) => missing.missing);
      mapped1 = found.map((name) => name.name);
      const str = ", ";
      tmp5Result2 = tmp5(Text2, obj5);
    }
    items[3] = tmp5Result2;
    tmp3Result = tmp3(tmp4, obj);
  } else {
    tmp3Result = null;
  }
  return tmp3Result;
};
