// Module ID: 18227
// Function ID: 18228
// Name: SearchableDestinationListRow
// Dependencies: [19, 21, 8982, 8980, 10462, 9775, 10517, 10519, 1257, 2]
// Exports: default

// Module 18227 (SearchableDestinationListRow)
import Fragment from "Fragment" /* 21 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import formatResults from "formatResults" /* 8980 */;
import _mod8982 from "module_8982" /* 8982 */;
import UserSearchUtils from "UserSearchUtils" /* 9775 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/share/native/SearchableDestinationListRow.tsx");

export default function SearchableDestinationListRow(result) {
  let record;
  let type;
  result = result.result;
  require = result;
  const onPressDestination = result.onPressDestination;
  const merged = Object.assign(result, Object.assign({ result: 0, onPressDestination: 0 }));
  ({ type, record } = result);
  if (type === _mod8982.AutocompleterResultTypes.HEADER) {
    return null;
  } else {
    let fn;
    if (null != onPressDestination) {
      fn = () => {
        const obj = formatResults;
        return onPressDestination(obj.getDestinationIdFromResult(require));
      };
    }
    if (_mod8982.AutocompleterResultTypes.USER === type) {
      onPressDestination(10462);
      const merged1 = Object.assign(merged);
      const tmp2Result = UserSearchUtils;
      return <tmp18 user={record} type={tmp2Result.getRelationshipType(record.id)} onPress={fn} />;
    } else if (_mod8982.AutocompleterResultTypes.GROUP_DM === type) {
      onPressDestination(10517);
      const merged2 = Object.assign(merged);
      return <tmp12 channel={record} onPress={fn} />;
    } else {
      if (_mod8982.AutocompleterResultTypes.TEXT_CHANNEL !== type) {
        if (_mod8982.AutocompleterResultTypes.VOICE_CHANNEL !== type) {
          const tmp2Result2 = GlobalUtils;
          return tmp2Result2.assertNever(type);
        }
      }
      onPressDestination(10519);
      const merged3 = Object.assign(merged);
      return <tmp6 channel={record} onPress={fn} />;
    }
  }
};
