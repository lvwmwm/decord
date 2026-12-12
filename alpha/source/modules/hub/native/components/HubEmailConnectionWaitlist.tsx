// Module ID: 13814
// Function ID: 13815
// Name: HubEmailConnectionWaitlist
// Dependencies: [19, 17, 1071, 21, 5244, 575, 1506, 5745, 1113, 7919, 5755, 5958, 13815, 1188, 5762, 5776, 2]
// Exports: default

// Module 13814 (HubEmailConnectionWaitlist)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let navigation;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
const Fonts = Constants.Fonts;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { container: { flex: 1, alignItems: "center", justifyContent: "center" }, header: { marginBottom: 16 }, title: obj2, description: { textAlign: "center", marginBottom: 16 }, redesignButton: { paddingHorizontal: 16, width: "100%" } };
obj2 = { fontFamily: Fonts.PRIMARY_BOLD, color: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, fontSize: 24, textAlign: "center", marginBottom: 8 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/hub/native/components/HubEmailConnectionWaitlist.tsx");

export default function HubEmailConnectionWaitlist(arg0) {
  let Button;
  let intl3;
  let intl4;
  let items2;
  let items3;
  let obj9;
  let onClose;
  let school;
  ({ school, onClose } = arg0);
  let isScreenReaderEnabled;
  let ref;
  let tmp = closure_7();
  let obj = onClose(isScreenReaderEnabled[6]);
  navigation = obj.useNavigation();
  let obj2 = onClose(isScreenReaderEnabled[7]);
  isScreenReaderEnabled = obj2.useIsScreenReaderEnabled();
  ref = ref.useRef(null);
  let intl = onClose(isScreenReaderEnabled[8]).intl;
  const stringResult = intl.string(onClose(isScreenReaderEnabled[8]).t.OaloU5);
  const intl2 = onClose(isScreenReaderEnabled[8]).intl;
  const items = [navigation, onClose];
  const combined = "" + stringResult + " " + intl2.formatToPlainString(onClose(isScreenReaderEnabled[8]).t.Rs7MXJ, { school });
  const layoutEffect = ref.useLayoutEffect(() => {
    let onPress;
    let obj = {
      headerLeft() {
        let intl;
        const obj = { text: intl.string(onClose(isScreenReaderEnabled[8]).t.cpT0Cq), onPress };
        const HeaderActionButton = onClose(isScreenReaderEnabled[9]).HeaderActionButton;
        intl = onClose(isScreenReaderEnabled[8]).intl;
        return closure_2_5(HeaderActionButton, obj);
      }
    };
    navigation.setOptions(obj);
  }, items);
  const items1 = [navigation, isScreenReaderEnabled];
  const effect = ref.useEffect(() => {
    let closure_0;
    let closure_1;
    let closure_2;
    let timeout;
    const f143051 = () => {
      const obj = closure_0(closure_2[10]);
      const obj2 = { ref };
      return obj.setAccessibilityFocus(obj2);
    };
    const tmp = timeout;
    if (tmp) {
      function scheduleFocus() {
        let timeout;
        if (null == timeout) {
          const _setTimeout = setTimeout;
          timeout = setTimeout(f143051, 300);
        }
      }
      navigation = navigation.addListener("transitionEnd", (data) => {
        let timeout;
        if (!data.data.closing) {
          if (null == timeout) {
            const _setTimeout = setTimeout;
            timeout = setTimeout(f143051, 300);
          }
        }
      });
      let _setTimeout = setTimeout;
      timeout = setTimeout(scheduleFocus, 500);
      return () => {
        closure_1();
        clearTimeout(closure_2);
        clearTimeout(closure_0);
      };
    }
  }, items1);
  const obj3 = { style: tmp.container, children: items2 };
  const obj4 = { source: navigation(isScreenReaderEnabled[12]), style: tmp.header };
  const tmp9 = navigation(isScreenReaderEnabled[11]);
  items2 = [closure_5(tmp9, obj4), , ];
  const obj5 = { ref, accessible: true, accessibilityLabel: combined, children: items3 };
  items3 = [, ];
  const obj6 = { style: tmp.title, accessible: false, children: stringResult };
  items3[0] = closure_5(onClose(isScreenReaderEnabled[13]).LegacyText, obj6);
  const obj7 = { style: tmp.description, variant: "body-sm/medium", color: "text-default", accessible: false, children: intl3.format(onClose(isScreenReaderEnabled[8]).t.Rs7MXJ, { school }) };
  const Text = onClose(isScreenReaderEnabled[14]).Text;
  intl3 = onClose(isScreenReaderEnabled[8]).intl;
  items3[1] = closure_5(Text, obj7);
  items2[1] = closure_6(View, obj5);
  const obj8 = { style: tmp.redesignButton, children: closure_5(Button, obj9) };
  obj9 = { size: "lg", text: intl4.string(onClose(isScreenReaderEnabled[8]).t.i4jeWR), onPress: onClose };
  Button = onClose(isScreenReaderEnabled[15]).Button;
  intl4 = onClose(isScreenReaderEnabled[8]).intl;
  items2[2] = closure_5(View, obj8);
  return closure_6(View, obj3);
};
