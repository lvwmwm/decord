// Module ID: 16270
// Function ID: 16271
// Name: CheckpointProfileEntrypoint
// Dependencies: [21, 5736, 16271, 2127, 6612, 6924, 1114, 3650, 15005, 12946, 2]
// Exports: default

// Module 16270 (CheckpointProfileEntrypoint)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import CheckpointExperiments from "CheckpointExperiments" /* 6612 */;
import openCheckpoint from "openCheckpoint" /* 12946 */;
import size from "module_2" /* 2 */;

function CheckpointProfileEntrypointRow(source) {
  let fn;
  let intl;
  let intl2;
  source = source.source;
  let obj = source(6612);
  const checkpointQAMode = obj.useCheckpointQAMode("CheckpointProfileEntrypoint");
  let obj2 = {
    label: intl.string(checkpointQAMode(3650)["8hclXY"]),
    subLabel: intl2.string(checkpointQAMode(3650).BFc4lY),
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
  const TableRow = source(6924).TableRow;
  intl = source(1114).intl;
  intl2 = source(1114).intl;
  ({ IconComponent: source(15005).ExperimentalCheckpointIcon });
  const Icon = source(6924).TableRow.Icon;
  fn = undefined;
  const tmp2 = jsx;
  if ("off" !== checkpointQAMode) {
    fn = () => {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { mode: checkpointQAMode };
      obj.openLazy(asyncRequire(16271, dependencyMap.paths), "CheckpointTestingActionSheet", obj2);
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
