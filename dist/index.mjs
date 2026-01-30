import { computed, toValue } from 'vue';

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
  const diff1 = computed(() => toValue(list).filter((x) => toValue(values).findIndex((y) => compareFn(x, y)) === -1));
  if (symmetric) {
    const diff2 = computed(() => toValue(values).filter((x) => toValue(list).findIndex((y) => compareFn(x, y)) === -1));
    return computed(() => symmetric ? [...toValue(diff1), ...toValue(diff2)] : toValue(diff1));
  } else {
    return diff1;
  }
}

export { useArrayDifference };
