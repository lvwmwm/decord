// Module ID: 20195
// Function ID: 20196
// Name: MetricKitManager
// Dependencies: [7562, 2]

// Module 20195 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7562 */;
import size from "module_2" /* 2 */;

class MetricKitManager extends AutomaticLifecycleManager {
  _initialize() {

  }
  _terminate() {

  }
}
const prototype = MetricKitManager.prototype;
const metricKitManager = new MetricKitManager();
const result = size.fileFinishedImporting("modules/metric_kit_tracker/native/MetricKitManager.android.tsx");

export default metricKitManager;
