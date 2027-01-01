// Module ID: 19646
// Function ID: 19647
// Name: useConjurePreviewMenu
// Dependencies: [19, 8067, 19647, 6116, 504, 19648, 19650, 1114, 4499, 2]
// Exports: default

// Module 19646 (useConjurePreviewMenu)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ToastUtils from "ToastUtils" /* 6116 */;
import conjureExternalConnections from "conjureExternalConnections" /* 19648 */;
import conjureProjectMenuItems from "conjureProjectMenuItems" /* 19650 */;
import react from "react" /* 19 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8067 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/preview/native/useConjurePreviewMenu.tsx");

export default function useConjurePreviewMenu(projectId) {
  projectId = projectId.projectId;
  let connect;
  let memo;
  let obj = projectId(connect[2]);
  const conjureConnectActions = obj.useConjureConnectActions(projectId, projectId(connect[3]).presentError);
  const pending = conjureConnectActions.pending;
  connect = conjureConnectActions.connect;
  let obj2 = projectId(connect[4]);
  const items = [memo];
  const items1 = [projectId];
  const stateFromStores = obj2.useStateFromStores(items, () => ConjureSettingsStore.getDeclaredConnections(projectId), items1);
  const items2 = [stateFromStores];
  memo = stateFromStores.useMemo(() => {
    const obj = conjureExternalConnections;
    return obj.externalConnectionOffers(stateFromStores);
  }, items2);
  const items3 = [pending, memo];
  const memo1 = stateFromStores.useMemo(() => {
    const obj = conjureProjectMenuItems;
    const obj2 = { canRefresh: false, refreshPending: false, offers: memo, connectPending: pending };
    return obj.previewMenuItems(obj2);
  }, items3);
  const items4 = [connect, stateFromStores];
  const onPress = stateFromStores.useCallback((arg0) => {
    let closure_0 = arg0;
    const found = stateFromStores.find((type) => type.type === connectionType.connectionType);
    if (null != found) {
      if (found.configured) {
        connect(found);
      } else {
        const presentError = ToastUtils.presentError;
        ToastUtils;
        const intl = intl2.intl;
        presentError(intl.string(_modDef4499["jCQ/1B"]));
      }
    }
  }, items4);
  const items5 = [memo1, onPress];
  return stateFromStores.useMemo(() => ({ items: memo1, onPress }), items5);
};
