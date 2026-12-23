// Module ID: 19586
// Function ID: 19587
// Name: ConjureInviteButton
// Dependencies: [19, 21, 19587, 8271, 6122, 575, 5832, 19588, 2128, 1114, 4497, 2]
// Exports: default

// Module 19586 (ConjureInviteButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import useConjureInviteGuildIdDefault from "useConjureInviteGuildId" /* 19587 */;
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
    const IconButton = projectId(8271).IconButton;
    let obj2 = { color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
    const UserPlusIcon = projectId(6122).UserPlusIcon;
    const intl = projectId(1114).intl;
    tmp4 = <IconButton variant="icon-only" icon={null} onPress={function onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { projectId, guildId };
      return obj.openLazy(asyncRequire(19588, dependencyMap.paths), "ConjureInviteSheet", obj2);
    }} accessibilityLabel={intl.string(_modDef4497["08CnFY"])} />;
  }
  return tmp4;
};
