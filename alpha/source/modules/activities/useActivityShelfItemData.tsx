// Module ID: 20170
// Function ID: 20171
// Name: useActivityShelfItemData
// Dependencies: [19, 13024, 2]
// Exports: useActivityShelfItemData

// Module 20170 (useActivityShelfItemData)
import useActivityShelfItemsDefault from "useActivityShelfItems" /* 13024 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/useActivityShelfItemData.tsx");

export function useActivityShelfItemData(guild_id1, applicationId) {
  let closure_0 = applicationId;
  const obj = { guildId: guild_id1 };
  const tmp = useActivityShelfItemsDefault(obj);
  let closure_1 = tmp;
  const items = [tmp, applicationId];
  return react.useMemo(() => {
    let found = closure_1.find((application) => application.application.id === closure_1_0);
    if (found == null) {
      found = null;
    }
    return found;
  }, items);
}
