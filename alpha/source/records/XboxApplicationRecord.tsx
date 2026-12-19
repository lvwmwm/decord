// Module ID: 16053
// Function ID: 16054
// Name: XboxApplicationRecord
// Dependencies: [2150, 7545, 2]

// Module 16053 (XboxApplicationRecord)
import PlatformsDefault from "Platforms" /* 7545 */;
import ApplicationRecord from "ApplicationRecord" /* 2150 */;
import size from "module_2" /* 2 */;

let c2 = "xbox:";
const result = size.fileFinishedImporting("records/XboxApplicationRecord.tsx");
class XboxApplicationRecord extends ApplicationRecord {
  constructor(name) {
    const tmp3 = new XboxApplicationRecord(name, tmp2, tmp);
    tmp3.id = "" + c2 + name.name;
    tmp3.name = name.name;
    return tmp3;
  }
  getIconURL() {
    const obj = PlatformsDefault;
    return obj.get("xbox").icon.lightPNG;
  }
}
const prototype = XboxApplicationRecord.prototype;

export default XboxApplicationRecord;
export const XBOX_APPLICATION_ID_PREFIX = "xbox:";
