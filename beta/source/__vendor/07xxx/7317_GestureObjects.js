// Module ID: 7317
// Function ID: 7318
// Name: GestureObjects
// Dependencies: [7318, 7319, 7320, 7321, 7322, 7323, 7324, 7325, 7326, 7229, 7206]

// Module 7317 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7206 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7229 */;
import TapGesture from "TapGesture" /* 7318 */;
import PanGesture from "PanGesture" /* 7319 */;
import PinchGesture from "PinchGesture" /* 7320 */;
import RotationGesture from "RotationGesture" /* 7321 */;
import FlingGesture from "FlingGesture" /* 7322 */;
import LongPressGesture from "LongPressGesture" /* 7323 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7324 */;
import NativeGesture from "NativeGesture" /* 7325 */;
import ManualGesture from "ManualGesture" /* 7326 */;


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
