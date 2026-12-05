// Module ID: 18309
// Function ID: 18310
// Name: SearchableDestinationListRow
// Dependencies: [19, 21, 8954, 8952, 10512, 9746, 10567, 10569, 1257, 2]
// Exports: default

// Module 18309 (SearchableDestinationListRow)
import Fragment from "Fragment" /* 21 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import formatResults from "formatResults" /* 8952 */;
import _mod8954 from "module_8954" /* 8954 */;
import UserSearchUtils from "UserSearchUtils" /* 9746 */;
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
  if (type === _mod8954.AutocompleterResultTypes.HEADER) {
    return null;
  } else {
    let fn;
    if (null != onPressDestination) {
      fn = () => {
        const obj = formatResults;
        return onPressDestination(obj.getDestinationIdFromResult(require));
      };
    }
    if (_mod8954.AutocompleterResultTypes.USER === type) {
      onPressDestination(10512);
      const merged1 = Object.assign(merged);
      const tmp2Result = UserSearchUtils;
      return <tmp18 user={record} type={tmp2Result.getRelationshipType(record.id)} onPress={fn} />;
    } else if (_mod8954.AutocompleterResultTypes.GROUP_DM === type) {
      onPressDestination(10567);
      const merged2 = Object.assign(merged);
      return <tmp12 channel={record} onPress={fn} />;
    } else {
      if (_mod8954.AutocompleterResultTypes.TEXT_CHANNEL !== type) {
        if (_mod8954.AutocompleterResultTypes.VOICE_CHANNEL !== type) {
          const tmp2Result2 = GlobalUtils;
          return tmp2Result2.assertNever(type);
        }
      }
      onPressDestination(10569);
      const merged3 = Object.assign(merged);
      return <tmp6 channel={record} onPress={fn} />;
    }
  }
};
