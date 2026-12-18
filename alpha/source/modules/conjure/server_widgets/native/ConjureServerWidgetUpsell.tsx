// Module ID: 16152
// Function ID: 16153
// Name: ConjureServerWidgetUpsell
// Dependencies: [19, 17, 7814, 21, 5327, 575, 5855, 8201, 10760, 1114, 4462, 16153, 6047, 15214, 16163, 16164, 7768, 5869, 2]
// Exports: ConjureCopyWidgetUpsell, default

// Module 16152 (ConjureServerWidgetUpsell)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import Text_Text from "Text/Text" /* 5855 */;
import toastUtils from "toastUtils" /* 6047 */;
import useGetOrFetchApplicationsDefault from "useGetOrFetchApplications" /* 7768 */;
import Constants from "Constants" /* 7814 */;
import IconButton2 from "IconButton" /* 8201 */;
import XLargeIcon2 from "XLargeIcon" /* 10760 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15214 */;
import useConjureServerWidgetUpsell from "useConjureServerWidgetUpsell" /* 16153 */;
import AvailableWidgetFooterDefault from "AvailableWidgetFooter" /* 16163 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 16164 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let tmp2;
const components_Button_Button = tmp2(5869);
function PreviewHeader(title) {
  let XLargeIcon;
  let intl;
  let items;
  let obj4;
  title = title.title;
  const onDismiss = title.onDismiss;
  const tmp = closure_6();
  const obj = { style: tmp.previewHeader, children: items };
  items = [, ];
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp.title, children: title };
  items[0] = React3(Text_Text.Heading, obj2);
  const obj3 = { size: "sm", variant: "tertiary", icon: React3(XLargeIcon, obj4), accessibilityLabel: intl.formatToPlainString(_modDef4462.HQDNpU, { applicationName: title }), onPress: onDismiss };
  const IconButton = IconButton2.IconButton;
  obj4 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE };
  XLargeIcon = XLargeIcon2.XLargeIcon;
  intl = intl3.intl;
  items[1] = React3(IconButton, obj3);
  return hasOwnProperty(View, obj);
}
function CopyWidgetUpsellCard(cardStyle) {
  let dismiss;
  let intl;
  let items;
  let items1;
  let obj3;
  let obj5;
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
    const obj2 = { userId, widget, cardStyle: items, rendererProps: conjureCopyWidgetUpsellCard.rendererProps, previewHeader: React3(tmp9, obj3), footer: hasOwnProperty(tmp7Result, obj5) };
    items = [cardStyle, tmp.copyCard];
    obj3 = { title: conjureCopyWidgetUpsellCard.applicationName, onDismiss: dismiss };
    dismiss = undefined;
    const tmp8 = UserProfileApplicationWidgetCardDefault;
    tmp9 = PreviewHeader;
    if (!conjureCopyWidgetUpsellCard.dismissDisabled) {
      dismiss = conjureCopyWidgetUpsellCard.dismiss;
    }
    obj5 = { variant: "copy", onAdd: null, adding: null, disabled: null, children: items1 };
    ({ add: obj4.onAdd, adding: obj4.adding, disabled: obj4.disabled } = conjureCopyWidgetUpsellCard);
    const obj6 = { variant: "heading-xs/medium", color: "text-default", children: intl.string(_modDef4462["7VC+3O"]) };
    tmp7Result = AvailableWidgetFooterDefault;
    const Heading = tmp2(5855).Heading;
    intl = tmp2(1114).intl;
    items1 = [React3(Heading, obj6), ];
    const obj11 = { variant: "body-xs/normal", color: "text-subtle", children: conjureCopyWidgetUpsellCard.description };
    items1[1] = React3(Text_Text.Text, obj11);
    tmp6Result = tmp6(tmp8, obj2);
  }
  return tmp6Result;
}
function ServerWidgetUpsellCard(arg0) {
  let application;
  let cardStyle;
  let creator;
  let guild;
  let guildId;
  let obj3;
  let obj4;
  let obj5;
  let rendererProps;
  let tmp8;
  let userId;
  let widget;
  ({ userId, widget } = arg0);
  let onDismiss;
  ({ guildId, cardStyle } = arg0);
  let obj = widget(16153);
  const conjureServerWidgetUpsellDetails = obj.useConjureServerWidgetUpsellDetails(userId, widget, guildId);
  const tmp = widget;
  if (null == conjureServerWidgetUpsellDetails) {
    return null;
  } else {
    onDismiss = function onDismiss() {
      const obj = useConjureServerWidgetUpsell;
      return obj.dismissServerWidgetUpsell(widget.applicationId);
    };
    ({ guild, application, creator, rendererProps } = conjureServerWidgetUpsellDetails);
    const obj2 = { userId, widget, cardStyle, rendererProps, previewHeader: closure_4(PreviewHeader, obj3), footer: closure_4(tmp8, obj4) };
    obj3 = { title: application.name, onDismiss };
    const tmp6 = onDismiss(15214);
    obj4 = {
      variant: "server",
      onAdd() {
          return turnOnConjureServerWidgetDefault(widget.applicationId, onDismiss);
        },
      children: closure_4(tmp(16163).ServerWidgetAttribution, obj5)
    };
    obj5 = { guild, creator };
    tmp8 = onDismiss(16163);
    return closure_4(tmp6, obj2);
  }
}
const View = react_native.View;
const CARD_PADDING = Constants.CARD_PADDING;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { available: obj2, sectionHeader: obj3, previewHeader: obj4, title: { flex: 1 }, copyCard: obj5 };
obj2 = { marginTop: nativeDefault.space.PX_24, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginHorizontal: -CARD_PADDING, marginTop: -CARD_PADDING, marginBottom: CARD_PADDING, paddingStart: CARD_PADDING, paddingEnd: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED };
obj5 = { marginBottom: nativeDefault.space.PX_16 };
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
    const obj4 = { variant: "body-md/medium", color: "text-default", style: tmp.title, children: intl.string(_modDef4462.oHPXDU) };
    const Heading = Text_Text.Heading;
    intl = intl3.intl;
    items = [closure_4(Heading, obj4), ];
    const obj5 = {
      variant: "secondary",
      size: "sm",
      text: intl2.string(_modDef4462["6qX6RH"]),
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
