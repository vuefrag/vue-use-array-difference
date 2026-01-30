<p align="center">
  <img src="https://raw.githubusercontent.com/vuefrag/vue-use-array-difference/main/banner.svg" alt="vue-use-array-difference" width="100%" />
</p>

<h1 align="center">vue-use-array-difference</h1>

<p align="center">A Vue 3 composition API utility that reactively computes the difference between two arrays, returning elements present in the first array but not in the second.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue-use-array-difference"><img src="https://img.shields.io/npm/v/vue-use-array-difference.svg" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/vue-use-array-difference"><img src="https://img.shields.io/npm/dm/vue-use-array-difference.svg" alt="npm downloads" /></a>
</p>

## Installation

```bash
npm install vue-use-array-difference
```

## Usage

```ts
import { useArrayDifference } from 'vue-use-array-difference'
import { ref } from 'vue'

const list1 = ref([0, 1, 2, 3, 4, 5])
const list2 = ref([4, 5, 6])
const result = useArrayDifference(list1, list2)

console.log(result.value) // [0, 1, 2, 3]

list2.value = [0, 1, 2]
console.log(result.value) // [3, 4, 5]
```

## License

MIT

Extracted from [VueUse](https://vueuse.org/) for standalone use.
