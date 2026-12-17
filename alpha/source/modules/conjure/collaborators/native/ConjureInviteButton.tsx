// Module ID: 19421
// Function ID: 19422
// Name: ConjureInviteButton
// Dependencies: [19, 21, 19422, 8186, 6045, 575, 5755, 19423, 2127, 1114, 4454, 2]
// Exports: default

// Module 19421 (ConjureInviteButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import useConjureInviteGuildIdDefault from "useConjureInviteGuildId" /* 19422 */;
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
    const IconButton = projectId(8186).IconButton;
    let obj2 = { color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
    const UserPlusIcon = projectId(6045).UserPlusIcon;
    const intl = projectId(1114).intl;
    tmp4 = <IconButton variant="icon-only" icon={null} onPress={function onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { projectId, guildId };
      return obj.openLazy(asyncRequire(19423, dependencyMap.paths), "ConjureInviteSheet", obj2);
    }} accessibilityLabel={intl.string(_modDef4454["08CnFY"])} />;
  }
  return tmp4;
};
