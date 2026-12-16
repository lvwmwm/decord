// Module ID: 7224
// Function ID: 7225
// Name: GestureObjects
// Dependencies: [7225, 7226, 7227, 7228, 7229, 7230, 7231, 7232, 7233, 7136, 7113]

// Module 7224 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7113 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7136 */;
import TapGesture from "TapGesture" /* 7225 */;
import PanGesture from "PanGesture" /* 7226 */;
import PinchGesture from "PinchGesture" /* 7227 */;
import RotationGesture from "RotationGesture" /* 7228 */;
import FlingGesture from "FlingGesture" /* 7229 */;
import LongPressGesture from "LongPressGesture" /* 7230 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7231 */;
import NativeGesture from "NativeGesture" /* 7232 */;
import ManualGesture from "ManualGesture" /* 7233 */;


export const GestureObjects = {
  Tap() {
    const tapGesture = new TapGesture.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new PanGesture.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new PinchGesture.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new RotationGesture.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new FlingGesture.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new LongPressGesture.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new ForceTouchGesture.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new NativeGesture.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new ManualGesture.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new hoverGestureHandlerProps.HoverGesture();
    return hoverGesture;
  },
  Race() {
    const items = [...arguments];
    return ComposedGesture.ComposedGesture(...items);
  },
  Simultaneous() {
    const items = [...arguments];
    return ComposedGesture.SimultaneousGesture(...items);
  },
  Exclusive() {
    const items = [...arguments];
    return ComposedGesture.ExclusiveGesture(...items);
  }
};
