// Module ID: 19391
// Function ID: 19392
// Name: ConjurePublishRemixRow
// Dependencies: [19, 21, 7033, 7797, 1114, 4454, 2]
// Exports: default

// Module 19391 (ConjurePublishRemixRow)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import TableRowGroup2 from "TableRowGroup" /* 7033 */;
import TableSwitchRow2 from "TableSwitchRow" /* 7797 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishRemixRow.tsx");

export default function ConjurePublishRemixRow(remix) {
  let c0;
  let canChange;
  let intl;
  let intl2;
  let tmp;
  let tmp7;
  let value;
  c0 = undefined;
  ({ value, setValue: c0, canChange } = remix.remix);
  let tmp3Result = null;
  if (null != value) {
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    ({
      label: intl.string(_modDef4454.ZwhEmP),
      subLabel: intl2.string(_modDef4454.llZUpk),
      value: "public" === value,
      disabled: tmp7,
      onValueChange(arg0) {
          let str = "collaborators";
          const tmp = c0;
          if (arg0) {
            str = "public";
          }
          return tmp(str);
        }
    });
    const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
    intl = intl3.intl;
    intl2 = intl3.intl;
    let str = "public";
    tmp7 = !canChange;
    if (canChange) {
      tmp7 = tmp;
    }
    const obj2 = { hasIcons: false, children: null };
    tmp3Result = tmp3(TableRowGroup, obj2);
  }
  return tmp3Result;
};
