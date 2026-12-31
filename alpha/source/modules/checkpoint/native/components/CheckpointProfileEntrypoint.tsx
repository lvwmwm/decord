// Module ID: 16554
// Function ID: 16555
// Name: CheckpointProfileEntrypoint
// Dependencies: [21, 5835, 16555, 2128, 6711, 7023, 1114, 3715, 15343, 13313, 2]
// Exports: default

// Module 16554 (CheckpointProfileEntrypoint)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import CheckpointExperiments from "CheckpointExperiments" /* 6711 */;
import openCheckpoint from "openCheckpoint" /* 13313 */;
import size from "module_2" /* 2 */;

function CheckpointProfileEntrypointRow(source) {
  let fn;
  let intl;
  let intl2;
  source = source.source;
  let obj = source(6711);
  const checkpointQAMode = obj.useCheckpointQAMode("CheckpointProfileEntrypoint");
  let obj2 = {
    label: intl.string(checkpointQAMode(3715)["8hclXY"]),
    subLabel: intl2.string(checkpointQAMode(3715).BFc4lY),
    icon: null,
    onPress() {
      const obj = openCheckpoint;
      return obj.openCheckpoint(source);
    },
    onLongPress: fn,
    arrow: true,
    start: true,
    end: true
  };
  const TableRow = source(7023).TableRow;
  intl = source(1114).intl;
  intl2 = source(1114).intl;
  ({ IconComponent: source(15343).ExperimentalCheckpointIcon });
  const Icon = source(7023).TableRow.Icon;
  fn = undefined;
  const tmp2 = jsx;
  if ("off" !== checkpointQAMode) {
    fn = () => {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { mode: checkpointQAMode };
      obj.openLazy(asyncRequire(16555, dependencyMap.paths), "CheckpointTestingActionSheet", obj2);
    };
  }
  return tmp2(TableRow, obj2);
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointProfileEntrypoint.tsx");

export default function CheckpointProfileEntrypoint(source) {
  source = source.source;
  let tmp = null;
  const obj = CheckpointExperiments;
  if (obj.useIsCheckpointEnabled("CheckpointProfileEntrypoint")) {
    tmp = <CheckpointProfileEntrypointRow source={source} />;
  }
  return tmp;
};
