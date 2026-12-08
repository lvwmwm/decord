// Module ID: 15837
// Function ID: 15838
// Name: CheckpointProfileEntrypoint
// Dependencies: [21, 5620, 15838, 2124, 6494, 6803, 1113, 3560, 14665, 12541, 2]
// Exports: default

// Module 15837 (CheckpointProfileEntrypoint)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import CheckpointExperiments from "CheckpointExperiments" /* 6494 */;
import openCheckpoint from "openCheckpoint" /* 12541 */;
import size from "module_2" /* 2 */;

function CheckpointProfileEntrypointRow(source) {
  let fn;
  let intl;
  let intl2;
  source = source.source;
  let obj = source(6494);
  const checkpointQAMode = obj.useCheckpointQAMode("CheckpointProfileEntrypoint");
  let obj2 = {
    label: intl.string(checkpointQAMode(3560)["8hclXY"]),
    subLabel: intl2.string(checkpointQAMode(3560).BFc4lY),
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
  const TableRow = source(6803).TableRow;
  intl = source(1113).intl;
  intl2 = source(1113).intl;
  ({ IconComponent: source(14665).ExperimentalCheckpointIcon });
  const Icon = source(6803).TableRow.Icon;
  fn = undefined;
  const tmp2 = jsx;
  if ("off" !== checkpointQAMode) {
    fn = () => {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { mode: checkpointQAMode };
      obj.openLazy(asyncRequire(15838, dependencyMap.paths), "CheckpointTestingActionSheet", obj2);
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
