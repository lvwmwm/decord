// Module ID: 19604
// Function ID: 19605
// Name: ConjureInviteButton
// Dependencies: [19, 21, 19605, 8275, 6124, 575, 5834, 19606, 2128, 1114, 4499, 2]
// Exports: default

// Module 19604 (ConjureInviteButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import useConjureInviteGuildIdDefault from "useConjureInviteGuildId" /* 19605 */;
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
    const IconButton = projectId(8275).IconButton;
    let obj2 = { color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
    const UserPlusIcon = projectId(6124).UserPlusIcon;
    const intl = projectId(1114).intl;
    tmp4 = <IconButton variant="icon-only" icon={null} onPress={function onPress() {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = { projectId, guildId };
      return obj.openLazy(asyncRequire(19606, dependencyMap.paths), "ConjureInviteSheet", obj2);
    }} accessibilityLabel={intl.string(_modDef4499["08CnFY"])} />;
  }
  return tmp4;
};
