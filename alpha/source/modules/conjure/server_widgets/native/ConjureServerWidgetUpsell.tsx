// Module ID: 16217
// Function ID: 16218
// Name: ConjureServerWidgetUpsell
// Dependencies: [19, 17, 7786, 21, 5299, 575, 8173, 10733, 1114, 4434, 16218, 6019, 15325, 5827, 16228, 16229, 7740, 5841, 2]
// Exports: ConjureCopyWidgetUpsell, default

// Module 16217 (ConjureServerWidgetUpsell)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import Text_Text from "Text/Text" /* 5827 */;
import toastUtils from "toastUtils" /* 6019 */;
import useGetOrFetchApplicationsDefault from "useGetOrFetchApplications" /* 7740 */;
import Constants from "Constants" /* 7786 */;
import IconButton2 from "IconButton" /* 8173 */;
import XLargeIcon2 from "XLargeIcon" /* 10733 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15325 */;
import useConjureServerWidgetUpsell from "useConjureServerWidgetUpsell" /* 16218 */;
import AvailableWidgetFooterDefault from "AvailableWidgetFooter" /* 16228 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 16229 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp2;
const components_Button_Button = tmp2(5841);
function PreviewHeader(arg0) {
  let XLargeIcon;
  let applicationName;
  let children;
  let intl;
  let items;
  let obj4;
  let onDismiss;
  ({ applicationName, children, onDismiss } = arg0);
  const tmp = closure_6();
  const obj = { style: tmp.previewHeader, children: items };
  items = [, ];
  const obj2 = { style: tmp.headerContent, children };
  items[0] = React3(View, obj2);
  const obj3 = { size: "sm", variant: "tertiary", icon: React3(XLargeIcon, obj4), accessibilityLabel: intl.formatToPlainString(_modDef4434.HQDNpU, { applicationName }), onPress: onDismiss };
  const IconButton = IconButton2.IconButton;
  obj4 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE };
  XLargeIcon = XLargeIcon2.XLargeIcon;
  intl = intl3.intl;
  items[1] = React3(IconButton, obj3);
  return hasOwnProperty(View, obj);
}
function CopyWidgetUpsellCard(cardStyle) {
  let Text;
  let dismiss;
  let intl;
  let intl2;
  let items;
  let items1;
  let obj15;
  let obj3;
  let obj4;
  let obj8;
  let tmp7Result;
  let tmp9;
  let userId;
  let widget;
  ({ userId, widget } = cardStyle);
  cardStyle = cardStyle.cardStyle;
  const tmp = closure_6();
  const obj = useConjureServerWidgetUpsell;
  const conjureCopyWidgetUpsellCard = obj.useConjureCopyWidgetUpsellCard(userId, widget, toastUtils.showToast);
  let tmp6Result = null;
  if (null != conjureCopyWidgetUpsellCard) {
    const obj2 = { userId, widget, cardStyle: items, rendererProps: conjureCopyWidgetUpsellCard.rendererProps, previewHeader: React3(tmp9, obj3), footer: React3(tmp7Result, obj8) };
    items = [cardStyle, tmp.copyCard];
    obj3 = { applicationName: conjureCopyWidgetUpsellCard.applicationName, onDismiss: dismiss, children: hasOwnProperty(View, obj4) };
    dismiss = undefined;
    const tmp8 = UserProfileApplicationWidgetCardDefault;
    tmp9 = PreviewHeader;
    if (!conjureCopyWidgetUpsellCard.dismissDisabled) {
      dismiss = conjureCopyWidgetUpsellCard.dismiss;
    }
    obj4 = { style: tmp.copyHeader, children: items1 };
    const obj5 = { variant: "heading-xs/medium", color: "text-default", lineClamp: 1, children: intl.string(_modDef4434["7VC+3O"]) };
    const Heading = tmp2(5827).Heading;
    intl = tmp2(1114).intl;
    items1 = [React3(Heading, obj5), ];
    const obj6 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 2, children: conjureCopyWidgetUpsellCard.description };
    items1[1] = React3(Text_Text.Text, obj6);
    ({ add: obj7.onAdd, adding: obj7.adding, disabled: obj7.disabled } = conjureCopyWidgetUpsellCard);
    obj8 = { variant: "copy", onAdd: null, adding: null, disabled: null, children: React3(Text, obj15) };
    obj15 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: intl2.string(_modDef4434["7RQEoP"]) };
    tmp7Result = AvailableWidgetFooterDefault;
    Text = tmp2(5827).Text;
    intl2 = tmp2(1114).intl;
    tmp6Result = tmp6(tmp8, obj2);
  }
  return tmp6Result;
}
function ServerWidgetUpsellCard(arg0) {
  let Text;
  let application;
  let cardStyle;
  let creator;
  let guild;
  let guildId;
  let intl;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  let rendererProps;
  let tmp8;
  let userId;
  let widget;
  ({ userId, widget } = arg0);
  let onDismiss;
  ({ guildId, cardStyle } = arg0);
  let obj = widget(16218);
  const conjureServerWidgetUpsellDetails = obj.useConjureServerWidgetUpsellDetails(userId, widget, guildId);
  if (null == conjureServerWidgetUpsellDetails) {
    return null;
  } else {
    onDismiss = function onDismiss() {
      const obj = useConjureServerWidgetUpsell;
      return obj.dismissServerWidgetUpsell(widget.applicationId);
    };
    ({ guild, application, creator, rendererProps } = conjureServerWidgetUpsellDetails);
    const obj2 = { userId, widget, cardStyle, rendererProps, previewHeader: closure_4(PreviewHeader, obj3), footer: closure_4(tmp8, obj5) };
    obj3 = { applicationName: application.name, onDismiss, children: closure_4(widget(16228).ServerWidgetAttribution, obj4) };
    obj4 = { guild, creator };
    const tmp6 = onDismiss(15325);
    obj5 = {
      variant: "server",
      onAdd() {
          return turnOnConjureServerWidgetDefault(widget.applicationId, onDismiss);
        },
      children: closure_4(Text, obj6)
    };
    obj6 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: intl.string(onDismiss(4434)["7RQEoP"]) };
    tmp8 = onDismiss(16228);
    Text = tmp(5827).Text;
    intl = tmp(1114).intl;
    return closure_4(tmp6, obj2);
  }
}
const View = react_native.View;
const CARD_PADDING = Constants.CARD_PADDING;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { available: obj2, sectionHeader: obj3, previewHeader: obj4, headerContent: { flex: 1, minWidth: 0 }, copyHeader: obj5, copyCard: obj6 };
obj2 = { marginTop: nativeDefault.space.PX_24, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginHorizontal: -CARD_PADDING, marginTop: -CARD_PADDING, marginBottom: CARD_PADDING, paddingStart: CARD_PADDING, paddingEnd: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_12, borderBottomWidth: 1, borderStyle: "dashed", borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj5 = { gap: nativeDefault.space.PX_4 / 2 };
obj6 = { marginBottom: nativeDefault.space.PX_16 };
let closure_6 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx");

export default function ConjureServerWidgetUpsell(arg0) {
  let cardStyle;
  let closure_2;
  let intl;
  let intl2;
  let items;
  let items1;
  let userId;
  ({ userId: require, cardStyle: importDefault } = arg0);
  let tmp = closure_6();
  let tmp2 = require;
  let obj = useConjureServerWidgetUpsell;
  const conjureServerWidgetUpsellOffers = obj.useConjureServerWidgetUpsellOffers();
  const tmp5 = useGetOrFetchApplicationsDefault;
  dependencyMap = tmp5(conjureServerWidgetUpsellOffers.map((widget) => widget.widget.applicationId));
  const found = conjureServerWidgetUpsellOffers.filter((item, index) => null != closure_2[index]);
  let tmp6 = null;
  if (0 !== found.length) {
    const obj2 = { style: tmp.available, children: items1 };
    const obj3 = { style: tmp.sectionHeader, children: items };
    const obj4 = { variant: "body-md/medium", color: "text-default", style: tmp.headerContent, children: intl.string(_modDef4434.oHPXDU) };
    const Heading = Text_Text.Heading;
    intl = intl3.intl;
    items = [closure_4(Heading, obj4), ];
    const obj5 = {
      variant: "secondary",
      size: "sm",
      text: intl2.string(_modDef4434["6qX6RH"]),
      onPress: function dismissAll() {
          for (const item10005 of found) {
            let widget = item10005.widget;
            let obj = useConjureServerWidgetUpsell;
            let result = obj.dismissServerWidgetUpsell(widget.applicationId);
            continue;
          }
        }
    };
    const Button = components_Button_Button.Button;
    intl2 = intl3.intl;
    items[1] = closure_4(Button, obj5);
    items1 = [
      closure_5(found, obj3),
      found.map((guildId) => {
          const widget = guildId.widget;
          const obj = { userId: require, widget, guildId: guildId.guildId, cardStyle: importDefault };
          return React3(ServerWidgetUpsellCard, obj, widget.applicationId);
        })
    ];
    tmp6 = closure_5(found, obj2);
  }
  return tmp6;
};
export function ConjureCopyWidgetUpsell(arg0) {
  let cardStyle;
  let userId;
  ({ userId: require, cardStyle: importDefault } = arg0);
  let obj = useConjureServerWidgetUpsell;
  const conjureCopyWidgetUpsellOffers = obj.useConjureCopyWidgetUpsellOffers();
  return conjureCopyWidgetUpsellOffers.map((widget) => {
    const obj = { userId: require, widget, cardStyle: importDefault };
    return React3(CopyWidgetUpsellCard, obj, widget.applicationId);
  });
}
