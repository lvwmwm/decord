// Module ID: 19506
// Function ID: 19507
// Name: ConjureInviteButton
// Dependencies: [19, 21, 19507, 8201, 6054, 575, 5764, 19508, 2127, 1114, 4462, 2]
// Exports: default

// Module 19506 (ConjureInviteButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import useConjureInviteGuildIdDefault from "useConjureInviteGuildId" /* 19507 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureInviteButton.tsx");

export default function ConjureInviteButton(projectId) {
  let guildId;
  projectId = projectId.projectId;
  const tmp3 = useConjureInviteGuildIdDefault(projectId);
  importDefault = tmp3;
  let tmp4 = null;
  if (null != tmp3) {
    const IconButton = projectId(8201).IconButton;
    let obj2 = { color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
    const UserPlusIcon = projectId(6054).UserPlusIcon;
    const intl = projectId(1114).intl;
    tmp4 = <IconButton variant="icon-only" icon={null} onPress={function onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { projectId, guildId };
      return obj.openLazy(asyncRequire(19508, dependencyMap.paths), "ConjureInviteSheet", obj2);
    }} accessibilityLabel={intl.string(_modDef4462["08CnFY"])} />;
  }
  return tmp4;
};
