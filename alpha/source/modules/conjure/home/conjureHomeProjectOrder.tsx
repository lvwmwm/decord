// Module ID: 11552
// Function ID: 11553
// Name: conjureHomeProjectOrder
// Dependencies: [11, 2]
// Exports: conjureProjectActivityAt, conjureProjectRecordActivityAt, sortConjureProjectsByActivity

// Module 11552 (conjureHomeProjectOrder)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import size from "module_2" /* 2 */;

const frozen = Object.freeze({ NEEDS_INPUT: 0, UNREAD: 1, WORKING: 2, IDLE: 3 });
const result = size.fileFinishedImporting("modules/conjure/home/conjureHomeProjectOrder.tsx");

export const ConjureProjectPriority = frozen;
export function conjureProjectActivityAt(arg0) {
  let finishedAt;
  let project;
  let turnStartedAt;
  ({ project, turnStartedAt, finishedAt } = arg0);
  const _Math = Math;
  let num = 0;
  const obj = /^\d+$/;
  if (obj.test(project.id)) {
    const obj2 = SnowflakeUtilsDefault;
    num = obj2.extractTimestamp(project.id);
  }
  const updated_at = project.updated_at;
  let num2 = 0;
  if (null != updated_at) {
    const _Date = Date;
    num2 = Date.parse(updated_at);
  }
  let num3 = 0;
  if (!Number.isNaN(num2)) {
    num3 = num2;
  }
  if (turnStartedAt == null) {
    turnStartedAt = 0;
  }
  if (finishedAt == null) {
    finishedAt = 0;
  }
  return max(num, num3, turnStartedAt, finishedAt);
}
export function conjureProjectRecordActivityAt(item10091) {
  const _Math = Math;
  let num = 0;
  const obj = /^\d+$/;
  if (obj.test(item10091.id)) {
    const obj2 = SnowflakeUtilsDefault;
    num = obj2.extractTimestamp(item10091.id);
  }
  const updated_at = item10091.updated_at;
  let num2 = 0;
  if (null != updated_at) {
    const _Date = Date;
    num2 = Date.parse(updated_at);
  }
  let num3 = 0;
  if (!Number.isNaN(num2)) {
    num3 = num2;
  }
  const num4 = 0;
  const num5 = 0;
  return max(num, num3, num4, num5);
}
export function sortConjureProjectsByActivity(arr) {
  let constants;
  const mapped = arr.map((project) => {
    let IDLE;
    let finishedAt;
    let max;
    let num;
    let num3;
    let turnStartedAt;
    const obj = { project: project.project, priority: IDLE, time: max(num, num3, turnStartedAt, finishedAt) };
    IDLE = project.priority;
    if (IDLE == null) {
      IDLE = constants.IDLE;
    }
    ({ project, turnStartedAt, finishedAt } = project);
    const _Math = Math;
    max = Math.max;
    num = 0;
    const obj2 = /^\d+$/;
    if (obj2.test(project.id)) {
      const obj3 = SnowflakeUtilsDefault;
      num = obj3.extractTimestamp(project.id);
    }
    const updated_at = project.updated_at;
    let num2 = 0;
    if (null != updated_at) {
      const _Date = Date;
      num2 = Date.parse(updated_at);
    }
    num3 = 0;
    if (!Number.isNaN(num2)) {
      num3 = num2;
    }
    if (turnStartedAt == null) {
      turnStartedAt = 0;
    }
    if (finishedAt == null) {
      finishedAt = 0;
    }
    return obj;
  });
  const sorted = mapped.sort((priority, priority2) => {
    let num;
    if (priority.priority !== priority2.priority) {
      num = priority.priority - priority2.priority;
    } else if (priority.time !== priority2.time) {
      num = priority2.time - priority.time;
    } else {
      const id = priority.project.id;
      const id1 = priority2.project.id;
      if (id.length !== id1.length) {
        num = id1.length - id.length;
      } else {
        num = 1;
        if (id >= id1) {
          let num2 = 0;
          if (id > id1) {
            num2 = -1;
          }
          num = num2;
        }
      }
    }
    return num;
  });
  return sorted.map((project) => project.project);
}
