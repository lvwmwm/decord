// Module ID: 8572
// Function ID: 8573
// Name: LinearSyntaxHighlightingExperiment
// Dependencies: [1453, 5998, 6003, 2]
// Exports: measureHighlight, usesLinearHighlighter

// Module 8572 (LinearSyntaxHighlightingExperiment)
import MonitoringAgentDefault from "MonitoringAgent" /* 5998 */;
import MetricEvents from "MetricEvents" /* 6003 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-syntax-highlighting-2", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/syntax_highlighting/LinearSyntaxHighlightingExperiment.tsx");

export const LinearSyntaxHighlightingExperiment = apexExperiment;
export function usesLinearHighlighter(language, enabled) {
  enabled = enabled.enabled && null != language && "" !== language && "ansi" !== language;
  return enabled;
}
export function measureHighlight(v2, message, fn) {
  const items = ["engine:" + v2, "surface:" + message];
  const nowResult = performance.now();
  try {
    const tmp4 = fn();
    const obj = { name: MetricEvents.MetricEvents.SYNTAX_HIGHLIGHTING_DURATION, tags: items };
    const distribution = MonitoringAgentDefault.distribution;
    MonitoringAgentDefault;
    const _Math = Math;
    const _performance = performance;
    distribution(obj, Math.round(1000 * (performance.now() - nowResult)));
    const tmp8 = require;
    if (null == tmp4) {
      const obj2 = { name: tmp8(6003).MetricEvents.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: items };
      const increment = tmp5(5998).increment;
      MonitoringAgentDefault;
      increment(obj2);
    }
    return tmp4;
  } catch (tmp14) {
    const obj3 = { name: MetricEvents.MetricEvents.SYNTAX_HIGHLIGHTING_DURATION, tags: items };
    const distribution2 = MonitoringAgentDefault.distribution;
    MonitoringAgentDefault;
    const _Math2 = Math;
    const _performance2 = performance;
    distribution2(obj3, Math.round(1000 * (performance.now() - nowResult)));
    const tmp18 = require;
    if (null == tmp) {
      const obj4 = { name: tmp18(6003).MetricEvents.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: items };
      const increment2 = tmp15(5998).increment;
      MonitoringAgentDefault;
      increment2(obj4);
    }
    throw tmp14;
  }
}
