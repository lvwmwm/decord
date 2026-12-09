// Module ID: 5491
// Function ID: 5492
// Name: GestureObjects
// Dependencies: [5492, 5493, 5494, 5495, 5496, 5497, 5498, 5499, 5500, 5403, 5380]

// Module 5491 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 5380 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 5403 */;
import TapGesture from "TapGesture" /* 5492 */;
import PanGesture from "PanGesture" /* 5493 */;
import PinchGesture from "PinchGesture" /* 5494 */;
import RotationGesture from "RotationGesture" /* 5495 */;
import FlingGesture from "FlingGesture" /* 5496 */;
import LongPressGesture from "LongPressGesture" /* 5497 */;
import ForceTouchGesture from "ForceTouchGesture" /* 5498 */;
import NativeGesture from "NativeGesture" /* 5499 */;
import ManualGesture from "ManualGesture" /* 5500 */;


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
