// Module ID: 18771
// Function ID: 18772
// Name: InAppReportsReportCallRow
// Dependencies: [19, 21, 6856, 6868, 2]
// Exports: default

// Module 18771 (InAppReportsReportCallRow)
import Fragment from "Fragment" /* 21 */;
import TableRow2 from "TableRow" /* 6856 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/in_app_reports/native/InAppReportsReportCallRow.tsx");

export default function ReportCallRow(arg0) {
  let item;
  let onBeforeOpen;
  ({ item, onBeforeOpen } = arg0);
  const onPress = item.onPress;
  const items = [onBeforeOpen, onPress];
  const callback = react.useCallback(() => {
    if (onBeforeOpen != null) {
      tmp();
    }
    onPress();
  }, items);
  const TableRow = TableRow2.TableRow;
  return <TableRow variant="danger" icon={null} label={item.label} onPress={callback} />;
};
