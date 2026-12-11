// Module ID: 17180
// Function ID: 17181
// Name: useOrbsArcadeEnrollmentPause
// Dependencies: [32, 19, 1088, 6052, 5063, 2]
// Exports: default

// Module 17180 (useOrbsArcadeEnrollmentPause)
import DurationsDefault from "Durations" /* 1088 */;
import DateUtils from "DateUtils" /* 5063 */;
import useIntervalDefault from "useInterval" /* 6052 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/orbs_arcade/hooks/useOrbsArcadeEnrollmentPause.tsx");

export default function useOrbsArcadeEnrollmentPause(arg0, expiresAt) {
  let closure_1;
  let endsAt;
  let enrollmentClosesAt;
  let first;
  let obj2;
  let windowEndsAt;
  ({ windowEndsAt, enrollmentClosesAt, endsAt } = arg0);
  if (null != expiresAt) {
    windowEndsAt = expiresAt.expiresAt;
  }
  [first, closure_1] = react.useState(Date.now);
  const items = [DurationsDefault.Millis.MINUTE];
  const items1 = [enrollmentClosesAt, windowEndsAt];
  const found = items1.filter((item) => null != item);
  const mapped = found.map((item) => Date.parse(item) - first);
  HermesBuiltin.arraySpread(items, mapped.filter((item) => item > 0), 1);
  const applyResult = min.apply(items);
  useIntervalDefault(() => closure_1(Date.now()), applyResult);
  if (null == windowEndsAt) {
    return null;
  } else {
    let tmp10;
    let tmp9 = null != endsAt;
    if (tmp9) {
      const _Date = Date;
      const _Date2 = Date;
      const parsed = Date.parse(windowEndsAt);
      tmp9 = parsed >= Date.parse(endsAt);
    }
    const _Date3 = Date;
    if (first >= Date.parse(windowEndsAt)) {
      let obj3 = null;
      if (!tmp9) {
        obj3 = { kind: "nextRoundStarting" };
      }
      tmp10 = obj3;
    } else {
      tmp10 = null;
      if (null == expiresAt) {
        tmp10 = null;
        if (null != enrollmentClosesAt) {
          const _Date4 = Date;
          tmp10 = null;
          if (first >= Date.parse(enrollmentClosesAt)) {
            let obj;
            if (tmp9) {
              obj = { kind: "gameEnding" };
            } else {
              obj = { kind: "enrollmentClosed", timeUntilNextRound: obj2.diffAsUnits(first, Date.parse(windowEndsAt)) };
              const _Date5 = Date;
              obj2 = DateUtils;
            }
            tmp10 = obj;
          }
        }
      }
    }
    return tmp10;
  }
};
