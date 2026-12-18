// Module ID: 15290
// Function ID: 15291
// Name: InAppReportsRemediationsElement
// Dependencies: [19, 17, 21, 5327, 575, 7043, 1114, 2]
// Exports: default

// Module 15290 (InAppReportsRemediationsElement)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import TableRowGroup2 from "TableRowGroup" /* 7043 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const jsx = Fragment.jsx;
const obj = { container: obj2 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_32 };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsRemediationsElement.tsx");

export default function RemediationsElement(children) {
  let intl;
  children = children.children;
  const Children = react.Children;
  let tmp2 = null;
  const tmp = closure_5();
  if (0 !== Children.toArray(children).length) {
    ({ title: intl.string(intl2.t["k+QA9N"]), hasIcons: true, children });
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    intl = intl2.intl;
    tmp2 = <View style={tmp.container}>{null}</View>;
  }
  return tmp2;
};
