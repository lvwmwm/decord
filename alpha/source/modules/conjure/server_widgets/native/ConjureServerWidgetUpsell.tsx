// Module ID: 15866
// Function ID: 15867
// Name: ConjureServerWidgetUpsell
// Dependencies: [19, 17, 1389, 21, 5242, 575, 5761, 5776, 1113, 4381, 15867, 5954, 5762, 15029, 6707, 15877, 15879, 504, 2]
// Exports: default

// Module 15866 (ConjureServerWidgetUpsell)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import toastUtils from "toastUtils" /* 5954 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15029 */;
import useConjureServerWidgetUpsell from "useConjureServerWidgetUpsell" /* 15867 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 15879 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let currentUser;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
function UpsellButtons(arg0) {
  let adding;
  let disabled;
  let dismissDisabled;
  let intl;
  let intl2;
  let items;
  let onAdd;
  let onDismiss;
  ({ onDismiss, onAdd, adding, disabled, dismissDisabled } = arg0);
  const obj = { direction: "horizontal", spacing: nativeDefault.space.PX_8, justify: "flex-end", children: items };
  const Stack = Stack_Stack.Stack;
  const obj2 = { variant: "secondary", size: "sm", text: intl.string(intl3.t.WAI6xu), disabled: dismissDisabled, onPress: onDismiss };
  const Button = components_Button_Button.Button;
  intl = intl3.intl;
  items = [hasOwnProperty(Button, obj2), ];
  const obj3 = { variant: "primary", size: "sm", text: intl2.string(_modDef4381.j6ztO0), loading: adding, disabled, onPress: onAdd };
  const Button2 = components_Button_Button.Button;
  intl2 = intl3.intl;
  items[1] = hasOwnProperty(Button2, obj3);
  return metroRequire(Stack, obj);
}
function CopyWidgetUpsellCard(cardStyle) {
  let intl;
  let items;
  let items1;
  let obj15;
  let userId;
  let widget;
  ({ userId, widget } = cardStyle);
  cardStyle = cardStyle.cardStyle;
  const tmp = closure_8();
  const obj = useConjureServerWidgetUpsell;
  const conjureCopyWidgetUpsellCard = obj.useConjureCopyWidgetUpsellCard(userId, widget, toastUtils.showToast);
  if (null == conjureCopyWidgetUpsellCard) {
    return null;
  } else {
    const obj2 = { style: tmp.cta, children: items1 };
    const obj3 = { spacing: nativeDefault.space.PX_4, children: items };
    const Stack = tmp2(5761).Stack;
    const obj4 = { variant: "body-md/semibold", color: "text-strong", children: intl.string(_modDef4381["7VC+3O"]) };
    const Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
    items = [hasOwnProperty(Text, obj4), ];
    const obj5 = { variant: "body-sm/normal", color: "text-default", children: conjureCopyWidgetUpsellCard.description };
    items[1] = hasOwnProperty(Text_Text.Text, obj5);
    items1 = [metroRequire(Stack, obj3), ];
    const obj7 = { onDismiss: null, onAdd: null, adding: null, disabled: null, dismissDisabled: null };
    ({ dismiss: obj6.onDismiss, add: obj6.onAdd, adding: obj6.adding, disabled: obj6.disabled, dismissDisabled: obj6.dismissDisabled } = conjureCopyWidgetUpsellCard);
    items1[1] = hasOwnProperty(UpsellButtons, obj7);
    const obj8 = { style: tmp.container, children: hasOwnProperty(UserProfileApplicationWidgetCardDefault, obj15) };
    obj15 = { userId, widget, cardStyle, rendererProps: conjureCopyWidgetUpsellCard.rendererProps, footer: metroRequire(View, obj2) };
    metroRequire(View, obj2);
    return hasOwnProperty(View, obj8);
  }
}
function ServerWidgetUpsellCard(guildId) {
  let application;
  let creator;
  let guild;
  let intl;
  let intl2;
  let items;
  let items1;
  let items2;
  let obj13;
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
  let obj = widget(15867);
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
    const Stack = tmp2(5761).Stack;
    const obj4 = { guild, size: widget(6707).GuildIconSizes.SMALL_36 };
    const tmp12 = onDismiss(6707);
    items = [closure_5(tmp12, obj4), ];
    const obj5 = { spacing: onDismiss(575).space.PX_4, style: tmp.copy, children: items1 };
    const Stack2 = tmp2(5761).Stack;
    const obj6 = { variant: "body-md/semibold", color: "text-strong", children: intl.formatToPlainString(onDismiss(4381)["uIb8U+"], obj7) };
    const Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
    obj7 = { guildName: guild.name };
    items1 = [closure_5(Text, obj6), , ];
    const obj8 = { variant: "body-sm/normal", color: "text-default", children: intl2.formatToPlainString(onDismiss(4381).ZZywee, obj9) };
    const Text2 = tmp2(5762).Text;
    intl2 = tmp2(1113).intl;
    obj9 = { applicationName: application.name };
    items1[1] = closure_5(Text2, obj8);
    let tmp11Result = null;
    if (null != creator) {
      const obj10 = { creator, guildId };
      tmp11Result = tmp11(tmp10(15877), obj10);
    }
    items1[2] = tmp11Result;
    items[1] = closure_6(Stack2, obj5);
    items2 = [closure_6(Stack, obj3), ];
    const obj11 = {
      onDismiss,
      onAdd() {
          return turnOnConjureServerWidgetDefault(widget.applicationId, onDismiss);
        }
    };
    items2[1] = closure_5(UpsellButtons, obj11);
    const obj12 = { style: tmp.container, children: closure_5(onDismiss(15029), obj13) };
    obj13 = { userId, widget, cardStyle, rendererProps, footer: closure_6(View, obj2) };
    closure_6(View, obj2);
    return closure_5(View, obj12);
  }
}
function ServerWidgetUpsellForUser(arg0) {
  let cardStyle;
  let items;
  let userId;
  ({ userId: require, cardStyle: importDefault } = arg0);
  let obj = useConjureServerWidgetUpsell;
  const conjureServerWidgetUpsellOffers = obj.useConjureServerWidgetUpsellOffers();
  const obj2 = useConjureServerWidgetUpsell;
  const conjureCopyWidgetUpsellOffers = obj2.useConjureCopyWidgetUpsellOffers();
  const obj3 = { children: items };
  items = [
    conjureCopyWidgetUpsellOffers.map((widget) => {
      const obj = { userId: require, widget, cardStyle: importDefault };
      return hasOwnProperty(CopyWidgetUpsellCard, obj, widget.applicationId);
    }),
    conjureServerWidgetUpsellOffers.map((guildId) => {
      const widget = guildId.widget;
      const obj = { userId: require, widget, guildId: guildId.guildId, cardStyle: importDefault };
      return hasOwnProperty(ServerWidgetUpsellCard, obj, widget.applicationId);
    })
  ];
  return closure_6(closure_7, obj3);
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
