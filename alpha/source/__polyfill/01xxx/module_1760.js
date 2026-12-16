// Module ID: 1760
// Function ID: 1761
// Dependencies: [1717, 1724]
// Exports: createShareable

// Module 1760
import WorkletsModule2 from "WorkletsModule" /* 1717 */;
import registerCustomSerializable from "registerCustomSerializable" /* 1724 */;


export function createShareable(arg0, __initData, arg2) {
  let hostDecorator;
  let initSynchronously;
  const tmp = arg2 || {};
  const guestDecorator = tmp.guestDecorator;
  ({ hostDecorator, initSynchronously } = tmp);
  const WorkletsModule = WorkletsModule2.WorkletsModule;
  const createShareable = WorkletsModule.createShareable;
  const obj = registerCustomSerializable;
  const serializable = obj.createSerializable(__initData);
  const tmp3 = !initSynchronously;
  const obj2 = registerCustomSerializable;
  const serializable1 = obj2.createSerializable(hostDecorator);
  const obj3 = registerCustomSerializable;
  return globalThis.__shareableGuestUnpacker(arg0, createShareable(arg0, serializable, !tmp3, serializable1, obj3.createSerializable(guestDecorator)), guestDecorator);
}
