// Module ID: 18522
// Function ID: 18523
// Name: ConjureProjectServer
// Dependencies: [19, 4915, 6935, 21, 504, 7576, 6141, 1112, 4246, 6145, 18523, 2]
// Exports: default

// Module 18522 (ConjureProjectServer)
import Fragment from "Fragment" /* 21 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 6935 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 18523 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 4915 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;
let dependencyMap;

const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/conjure/server_share/native/ConjureProjectServer.tsx");

export default function ConjureProjectServer(projectId) {
  let c2;
  let formatToPlainString;
  let intl2;
  let intl3;
  let obj5;
  let prop;
  projectId = projectId.projectId;
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  const obj2 = projectId(7576);
  const result = obj2.conjureServerProjectGuildId(stateFromStores);
  dependencyMap = result;
  const items2 = [GuildStore];
  const items3 = [result];
  const obj3 = projectId(504);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    const guild = GuildStore.getGuild(c2);
    let name;
    if (guild != null) {
      name = guild.name;
    }
    return name;
  }, items3);
  let tmp9Result = null;
  if (null != stateFromStores) {
    tmp9Result = null;
    if (isProjectOwner(stateFromStores)) {
      tmp9Result = null;
      if ("guild" === stateFromStores.install_scope) {
        const obj4 = { title: intl3.string(stateFromStores(4246).n431L5), description: formatToPlainString(prop, obj5), hasIcons: false, children: null };
        const TableRowGroup = tmp(6141).TableRowGroup;
        intl3 = tmp(1112).intl;
        const intl4 = tmp(1112).intl;
        formatToPlainString = intl4.formatToPlainString;
        let stringResult = stateFromStores1;
        prop = stateFromStores(4246)["KWBh/Q"];
        if (stateFromStores1 == null) {
          const intl = tmp(1112).intl;
          stringResult = intl.string(tmp10(4246)["6bhivN"]);
        }
        obj5 = { server: stringResult };
        ({
          label: intl2.string(stateFromStores(4246).mS61Dm),
          variant: "danger",
          onPress() {
                  return openConjureUnpublishUserAppAlertDefault(stateFromStores);
                }
        });
        const TableRow = tmp(6145).TableRow;
        intl2 = tmp(1112).intl;
        tmp9Result = tmp9(TableRowGroup, obj4);
      }
    }
  }
  return tmp9Result;
};
