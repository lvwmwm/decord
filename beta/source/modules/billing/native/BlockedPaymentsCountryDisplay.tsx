// Module ID: 10216
// Function ID: 10217
// Name: BlockedPaymentsCountryDisplay
// Dependencies: [19, 17, 1071, 21, 5188, 575, 5998, 1188, 1113, 2194, 5906, 5195, 10217, 10218, 2]
// Exports: default

// Module 10216 (BlockedPaymentsCountryDisplay)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2194 */;
import shared from "shared" /* 5195 */;
import FastImageDefault from "FastImage" /* 5906 */;
import useThemeDefault from "useTheme" /* 5998 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
const HelpdeskArticles = Constants.HelpdeskArticles;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { container: { alignItems: "center" }, header: obj2, image: { marginTop: 38 } };
obj2 = { fontSize: 20, fontWeight: "700", color: nativeDefault.colors.TEXT_SUBTLE, marginBottom: 16 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/billing/native/BlockedPaymentsCountryDisplay.tsx");

export default function BlockedPaymentsCountryDisplay() {
  let IHxEJU;
  let format;
  let intl;
  let items;
  let obj4;
  let obj5;
  let tmp2Result;
  const tmp = closure_7();
  const obj = { style: tmp.container, children: items };
  const obj2 = { style: tmp.header, children: intl.string(intl3.t.vwMEHS) };
  const tmp4 = useThemeDefault();
  const LegacyText = native.LegacyText;
  intl = intl3.intl;
  items = [hasOwnProperty(LegacyText, obj2), , ];
  const obj3 = { children: format(IHxEJU, obj4) };
  const LegacyText2 = native.LegacyText;
  const intl2 = intl3.intl;
  format = intl2.format;
  obj4 = { helpdeskArticle: obj5.getArticleURL(HelpdeskArticles.BLOCKED_PAYMENTS) };
  IHxEJU = intl3.t.IHxEJU;
  obj5 = HelpdeskUtilsDefault;
  items[1] = hasOwnProperty(LegacyText2, obj3);
  const obj6 = { style: tmp.image, source: tmp2Result };
  const tmp8 = FastImageDefault;
  const obj7 = shared;
  const tmp5 = metroRequire;
  const tmp6 = View;
  const tmp7 = hasOwnProperty;
  if (obj7.isThemeDark(tmp4)) {
    tmp2Result = tmp2(10217);
  } else {
    tmp2Result = tmp2(10218);
  }
  items[2] = tmp7(tmp8, obj6);
  return tmp5(tmp6, obj);
};
