// Module ID: 20284
// Function ID: 20285
// Name: reportMalformedStorageValues
// Dependencies: [5033, 1243, 2]
// Exports: default

// Module 20284 (reportMalformedStorageValues)
import SentryUtilsDefault from "SentryUtils" /* 1243 */;
import _mod5033 from "module_5033" /* 5033 */;
import size from "module_2" /* 2 */;

let c3 = false;
const result = size.fileFinishedImporting("modules/app_database/app/reportMalformedStorageValues.tsx");

export default function reportMalformedStorageValues(source) {
  let obj3;
  const tmp = c3;
  if (!tmp) {
    const Stats = _mod5033.Stats;
    const malformedValueCountResult = Stats.malformedValueCount();
    const Stats2 = _mod5033.Stats;
    const malformedEntryCountResult = Stats2.malformedEntryCount();
    const tmp6 = 0 === malformedValueCountResult && 0 === malformedEntryCountResult;
    if (!tmp6) {
      c3 = true;
      const obj2 = { extra: obj3, fingerprint: ["kv-storage-omitted-undecodable-values"] };
      obj3 = { malformed_value_count: malformedValueCountResult, malformed_entry_count: malformedEntryCountResult, source };
      const obj = SentryUtilsDefault;
      obj.captureMessage("kv-storage: omitted undecodable values", obj2, "warning");
    }
  }
};
