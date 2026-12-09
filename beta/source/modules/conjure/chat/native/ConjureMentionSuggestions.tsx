// Module ID: 19283
// Function ID: 19284
// Name: ConjureMentionSuggestions
// Dependencies: [19, 21, 5186, 575, 6891, 1113, 4338, 6800, 1188, 5242, 18963, 2]
// Exports: default

// Module 19283 (ConjureMentionSuggestions)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import TableRowGroup3 from "TableRowGroup" /* 6891 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let c3;
let closure_4;
let hasOwnProperty;
let size;
({ jsx: c3, Fragment: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { fileThumbnail: size };
size = { width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, borderRadius: nativeDefault.radii.xs };
let closure_6 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMentionSuggestions.tsx");

export default function ConjureMentionSuggestions(arg0) {
  let fileThumbnail;
  let intl;
  let intl2;
  let projectId;
  let suggestions;
  ({ projectId: require, suggestions, onSelect: importDefault } = arg0);
  dependencyMap = closure_6();
  const found = suggestions.filter((kind) => "user" === kind.kind);
  const found1 = suggestions.filter((kind) => "file" === kind.kind);
  let tmp = null;
  if (0 !== suggestions.length) {
    let tmp6 = null;
    const tmp12 = closure_5;
    const tmp13 = closure_4;
    if (found.length > 0) {
      let obj = {
        title: intl.string(_modDef4338.Vb3sUg),
        hasIcons: true,
        children: found.map((user) => {
              let Avatar;
              let obj2;
              let obj3;
              let closure_0 = user;
              const obj = {
                icon: closure_1_3(Avatar, obj2),
                label: obj3.getName(user.user),
                subLabel: user.user.username,
                onPress() {
                  return importDefault(user);
                }
              };
              const TableRow = require("TableRow").TableRow;
              obj2 = { user: user.user, size: require("native").AvatarSizes.XSMALL, guildId: "fileFinishedImporting" };
              Avatar = require("native").Avatar;
              obj3 = require("UserUtils");
              return closure_1_3(TableRow, obj, user.user.id);
            })
      };
      const TableRowGroup = TableRowGroup3.TableRowGroup;
      intl = intl3.intl;
      tmp6 = closure_3(TableRowGroup, obj);
    }
    const items = [tmp6, ];
    let tmp7 = null;
    if (found1.length > 0) {
      let obj2 = {
        title: intl2.string(_modDef4338.zA5KLM),
        hasIcons: true,
        children: found1.map((file) => {
              let obj2;
              require = file;
              const obj = {
                icon: closure_1_3(require("ConjureFileThumbnail"), obj2),
                label: file.file.name,
                onPress() {
                  return importDefault(file);
                }
              };
              const TableRow = require("TableRow").TableRow;
              obj2 = { projectId: require, file: file.file, style: fileThumbnail.fileThumbnail };
              return closure_1_3(TableRow, obj, file.file.id);
            })
      };
      const TableRowGroup2 = TableRowGroup3.TableRowGroup;
      intl2 = intl3.intl;
      tmp7 = closure_3(TableRowGroup2, obj2);
    }
    let obj3 = { children: items };
    items[1] = tmp7;
    tmp = tmp12(tmp13, obj3);
  }
  return tmp;
};
