// Module ID: 14485
// Function ID: 14486
// Name: useConjureAppChannelSheet
// Dependencies: [19, 21, 7907, 14486, 13067, 13045, 14490, 2]
// Exports: default

// Module 14485 (useConjureAppChannelSheet)
import Fragment from "Fragment" /* 21 */;
import ConjureAppChannelSheetHeaderDefault from "ConjureAppChannelSheetHeader" /* 14490 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/useConjureAppChannelSheet.tsx");

export default function useConjureAppChannelSheet(guild_id, arg1, onClose) {
  let appChannelApplication;
  _require = onClose;
  guild_id = guild_id.guild_id;
  if (guild_id == null) {
    guild_id = null;
  }
  let tmp2 = appChannelApplication;
  let tmp4 = null;
  const useAppChannelApplication = require("useAppChannelApplication").useAppChannelApplication;
  const tmp3 = require("useAppChannelApplication");
  if (arg1) {
    tmp4 = guild_id;
  }
  appChannelApplication = useAppChannelApplication(tmp4);
  let tmp6 = null;
  if (arg1) {
    let conjureProjectId;
    if (appChannelApplication != null) {
      conjureProjectId = appChannelApplication.conjureProjectId;
    }
    tmp6 = null;
    if (null != conjureProjectId) {
      tmp6 = appChannelApplication;
    }
  }
  appChannelApplication = tmp6;
  const tmp9 = guild_id(tmp2[3])(tmp6, guild_id, null != tmp6);
  const creator = tmp9.creator;
  const originalCreator = tmp9.originalCreator;
  const remixProject = tmp9.remixProject;
  const editProject = tmp9.editProject;
  const tmp10 = guild_id(tmp2[4])(remixProject, editProject, undefined);
  const ownerProject = tmp10.ownerProject;
  let tmp11 = null != tmp6;
  const copyProject = tmp10.copyProject;
  const tmp8 = guild_id;
  if (tmp11) {
    tmp11 = null != ownerProject;
  }
  const hasEditButton = tmp11;
  const hasCopyButton = tmp12;
  const tmp13 = tmp8(tmp2[5])(tmp6);
  const coverURL = tmp13.coverURL;
  const onCoverError = tmp13.onCoverError;
  const items = [tmp6, coverURL, onCoverError, creator, originalCreator, guild_id, remixProject, editProject, onClose, tmp12, tmp11];
  return creator.useMemo(() => {
    let tmp14;
    let tmp2 = null;
    if (null != appChannelApplication) {
      tmp2 = jsx(ConjureAppChannelSheetHeaderDefault, { application: appChannelApplication, coverURL, onCoverError, creator, originalCreator, remixProject, editProject, guildId: guild_id, onClose });
    }
    const obj2 = { header: tmp2, remixProject: tmp14, hasCopyButton, hasEditButton, hasCover: null != coverURL };
    tmp14 = null;
    if (null != appChannelApplication) {
      tmp14 = remixProject;
    }
    return obj2;
  }, items);
};
