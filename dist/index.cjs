'use strict';

const vue = require('vue');

function defaultComparator(value, othVal) {
  return value === othVal;
}
// @__NO_SIDE_EFFECTS__
function useArrayDifference(...args) {
  const list = args[0];
  const values = args[1];
  let compareFn = args[2] ?? defaultComparator;
  const {
    symmetric = false
  } = args[3] ?? {};
  if (typeof compareFn === "string") {
    const key = compareFn;
    compareFn = (value, othVal) => value[key] === othVal[key];
  }
  const diff1 = vue.computed(() => vue.toValue(list).filter((x) => vue.toValue(values).findIndex((y) => compareFn(x, y)) === -1));
  if (symmetric) {
    const diff2 = vue.computed(() => vue.toValue(values).filter((x) => vue.toValue(list).findIndex((y) => compareFn(x, y)) === -1));
    return vue.computed(() => symmetric ? [...vue.toValue(diff1), ...vue.toValue(diff2)] : vue.toValue(diff1));
  } else {
    return diff1;
  }
}

exports.useArrayDifference = useArrayDifference;
