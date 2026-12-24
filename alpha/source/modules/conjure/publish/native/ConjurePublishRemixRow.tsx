// Module ID: 19572
// Function ID: 19573
// Name: ConjurePublishRemixRow
// Dependencies: [19, 21, 7113, 7879, 1114, 4499, 2]
// Exports: default

// Module 19572 (ConjurePublishRemixRow)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import TableRowGroup2 from "TableRowGroup" /* 7113 */;
import TableSwitchRow2 from "TableSwitchRow" /* 7879 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishRemixRow.tsx");

export default function ConjurePublishRemixRow(arg0) {
  let addingToServer;
  let c0;
  let canChange;
  let remix;
  let stringResult;
  let tmp;
  let tmp10;
  let value;
  ({ remix, addingToServer } = arg0);
  c0 = undefined;
  ({ value, setValue: c0, canChange } = remix);
  let tmp3Result = null;
  if (null != value) {
    let ZwhEmP;
    let tmp8;
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
    const intl = intl3.intl;
    const string = intl.string;
    const tmp7 = _modDef4499;
    const tmp4 = require;
    if (addingToServer) {
      ZwhEmP = tmp7.ZcoUCJ;
      tmp8 = tmp6;
    } else {
      ZwhEmP = tmp7.ZwhEmP;
      tmp8 = tmp6;
    }
    ({
      label: string(ZwhEmP),
      subLabel: stringResult,
      value: "public" === value,
      disabled: tmp10,
      onValueChange(arg0) {
          let str = "collaborators";
          const tmp = c0;
          if (arg0) {
            str = "public";
          }
          return tmp(str);
        }
    });
    stringResult = undefined;
    if (!addingToServer) {
      const intl2 = tmp4(1114).intl;
      stringResult = intl2.string(tmp8(4499).llZUpk);
    }
    let str = "public";
    tmp10 = !canChange;
    if (canChange) {
      tmp10 = tmp;
    }
    const obj2 = { hasIcons: false, children: null };
    tmp3Result = tmp3(TableRowGroup, obj2);
  }
  return tmp3Result;
};
