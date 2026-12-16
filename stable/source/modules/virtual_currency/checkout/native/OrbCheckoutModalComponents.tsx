// Module ID: 14756
// Function ID: 14757
// Name: OrbCheckoutModalComponents
// Dependencies: [19, 17, 8284, 6576, 1071, 1073, 21, 5188, 575, 5709, 6919, 5710, 1113, 8718, 13844, 14754, 563, 14757, 13842, 7704, 5998, 14758, 5724, 5195, 8694, 2]
// Exports: OrbCheckoutErrorCard, OrbCheckoutLegalFinePrint, OrbCheckoutOrderSummary, OrbCheckoutPaymentSourceDetails, OrbCheckoutPurchaseButton

// Module 14756 (OrbCheckoutModalComponents)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl5 from "intl" /* 1113 */;
import shared from "shared" /* 5195 */;
import Stack_Stack from "Stack/Stack" /* 5709 */;
import useThemeDefault from "useTheme" /* 5998 */;
import CircleErrorIcon from "CircleErrorIcon" /* 6919 */;
import OrbCheckoutUtils from "OrbCheckoutUtils" /* 7704 */;
import SKUPreviewDefault from "SKUPreview" /* 8718 */;
import CollectiblesShopCheckoutDetailsDefault from "CollectiblesShopCheckoutDetails" /* 13842 */;
import OrbCheckoutAmountTagDefault from "OrbCheckoutAmountTag" /* 13844 */;
import OrbCheckoutModalContext from "OrbCheckoutModalContext" /* 14754 */;
import useVirtualCurrencyBalance from "useVirtualCurrencyBalance" /* 14758 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8284 */;
import SKUStore from "SKUStore" /* 6576 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let c10;
let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp2;
let unpackModuleId;
const Text_Text = tmp2(5710);
function GenericOrbCheckoutPurchaseItem(arg0) {
  let items;
  let items1;
  let obj4;
  let orbPriceAmount;
  let sku;
  ({ sku, orbPriceAmount } = arg0);
  const tmp = closure_12();
  const name = sku.name;
  const intl = intl5.intl;
  const formatToPlainString = intl.formatToPlainString;
  let str = orbPriceAmount;
  const W4DfeF = intl5.t.W4DfeF;
  if (orbPriceAmount == null) {
    str = "";
  }
  const obj = { style: items, accessible: true, accessibilityLabel: "" + name + ", " + formatToPlainString(W4DfeF, { orbAmount: str }), children: items1 };
  items = [, ];
  ({ rowDetailsContainer: arr[0], skuDetailsContainer: arr[1] } = tmp);
  const obj2 = { sku, size: nativeDefault.space.PX_64 };
  const tmp4 = SKUPreviewDefault;
  items1 = [authStore(tmp4, obj2), , ];
  const obj3 = { style: tmp.skuDetails, children: authStore(Text_Text.Text, obj4) };
  obj4 = { variant: "body-md/semibold", children: sku.name };
  items1[1] = authStore(React3, obj3);
  items1[2] = authStore(OrbCheckoutAmountTagDefault, { orbAmount: orbPriceAmount });
  return unpackModuleId(React3, obj);
}
({ View: closure_4, ActivityIndicator: hasOwnProperty } = react_native);
const SKUProductLines = Constants.SKUProductLines;
const isFractionalPremiumSku = CollectiblesShopConstants.isFractionalPremiumSku;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { topRowWrapper: { width: "100%", marginBottom: 10 }, rowWrapper: { width: "100%", marginVertical: 10 }, rowDetailsContainer: obj2, orbPaymentSourceDetails: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, sectionTitle: obj3, spinner: obj4, skuDetailsContainer: obj5, skuDetails: { flex: 1 }, errorCard: obj6 };
obj2 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, padding: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_8 };
obj4 = { paddingVertical: nativeDefault.space.PX_16, alignItems: "center" };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj6 = { borderRadius: nativeDefault.radii.sm, padding: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
let closure_12 = createStyles(obj);
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/native/OrbCheckoutModalComponents.tsx");

export function OrbCheckoutErrorCard(error) {
  let Stack;
  let items;
  let obj2;
  error = error.error;
  const obj = { style: closure_12().errorCard, children: unpackModuleId(Stack, obj2) };
  obj2 = { direction: "horizontal", spacing: 8, align: "flex-start", children: items };
  Stack = Stack_Stack.Stack;
  items = [authStore(CircleErrorIcon.CircleErrorIcon, { size: "sm", color: "mobile-text-heading-primary" }), authStore(Text_Text.Text, { variant: "body-sm/medium", color: "mobile-text-heading-primary", children: error })];
  return authStore(React3, obj);
}
export function OrbCheckoutOrderSummary(skuId) {
  let intl;
  let items4;
  let items5;
  let tmp13Result;
  let tmp4;
  skuId = skuId.skuId;
  const orbPriceAmount = skuId.orbPriceAmount;
  const tmp = closure_12();
  const obj = skuId(14754);
  if (obj.useOrbCheckoutModalContext().isOrdersCheckout) {
    tmp4 = orbPriceAmount;
  }
  const items = [SKUStore];
  const items1 = [skuId];
  const tmp2Result = skuId(563);
  const stateFromStores = tmp2Result.useStateFromStores(items, () => SKUStore.get(skuId), items1);
  const items2 = [CollectiblesCategoryStore];
  const items3 = [skuId];
  let productLine;
  const tmp2Result3 = skuId(563);
  const stateFromStores1 = tmp2Result3.useStateFromStores(items2, () => CollectiblesCategoryStore.getProduct(skuId), items3);
  if (stateFromStores != null) {
    productLine = stateFromStores.productLine;
  }
  const tmp8 = productLine === SKUProductLines.COLLECTIBLES || isFractionalPremiumSku(skuId);
  const tmp2Result4 = skuId(14757);
  const mobileCheckoutFlow = tmp2Result4.getMobileCheckoutFlow({ sku: stateFromStores, product: stateFromStores1, usesCollectiblesDetails: tmp8 });
  const obj2 = { style: tmp.topRowWrapper, children: items4 };
  const obj3 = { variant: "heading-xs/semibold", color: "mobile-text-heading-primary", style: tmp.sectionTitle, children: intl.string(skuId(1113).t.hws7bC) };
  const Heading = tmp2(5710).Heading;
  intl = tmp2(1113).intl;
  items4 = [closure_10(Heading, obj3), ];
  const scenario = mobileCheckoutFlow.scenario;
  const tmp11 = closure_11;
  if ("collectibles" === scenario) {
    const obj4 = { product: mobileCheckoutFlow.product, useOrbPrice: true, orbPriceAmount: tmp4 };
    tmp13Result = tmp13(CollectiblesShopCheckoutDetailsDefault, obj4);
  } else if ("commerce" === scenario) {
    const obj5 = { sku: mobileCheckoutFlow.sku, orbPriceAmount };
    tmp13Result = tmp13(GenericOrbCheckoutPurchaseItem, obj5);
  } else {
    tmp13Result = null;
    if ("loading" === scenario) {
      const obj6 = { style: items5, children: closure_10(closure_5, { size: "small" }) };
      items5 = [, ];
      ({ rowDetailsContainer: arr6[0], spinner: arr6[1] } = tmp);
      tmp13Result = tmp13(tmp12, obj6);
    }
  }
  items4[1] = tmp13Result;
  return tmp11(closure_4, obj2);
}
export function OrbCheckoutPaymentSourceDetails(orbBalance) {
  let intl3;
  let intl4;
  let items;
  let items1;
  let items2;
  let stringResult;
  let tmp5;
  orbBalance = orbBalance.orbBalance;
  const tmp = closure_12();
  if (null == orbBalance) {
    const intl2 = intl5.intl;
    stringResult = intl2.string(intl5.t.cKwv4k);
    tmp5 = require;
  } else {
    const intl = intl5.intl;
    const obj = { balance: orbBalance };
    stringResult = intl.formatToPlainString(intl5.t.zPaLL9, obj);
    tmp5 = require;
  }
  const obj2 = { style: tmp.rowWrapper, children: items };
  const obj3 = { variant: "heading-xs/semibold", color: "mobile-text-heading-primary", style: tmp.sectionTitle, children: intl3.string(tmp5(1113).t["zLch/S"]) };
  const Heading = tmp5(5710).Heading;
  intl3 = tmp5(1113).intl;
  items = [authStore(Heading, obj3), ];
  const obj4 = { style: items1, accessible: true, accessibilityLabel: stringResult, children: items2 };
  items1 = [, ];
  ({ rowDetailsContainer: arr2[0], orbPaymentSourceDetails: arr2[1] } = tmp);
  const obj5 = { variant: "body-md/medium", color: "mobile-text-heading-primary", children: intl4.string(tmp5(1113).t.y0WGqP) };
  const Text = tmp5(5710).Text;
  intl4 = tmp5(1113).intl;
  items2 = [authStore(Text, obj5), authStore(OrbCheckoutAmountTagDefault, { orbAmount: orbBalance })];
  items[1] = unpackModuleId(React3, obj4);
  return unpackModuleId(React3, obj2);
}
export function OrbCheckoutLegalFinePrint() {
  let skuId;
  let obj = skuId(14754);
  skuId = obj.useOrbCheckoutModalContext().skuId;
  const items = [skuId];
  const children = react.useMemo(() => {
    const obj = OrbCheckoutUtils;
    return obj.getOrbCheckoutDisclaimerMessage(skuId);
  }, items);
  return closure_10(skuId(5710).Text, { variant: "footnote/normal", color: "text-muted", children });
}
export function OrbCheckoutPurchaseButton(onPress) {
  let OrbsIcon;
  let blockingConstraintReasonCode;
  let intl;
  let isCreatingOrder;
  let isRedeeming;
  let orbChargeAmount;
  let str2;
  onPress = onPress.onPress;
  const tmp2 = useThemeDefault();
  const obj = OrbCheckoutModalContext;
  const orbCheckoutModalContext = obj.useOrbCheckoutModalContext();
  ({ isRedeeming, orbChargeAmount, isCreatingOrder, blockingConstraintReasonCode } = orbCheckoutModalContext);
  const obj2 = useVirtualCurrencyBalance;
  const virtualCurrencyBalance = obj2.useVirtualCurrencyBalance();
  if (!isRedeeming) {
    isRedeeming = isCreatingOrder;
  }
  const Button = tmp3(5724).Button;
  let str = "primary";
  const tmp3Result = shared;
  if (tmp3Result.isThemeDark(tmp2)) {
    str = "primary-overlay";
  }
  const obj3 = { variant: str, size: "lg", text: intl.string(intl5.t["zLch/S"]), icon: authStore(OrbsIcon, { size: "md", color: str2 }), iconPosition: "start", loading: isRedeeming, onPress, disabled: isRedeeming };
  intl = tmp3(1113).intl;
  OrbsIcon = tmp3(8694).OrbsIcon;
  str2 = "control-primary-text-default";
  const tmp3Result2 = shared;
  if (tmp3Result2.isThemeDark(tmp2)) {
    str2 = "control-overlay-primary-text-default";
  }
  if (!isRedeeming) {
    isRedeeming = null == orbChargeAmount;
  }
  if (!isRedeeming) {
    isRedeeming = null == virtualCurrencyBalance;
  }
  if (!isRedeeming) {
    isRedeeming = virtualCurrencyBalance < orbChargeAmount;
  }
  if (!isRedeeming) {
    isRedeeming = null != blockingConstraintReasonCode;
  }
  return authStore(Button, obj3);
}
