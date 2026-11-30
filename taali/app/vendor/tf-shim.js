// Stands in for @tensorflow/tfjs, which agentjs.es.js imports at its top. The library calls TensorFlow.js only inside a
// small model, so a page without one loads nothing. When a model needs it, app.js loads lib/tf.min.js (TensorFlow.js
// 4.22.0, Apache-2.0) first, and these functions hand each call to it.
const tf = () => window.tf;
export const sequential = (...a) => tf().sequential(...a);
export const train = { adam: (...a) => tf().train.adam(...a) };
export const layers = { dense: (...a) => tf().layers.dense(...a) };
export const tensor2d = (...a) => tf().tensor2d(...a);
export const tensor1d = (...a) => tf().tensor1d(...a);
export const oneHot = (...a) => tf().oneHot(...a);
export const tidy = (...a) => tf().tidy(...a);
export const memory = (...a) => tf().memory(...a);
