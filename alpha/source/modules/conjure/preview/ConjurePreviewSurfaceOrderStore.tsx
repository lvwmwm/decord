// Module ID: 8008
// Function ID: 8009
// Name: ConjurePreviewSurfaceOrderStore
// Dependencies: [504, 558, 572, 2]

// Module 8008 (ConjurePreviewSurfaceOrderStore)
import get_initializedDefault from "get initialized" /* 504 */;
import shallowEqual from "shallowEqual" /* 558 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let closure_3;

let obj = { orders: [] };
const _false = obj;
const set = new Set();
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjurePreviewSurfaceOrderStore extends PersistedStore {
  initialize(arg0) {
    let tmp = arg0;
    if (arg0 == null) {
      tmp = obj;
    }
    closure_3 = tmp;
  }
  getState() {
    return closure_3;
  }
  getOrder(arg0) {
    let closure_0 = arg0;
    const orders = closure_3.orders;
    const found = orders.find((projectId) => projectId.projectId === publishedRevision);
    let order;
    if (found != null) {
      order = found.order;
    }
    if (order == null) {
      order = null;
    }
    return order;
  }
  hasSynced(projectId1) {
    let hasItem = set.has(projectId1);
    if (!hasItem) {
      const self = this;
      hasItem = null != this.getOrder(projectId1);
    }
    return hasItem;
  }
}
const prototype = ConjurePreviewSurfaceOrderStore.prototype;
ConjurePreviewSurfaceOrderStore.displayName = "ConjurePreviewSurfaceOrderStore";
ConjurePreviewSurfaceOrderStore.persistKey = "ConjurePreviewSurfaceOrder";
let obj2 = {
  CONJURE_PREVIEW_SURFACE_ORDER_SET: function handlePreviewSurfaceOrderSet(projectId) {
    let items1;
    let orders1;
    projectId = projectId.projectId;
    const order = projectId.order;
    const hasItem = set.has(projectId);
    set.add(projectId);
    const orders = closure_3.orders;
    const findIndexResult = orders.findIndex((projectId) => projectId.projectId === projectId);
    if (0 === order.length) {
      let tmp19;
      if (-1 === findIndexResult) {
        tmp19 = !hasItem;
      } else {
        const obj2 = { orders: orders1.filter((projectId) => projectId.projectId !== projectId) };
        orders1 = closure_3.orders;
        closure_3 = obj2;
      }
      return tmp19;
    } else {
      let order1;
      if (findIndexResult >= 0) {
        order1 = closure_3.orders[findIndexResult].order;
      }
      let result = null != order1;
      if (result) {
        obj = shallowEqual;
        result = obj.areArraysShallowEqual(order1, order);
      }
      if (result) {
        if (findIndexResult === closure_3.orders.length - 1) {
          return !hasItem;
        }
      }
      let tmp12 = order1;
      if (!result) {
        const items = [];
        HermesBuiltin.arraySpread(items, order, 0);
        tmp12 = items;
      }
      const orders2 = closure_3.orders;
      const obj3 = { orders: items1.slice(-50) };
      items1 = [];
      const obj4 = { projectId, order: tmp12 };
      items1[HermesBuiltin.arraySpread(items1, orders2.filter((projectId) => projectId.projectId !== closure_0), 0)] = obj4;
      closure_3 = obj3;
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    let orders1;
    projectId = projectId.projectId;
    const orders = closure_3.orders;
    const deleteResult = set.delete(projectId);
    if (orders.some((projectId) => projectId.projectId === projectId)) {
      obj = { orders: orders1.filter((projectId) => projectId.projectId !== projectId) };
      orders1 = closure_3.orders;
      closure_3 = obj;
    } else {
      return deleteResult;
    }
  },
  LOGOUT: function handleLogout() {
    closure_3 = obj;
    set.clear();
  }
};
const conjurePreviewSurfaceOrderStore = new ConjurePreviewSurfaceOrderStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewSurfaceOrderStore.tsx");

export default conjurePreviewSurfaceOrderStore;
