// Module ID: 15778
// Function ID: 15779
// Name: ConjureServerWidgetUpsell
// Dependencies: [19, 17, 1389, 21, 5189, 575, 15779, 5710, 6654, 5711, 1113, 4340, 15788, 5725, 15790, 14943, 504, 2]
// Exports: default

// Module 15778 (ConjureServerWidgetUpsell)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import useConjureServerWidgetUpsell from "useConjureServerWidgetUpsell" /* 15779 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 15790 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let currentUser;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
function ServerWidgetUpsellCard(guildId) {
  let application;
  let creator;
  let guild;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let items2;
  let items3;
  let obj15;
  let obj7;
  let obj9;
  let rendererProps;
  let userId;
  let widget;
  ({ userId, widget } = guildId);
  guildId = guildId.guildId;
  let onDismiss;
  const cardStyle = guildId.cardStyle;
  const tmp = closure_8();
  let obj = widget(15779);
  const conjureServerWidgetUpsellDetails = obj.useConjureServerWidgetUpsellDetails(userId, widget, guildId);
  if (null == conjureServerWidgetUpsellDetails) {
    return null;
  } else {
    ({ guild, creator } = conjureServerWidgetUpsellDetails);
    onDismiss = function onDismiss() {
      const obj = useConjureServerWidgetUpsell;
      return obj.dismissServerWidgetUpsell(widget.applicationId);
    };
    const obj2 = { style: tmp.cta, children: items2 };
    ({ application, rendererProps } = conjureServerWidgetUpsellDetails);
    const obj3 = { direction: "horizontal", spacing: onDismiss(575).space.PX_12, align: "flex-start", children: items };
    const Stack2 = tmp2(5710).Stack;
    const obj4 = { guild, size: widget(6654).GuildIconSizes.SMALL_36 };
    const tmp11 = onDismiss(6654);
    items = [closure_5(tmp11, obj4), ];
    const obj5 = { spacing: onDismiss(575).space.PX_4, style: tmp.copy, children: items1 };
    const Stack3 = tmp2(5710).Stack;
    const obj6 = { variant: "body-md/semibold", color: "text-strong", children: intl3.formatToPlainString(onDismiss(4340)["uIb8U+"], obj7) };
    const Text = tmp2(5711).Text;
    intl3 = tmp2(1113).intl;
    obj7 = { guildName: guild.name };
    items1 = [closure_5(Text, obj6), , ];
    const obj8 = { variant: "body-sm/normal", color: "text-default", children: intl4.formatToPlainString(onDismiss(4340).ZZywee, obj9) };
    const Text2 = tmp2(5711).Text;
    intl4 = tmp2(1113).intl;
    obj9 = { applicationName: application.name };
    items1[1] = closure_5(Text2, obj8);
    let tmp10Result = null;
    if (null != creator) {
      const obj10 = { creator, guildId };
      tmp10Result = tmp10(tmp9(15788), obj10);
    }
    items1[2] = tmp10Result;
    items[1] = closure_6(Stack3, obj5);
    items2 = [closure_6(Stack2, obj3), ];
    const obj11 = { direction: "horizontal", spacing: onDismiss(575).space.PX_8, justify: "flex-end", children: items3 };
    const Stack = tmp2(5710).Stack;
    const obj12 = { variant: "secondary", size: "sm", text: intl.string(widget(1113).t.WAI6xu), onPress: onDismiss };
    const Button = tmp2(5725).Button;
    intl = tmp2(1113).intl;
    items3 = [closure_5(Button, obj12), ];
    const obj13 = {
      variant: "primary",
      size: "sm",
      text: intl2.string(onDismiss(4340).j6ztO0),
      onPress() {
          return turnOnConjureServerWidgetDefault(widget.applicationId, onDismiss);
        }
    };
    const Button2 = tmp2(5725).Button;
    intl2 = tmp2(1113).intl;
    items3[1] = closure_5(Button2, obj13);
    items2[1] = closure_6(Stack, obj11);
    const obj14 = { style: tmp.container, children: closure_5(onDismiss(14943), obj15) };
    obj15 = { userId, widget, cardStyle, rendererProps, footer: closure_6(View, obj2) };
    closure_6(View, obj2);
    return closure_5(View, obj14);
  }
}
function ServerWidgetUpsellForUser(arg0) {
  let cardStyle;
  let userId;
  ({ userId: require, cardStyle: importDefault } = arg0);
  let obj = useConjureServerWidgetUpsell;
  const conjureServerWidgetUpsellOffers = obj.useConjureServerWidgetUpsellOffers();
  const obj2 = {
    children: conjureServerWidgetUpsellOffers.map((guildId) => {
      const widget = guildId.widget;
      const obj = { userId: require, widget, guildId: guildId.guildId, cardStyle: importDefault };
      return hasOwnProperty(ServerWidgetUpsellCard, obj, widget.applicationId);
    })
  };
  return closure_5(closure_7, obj2);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, cta: obj3, copy: { flex: 1 } };
obj2 = { marginBottom: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_12, marginTop: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/ConjureServerWidgetUpsell.tsx");

export default function ConjureServerWidgetUpsell(cardStyle) {
  cardStyle = cardStyle.cardStyle;
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { userId: stateFromStores, cardStyle };
    tmp2 = hasOwnProperty(ServerWidgetUpsellForUser, obj2, stateFromStores);
  }
  return tmp2;
};
