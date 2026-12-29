/**
 * 助学 · 知识测评题库
 * p3-1 只覆盖「只读计算属性」：ref + computed + 模板绑定，不含 setter/getter、组件、工程化内容。
 * p3-2 只覆盖「侦听器基础」：watch + immediate/deep + watchEffect，不含组件、工程化内容。
 * p3-3 只覆盖「生命周期函数」：onMounted/onUpdated/onUnmounted + 定时器营业时钟，不含组件、路由、工程化内容。
 * p4-1 只覆盖「组件注册与基本使用」：组件概念（复用/隔离）、定义组件（template + setup）、全局注册、
 *      局部注册对比（导入后讲解的注册方式区别）、使用标签，
 *      不含 props/事件/插槽等通信内容（后续任务）、工程化内容。
 * p1-1 ~ p1-3 覆盖项目一「Vue 初体验」：插值表达式、v-bind、v-on 事件绑定，不含计算属性/侦听器/生命周期/组件/路由。
 * p2-1 ~ p2-3 覆盖项目二前三个任务：v-for 列表渲染、v-if/v-else/v-show 条件渲染、v-model 双向绑定与筛选，不含计算属性/侦听器/生命周期/组件。
 * 答案与解析只留在服务端，不下发给前端（判分后按题返回）。
 */
module.exports = {
    'p3-1': {
        title: '计算属性',
        topics: {
            A: '基本写法与返回值',
            B: '缓存与依赖追踪',
            C: 'computed 与 methods',
            D: 'computed 与 ref、.value',
            E: '计算属性依赖计算属性',
            F: '模板绑定与常见错误'
        },
        questions: [
            /* ---------- A 基本写法 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '要定义一个只读计算属性 total，下面哪种写法是正确的？',
                options: [
                    'const total = computed(function () { return price.value * count.value })',
                    'const total = computed(price.value * count.value)',
                    'const total = computed(() => { price.value * count.value })',
                    'let total = price.value * count.value'
                ],
                answer: 0,
                explain: 'computed 要传一个函数，函数体里用 return 返回结果；直接传表达式或箭头函数忘了 return 都拿不到值。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '用 function () { ... } 写计算属性时，函数体里忘了写 return，页面会显示什么？',
                options: [
                    '显示上一次计算的旧值',
                    '显示 undefined',
                    '自动返回最后一行表达式的结果',
                    '报错，页面直接白屏'
                ],
                answer: 1,
                explain: '没有 return 的函数返回 undefined，计算属性的值也就是 undefined。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '计算属性里的函数，什么时候会执行？',
                options: [
                    '页面一创建就立刻执行一次',
                    '每次页面重新渲染都执行',
                    '第一次被用到时执行，之后依赖不变就直接用缓存',
                    '只有点了保存才会执行'
                ],
                answer: 2,
                explain: '计算属性是"懒执行 + 缓存"：第一次被读取时才算，依赖没变就不重复算。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '计算属性能返回下面哪种值？',
                options: [
                    '只能是数字',
                    '只能是字符串',
                    '只能是数字或字符串',
                    '数字、字符串、数组、对象都可以'
                ],
                answer: 3,
                explain: '计算属性只要求"返回一个值"，值的类型不限，运费说明就是返回一段文字。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '在计算属性里顺手修改另一个 ref 的值，合适吗？',
                options: [
                    '合适，反正都能改',
                    '不合适，计算属性只负责算出值，改数据应放在事件或侦听器里',
                    '只有数字类型的 ref 可以改',
                    '只要写在 return 前面就可以'
                ],
                answer: 1,
                explain: '计算属性的职责是"算值"，不应产生副作用；改数据放在 click 事件或 watch 里。'
            },
            {
                id: 'A6', topic: 'A',
                stem: '下面哪一条不是计算属性的特点？',
                options: [
                    '依赖的数据变化时会自动重算',
                    '算出的结果会被缓存',
                    '可以像普通函数那样传参数调用',
                    '在模板里用双大括号直接显示'
                ],
                answer: 2,
                explain: '计算属性不能传参；需要传参就用 methods 或让计算属性返回一个函数。'
            },

            /* ---------- B 缓存与依赖 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '计算属性用到的数据没有变化，在模板里多次使用它，会怎样？',
                options: [
                    '每用一次就算一次',
                    '只在第一次算，之后直接用缓存结果',
                    '每次都报错',
                    '随机取一次结果'
                ],
                answer: 1,
                explain: '依赖不变时计算属性不会重算，多次使用共用同一个缓存结果。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '模板里有 3 个地方同时显示计算属性 total，total 的函数执行几次？',
                options: ['1 次', '2 次', '3 次', '每次渲染 3 次'],
                answer: 0,
                explain: '同一轮渲染里依赖没变，3 处显示共用一次计算结果。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '计算属性依赖的 ref 被改动了，接下来会发生什么？',
                options: [
                    '计算属性立刻失效，需要手动重置',
                    '下一次读取时自动重新计算',
                    '必须刷新页面才会更新',
                    '需要重新创建计算属性'
                ],
                answer: 1,
                explain: '依赖变化会把缓存标记为过期，下一次读取时自动重算。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '计算属性里根本没用到某个 ref，这个 ref 变化了，计算属性会重算吗？',
                options: [
                    '会，任何 ref 变化都会重算',
                    '不会，只跟踪函数里实际用到的依赖',
                    '会，但结果不变',
                    '取决于 ref 的类型'
                ],
                answer: 1,
                explain: 'Vue 只追踪计算属性函数执行时真正读取过的数据。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '计算属性做缓存，主要是为了什么？',
                options: [
                    '让代码看起来更高级',
                    '避免同一份数据被重复计算，提升性能',
                    '让数据能永久保存',
                    '让模板写法更简单'
                ],
                answer: 1,
                explain: '缓存的意义就是把重复计算省掉，依赖不变就不再做同样的工作。'
            },
            {
                id: 'B6', topic: 'B',
                stem: '下面哪种情况会让计算属性重新计算？',
                options: [
                    '浏览器窗口大小变化',
                    '页面滚动',
                    '它用到的 ref 的值发生变化',
                    '另一个没被用到的 ref 发生变化'
                ],
                answer: 2,
                explain: '只有被它读取过的依赖发生变化，才会触发重算。'
            },

            /* ---------- C computed 与 methods ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '模板里显示计算属性 total 和显示方法 getTotal()，写法上有什么区别？',
                options: [
                    '计算属性写 {{ total }}，方法写 {{ getTotal() }}',
                    '两者都要加括号',
                    '两者都不能加括号',
                    '计算属性必须写 {{ total() }}'
                ],
                answer: 0,
                explain: '计算属性是"值"，直接写名字；方法是函数，要加括号才能调用。'
            },
            {
                id: 'C2', topic: 'C',
                stem: '同一轮渲染里，计算属性和普通方法被模板多次用到，计算次数有什么不同？',
                options: [
                    '都一样，用几次算几次',
                    '计算属性只算一次（有缓存），方法每调用一次就执行一次',
                    '方法只算一次，计算属性每次重算',
                    '都不计算'
                ],
                answer: 1,
                explain: '计算属性有缓存，方法没有缓存，每次调用都会重新执行。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '能像调用函数那样给计算属性传参数吗？例如 total(2)。',
                options: [
                    '可以，参数会传给 computed 的回调',
                    '不可以，计算属性不接受参数',
                    '可以，但只能传数字',
                    '可以，只是参数不起作用'
                ],
                answer: 1,
                explain: '计算属性定义时就不接收参数，需要按参数算结果应该用方法。'
            },
            {
                id: 'C4', topic: 'C',
                stem: '需求是"根据传入的重量算出运费"，每次重量不同，应该用什么？',
                options: [
                    '计算属性，直接传重量',
                    '方法，接收重量参数并返回运费',
                    'ref，把重量存起来',
                    '计算属性返回一个固定值'
                ],
                answer: 1,
                explain: '需要按参数计算时用 methods；计算属性更适合由已有数据派生的固定结果。'
            },
            {
                id: 'C5', topic: 'C',
                stem: '关于计算属性和方法，下面哪种说法是正确的？',
                options: [
                    '计算属性依赖变化会自动更新，方法不会自动缓存结果',
                    '方法依赖变化会自动更新，计算属性不会',
                    '两者都没有缓存',
                    '两者都必须手动调用才能更新'
                ],
                answer: 0,
                explain: '计算属性会跟着依赖自动更新并缓存；方法只在被调用时执行。'
            },
            {
                id: 'C6', topic: 'C',
                stem: '把同样的计算逻辑写成方法 getTotal()，和写成计算属性相比，主要差别是？',
                options: [
                    '方法里不能用 ref',
                    '方法没有缓存，每次调用都会重新算一遍',
                    '方法不能返回数字',
                    '方法不能写在 setup 里'
                ],
                answer: 1,
                explain: '方法内部同样能用 ref，但每次调用都会执行，没有 computed 的缓存。'
            },

            /* ---------- D computed 与 ref、.value ---------- */
            {
                id: 'D1', topic: 'D',
                stem: 'ref 和 computed 的关系，下面哪种说法最准确？',
                options: [
                    'ref 是源数据，computed 是由源数据派生出来的值',
                    'computed 是源数据，ref 是派生值',
                    '两者完全一样，只是名字不同',
                    'computed 可以替代所有 ref'
                ],
                answer: 0,
                explain: 'ref 存原始数据，computed 负责根据源数据算出新值。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '在脚本（setup）里读取计算属性 total 的值，正确写法是？',
                options: ['total', 'total()', 'total.value', 'total.$value'],
                answer: 2,
                explain: '计算属性在脚本里是 ref 对象，读取值要加 .value。'
            },
            {
                id: 'D3', topic: 'D',
                stem: '在模板里显示计算属性 total，正确写法是？',
                options: [
                    '{{ total.value }}',
                    '{{ total }}',
                    '{{ total() }}',
                    '{{ $total }}'
                ],
                answer: 1,
                explain: '模板会自动解包 ref，计算属性直接写名字，不加 .value。'
            },
            {
                id: 'D4', topic: 'D',
                stem: '直接给计算属性赋值（例如 total.value = 100），会发生什么？',
                options: [
                    '值被永久改掉',
                    '计算属性是只读的，改了也不会保留，应该去改源数据',
                    '页面会报错并崩溃',
                    '会自动同步回源数据'
                ],
                answer: 1,
                explain: '只读计算属性由源数据决定，改它没有意义；要改结果就去改它依赖的 ref。'
            },
            {
                id: 'D5', topic: 'D',
                stem: '刚把源数据 price.value 改成新值，紧接着读取 total.value，拿到的是？',
                options: [
                    '旧值，需要等下一次渲染',
                    '最新算出的值',
                    'undefined',
                    '随机值'
                ],
                answer: 1,
                explain: '计算属性在读取时才计算，源数据已变，读到的是重新算出的最新值。'
            },
            {
                id: 'D6', topic: 'D',
                stem: '为什么不能把计算属性当成普通变量去存数据？',
                options: [
                    '因为它每次都会随机变化',
                    '因为它的值由依赖决定，自己不能主动写入',
                    '因为它只能存数字',
                    '因为它只能在模板里用'
                ],
                answer: 1,
                explain: '计算属性是派生结果，源头在 ref；要存数据应该用 ref。'
            },

            /* ---------- E 链式依赖 ---------- */
            {
                id: 'E1', topic: 'E',
                stem: 'totalFee 要用已有的两个计算属性 postage 和 serviceFee 相加，正确写法是？',
                options: [
                    'postage + serviceFee',
                    'postage.value + serviceFee.value',
                    'postage() + serviceFee()',
                    'postage.$value + serviceFee.$value'
                ],
                answer: 1,
                explain: '计算属性在脚本里也是 ref 对象，相加必须取 .value。'
            },
            {
                id: 'E2', topic: 'E',
                stem: '写 totalFee 时漏掉了 .value，直接写 postage + serviceFee，结果会怎样？',
                options: [
                    '正常运行，Vue 会自动解包',
                    '拿到的是 ref 对象，相加会得到错误结果',
                    '会和预期一样得到数字',
                    '编译时报错，代码无法保存'
                ],
                answer: 1,
                explain: '脚本里不会自动解包，两个对象相加得不到正确的数值结果。'
            },
            {
                id: 'E3', topic: 'E',
                stem: 'postage 的值变了，依赖它的 totalFee 会怎样？',
                options: [
                    '保持不变，需要手动更新',
                    '自动跟着重新计算',
                    '变成 undefined',
                    '需要重新创建计算属性'
                ],
                answer: 1,
                explain: '计算属性可以依赖计算属性，上游一变，下游自动重算。'
            },
            {
                id: 'E4', topic: 'E',
                stem: '链式依赖的更新顺序是怎样的？',
                options: [
                    '下游先算，再算上游',
                    '上游先更新，下游再跟着重算',
                    '同时算，互不影响',
                    '顺序随机，每次不同'
                ],
                answer: 1,
                explain: '依赖关系决定顺序：先算被依赖的，再算依赖它的。'
            },
            {
                id: 'E5', topic: 'E',
                stem: '一个计算属性依赖另一个计算属性，这种写法可以吗？',
                options: [
                    '可以，只要不形成循环依赖',
                    '不可以，计算属性只能依赖 ref',
                    '可以，但最多依赖一层',
                    '只有数字类型可以这样写'
                ],
                answer: 0,
                explain: '计算属性之间可以互为基础，形成派生链，前提是不能互相循环。'
            },
            {
                id: 'E6', topic: 'E',
                stem: '下面哪种写法会导致问题？',
                options: [
                    'totalFee 依赖 postage',
                    'postage 依赖 weight',
                    'A 依赖 B，B 又依赖 A',
                    '一个计算属性依赖两个 ref'
                ],
                answer: 2,
                explain: '互相依赖会形成循环，Vue 无法确定计算顺序，必须打断环。'
            },

            /* ---------- F 模板绑定与常见错误 ---------- */
            {
                id: 'F1', topic: 'F',
                stem: '计算属性写好了，但函数里忘了 return，页面通常会显示什么？',
                options: ['0', '空白或 undefined', '上一次的旧值', '自动变成 null 并隐藏'],
                answer: 1,
                explain: '没有返回值就是 undefined，模板里通常显示为空白。'
            },
            {
                id: 'F2', topic: 'F',
                stem: 'total 是计算属性，模板里写成 {{ total() }} 会怎样？',
                options: [
                    '正常显示结果',
                    '计算属性不是函数，调用会出错或拿不到值',
                    '自动兼容，等同于 {{ total }}',
                    '会变成 0'
                ],
                answer: 1,
                explain: '计算属性是值不是函数，模板里不能加括号调用。'
            },
            {
                id: 'F3', topic: 'F',
                stem: 'isVIP 是返回布尔值的计算属性，用 v-if 控制显示，正确写法是？',
                options: [
                    'v-if="isVIP()"',
                    'v-if="isVIP"',
                    'v-if="{{ isVIP }}"',
                    'v-if="isVIP.value"'
                ],
                answer: 1,
                explain: '指令表达式中直接写计算属性名即可，不加括号也不加 .value。'
            },
            {
                id: 'F4', topic: 'F',
                stem: 'list 是计算属性，返回一个数组，模板里遍历它的正确写法是？',
                options: [
                    'v-for="item in list()"',
                    'v-for="item in list"',
                    'v-for="(item in list.value)"',
                    'v-for="list as item"'
                ],
                answer: 1,
                explain: '计算属性返回数组后可直接遍历，写法与普通数组一致。'
            },
            {
                id: 'F5', topic: 'F',
                stem: '计算属性返回的是数组，模板里能直接对它做 v-for 吗？',
                options: [
                    '能，返回什么类型就按什么类型用',
                    '不能，必须先转成 ref',
                    '不能，只能遍历 ref',
                    '必须先调用一次才能遍历'
                ],
                answer: 0,
                explain: '计算属性的返回值类型不受限制，返回数组就能直接遍历。'
            },
            {
                id: 'F6', topic: 'F',
                stem: '改了计算属性依赖的源数据后，页面上显示的值会怎样？',
                options: [
                    '自动更新为新的计算结果',
                    '保持不变，直到刷新页面',
                    '变成 0',
                    '需要手动重新赋值'
                ],
                answer: 0,
                explain: '源数据一变，计算属性重算，模板随之自动更新。'
            }
        ]
    },

    'p3-2': {
        title: '侦听器',
        topics: {
            A: '基本写法与回调参数',
            B: '触发时机与执行规律',
            C: 'watch 与 computed 的分工',
            D: '侦听目标与 .value',
            E: 'immediate、deep 与多源侦听',
            F: 'watchEffect 与常见错误'
        },
        questions: [
            /* ---------- A 基本写法与回调参数 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '要侦听重量 ref（weight），重量变化后修改超重提示 tip，下面哪种写法是正确的？',
                options: [
                    "watch(weight, (newVal, oldVal) => { if (newVal > 10) { tip.value = '超重' } })",
                    "watch(weight.value, (newVal) => { if (newVal > 10) { tip.value = '超重' } })",
                    "watch((newVal) => { if (newVal > 10) { tip.value = '超重' } })",
                    "weight.watch((newVal) => { tip.value = '超重' })"
                ],
                answer: 0,
                explain: 'watch 有两个参数：第一个是盯住的数据源（ref 本身），第二个是回调函数；数据一变，回调就被执行。'
            },
            {
                id: 'A2', topic: 'A',
                stem: 'watch 回调的两个参数，正确的顺序是？',
                options: [
                    '(oldVal, newVal)，旧值在前',
                    '(newVal, oldVal)，新值在前',
                    '顺序随意，两个值一样',
                    '只有一个参数'
                ],
                answer: 1,
                explain: '回调参数固定是新值在前、旧值在后：(newVal, oldVal) => { ... }。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '客户把包裹重量从 3 公斤改成 12 公斤，watch 回调 (newVal, oldVal) 收到的两个值分别是？',
                options: [
                    '3 和 12',
                    '12 和 12',
                    '12 和 3',
                    '3 和 3'
                ],
                answer: 2,
                explain: 'newVal 是变化后的新值 12，oldVal 是变化前的旧值 3，新值永远排在前面。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '在页面里使用 watch，正确的引入方式是？',
                options: [
                    '不用引入，任何地方直接写 watch',
                    "const watch = new Watch()",
                    "const watch = document.watch",
                    '和 ref 一样从 Vue 里解构出来：const { createApp, ref, watch } = Vue'
                ],
                answer: 3,
                explain: 'watch 和 ref、computed 一样都是 Vue 提供的能力，从 Vue 里解构出来就能用。'
            },
            {
                id: 'A5', topic: 'A',
                stem: "寄件页有这样的侦听器：watch(weight, (n, o) => { if (n > 10) { tip.value = '超重，建议保价' } else { tip.value = '' } })。客户把重量从 12 改成 8，回调执行后 tip.value 是？",
                options: [
                    "''（空字符串，因为 8 不大于 10）",
                    "'超重，建议保价'",
                    'undefined',
                    '报错'
                ],
                answer: 0,
                explain: '回调拿到的新值 n 是 8，8 > 10 不成立，走 else 分支，提示被清空。'
            },
            {
                id: 'A6', topic: 'A',
                stem: 'watch(weight, ...) 的第二个参数是什么？',
                options: [
                    '一个数字',
                    '一个函数（回调），数据变化时它被执行',
                    '一个字符串',
                    '一个模板'
                ],
                answer: 1,
                explain: '第二个参数是回调函数：你把"变化后要做的事"写在这个函数里。'
            },

            /* ---------- B 触发时机与执行规律 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '页面刚打开时，重量框里已经预填了 12 公斤（没有加任何配置），超重提醒会触发吗？',
                options: [
                    '会触发，watch 创建时自动执行一次',
                    '不会触发：watch 默认只在数据发生变化时执行',
                    '会触发，页面每次渲染都执行',
                    '要看浏览器'
                ],
                answer: 1,
                explain: 'watch 的默认规则是"变化才触发"：初始就有值不算变化，所以回调不执行。想让初始值也校验一次，要加 immediate。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '重量本来是 12，又执行了 weight.value = 12（值没变），回调触发吗？',
                options: [
                    '触发，赋值就触发',
                    '触发两次',
                    '不触发：新值和旧值相同，Vue 认为数据没变',
                    '报错'
                ],
                answer: 2,
                explain: '数据要"真的变了"才触发；赋一个相同的值不会触发回调。'
            },
            {
                id: 'B3', topic: 'B',
                stem: 'watch 侦听的是 weight，但客户改的是收件人姓名（另一个 ref），回调会执行吗？',
                options: [
                    '不会：watch 只盯它自己指定的数据源',
                    '会：任何数据变化都会触发所有 watch',
                    '会，但参数是 undefined',
                    '看浏览器'
                ],
                answer: 0,
                explain: 'watch 是"一对一盯梢"：只侦听第一个参数指定的数据源，别的数据变化与它无关。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '关于缓存，watch 和 computed 的区别是？',
                options: [
                    'watch 有缓存，computed 没有',
                    '两者都有缓存',
                    '两者都没有缓存',
                    'computed 有缓存（依赖不变不重算），watch 没有缓存，每次变化都执行回调'
                ],
                answer: 3,
                explain: 'computed 是"算值"，靠缓存省掉重复计算；watch 是"做事"，每次数据变化都要执行一次回调。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '客户在一秒内连续把重量改了 3 次（3 → 12 → 8 → 5），watch 回调执行几次？',
                options: [
                    '1 次，只看最终结果',
                    '3 次，每变化一次就执行一次',
                    '0 次',
                    '6 次'
                ],
                answer: 1,
                explain: 'watch 没有缓存，数据每变化一次就触发一次，改 3 次就执行 3 次。'
            },
            {
                id: 'B6', topic: 'B',
                stem: '回调执行时，在回调里读取 weight.value，拿到的是？',
                options: [
                    '旧值，回调先执行数据后变',
                    'undefined',
                    '新值：数据先变化，回调后执行',
                    '随机'
                ],
                answer: 2,
                explain: '触发流程是"数据先变、回调后跑"，所以回调里读到的已经是新值；想拿旧值就用参数 oldVal。'
            },

            /* ---------- C watch 与 computed 的分工 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '一句话口诀，正确的是？',
                options: [
                    '要值找 computed，要做事找 watch',
                    '要值找 watch，要做事找 computed',
                    '两个完全等价，随便选',
                    '侦听器是计算属性的一部分'
                ],
                answer: 0,
                explain: 'computed 产出"一个值"（如运费），watch 执行"一段动作"（如弹提醒）。先分清要的是值还是动作，选型就不会错。'
            },
            {
                id: 'C2', topic: 'C',
                stem: '需求：根据快递类型和重量算出运费，并显示在面单上。应该用？',
                options: [
                    'watch，等它变化再说',
                    '两者都不行，要手写',
                    'computed，要的是一个"值"，还能自动更新',
                    'setTimeout 定时计算'
                ],
                answer: 2,
                explain: '运费是"算出来的值"，要用 computed：依赖一变自动重算，模板直接绑定显示。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '需求：重量一超过 10 公斤，就弹出提醒框并把重量输入框清空。最适合用？',
                options: [
                    'computed',
                    'watch',
                    'ref',
                    '插值表达式'
                ],
                answer: 1,
                explain: '弹框、清空输入框都是"动作"不是"值"，这正是 watch 的职责：数据一变就执行你安排的动作。'
            },
            {
                id: 'C4', topic: 'C',
                stem: '像"超重提示文字"这种要显示在页面上的值，为什么推荐用 computed 而不是 watch？',
                options: [
                    'watch 不能修改数据',
                    'watch 执行太慢',
                    'watch 默认初始不执行，页面刚打开时提示可能是空白的，得手动先算一次；computed 首次使用就会算好',
                    'computed 可以用来弹提醒框'
                ],
                answer: 2,
                explain: 'watch 默认"变化才触发"，初始那次不会执行，用 watch 维护显示值很容易漏掉初始状态；显示"值"交给 computed 更稳。'
            },
            {
                id: 'C5', topic: 'C',
                stem: '在 watch 回调里修改另一个 ref 的值（比如把超重提示 tip.value 改掉），合适吗？',
                options: [
                    '合适，"变化后做动作、改数据"正是 watch 的职责',
                    '不合适，watch 只能读不能写',
                    '只有数字类型的 ref 可以改',
                    '合适，但必须写成 return'
                ],
                answer: 0,
                explain: 'watch 回调就是放副作用的地方：改 ref、弹提醒、调接口都可以，这是它和 computed 最大的不同。'
            },
            {
                id: 'C6', topic: 'C',
                stem: '下面哪个需求最适合用 watch 而不是 computed？',
                options: [
                    '根据单价和数量算出总价',
                    '把省和市拼成完整地址显示',
                    '根据 isVIP 决定显示"会员价"还是"普通价"',
                    '重量一变化，就把上一次的重量记录到 history ref 里'
                ],
                answer: 3,
                explain: '前三项都是"算一个值"该用 computed；记录日志是"变化后的动作"，该用 watch。'
            },

            /* ---------- D 侦听目标与 .value ---------- */
            {
                id: 'D1', topic: 'D',
                stem: 'watch 的第一个参数应该写？',
                options: [
                    'weight（ref 本身，不带 .value）',
                    'weight.value',
                    "'weight'（字符串）",
                    '{{ weight }}'
                ],
                answer: 0,
                explain: '数据源要传 ref 本身，Vue 才能持续追踪它；加了 .value 就变成传一个固定的值了。'
            },
            {
                id: 'D2', topic: 'D',
                stem: 'weight 当前是 12，有人写成 watch(weight.value, (n) => { ... })，后果是？',
                options: [
                    '正常侦听，没影响',
                    '它盯住的其实是数字 12，数字不会再"变化"，回调永远不触发',
                    '每次变化触发两次',
                    '页面报错'
                ],
                answer: 1,
                explain: 'weight.value 是取出当前的值 12，watch 盯着一个不会变的数字，自然永远不触发。这是侦听器最经典的坑。'
            },
            {
                id: 'D3', topic: 'D',
                stem: 'watch 回调的参数 newVal 是什么？',
                options: [
                    '是一个 ref，要用 newVal.value 读',
                    '是裸值（比如数字），直接用',
                    '是字符串',
                    '是 DOM 元素'
                ],
                answer: 1,
                explain: '回调参数已经是解开包装的值，直接比较、直接显示，不需要再加 .value。'
            },
            {
                id: 'D4', topic: 'D',
                stem: 'weight 是数字类型的 ref，回调里写成 if (newVal.value > 10)，结果是？',
                options: [
                    '正常判断',
                    '自动解包，和 newVal > 10 一样',
                    '报错白屏',
                    'newVal 是数字，数字身上没有 .value，取出来是 undefined，undefined > 10 永远不成立，超重提醒永远不弹'
                ],
                answer: 3,
                explain: '回调参数是裸值不是 ref，再加 .value 就是画蛇添足，取出来是 undefined，判断永远为假。'
            },
            {
                id: 'D5', topic: 'D',
                stem: "想在总费用 totalFee（计算属性）超过 100 时提醒保价，正确的写法是？",
                options: [
                    "watch(totalFee, (n) => { if (n > 100) { tip.value = '建议保价' } })",
                    'watch(totalFee.value, ...)',
                    "watch('totalFee', ...)",
                    '计算属性不能被侦听'
                ],
                answer: 0,
                explain: '计算属性也是 ref，同样可以被 watch 侦听，数据源照样传 ref 本身，不加 .value。'
            },
            {
                id: 'D6', topic: 'D',
                stem: '关于 .value 的使用位置，下面说法正确的是？',
                options: [
                    '模板里显示 ref 也要加 .value',
                    '脚本里读写 ref 的值要加 .value，但 watch 的数据源要传 ref 本身、不能加',
                    'watch 的数据源必须加 .value',
                    '回调参数也要加 .value'
                ],
                answer: 1,
                explain: '记住两条：脚本里取值/赋值用 .value；watch 数据源、回调参数都用裸的，不用加。'
            },

            /* ---------- E immediate、deep 与多源侦听 ---------- */
            {
                id: 'E1', topic: 'E',
                stem: '配置 { immediate: true } 的作用是？',
                options: [
                    '让回调延迟执行',
                    '让回调执行两次',
                    '创建侦听器时立即执行一次回调',
                    '开启深度侦听'
                ],
                answer: 2,
                explain: 'immediate 解决"初始那次不执行"的问题：侦听器一创建就先跑一遍回调。'
            },
            {
                id: 'E2', topic: 'E',
                stem: '加了 { immediate: true }，页面打开时首次回调里的 oldVal 是？',
                options: [
                    '0',
                    "''（空字符串）",
                    'null',
                    'undefined，因为之前没有旧值'
                ],
                answer: 3,
                explain: '首次执行时数据还没"变过"，没有旧值，所以 oldVal 是 undefined；回调里用旧值前要先判断。'
            },
            {
                id: 'E3', topic: 'E',
                stem: '寄件页打开时重量预填 12 公斤，想"一进页面就校验一次超重"，应该？',
                options: [
                    '给 watch 的配置加 { immediate: true }',
                    '做不到，只能等用户先改一次',
                    '手动把重量改成 13 再改回 12',
                    '把初始重量设为 0'
                ],
                answer: 0,
                explain: 'immediate: true 让回调创建时立即执行一次，预填的 12 公斤马上就会被校验。'
            },
            {
                id: 'E4', topic: 'E',
                stem: '配置 { deep: true } 的作用是？',
                options: [
                    '提升计算性能',
                    '对象内部属性的变化也能被侦听到',
                    '让回调变慢',
                    '只能用于数组'
                ],
                answer: 1,
                explain: 'deep 深度侦听：盯住对象整体的同时，对象内部的字段变了也能听到。'
            },
            {
                id: 'E5', topic: 'E',
                stem: "寄件单是 form = ref({ phone: '', name: '' })，侦听器是 watch(form, ...)（默认配置）。执行 form.value.phone = '13800001111' 后，回调会触发吗？",
                options: [
                    '会触发，ref 包装的对象默认就是深度侦听',
                    '会触发两次',
                    '不会触发：form.value 的引用没变，默认只盯"整体替换"，要加 { deep: true }',
                    '直接报错'
                ],
                answer: 2,
                explain: '默认情况下只有 form.value 整个被替换才触发；改内部字段要加 deep: true 才能听到。'
            },
            {
                id: 'E6', topic: 'E',
                stem: 'watch([weight, isInsured], (nv, ov) => { ... }) 多源侦听，下面说法正确的是？',
                options: [
                    '只有 weight 变化才触发',
                    '两个数据源都变化才触发',
                    '不支持侦听多个数据源',
                    '任一数据源变化都会触发，nv 是 [新重量, 新保价状态] 这样的数组'
                ],
                answer: 3,
                explain: '数据源写成数组就是多源侦听：任何一个变化都触发，新值和旧值也变成对应的数组。'
            },

            /* ---------- F watchEffect 与常见错误 ---------- */
            {
                id: 'F1', topic: 'F',
                stem: 'watchEffect 的两个特点是？',
                options: [
                    '立即执行一次回调，并自动收集回调里用到的依赖',
                    '有 newVal 和 oldVal 两个参数，默认不执行',
                    '需要手动声明依赖数组',
                    '只能侦听对象'
                ],
                answer: 0,
                explain: 'watchEffect 一创建就立即执行一次，回调里用到哪个 ref，就自动盯住哪个，不用手动指定数据源。'
            },
            {
                id: 'F2', topic: 'F',
                stem: "watchEffect(() => { if (weight.value > 10) { tip.value = '超重' } })，它侦听的依赖是谁？",
                options: [
                    '要在第二个参数里手动声明',
                    'weight.value：回调里用到什么，就自动追踪什么',
                    '所有 ref',
                    '没有依赖'
                ],
                answer: 1,
                explain: 'watchEffect 靠"自动收集"：回调执行时读到的 ref 都会被追踪，weight 一变就重新执行回调。'
            },
            {
                id: 'F3', topic: 'F',
                stem: 'watchEffect 的回调能拿到 newVal 和 oldVal 吗？',
                options: [
                    '能，和 watch 一样',
                    '只能拿到 oldVal',
                    '不能，watchEffect 没有新旧值参数',
                    '能，但要加 .value'
                ],
                answer: 2,
                explain: 'watchEffect 只负责"重新执行回调"，不关心前后值；需要新旧值就老老实实用 watch。'
            },
            {
                id: 'F4', topic: 'F',
                stem: 'watchEffect 首次立即执行的特点，等价于 watch 的哪个配置？',
                options: [
                    'deep: true',
                    "flush: 'sync'",
                    'once: true',
                    'immediate: true'
                ],
                answer: 3,
                explain: 'watchEffect 相当于"自动追踪依赖 + immediate: true"的 watch 简化版。'
            },
            {
                id: 'F5', topic: 'F',
                stem: '需求：重量变化时对比新值和旧值，如果重量一下子减少超过 5 公斤，就自动撤销保价。选哪个 API 最合适？',
                options: [
                    'watch，只有它有新旧值参数',
                    'watchEffect，自动追踪',
                    'computed',
                    '都不行'
                ],
                answer: 0,
                explain: '要对比"变化前后"就必须拿到 oldVal，watch 是三者中唯一提供新旧值的。'
            },
            {
                id: 'F6', topic: 'F',
                stem: "下面代码有个 bug，超重提醒时灵时不灵，是哪一个问题？watch(weight, (oldVal, newVal) => { if (newVal > 10) { tip.value = '超重' } })",
                options: [
                    'watch 回调里不能用 if 判断',
                    '回调参数顺序写反了：新值在前、旧值在后，正确写法是 (newVal, oldVal)',
                    'tip 不能在回调里修改',
                    'weight 必须写成 weight.value'
                ],
                answer: 1,
                explain: '参数名叫什么 Vue 不管，位置才决定含义：第一个永远是新值。名字写成 oldVal 的参数拿到的其实是新值，判断自然时对时错。'
            }
        ]
    },

    'p3-3': {
        title: '生命周期函数',
        topics: {
            A: '基本写法与回调函数',
            B: '执行时机与顺序',
            C: 'onMounted 与 DOM、初始化',
            D: '定时器与营业时钟',
            E: 'onUnmounted 与清理',
            F: '分工与常见错误'
        },
        questions: [
            /* ---------- A 基本写法与回调函数 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '页面挂载完成后要启动营业时钟，下面哪种写法是正确的？',
                options: [
                    'onMounted(function () { startClock() })',
                    'onMounted(startClock())',
                    'onMounted { startClock() }',
                    'mounted(startClock)'
                ],
                answer: 0,
                explain: 'onMounted 要传一个函数，把要做的事放进函数体；写成 startClock() 加了括号是立刻执行，交上去的是返回值不是函数。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '下面哪一组都是生命周期钩子？',
                options: [
                    'computed、watch、onMounted',
                    'ref、onMounted、onUnmounted',
                    'onMounted、onUpdated、onUnmounted',
                    'computed、onMounted、setInterval'
                ],
                answer: 2,
                explain: '生命周期钩子都以 on 开头，对应页面出生、更新、卸载几个阶段；computed 和 ref 是响应式工具，setInterval 是浏览器自带的定时器。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'onMounted 的回调函数什么时候执行？',
                options: [
                    'setup 一执行就马上跟着执行',
                    '页面结构真正挂到网页上之后',
                    '数据每次变化之后',
                    '用户点击按钮之后'
                ],
                answer: 1,
                explain: 'onMounted 意思就是「已经挂载好了」——页面骨架渲染完、真正显示出来之后才执行。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '同一个页面里写了两个 onMounted，会怎样？',
                options: [
                    '报错，只能写一个',
                    '只有第一个生效',
                    '只有最后一个生效',
                    '两个都会执行，按书写顺序先后来'
                ],
                answer: 3,
                explain: '可以注册多个，Vue 会按顺序都执行；但为了好维护，一般把初始化逻辑写在一个回调里。'
            },
            {
                id: 'A5', topic: 'A',
                stem: 'onMounted 这些生命周期钩子从哪里来？',
                options: [
                    '需要自己定义，名字随便起',
                    '和 ref、computed 一样，从 vue 里引入后直接用',
                    '写在 window 上，全局直接用',
                    '需要安装额外插件才能用'
                ],
                answer: 1,
                explain: 'onMounted 这类钩子和 ref、computed 一样都是 Vue 提供的 API，引入后直接调用。'
            },
            {
                id: 'A6', topic: 'A',
                stem: '在 onMounted 的回调里写了 console.log("初始化")，页面刷新后它打印几次？',
                options: [
                    '0 次，不会执行',
                    '每秒 1 次',
                    '1 次，页面挂载完成时打印',
                    '每次数据变化都打印'
                ],
                answer: 2,
                explain: 'onMounted 只在挂载时执行一次。要每秒打印一次，那是 setInterval 定时器的活。'
            },

            /* ---------- B 执行时机与顺序 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: 'setup 和 onMounted 里各写了一句 console.log，刷新页面后先打印的是哪个？',
                options: [
                    'setup 里的先打印',
                    'onMounted 里的先打印',
                    '两句同时打印',
                    '顺序随机，不确定'
                ],
                answer: 0,
                explain: 'setup 先执行：先把数据准备好，然后页面才渲染，最后 onMounted 才轮到执行。'
            },
            {
                id: 'B2', topic: 'B',
                stem: 'onUpdated 的回调什么时候执行？',
                options: [
                    '页面第一次打开时执行一次',
                    '页面用到的数据变化、重新渲染之后',
                    '只在离开页面时执行',
                    '永远不执行'
                ],
                answer: 1,
                explain: 'onUpdated 对应「更新了」：依赖的数据变了、页面重新画完之后触发。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '营业时间每秒变化一次，onMounted 的回调会跟着每秒执行一次吗？',
                options: [
                    '会，数据变了就执行',
                    '会，但延迟一秒',
                    '不会，它只在挂载时执行一次',
                    '只在第一次数据变化时执行一次'
                ],
                answer: 2,
                explain: 'onMounted 是一次性钩子，只管挂载那一下；跟着数据变化反复跑的是 onUpdated 和 watch。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '从寄件页切换到别的页面，哪个钩子会执行？',
                options: [
                    'onMounted',
                    'onUpdated',
                    'computed',
                    'onUnmounted'
                ],
                answer: 3,
                explain: '离开页面就是页面被卸载，对应 onUnmounted，清理定时器的代码就写在这里。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '寄件页从打开到关闭，钩子的完整执行顺序是？',
                options: [
                    'setup → onMounted → onUnmounted',
                    'onMounted → setup → onUnmounted',
                    'setup → onUnmounted → onMounted',
                    'onUnmounted → onMounted → setup'
                ],
                answer: 0,
                explain: '先创建（setup 准备数据），再挂载（页面显示），最后卸载（离开页面）。'
            },
            {
                id: 'B6', topic: 'B',
                stem: '营业时钟每秒更新一次营业时间，onUpdated 的回调大概多久执行一次？',
                options: [
                    '一次都不执行',
                    '差不多每秒一次',
                    '只执行一次',
                    '每分钟一次'
                ],
                answer: 1,
                explain: '营业时间这个数据每秒变一次，页面每秒重新渲染一次，onUpdated 也就跟着每秒跑一次。'
            },

            /* ---------- C onMounted 与 DOM、初始化 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '打开寄件页时想让重量输入框自动聚焦，inputRef.value.focus() 应该写在哪里？',
                options: [
                    'computed 里',
                    'setup 顶层',
                    'onMounted 里',
                    'watch 里'
                ],
                answer: 2,
                explain: '聚焦要求输入框已经在页面上，onMounted 执行时 DOM 已就绪，是做这类事的合适位置。'
            },
            {
                id: 'C2', topic: 'C',
                stem: '为什么把 inputRef.value.focus() 直接写在 setup 顶层会没效果？',
                options: [
                    'setup 执行时页面还没渲染，DOM 元素还不存在',
                    'setup 里不能调用任何函数',
                    'focus 是鼠标事件，不能用代码触发',
                    '输入框必须手动绑定 focus 事件才行'
                ],
                answer: 0,
                explain: 'setup 先跑、页面后渲染。setup 执行那一刻输入框还没出生，ref 里是 null，聚焦自然无效。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '在 onMounted 里读取面单打印区域的宽度 divRef.value.offsetWidth，能拿到吗？',
                options: [
                    '拿不到，宽度要等用户拖动后才有',
                    '能拿到，挂载完成后元素已经在页面上',
                    '拿不到，宽度必须写在 watch 里',
                    '只能在 click 事件里拿'
                ],
                answer: 1,
                explain: 'onMounted 执行时页面已经真正显示，元素的宽高这些信息都能正常读取。'
            },
            {
                id: 'C4', topic: 'C',
                stem: '打开寄件页时要加载一次历史运单列表，这个动作的特点是？',
                options: [
                    '每次重量变化都要重新加载',
                    '需要等用户手动触发',
                    '必须写在 computed 里',
                    '打开页面时只需要执行一次'
                ],
                answer: 3,
                explain: '加载历史运单是「进入页面时做一次」的初始化动作，天然适合放在 onMounted。'
            },
            {
                id: 'C5', topic: 'C',
                stem: 'setup 顶层写 console.log(A)，onMounted 里写 console.log(B)，刷新页面后输出的顺序是？',
                options: [
                    'B 然后 A',
                    '交替输出',
                    'A 然后 B',
                    '只输出 A'
                ],
                answer: 2,
                explain: 'setup 先执行完，页面渲染完才轮到 onMounted，所以 A 在前 B 在后。'
            },
            {
                id: 'C6', topic: 'C',
                stem: '想让重量输入框初始就显示 1，下面哪种做法是对的？',
                options: [
                    '定义 ref 时直接写初始值 ref(1)',
                    '必须在 onMounted 里手动赋值',
                    '必须在 onUpdated 里赋值',
                    'ref 没办法设初始值'
                ],
                answer: 0,
                explain: 'ref 可以直接带初始值，跟 DOM 无关的初始数据在 setup 里就定好；onMounted 留给真正需要页面就绪后做的事。'
            },

            /* ---------- D 定时器与营业时钟 ---------- */
            {
                id: 'D1', topic: 'D',
                stem: '营业时钟要每秒刷新一次时间，应该用哪个浏览器自带函数？',
                options: [
                    'setInterval，按固定间隔重复执行',
                    'setTimeout，只执行一次',
                    'clearInterval，负责停止',
                    'new Date()，负责取时间'
                ],
                answer: 0,
                explain: 'setInterval 每隔指定毫秒就执行一次回调，正好配合「每秒刷新」；setTimeout 只跑一次，clearInterval 是用来停的，new Date 只是取当前时间。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '定时器回调里写 time.value = new Date().toLocaleTimeString()，页面上的时间会自动每秒更新吗？',
                options: [
                    '不会，必须手动刷新页面才能看到新时间',
                    '不会，还需要手动调用一次渲染函数',
                    '会，time 是 ref，值一变页面就自动跟着更新',
                    '只在第一次显示，之后时间不再变化'
                ],
                answer: 2,
                explain: '定时器回调里改的是 ref 的值，响应式系统自动把新时间刷到页面上——不需要任何手动刷新操作。'
            },
            {
                id: 'D3', topic: 'D',
                stem: 'setInterval(fn, 1000) 里的 1000 表示什么？',
                options: [
                    '总共执行 1000 次',
                    '每隔 1000 毫秒执行一次，也就是 1 秒',
                    '延迟 1000 秒后才执行',
                    '最多运行 1000 秒'
                ],
                answer: 1,
                explain: '第二个参数是间隔毫秒数，1000 毫秒就是 1 秒，所以营业时钟每秒走一格。'
            },
            {
                id: 'D4', topic: 'D',
                stem: '启动营业时钟的完整写法，下面哪个是对的？',
                options: [
                    'timer = setInterval(getTime(), 1000)',
                    'timer = setInterval(function () { time.value = getTime() })',
                    'timer = setInterval(1000, function () { time.value = getTime() })',
                    'timer = setInterval(function () { time.value = getTime() }, 1000)'
                ],
                answer: 3,
                explain: '间隔参数必须明确写出来，不写会变成近乎不停执行；getTime() 加括号又成了立刻执行；参数顺序是回调在前、间隔毫秒在后。'
            },
            {
                id: 'D5', topic: 'D',
                stem: '定时器编号 timer（setInterval 的返回值）需要用 ref 包起来吗？',
                options: [
                    '需要，所有变量都要用 ref 包起来',
                    '不需要，它只是内部记号，不参与页面显示，用普通变量保存即可',
                    '必须用 ref，否则 clearInterval 会报错',
                    '只能存在 localStorage 里'
                ],
                answer: 1,
                explain: 'ref 只服务于「要在页面上显示的数据」；定时器编号只在清理时用一下，普通变量就够了，别什么都往 ref 里塞。'
            },
            {
                id: 'D6', topic: 'D',
                stem: '同事写的营业时钟只刷新了一次就停了，代码是 timer = setTimeout(function () { time.value = getTime() }, 1000)，问题出在哪？',
                options: [
                    '1000 写成了毫秒，应该写成 1',
                    'time.value 赋值写法不对',
                    '用错了 API：setTimeout 只执行一次，重复执行要用 setInterval',
                    '回调函数必须用箭头函数写'
                ],
                answer: 2,
                explain: 'setTimeout 是「闹钟」，到点响一次就完；setInterval 是「每隔固定时间响一次」。要每秒刷新就得用 setInterval。'
            },

            /* ---------- E onUnmounted 与清理 ---------- */
            {
                id: 'E1', topic: 'E',
                stem: '寄件页打开时启动了营业时钟定时器，用户切到别的页面后，如果代码里没有清理，会发生什么？',
                options: [
                    '定时器自动停止，浏览器会帮忙清理',
                    '定时器还在后台每秒执行，白白消耗资源，还可能对已离开的页面继续赋值',
                    '定时器会自己暂停，回来时继续',
                    '页面会立刻报错崩溃'
                ],
                answer: 1,
                explain: '浏览器不会自动帮你停定时器。页面卸载后定时器仍在跑，时间一长堆积起来页面就会越来越卡。'
            },
            {
                id: 'E2', topic: 'E',
                stem: '清理定时器的代码应该写在哪里？',
                options: [
                    'onMounted 里，启动和清理放在一起',
                    'computed 里，让它自动算出该不该清理',
                    'onUnmounted 里，页面卸载时执行清理',
                    '不用写，定时器到时间会自己停'
                ],
                answer: 2,
                explain: 'onUnmounted 在页面卸载时执行，正好用来做「收尾」：停定时器、解绑监听都在这里。setInterval 不清理是不会自己停的。'
            },
            {
                id: 'E3', topic: 'E',
                stem: 'timer 保存了定时器编号，停止它的正确写法是？',
                options: [
                    'stop(timer)',
                    'clearInterval(timer)',
                    'timer.stop()',
                    'delete setInterval'
                ],
                answer: 1,
                explain: 'clearInterval 接收 setInterval 返回的编号，找到对应的定时器停掉；setInterval 和 clearInterval 是一对，就像开灯和关灯。'
            },
            {
                id: 'E4', topic: 'E',
                stem: '用户反复进出寄件页 10 次，每次都启动定时器但从不清理，最后一次离开页面时后台有几个定时器还在跑？',
                options: [
                    '1 个，只保留最后一次的',
                    '0 个，离开页面全部自动停了',
                    '10 个，每次进入启动的都还在跑',
                    '不确定，看运气'
                ],
                answer: 2,
                explain: '每次进入页面都新开一个定时器，旧的没人清理就一直活着——这就是「定时器泄漏」，页面越用越卡的典型原因。'
            },
            {
                id: 'E5', topic: 'E',
                stem: '除了定时器，下面哪类东西在页面卸载时也需要清理？',
                options: [
                    '定义的 ref 数据，它们会自动回收，无需处理',
                    'computed 计算属性',
                    '给 window 添加的事件监听、还在进行中的网络请求等占用资源的操作',
                    '模板里写的双大括号绑定'
                ],
                answer: 2,
                explain: '凡是「占着资源持续工作」的东西——定时器、全局事件监听、未完成的请求——都应该在 onUnmounted 里收尾；ref 和 computed 由 Vue 自动管理。'
            },
            {
                id: 'E6', topic: 'E',
                stem: '下面这段代码有问题吗？onMounted(function () { timer = setInterval(tick, 1000); clearInterval(timer) })，问题在哪？',
                options: [
                    '没问题，启动完顺手清理，很规范',
                    'clearInterval 写在了 onMounted 里，等于刚启动就停掉，时钟永远不会走',
                    'timer 必须用 ref 包起来才能被清理',
                    'tick 不能作为函数名'
                ],
                answer: 1,
                explain: '启动和清理是一对反操作：启动放 onMounted（进页面时），清理放 onUnmounted（出页面时）。写在同一个钩子里等于自己跟自己打架。'
            },

            /* ---------- F 分工与常见错误 ---------- */
            {
                id: 'F1', topic: 'F',
                stem: '打开寄件页时要先加载一次历史运单列表。这个动作最应该放在哪里？',
                options: [
                    'computed，因为历史运单也是数据',
                    'watch，侦听运单列表的变化',
                    'onMounted，进入页面时执行一次',
                    'onUnmounted，离开页面前加载'
                ],
                answer: 2,
                explain: '「进页面做一次」的初始化动作属于生命周期的事；computed 负责算值，watch 负责跟数据变化。'
            },
            {
                id: 'F2', topic: 'F',
                stem: '计算属性、侦听器、生命周期钩子三者的分工，下面说法对的是？',
                options: [
                    'computed 算值、watch 响应数据变化做事、生命周期钩子管页面出生到卸载各阶段',
                    '三者功能一样，随便用哪个都行',
                    'computed 负责定时器，watch 负责渲染',
                    '生命周期钩子只在你写组件时才用得上'
                ],
                answer: 0,
                explain: '三者各管一摊：算值找 computed，跟着数据变做事找 watch，页面阶段的动作（初始化、清理）找生命周期钩子。'
            },
            {
                id: 'F3', topic: 'F',
                stem: '代码里写成了 mounted(function () { startClock() })，运行时报 mounted is not defined，原因是什么？',
                options: [
                    '函数名 startClock 没定义',
                    '组合式 API 里钩子名是 onMounted，必须先从 vue 引入再使用，mounted 不存在',
                    '括号里的写法不对',
                    'vue 没有安装成功'
                ],
                answer: 1,
                explain: '组合式 API 的钩子都带 on 前缀。写 mounted 要么忘写 on，要么混进了选项式 API 的写法——两种风格别混用。'
            },
            {
                id: 'F4', topic: 'F',
                stem: '页面里直接写了 onMounted(...) 却忘了从 vue 引入，浏览器控制台会报什么？',
                options: [
                    'onMounted is not defined',
                    '页面正常显示，没有影响',
                    '只会报警告，功能不受影响',
                    '定时器会自动启动'
                ],
                answer: 0,
                explain: '和 ref、computed 一样，钩子也是从 vue 引入的名字，没引入就直接用会报「未定义」。'
            },
            {
                id: 'F5', topic: 'F',
                stem: '需求：进页面立刻显示当前时间，并且每秒自动刷新。下面的做法哪个是对的？',
                options: [
                    '交给 computed，让它每秒自动算出新时间',
                    '在 onMounted 里先用 new Date() 显示一次，再启动 setInterval 每秒更新 time.value',
                    '把 new Date() 直接写进模板的双大括号里，它自己会刷新',
                    '用 watch 侦听时间变化，等时间变了再显示'
                ],
                answer: 1,
                explain: 'computed 和模板都不会自己「动」，时间的跳动来自定时器。正确姿势：onMounted 里立刻显示一次并启动定时器，onUnmounted 里清理。'
            },
            {
                id: 'F6', topic: 'F',
                stem: '完整走一遍「打开寄件页 → 关闭寄件页」，setup、onMounted、onUnmounted 里分别写了 console.log(1)、console.log(2)、console.log(3)，输出顺序是？',
                options: [
                    '1、2、3',
                    '2、1、3',
                    '1、3、2',
                    '3、2、1'
                ],
                answer: 0,
                explain: '出生（setup）→ 挂载（onMounted）→ 卸载（onUnmounted），生命周期按时间顺序走，不会乱。'
            }
        ]
    },
    'p4-1': {
        title: '组件注册',
        topics: {
            A: '组件是什么与为什么',
            B: '定义组件：template 与 setup',
            C: '全局注册 app.component',
            D: '使用组件标签',
            E: '组件隔离',
            F: '分工与常见错误',
            G: '全局注册与局部注册'
        },
        questions: [
            /* ---------- A 组件是什么与为什么 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '打卡墙页面上要放三张一模一样的打卡卡片，最该想到用组件的原因是？',
                options: [
                    '组件能让页面打开速度变快',
                    '同样的结构写一遍就够，哪里要用就在哪里放一个标签',
                    '组件能把页面样式自动变好看',
                    '浏览器规定自定义内容必须用组件'
                ],
                answer: 1,
                explain: '组件的核心价值是复用：一个打卡器只写一遍，要用几个就写几个标签，不用再把代码抄三遍。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '导学案例里亲手验证了组件的两大好处，下面哪一组是对的？',
                options: [
                    '变快、变省钱',
                    '自动排版、自动命名',
                    '复用（写一次用多次）、隔离（各实例数据互不干扰）',
                    '加密、压缩'
                ],
                answer: 2,
                explain: '复用：count 只在模具里写了一次，却用在三个打卡器上；隔离：点第一个打卡器，第二个纹丝不动。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '下面哪种内容最适合封装成组件？',
                options: [
                    '页面上重复出现、结构相同的块，比如三张打卡卡',
                    '只出现一次的页面大标题',
                    '页脚的一行备案号文字',
                    '只弹一次的欢迎提示语'
                ],
                answer: 0,
                explain: '组件适合「同样的东西要用很多次」的场景；只出现一次的内容，直接写在页面里更简单。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '把组件理解成一样东西，最贴切的是？',
                options: [
                    '一段加密过的 HTML',
                    '一种新的 CSS 样式',
                    '浏览器自带的官方标签',
                    '一副自带模板、数据和逻辑的「模具」，按它生成一个个独立的部分'
                ],
                answer: 3,
                explain: '组件像模具：定义一次，每写一个标签就「印」出一个实例，每个实例都有自己的数据和行为。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '不用组件时，三个打卡器要写 count1/count2/count3、add1/add2/add3 三套，最麻烦的是？',
                options: [
                    '变量名太长，打字慢',
                    '同样的结构复制了三遍，以后改一处就得跟着改三处',
                    '三套代码没法同时运行',
                    '浏览器只认第一套代码'
                ],
                answer: 1,
                explain: '重复三遍的真正代价是维护：改样式或逻辑要动三个地方，漏一处就出 bug。组件就是把「同样的东西」收敛成一份。'
            },
            {
                id: 'A6', topic: 'A',
                stem: '组件标签 <checkin-card> 和普通 HTML 标签（比如 <div>）最大的区别是？',
                options: [
                    '组件标签不用写闭合',
                    '组件标签只能写在 script 里',
                    '组件标签是注册后 Vue 认识的自定义标签，显示的是组件模具里的内容',
                    '普通标签不能加 class，组件标签才能加'
                ],
                answer: 2,
                explain: '<checkin-card> 不是浏览器自带的标签，Vue 从注册表里按名字找到组件，把模具内容渲染到这个位置；普通标签浏览器直接认识。'
            },

            /* ---------- B 定义组件 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '定义一个打卡器组件 CheckinCard，下面哪种形状是正确的？',
                options: [
                    'const CheckinCard = { template: `……`, setup() { …… } }',
                    'const CheckinCard = new Template("……")',
                    'function CheckinCard() { return "<div>……</div>" }',
                    'const CheckinCard = Vue.make("checkin-card")'
                ],
                answer: 0,
                explain: '组件就是一个对象：template 写长什么样，setup 里写数据和逻辑。没有 new Template、Vue.make 这些东西。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '组件对象里的 template 负责什么？',
                options: [
                    '负责向服务器要数据',
                    '负责保存页面数据',
                    '描述这个组件长什么样，里面写 HTML 结构和插值表达式',
                    '负责把组件注册到页面上'
                ],
                answer: 2,
                explain: 'template 是组件的「外观图纸」，写 HTML；数据和逻辑由组件自己的 setup 提供。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '打卡器组件的 count 应该定义在哪里？',
                options: [
                    '写在页面的 setup 里，三个打卡器共用',
                    '写在组件自己的 setup 里，每个实例生成时各有一份',
                    '写在 template 字符串里',
                    '写在 app.component 的第一个参数里'
                ],
                answer: 1,
                explain: 'count 写进组件的 setup，每写一个 <checkin-card> 标签，就会生成一份自己的 count——这正是隔离的基础。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '组件的模板为什么用反引号 ` 包起来？',
                options: [
                    '反引号能让代码运行更快',
                    '这是 Vue 规定的装饰符号，没有实际作用',
                    '反引号能把模板变成加密文字',
                    '模板有很多行，反引号里可以直接换行写，不用拿加号拼接'
                ],
                answer: 3,
                explain: '反引号是 JS 的模板字符串，天生支持多行，正适合写多行 HTML；普通引号想换行得一行行加号拼接。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '组件 setup 里写了 const count = ref(0) 和 function add() { count.value++ }，模板想用到它们，最后还要做什么？',
                options: [
                    '什么都不用做，setup 里的东西模板自动都能用',
                    '在 return 里把它们交出去，比如 return { count, add }',
                    '把它们的名字抄进 template 里',
                    '给每个名字前面加上 $ 符号'
                ],
                answer: 1,
                explain: '和页面里的 setup 一样：return 是「交接单」，交出去的 count 和 add 模板才拿得到。'
            },
            {
                id: 'B6', topic: 'B',
                stem: '组件的 setup 里能不能用 ref？',
                options: [
                    '不能，组件里只能用普通变量',
                    '只能用一个 ref，多了会冲突',
                    '能，用法和页面里完全一样：count.value 更新，模板里 {{ count }} 显示',
                    '能，但变量名必须叫 ref0、ref1'
                ],
                answer: 2,
                explain: '组件的 setup 和页面的 setup 规则一致：ref 定义响应式数据，改值走 .value，用完记得 return。'
            },

            /* ---------- C 全局注册 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '把组件 CheckinCard 注册成全局组件，下面哪种写法是正确的？',
                options: [
                    "app.component('checkin-card', CheckinCard)",
                    'app.component(CheckinCard, "checkin-card")',
                    'component.add("checkin-card")',
                    'app.template("checkin-card", CheckinCard)'
                ],
                answer: 0,
                explain: 'app.component 接两个参数：第一个是标签名（字符串），第二个是组件对象，顺序不能反。'
            },
            {
                id: 'C2', topic: 'C',
                stem: "app.component('checkin-card', CheckinCard) 的两个参数分别是什么？",
                options: [
                    '两个都是组件对象',
                    '第一个是组件对象，第二个是页面元素的 id',
                    '第一个是组件标签名，第二个是定义好的组件对象',
                    '第一个是 CSS 类名，第二个是模板字符串'
                ],
                answer: 2,
                explain: '先告诉 Vue「这个标签叫什么名字」，再给它「对应哪副模具」，之后页面里就能用这个标签了。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '全局注册（app.component）的特点是？',
                options: [
                    '只能在定义它的那行代码附近使用',
                    '注册一次之后，整个应用的页面里都能用这个组件标签',
                    '每用一个标签就要重新注册一次',
                    '注册完必须刷新浏览器才能生效'
                ],
                answer: 1,
                explain: '全局注册等于「向整个应用登记」，登记一次到处能用。另一种按需登记的方式（局部注册）后面单独讲。'
            },
            {
                id: 'C4', topic: 'C',
                stem: "给组件取标签名，'checkin-card' 这种写法体现了什么习惯？",
                options: [
                    '全部用大写字母，更醒目',
                    '可以用中文命名',
                    '名字随意，不用和页面里写的标签保持一致',
                    '小写字母，多个单词用中划线连接'
                ],
                answer: 3,
                explain: '自定义组件标签习惯用「小写 + 中划线」，比如 checkin-card、todo-item，和 HTML 标签风格统一。'
            },
            {
                id: 'C5', topic: 'C',
                stem: 'app.component 这一行通常写在哪里？',
                options: [
                    'createApp 创建应用之后、mount 挂载之前——先注册，再挂载页面',
                    '写在页面的 <body> 标签里',
                    '写在组件自己的 template 字符串里',
                    '写在 onMounted 的回调里'
                ],
                answer: 0,
                explain: '标准顺序：createApp 创建应用 → app.component 注册组件 → mount 挂载。页面渲染时才能按名字找到组件。'
            },
            {
                id: 'C6', topic: 'C',
                stem: '定义好了 CheckinCard，但忘了写 app.component(...) 这一行，页面里的 <checkin-card> 会怎样？',
                options: [
                    '浏览器会自动猜出它是 CheckinCard 并显示',
                    '照常显示，注册只是可写可不写的步骤',
                    'Vue 不认识这个标签，这个位置不会显示组件内容',
                    '页面直接报错，整页空白'
                ],
                answer: 2,
                explain: '注册就是给 Vue「点名报到」。没报到的标签 Vue 不认识，不会渲染成组件，控制台还会给出未知标签的警告。'
            },

            /* ---------- D 使用组件标签 ---------- */
            {
                id: 'D1', topic: 'D',
                stem: '组件注册好之后，页面上怎么使用打卡器组件？',
                options: [
                    '在 script 里调用 CheckinCard.render()',
                    '像写普通标签一样，写 <checkin-card></checkin-card>',
                    '在 CSS 里写 checkin-card { display: block }',
                    '用 document.querySelector 手动创建'
                ],
                answer: 1,
                explain: '全局注册后，把标签名当普通 HTML 标签写进页面模板，Vue 渲染时会把它换成组件模具的内容。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '页面上要三个打卡器，用组件的写法应该怎么做？',
                options: [
                    '把组件的 template 复制三份',
                    '把 setup 里的代码复制三份',
                    '调用三次 app.component 注册三个组件',
                    '模板里写三个 <checkin-card></checkin-card> 标签，模具不用动'
                ],
                answer: 3,
                explain: '模具定义一次就够，要几个就写几个标签。对比导学里复制三套代码的写法，这就是复用的意义。'
            },
            {
                id: 'D3', topic: 'D',
                stem: '在页面 HTML 里使用组件标签，下面哪种写法是规范的？',
                options: [
                    '<checkin-card></checkin-card>，写成一对完整的开始和结束标签',
                    '<checkin-card>，只写开始标签也可以',
                    '<CHECKIN-CARD></CHECKIN-CARD>，全大写更醒目',
                    '<checkin_card></checkin_card>，中划线换下划线也一样'
                ],
                answer: 0,
                explain: '页面 HTML 里自定义标签要写完整的一对；名字必须和注册时一模一样，中划线也不能换成下划线。'
            },
            {
                id: 'D4', topic: 'D',
                stem: '组件标签 <checkin-card> 应该写在哪里？',
                options: [
                    '只能写在 script 的 setup 里',
                    '必须写在单独的 CSS 文件里',
                    '写在页面模板（比如 <div id="app"> 里）想显示打卡器的位置',
                    '必须写在 app.component 的第一个参数里'
                ],
                answer: 2,
                explain: '组件标签就是页面模板的一部分：标签摆在哪，打卡器就出现在哪。'
            },
            {
                id: 'D5', topic: 'D',
                stem: '页面里写了 <checkin-card>，Vue 是怎么找到对应组件的？',
                options: [
                    '按标签在页面里出现的先后顺序自动匹配',
                    '按注册时的标签名匹配，页面里的标签名必须和注册名一样',
                    '按 template 字符串的长短匹配',
                    '随机挑一个已注册的组件'
                ],
                answer: 1,
                explain: '注册时的名字就是「门牌号」：页面标签按名字找组件，名字对不上就找不到。'
            },
            {
                id: 'D6', topic: 'D',
                stem: '模板里写了三个 <checkin-card> 标签，页面上会出现什么？',
                options: [
                    '只出现一个打卡器，重复标签会被自动去掉',
                    '三个标签互相覆盖，只剩最后一个',
                    '暂时什么都没有，刷新一次才出现',
                    '三个独立的打卡器实例，各占一个标签的位置'
                ],
                answer: 3,
                explain: '写几个标签就生成几个实例。每个实例都按同一副模具「印」出来，但数据是各自独立的。'
            },

            /* ---------- E 组件隔离 ---------- */
            {
                id: 'E1', topic: 'E',
                stem: '三个打卡器都由 CheckinCard 生成，点第一个的 +1 按钮，另外两个的次数会跟着变吗？',
                options: [
                    '会，三个一起加 1',
                    '会，另外两个减 1 保持总数不变',
                    '不会，每个打卡器有自己独立的 count，各管各的',
                    '说不准，取决于浏览器'
                ],
                answer: 2,
                explain: '这就是隔离：每个 <checkin-card> 标签生成实例时，都会拿到自己的一份 count，互不干扰。'
            },
            {
                id: 'E2', topic: 'E',
                stem: '「隔离」能成立的关键前提是什么？',
                options: [
                    '把 count 写在页面的 setup 里',
                    'count 定义在组件自己的 setup 里，每个实例各生成一份',
                    '给三个打卡器标签起三个不同的名字',
                    '在 CSS 里给每个打卡器加不同的颜色'
                ],
                answer: 1,
                explain: '数据写在谁的 setup 里就归谁所有：写进组件 setup，实例各自一份；写到外面就变成共享的了。'
            },
            {
                id: 'E3', topic: 'E',
                stem: '如果把 count 写到组件外面（页面 setup 里），让三个打卡器共用它，会看到什么现象？',
                options: [
                    '三个打卡器显示三个不同的数',
                    '页面报错，一个都显示不出来',
                    '只有第一个打卡器能点',
                    '点任何一个，三个打卡器的数字一起变'
                ],
                answer: 3,
                explain: '外面的 count 是大家共享的同一份数据，谁点都会改同一个数。导学里专门验证过这个反面现象。'
            },
            {
                id: 'E4', topic: 'E',
                stem: '模具里 count 只定义了一次，页面上写了三个 <checkin-card> 标签，运行时实际有几份 count？',
                options: [
                    '三份，每个实例各一份，互不相干',
                    '一份，三个实例共用',
                    '零份，count 只是摆设',
                    '六份，每个实例分两份'
                ],
                answer: 0,
                explain: '模具只有一份，但每个标签都会生成一个实例，setup 会各自执行一次，所以有几份 count。'
            },
            {
                id: 'E5', topic: 'E',
                stem: '导学里小智自动点了第一个打卡器 2 次、第二个 1 次、第三个没点，三个打卡器分别显示多少？',
                options: [
                    '三个都显示 3',
                    '三个分别显示 2、1、0',
                    '三个分别显示 1、1、1',
                    '三个都显示 0'
                ],
                answer: 1,
                explain: '各点各的、各管各的：第一份 count 加了 2，第二份加了 1，第三份没动——这正是隔离的表现。'
            },
            {
                id: 'E6', topic: 'E',
                stem: '隔离给页面带来的直接好处是？',
                options: [
                    '页面加载速度提高三倍',
                    '从此不用再写 HTML',
                    '每个打卡器的数据互不干扰，点哪个只更新哪个，不会误伤别的',
                    '组件里的代码自动加密'
                ],
                answer: 2,
                explain: '隔离保证一个实例的操作只影响自己。多个相同的组件放在同一页，也能安然共处。'
            },

            /* ---------- F 分工与常见错误 ---------- */
            {
                id: 'F1', topic: 'F',
                stem: '组件模板里的 {{ count }} 显示的是哪个 count？',
                options: [
                    '页面 setup 里定义的 count',
                    '组件自己 setup 里 return 出去的 count',
                    'app.component 第一个参数里写的名字',
                    '浏览器全局的 count 变量'
                ],
                answer: 1,
                explain: '组件模板只认自己组件 setup return 出来的数据，不会跑到页面 setup 里去找。'
            },
            {
                id: 'F2', topic: 'F',
                stem: '组件的 add 写成 function add() { count++ }，漏了 .value，点按钮会怎样？',
                options: [
                    '次数正常加 1',
                    '页面立刻报错白屏',
                    '次数一次加 10',
                    '次数不变、页面也不更新，count 被当成了普通变量'
                ],
                answer: 3,
                explain: 'ref 的读写必须走 .value。漏了 .value 改的只是普通变量，页面不会响应——和页面里的规则一样。'
            },
            {
                id: 'F3', topic: 'F',
                stem: "注册的名字是 'checkin-card'，页面里却写成了 <CheckinCard></CheckinCard>，会怎样？",
                options: [
                    '名字对不上，Vue 找不到组件，这个位置不显示内容',
                    'Vue 自动忽略大小写，照常显示',
                    '会显示两个打卡器',
                    '显示一个空白边框的打卡器'
                ],
                answer: 0,
                explain: '标签名要和注册名完全一致才找得到组件。页面 HTML 里的标签会被当成小写处理，大驼峰写法对不上 checkin-card。'
            },
            {
                id: 'F4', topic: 'F',
                stem: '组件 setup 里定义了 count 和 add，但 return 时漏掉了 count，页面会怎样？',
                options: [
                    '正常显示，return 少一样没关系',
                    '三个打卡器共享同一个数字',
                    '模板拿不到 count，数字显示不出来',
                    '打卡器会变成页面标题'
                ],
                answer: 2,
                explain: 'return 是 setup 和模板之间的「交接单」，少交一样，模板就少一样可用的东西。'
            },
            {
                id: 'F5', topic: 'F',
                stem: '用了组件之后，页面和组件各自的分工是？',
                options: [
                    '页面负责摆几个标签（要几个打卡器、放哪里），组件负责打卡器内部长什么样、怎么运作',
                    '页面负责所有数据和逻辑，组件只负责显示文字',
                    '组件负责整页布局，页面只管点击事件',
                    '两者没有分工，随便谁写都一样'
                ],
                answer: 0,
                explain: '组件把「内部的事」打包好，页面只管放标签决定数量和位置。分工清楚，复用才顺。'
            },
            {
                id: 'F6', topic: 'F',
                stem: '要给打卡墙加第四个打卡器，用组件的写法需要做什么？',
                options: [
                    '把 CheckinCard 的 template 加长一段',
                    '把 app.component 再执行一遍',
                    '模板里多写一个 <checkin-card></checkin-card>，其他什么都不用改',
                    '新建一个 CheckinCard4 组件，把代码再抄一份'
                ],
                answer: 2,
                explain: '模具不动，多一个标签就多一个实例——这正是和「复制三套代码」最大的区别。'
            },

            /* ---------- G 全局注册与局部注册 ---------- */
            {
                id: 'G1', topic: 'G',
                stem: '局部注册是把组件登记到哪里？',
                options: [
                    '用到它的那个组件自己的 components 选项里',
                    '也是 app.component，只是写在页面的最后面',
                    '写在组件 template 字符串的第一行',
                    '写在 <head> 标签里'
                ],
                answer: 0,
                explain: '局部注册不走 app.component，而是在用到它的组件定义里加一个 components 选项，登记给「这一个组件」。'
            },
            {
                id: 'G2', topic: 'G',
                stem: '用局部注册登记的打卡器组件，能在哪里使用？',
                options: [
                    '整个应用里随便哪个页面都能用',
                    '只能在浏览器控制台里用',
                    '只能在登记了它的那个组件的模板里用',
                    '用之前每次都要重新定义一遍组件'
                ],
                answer: 2,
                explain: '局部注册是「给谁登记给谁用」：登记在 A 组件里，就只有 A 的模板能用；别的组件要用，得各自登记。'
            },
            {
                id: 'G3', topic: 'G',
                stem: '什么情况下更适合用局部注册？',
                options: [
                    '全站到处都要用的组件',
                    '只在个别页面里用的组件，按需登记，不必把所有组件都挂到全局',
                    '需要跨页面共享数据的组件',
                    '想让标签名每次都不同的组件'
                ],
                answer: 1,
                explain: '只在个别地方用的组件用局部注册，按需登记更清爽；全局注册留给到处都要用的通用组件。'
            },
            {
                id: 'G4', topic: 'G',
                stem: '局部注册的 components 选项里，登记的内容是什么形状？',
                options: [
                    "键是标签名，值是组件对象，比如 components: { 'checkin-card': CheckinCard }",
                    "一串标签名字符串，比如 components: ['checkin-card']",
                    '组件对象数组，比如 components: [CheckinCard]',
                    '一段模板字符串，比如 components: `<checkin-card/>`'
                ],
                answer: 0,
                explain: 'components 是个对象：键写页面里要用的标签名，值写定义好的组件对象，和 app.component 的两个参数一一对应。'
            },
            {
                id: 'G5', topic: 'G',
                stem: '下面哪一行代码是全局注册？',
                options: [
                    "components: { 'checkin-card': CheckinCard }",
                    'const CheckinCard = { template: `……` }',
                    'const count = ref(0)',
                    "app.component('checkin-card', CheckinCard)"
                ],
                answer: 3,
                explain: '挂在 app 上登记的是全局注册；写进 components 选项的是局部注册；定义组件对象和定义 ref 都不是注册。'
            },
            {
                id: 'G6', topic: 'G',
                stem: '关于全局注册和局部注册的区别，下面说法哪个是对的？',
                options: [
                    '两种写法完全一样，混着用没有任何区别',
                    '局部注册也是写 app.component，只是函数名不同',
                    '全局登记在应用（app）上，哪里都能用；局部登记在某个组件的 components 里，只在它里面能用',
                    '全局注册的组件只能用一次，局部注册的才能重复用'
                ],
                answer: 2,
                explain: '区别就在登记的位置和能用的范围：登记在 app 上到处能用，登记在某个组件里只有它自己能用。'
            }
        ]
    },
    'p4-2': {
        title: '组件切换',
        topics: {
            A: '组件切换是什么与为什么',
            B: '标签数据与当前状态',
            C: 'component 占位与 :is',
            D: '常见错误与扩展',
            E: 'keep-alive 与状态缓存',
            F: '标签数据化与 v-for'
        },
        questions: [
            /* ---------- A 组件切换是什么与为什么 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '运单详情页里，点「基本信息」显示字段、点「物流轨迹」显示时间轴，同一块位置换内容。这种做法叫？',
                options: [
                    '页面跳转',
                    '组件切换',
                    '样式覆盖',
                    '数据请求'
                ],
                answer: 1,
                explain: '位置不动、按选择换成不同组件，就是组件切换；页面跳转会换整个页面，不是一回事。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '和用 v-if / v-else 写两块内容相比，组件切换最大的好处是？',
                options: [
                    '页面颜色会自动变好看',
                    '模板只写一个位置，增加视图时不用再改模板',
                    '组件切换不需要注册组件',
                    '组件切换可以让浏览器变快'
                ],
                answer: 1,
                explain: 'v-if 写法每多一个视图就要多写一段判断和内容；组件切换只保留一个占位，视图变成数据里的一项。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '「固定位置，换组件」里的「固定位置」指的是？',
                options: [
                    '浏览器窗口的位置固定不动',
                    '页面里那个负责显示内容的占位标签不动，只把里面的组件换掉',
                    '每个组件都必须写在同一行',
                    'CSS 的 position: fixed'
                ],
                answer: 1,
                explain: '固定的是占位（容器），变化的是放进去的组件；位置和布局都不用重写。'
            },
            /* ---------- B 标签数据与当前状态 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '标签配置项 { key: \'info\', label: \'基本信息\', comp: \'waybill-info\' } 里的 comp 存的是什么？',
                options: [
                    '标签按钮的宽度',
                    '这个标签要显示的组件名',
                    '当前选中的标签',
                    '组件的样式类名'
                ],
                answer: 1,
                explain: 'comp 保存注册时的组件名（如 waybill-info），切换时把它交给占位标签去渲染。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '变量 current 在组件切换里的作用是？',
                options: [
                    '保存所有标签的数组',
                    '记住当前选中的是哪个标签',
                    '保存组件的模板字符串',
                    '控制页面标题'
                ],
                answer: 1,
                explain: 'current 是「现在选谁」的唯一依据：按钮高亮和下面显示哪个组件都看它。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '为什么标签数组要用 ref 包起来？',
                options: [
                    '不包 ref 就不能写数组',
                    '包成响应式后，数组变了页面会跟着更新',
                    'ref 能自动给标签排序',
                    'ref 会自动注册组件'
                ],
                answer: 1,
                explain: 'ref 让数据具备响应式能力；往数组里加一项，模板里的按钮和切换结果才会同步变化。'
            },
            /* ---------- C component 占位与 :is ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '<component :is="currentComp"></component> 里的 component 是什么？',
                options: [
                    '一个普通 HTML 标签，和 div 一样',
                    '一个占位标签，本身不是具体组件',
                    '只能放一次的特殊组件',
                    '一个 CSS 类名'
                ],
                answer: 1,
                explain: 'component 是 Vue 提供的占位标签，它自己不代表任何内容，由 :is 决定放哪个组件。'
            },
            {
                id: 'C2', topic: 'C',
                stem: ':is 的值应该是什么？',
                options: [
                    '一段中文说明',
                    '当前要显示的组件名或组件对象',
                    '一个 CSS 选择器',
                    '页面的 URL'
                ],
                answer: 1,
                explain: ':is 接收组件名（已注册）或组件对象，Vue 按它渲染对应的组件。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '要再加一个「费用明细」标签，模板里的占位那一行需要改吗？',
                options: [
                    '需要再复制一段 v-if',
                    '需要把 component 换成 div',
                    '不用改，只要往标签数组里加一项并注册新组件',
                    '必须重写整个页面'
                ],
                answer: 2,
                explain: '这正是组件切换的价值：占位与切换逻辑不变，扩展只发生在标签数据里。'
            },
            /* ---------- D 常见错误与扩展 ---------- */
            {
                id: 'D1', topic: 'D',
                stem: 'tabs 里写 comp: \'waybill-info\'，但组件注册成了 waybill-card，运行后会怎样？',
                options: [
                    '会自动匹配最接近的组件',
                    '占位处找不到对应组件，内容显示不出来',
                    '页面会变成空白浏览器崩溃',
                    'Vue 会自动帮你改名'
                ],
                answer: 1,
                explain: '组件名必须和注册名一致；对不上时占位找不到组件，通常会看到警告且内容为空。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '把 :is 写成固定的 :is="\'waybill-info\'"，问题是什么？',
                options: [
                    '语法错误，页面打不开',
                    '无论选中哪个标签，都只显示基本信息，切换失效',
                    '组件会重复渲染两次',
                    '按钮会全部消失'
                ],
                answer: 1,
                explain: ':is 固定成一个名字，就等于永远只放那个组件，current 再变也不会切换。'
            },
            {
                id: 'D3', topic: 'D',
                stem: 'currentComp 用 computed 来算，主要好处是？',
                options: [
                    'computed 比普通函数运行更快，且不需要返回值',
                    '它依赖 current 和 tabs，依赖变化时自动重新计算',
                    'computed 会自动注册组件',
                    'computed 能替代 app.mount'
                ],
                answer: 1,
                explain: 'computed 会追踪依赖：current 或 tabs 一变，currentComp 自动更新，占位处的组件随之切换。'
            },
            {
                id: 'F1', topic: 'F',
                stem: '把两个手写按钮改成 <button v-for="t in tabs" :key="t.key"> 之后，再加一个标签要做什么？',
                options: [
                    '再手写一个按钮',
                    '往 tabs 数组里加一项',
                    '修改 current 的初始值',
                    '重写整个模板'
                ],
                answer: 1,
                explain: '按钮由数组生成，加标签就是加数据；模板不用再改。'
            },
            /* ---------- E keep-alive 与状态缓存 ---------- */
            {
                id: 'E1', topic: 'E',
                stem: '用 <keep-alive> 包住 <component :is="currentComp"> 后，切换标签时组件会怎样？',
                options: [
                    '每次切走都销毁，切回来重新创建',
                    '切走的组件被缓存，切回来还是原来的实例和状态',
                    '两个组件会同时显示',
                    '组件会被永久删除'
                ],
                answer: 1,
                explain: 'keep-alive 缓存组件实例：切走不销毁，切回来接着用，状态保留。'
            },
            {
                id: 'E2', topic: 'E',
                stem: '运单详情里填了备注，切到物流轨迹再切回，备注没了。最可能的原因是？',
                options: [
                    '备注输入框没写 placeholder',
                    '组件切走时被销毁，remark 状态跟着没了',
                    'current 初始值写错了',
                    'tabs 数组少了一项'
                ],
                answer: 1,
                explain: '不加 keep-alive 时，切走的组件会销毁，组件内部状态一起丢失。'
            },
            {
                id: 'E3', topic: 'E',
                stem: '下面哪种场景最适合用 <keep-alive>？',
                options: [
                    '只显示一次、再也不回来的弹窗',
                    '标签页/步骤页：切走还要切回，且希望保留输入或选择',
                    '纯静态的页面标题',
                    '需要每次进入都重新请求数据的页面'
                ],
                answer: 1,
                explain: 'keep-alive 适合「切走还要回来」且需要保留状态的场景；每次都要重新初始化的页面不适合缓存。'
            }
        ]
    },
    'p4-3': {
        title: '父向子传值',
        topics: {
            A: '父向子传值是什么与为什么',
            B: 'props 的声明',
            C: '父组件用 v-bind 传值',
            D: '子组件模板里取 props',
            E: 'v-for 渲染运单列表与 :key'
        },
        questions: [
            /* ---------- A 父向子传值是什么与为什么 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '运单列表页里，父组件有 3 条运单数据，卡片组件负责显示一张卡。要让三张卡显示不同内容，正确做法是？',
                options: [
                    '让卡片组件自己去后台请求三次数据',
                    '父组件把每条运单数据分别传给卡片组件',
                    '把组件代码复制三份，分别改里面的文字',
                    '把运单数据写成卡片组件里的全局变量'
                ],
                answer: 1,
                explain: '数据放在父组件，父组件把每条运单传下去，同一个卡片组件就能显示不同内容；复制三份代码又回到了组件要解决的重复问题。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '父向子传值解决的核心问题是？',
                options: [
                    '让子组件自己管理全部数据',
                    '让子组件可以随便修改父组件的数据',
                    '把父组件的数据递进子组件，让同一个组件显示不同内容',
                    '让组件之间互相注册'
                ],
                answer: 2,
                explain: '父向子传值就是「父给数据、子负责显示」；子组件不能随便改父的数据，注册也不是传值要解决的问题。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '父组件和子组件在传值里的分工，下面哪种说法对？',
                options: [
                    '父组件负责显示，子组件负责存数据',
                    '父组件是数据来源，子组件接收数据并渲染',
                    '两边各存一份，互不相干',
                    '谁先加载谁存数据'
                ],
                answer: 1,
                explain: '数据从父组件流向子组件：父组件准备数据，子组件通过 props 接收后渲染。'
            },

            /* ---------- B props 的声明 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '子组件要接收一份 waybill 对象，下面哪种声明是正确的？',
                options: [
                    "props: ['waybill']",
                    'data: { waybill: Object }',
                    'methods: { waybill: Object }',
                    'template: { waybill: Object }'
                ],
                answer: 0,
                explain: '接收父组件传下来的值要写在 props 里；data 是组件自己的状态，methods 放函数，template 是模板。'
            },
            {
                id: 'B2', topic: 'B',
                stem: "props: ['waybill'] 里的 waybill 表示什么？",
                options: [
                    '父组件里的全部数据',
                    '组件要接收的数据名字',
                    '这个数据的初始值',
                    '这个数据的类型'
                ],
                answer: 1,
                explain: 'props 数组里一项就是一个数据名字；父组件在标签上用同样的名字（:waybill）把值传进来。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '子组件没有声明 props，父组件却写了 :waybill="waybill"，页面会怎样？',
                options: [
                    'Vue 会自动把数据补进子组件',
                    '子组件把 waybill 当成普通属性挂在根元素上，模板里拿不到这份数据',
                    '父组件会报错，页面打不开',
                    '子组件自动生成一个同名 data'
                ],
                answer: 1,
                explain: '父组件传下来的值，子组件必须用 props 声明接收；没声明就不会成为组件可用的数据，模板里写 waybill.no 也不会显示。'
            },

            /* ---------- C 父组件用 v-bind 传值 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '父组件要把自己的 waybill 数据传给子组件，模板里应该怎么写？',
                options: [
                    '<waybill-card waybill="waybill"></waybill-card>',
                    '<waybill-card :waybill="waybill"></waybill-card>',
                    '<waybill-card props="waybill"></waybill-card>',
                    '<waybill-card v-waybill="waybill"></waybill-card>'
                ],
                answer: 1,
                explain: '冒号是 v-bind 的简写，会把引号里的内容当表达式（变量）传下去；不加冒号传的只是字符串。'
            },
            {
                id: 'C2', topic: 'C',
                stem: '下面哪种写法会把字符串 "waybill" 原样传下去，而不是把数据传下去？',
                options: [
                    ':waybill="waybill"',
                    'v-bind:waybill="waybill"',
                    'waybill="waybill"',
                    ':waybill="waybills[0]"'
                ],
                answer: 2,
                explain: '不加冒号时，属性值就是一段普通字符串；加了 : 或 v-bind: 才会把引号里的变量取出来传下去。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '父组件要把列表里的当前项传给卡片，写法是 <waybill-card :waybill="item">，这里的 item 来自？',
                options: [
                    '卡片组件自己的 setup',
                    '父组件 v-for 当前循环到的这一项',
                    'Vue 内置的固定变量',
                    '子组件 props 的默认值'
                ],
                answer: 1,
                explain: 'v-for 每一轮会把当前项交给循环变量 item，父组件再把这个 item 通过 :waybill 传给子组件。'
            },

            /* ---------- D 子组件模板里取 props ---------- */
            {
                id: 'D1', topic: 'D',
                stem: '子组件声明了 props 里的 waybill，模板里要显示运单号，正确写法是？',
                options: [
                    '{{ no }}',
                    '{{ waybill.no }}',
                    '{{ props.waybill.no }}',
                    '{{ this.waybill.no }}'
                ],
                answer: 1,
                explain: 'props 里的名字在模板里可以直接用；waybill 是对象，再取它的 no。模板里不用写 props. 或 this.。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '子组件模板里能直接用 {{ waybill.receiver }}，说明？',
                options: [
                    'waybill 是子组件 data 里自己造的',
                    'waybill 是通过 props 从父组件接收的',
                    'waybill 是浏览器的全局变量',
                    'Vue 自动从后台取了数据'
                ],
                answer: 1,
                explain: '子组件自己没有造这份数据，模板里能用，是因为父组件通过 props 把它传了下来。'
            },
            {
                id: 'D3', topic: 'D',
                stem: '子组件模板里写 {{ waybill.receiver }}，但页面上什么都不显示，最可能的原因是？',
                options: [
                    '插值表达式不能取对象属性',
                    '父组件没传 waybill，或子组件没在 props 里声明 waybill',
                    '模板里必须用 v-text',
                    'receiver 这个词不能用'
                ],
                answer: 1,
                explain: '模板取值本身没问题；真正要查的是数据有没有传进来、props 有没有声明接收。'
            },

            /* ---------- E v-for 渲染运单列表与 :key ---------- */
            {
                id: 'E1', topic: 'E',
                stem: '父组件用 v-for 渲染运单列表，下面哪种写法能让每张卡拿到自己的运单？',
                options: [
                    '<waybill-card v-for="item in waybills" :waybill="item"></waybill-card>',
                    '<waybill-card v-for="item in waybills" waybill="item"></waybill-card>',
                    '<waybill-card v-for="waybills" :waybill="waybills"></waybill-card>',
                    '<waybill-card :waybill="waybills"></waybill-card>'
                ],
                answer: 0,
                explain: '先用 v-for 拿到循环项 item，再用 :waybill="item" 交给子组件；不加冒号就传成了字符串 "item"。'
            },
            {
                id: 'E2', topic: 'E',
                stem: 'v-for 列表里 :key 的作用是？',
                options: [
                    '给每张卡设置宽度',
                    '帮 Vue 认出每一项是谁，列表增删时准确更新对应的节点',
                    '决定列表的排序',
                    '把数据传给子组件'
                ],
                answer: 1,
                explain: 'key 是每一项的身份标识，列表增删时 Vue 靠它复用和更新正确的节点；传值靠 :waybill，排序看数组顺序。'
            },
            {
                id: 'E3', topic: 'E',
                stem: '列表渲染出来三张卡，但三张卡显示的内容完全一样，最可能的原因是？',
                options: [
                    '忘记写 :key',
                    '传给子组件的不是循环项 item，而是整个数组或同一个固定值',
                    '子组件没有写 template',
                    'v-for 不能用于组件标签'
                ],
                answer: 1,
                explain: '每张卡都要拿到属于自己的那一条数据；如果 :waybill 传的是同一个值，三张卡自然长得一样。'
            }
        ]
    },
    'p4-4': {
        title: '子向父通信',
        topics: {
            A: '子向父通信是什么与为什么',
            B: 'emits 声明事件名',
            C: '子组件用 context.emit 发事件',
            D: '父组件监听事件',
            E: '带参上报与父组件定位',
            F: '常见错误与数据所有权'
        },
        questions: [
            /* ---------- A 子向父通信是什么与为什么 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '父组件里有一个签收计数 signedCount，卡片子组件点签收后想让它加一。为什么子组件不能直接写 signedCount.value = signedCount.value + 1？',
                options: [
                    '子组件函数里根本拿不到父组件作用域的 signedCount，访问不到',
                    '子组件里不能写 .value',
                    'Vue 不允许子组件里有函数',
                    '计数只能在模板里改'
                ],
                answer: 0,
                explain: 'signedCount 定义在父组件的 setup 里，子组件函数看不到它；正确做法是子组件发事件，父组件收到后自己加一。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '子组件向父组件通信的正确流程是？',
                options: [
                    '子组件直接修改父组件的数据',
                    '子组件用 emit 发出事件，父组件监听后自己改数据',
                    '父组件复制一份数据给子组件，让子组件改副本',
                    '子组件把数据写进 localStorage，父组件再读出来'
                ],
                answer: 1,
                explain: '子组件只上报「发生了什么」，数据在父组件手里，由父组件自己修改，这就是数据所有权。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '关于「子组件只发意图、父组件自己改数据」，下面哪种说法对？',
                options: [
                    '因为子组件里不能有按钮',
                    '因为数据定义在父组件，谁持有谁负责改，子组件改不到也不该硬改',
                    '因为 emit 不能带参数',
                    '因为父组件必须监听所有事件'
                ],
                answer: 1,
                explain: '数据在哪个组件定义，修改权就在哪个组件；子组件只负责上报，父组件负责改自己的数据。'
            },

            /* ---------- B emits 声明事件名 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '卡片组件被点击时会发出一个叫 sign 的事件，下面哪种声明是正确的？',
                options: [
                    "emits: ['sign']",
                    "props: ['sign']",
                    "methods: { sign: 函数 }",
                    "events: ['sign']"
                ],
                answer: 0,
                explain: "emits 数组用来声明组件会发出的事件名；props 是接收父组件传下来的值。"
            },
            {
                id: 'B2', topic: 'B',
                stem: "emits: ['sign'] 这句话的作用是？",
                options: [
                    '让父组件把 sign 这个数据传进来',
                    '声明这个组件会发出一个叫 sign 的事件，外面才知道该监听什么',
                    '定义 sign 这个函数',
                    '把 sign 事件绑定到按钮上'
                ],
                answer: 1,
                explain: "emits 只负责「登记事件名」；真正发出事件要靠 context.emit('sign')，父组件用 @sign 监听。"
            },
            {
                id: 'B3', topic: 'B',
                stem: "子组件声明了 emits: ['sign']，但 context.emit 里写成 'signUp'，父组件写 @sign=\"onSign\"，结果会怎样？",
                options: [
                    '父组件能收到，因为名字差不多',
                    '父组件收不到：真正发出去的名字是 signUp，和监听的名字 sign 对不上',
                    'Vue 会自动把两个名字改成一样',
                    '页面直接报错打不开'
                ],
                answer: 1,
                explain: '事件名必须完全一致：emits 声明名、emit 实际发出的名字、父组件 @ 后面的名字，三处要统一。'
            },

            /* ---------- C 子组件用 context.emit 发事件 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: "在 setup 里要发 sign 事件，emit 从哪里拿？",
                options: [
                    "setup 的第二个参数 context 上，写 context.emit('sign')",
                    '从 window.emit 拿',
                    '从 props.emit 拿',
                    '不定义，直接写 emit(\'sign\')'
                ],
                answer: 0,
                explain: "setup(props, context)，context 是上下文对象，emit 就装在它身上。"
            },
            {
                id: 'C2', topic: 'C',
                stem: '子组件点击按钮时要发出 sign 事件，下面写法正确的是？',
                options: [
                    "context.emit('sign')",
                    "props.emit('sign')",
                    'this.sign()',
                    "context.on('sign')"
                ],
                answer: 0,
                explain: "emit 在 context 上；props 只放父组件传下来的数据，没有 emit 方法。"
            },
            {
                id: 'C3', topic: 'C',
                stem: '子组件写成 setup(props, context)，函数体里只用到 context.emit，没用到 props。关于参数说法正确的是？',
                options: [
                    '第一个参数位置固定是 props，要用 context 就得把它写在后一位',
                    '可以直接写成 setup(context)',
                    '用不到的参数必须删掉，否则报错',
                    'setup 不能带参数'
                ],
                answer: 0,
                explain: 'setup 的签名固定是 (props, context)；只写一个参数时拿到的是 props，context.emit 会失效。用不到 props 也要占住第一位。'
            },

            /* ---------- D 父组件监听事件 ---------- */
            {
                id: 'D1', topic: 'D',
                stem: '父组件要监听子组件发出的 sign 事件，模板里正确写法是？',
                options: [
                    '<waybill-card @sign="onSign"></waybill-card>',
                    '<waybill-card sign="onSign"></waybill-card>',
                    '<waybill-card :sign="onSign"></waybill-card>',
                    '<waybill-card v-on="sign"></waybill-card>'
                ],
                answer: 0,
                explain: '@事件名="处理函数" 是 v-on 的简写，用来监听事件；: 是 v-bind，用来传值，不是监听。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '@sign="onSign" 里的 onSign 是什么？',
                options: [
                    '事件名',
                    '父组件里的处理函数名',
                    '子组件的函数名',
                    '一段普通字符串'
                ],
                answer: 1,
                explain: '@ 后面是事件名 sign；引号里是父组件的处理函数，事件发生时调用它。'
            },
            {
                id: 'D3', topic: 'D',
                stem: '子组件点击时调用的函数叫 onSignClick，父组件处理函数叫 onSign，两个名字不同行不行？',
                options: [
                    '不行，必须完全一样',
                    '行：它们是两个不同的函数，@sign="onSign" 对上父组件自己的函数就行',
                    '不行，Vue 靠同名把两个函数关联起来',
                    '行，但两个函数都必须写成全局函数'
                ],
                answer: 1,
                explain: '只有事件名必须一致（emits、emit、@ 后面）；函数名各自独立，父组件引号里的名字对上自己的函数即可。'
            },

            /* ---------- E 带参上报与父组件定位 ---------- */
            {
                id: 'E1', topic: 'E',
                stem: "页面上有两张卡，子组件只写 context.emit('sign')，父组件收到后能做什么？",
                options: [
                    '能准确把被点的那一张改成已签收',
                    '只知道「有人签收了」，不知道是哪一单，没法定位',
                    '会把两张都改成已签收',
                    '会直接报错'
                ],
                answer: 1,
                explain: '事件没带数据，父组件拿不到运单号；这就是第 2 个技能点要解决的问题。'
            },
            {
                id: 'E2', topic: 'E',
                stem: '子组件要把运单号一起报给父组件，正确写法是？',
                options: [
                    "context.emit('sign', props.waybill.no)",
                    "context.emit('sign')，再让子组件自己改 props",
                    "context.emit(props.waybill.no, 'sign')",
                    "context.emit('sign', 'waybill')"
                ],
                answer: 0,
                explain: 'emit 第一个参数是事件名，第二个参数是要传给父组件的数据；顺序反了父组件就收不到正确的运单号。'
            },
            {
                id: 'E3', topic: 'E',
                stem: '父组件收到运单号后，要把对应那一单改成已签收，最合适的写法是？',
                options: [
                    '把 waybills 里所有运单都改成已签收',
                    '用 for 循环逐条比较 waybills.value[i].no === no，找到那一条再改',
                    '直接改 waybills.value[0]',
                    '在父组件里改子组件的 props'
                ],
                answer: 1,
                explain: '只有运单号对上的那一条才是目标；全改会误伤别的单，改 props 也不是父组件正确的做法。'
            },
            {
                id: 'E4', topic: 'E',
                stem: '点第 1 张卡后，第 2 张也变成了已签收，最可能的原因是？',
                options: [
                    '按钮的点击事件绑错了',
                    '改状态时没有按运单号定位，把整个列表都改了',
                    '忘了写 emits 声明',
                    '忘了写 @sign 监听'
                ],
                answer: 1,
                explain: '现象是「改多了」，说明定位没做对：遍历时对每一项都赋值，或者根本没比较运单号。'
            },

            /* ---------- F 常见错误与数据所有权 ---------- */
            {
                id: 'F1', topic: 'F',
                stem: "子组件里直接写 props.waybill.status = '已签收'，会怎样？",
                options: [
                    '很正常，父组件的运单也会跟着变',
                    '改的是父组件传下来的数据，违反单向数据流，Vue 会警告',
                    '页面会直接报错打不开',
                    '只会改子组件里的副本，父组件完全不受影响'
                ],
                answer: 1,
                explain: 'props 属于父组件，子组件不该修改；正确做法是 emit 事件，让父组件自己改。'
            },
            {
                id: 'F2', topic: 'F',
                stem: '已签收的卡片还显示「签收」按钮，会导致什么问题？',
                options: [
                    '没问题，可以多点几次',
                    '重复点击会把签收总数重复累加、记录重复，应该给按钮加 v-if 隐藏',
                    '会让页面直接崩溃',
                    '按钮会自动变成灰色不可点'
                ],
                answer: 1,
                explain: '已签收的卡不该再签收；按钮加 v-if="waybill.status !== \'已签收\'"，签收后就不再显示。'
            },
            {
                id: 'F3', topic: 'F',
                stem: '点签收后页面一点反应都没有，下面排查顺序哪个最合理？',
                options: [
                    '先怀疑浏览器坏了',
                    '依次查：emits 有没有声明 → emit 的事件名对不对 → 父组件 @ 的名字对不对 → 处理函数有没有 return 出去',
                    '先把代码全删掉重写',
                    '先改 CSS 看是不是被挡住了'
                ],
                answer: 1,
                explain: '事件链四环：声明、发出、监听、处理函数可用；按这个顺序查，能最快定位断在哪一环。'
            }
        ]
    },
    'p4-5': {
        title: '双向通信',
        topics: {
            A: '组件 v-model 的本质',
            B: '子组件里怎么接和回传',
            C: '父组件 v-model 绑定与双向同步',
            D: '列表里各自绑定与常见错误'
        },
        questions: [
            /* ---------- A 组件 v-model 的本质 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '父组件在备注组件上写 <waybill-remark v-model="remark"></waybill-remark>，它相当于下面哪两件事？',
                options: [
                    '把 remark 传给子组件的 modelValue 属性，并监听子组件的 update:modelValue 事件来更新 remark',
                    '把 remark 直接复制一份给子组件，子组件可以随便改',
                    '只把 remark 传进去，子组件不需要把新值报回来',
                    '让子组件和父组件共用同一个变量，不需要事件'
                ],
                answer: 0,
                explain: 'v-model 在组件上是语法糖：:model-value="remark" 负责往下传值，@update:model-value 负责接住子组件报回来的新值并写回 remark。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '组件上的 v-model 默认约定了哪两个名字？',
                options: [
                    '属性 value、事件 change',
                    '属性 modelValue、事件 update:modelValue',
                    '属性 text、事件 input',
                    '属性 data、事件 update'
                ],
                answer: 1,
                explain: 'Vue 3 组件 v-model 的默认约定是 props 叫 modelValue、事件叫 update:modelValue；不按这两个名字写，v-model 就对不上。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '下面哪句话最能说明“双向同步”？',
                options: [
                    '父组件把值传给子组件显示（父→子）就够了',
                    '子组件把新值报给父组件（子→父）就够了',
                    '父传子的值 + 子报父的新值，两条线都接上：父变子也变、子变父也变',
                    '父组件和子组件各自维护一份数据，互不相干'
                ],
                answer: 2,
                explain: '只接通一头都只是单向通信；两条线都接上，父组件改值时子组件跟着变、子组件改值时父组件也更新，才叫双向同步。'
            },

            /* ---------- B 子组件里怎么接和回传 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '备注子组件要配合父组件的 v-model 使用，下面声明正确的是？',
                options: [
                    "props: ['text'], emits: ['change']",
                    "props: ['modelValue'], emits: ['update:modelValue']",
                    "props: ['value'], emits: ['input']",
                    "props: ['remark'], emits: ['update:remark']"
                ],
                answer: 1,
                explain: '组件 v-model 默认约定：props 声明 modelValue 接住父组件的值，emits 声明 update:modelValue 用来把新值报回去。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '子组件输入框里写 <input :value="modelValue" @input="onInput">，onInput 里正确写法是？',
                options: [
                    'props.modelValue = event.target.value;',
                    "context.emit('update:modelValue', event.target.value);",
                    "context.emit('modelValue', event.target.value);",
                    'modelValue = event.target.value;'
                ],
                answer: 1,
                explain: '子组件不能直接改 props；输入时要用 context.emit 把新值通过 update:modelValue 事件报给父组件，父组件收到后自己更新 remark。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '为什么子组件输入框要写 :value="modelValue"，只写 @input 不行吗？',
                options: [
                    '不行也必须写，因为 :value 用来把父组件传下来的值显示进输入框；父组件改值时输入框才会跟着刷新',
                    '只写 @input 就够了，输入框本来就能显示文字',
                    '写不写都一样，Vue 会自动同步',
                    ':value 是用来发事件的，不是用来显示值的'
                ],
                answer: 0,
                explain: '只写 @input 能把新值报上去，但父组件后来改了值，输入框不会跟着刷新；:value="modelValue" 把父组件的值持续显示在输入框里，才是父→子这条线。'
            },

            /* ---------- C 父组件 v-model 绑定与双向同步 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '父组件要把某个组件的备注做成双向绑定，模板里最简洁的正确写法是？',
                options: [
                    '<waybill-remark v-model="remark"></waybill-remark>',
                    '<waybill-remark v-model:remark></waybill-remark>',
                    '<waybill-remark @model-value="remark"></waybill-remark>',
                    '<waybill-remark :update:model-value="remark"></waybill-remark>'
                ],
                answer: 0,
                explain: 'v-model="remark" 就是 :model-value="remark" + @update:model-value="remark = $event" 的简写。'
            },
            {
                id: 'C2', topic: 'C',
                stem: '父组件不用 v-model 简写，手动写完整绑定，下面哪个是对的？',
                options: [
                    '<waybill-remark :model-value="remark" @update:model-value="onRemarkChange"></waybill-remark>',
                    '<waybill-remark :model-value="remark" @update:remark="onRemarkChange"></waybill-remark>',
                    '<waybill-remark model-value="remark" update:model-value="onRemarkChange"></waybill-remark>',
                    '<waybill-remark v-model="modelValue"></waybill-remark>'
                ],
                answer: 0,
                explain: '完整写法是 :model-value 把值传下去，@update:model-value 监听子组件报回来的事件；属性前要有冒号，事件前要有 @。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '在输入框里打字时面单预览能同步，但点父组件的「常用备注」按钮后，面单预览变了、输入框没变。最可能是缺了什么？',
                options: [
                    '子组件忘了写 emits: [\'update:modelValue\']',
                    '子组件输入框没绑 :value="modelValue"，父组件改值时输入框无法跟着刷新',
                    '父组件模板忘了写 @update:model-value 监听',
                    '快捷按钮的 @click 没写'
                ],
                answer: 1,
                explain: '打字能同步说明子→父那条线通了；父组件改值后面单变了，但输入框没变，说明子组件的输入框没有把 modelValue 显示出来，缺 :value="modelValue"。'
            },

            /* ---------- D 列表里各自绑定与常见错误 ---------- */
            {
                id: 'D1', topic: 'D',
                stem: '两张运单各有一条备注，下面哪种绑定方式能让它们互不影响？',
                options: [
                    '两张卡共用父组件的同一个 remark，用同一个变量',
                    '在 v-for 的每张卡里写 <waybill-remark v-model="item.remark"></waybill-remark>，各自绑自己那一条',
                    '只在第一张卡里绑 v-model，第二张卡显示第一张的备注',
                    '把两张卡的备注都交给子组件内部自己存'
                ],
                answer: 1,
                explain: '每张卡绑定到当前运单自己的 item.remark，改第一张只改第一张的数据，第二张不受影响；共用同一变量才会串值。'
            },
            {
                id: 'D2', topic: 'D',
                stem: '两张运单里，第一张原本就有备注「放快递柜」，但页面加载后第一个输入框是空的。最可能的原因是？',
                options: [
                    'v-model 简写不能用在列表里',
                    '子组件输入框没写 :value="modelValue"，原来的 remark 显示不进输入框',
                    '父组件忘了给第一张运单写 remark',
                    '计算属性 filledCount 写错了'
                ],
                answer: 1,
                explain: '数据里有 remark，但输入框只往外报值、没有把 modelValue 显示进来，所以初始是空的；补上 :value="modelValue" 就会显示「放快递柜」。'
            },
            {
                id: 'D3', topic: 'D',
                stem: '子组件里直接写 props.modelValue = event.target.value，会怎样？',
                options: [
                    '很正常，父组件的 remark 也会跟着变',
                    '改的是父组件传下来的数据，违反单向数据流，Vue 会警告，而且父组件数据不会按规范更新',
                    '页面会直接报错打不开',
                    '只会改子组件里的副本，父子完全同步'
                ],
                answer: 1,
                explain: 'props 只读，属于父组件；子组件应该用 emit 把新值报给父组件（update:modelValue），让父组件自己改 remark。'
            }
        ]
    },
    'p4-6': {
        title: '组件插槽',
        topics: {
            A: '插槽是什么与默认插槽',
            B: '具名插槽',
            C: '作用域插槽'
        },
        questions: [
            /* ---------- A 插槽是什么与默认插槽 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '同一个弹窗外壳组件，要装进不同的内容（确认删除的提示按钮、账号登录的表单），最合适的写法是？',
                options: [
                    '给弹窗组件加很多 props，把提示文字、输入框、按钮都当数据传进去',
                    '在弹窗组件的内容区放 <slot> 留出空位，父组件把内容写在组件标签中间送进空位',
                    '把弹窗外壳的 HTML 样式在每个页面里复制一遍',
                    '弹窗组件里写死一种内容，其他地方不能改'
                ],
                answer: 1,
                explain: '插槽解决的是「外壳固定、内容变化」的问题：子组件负责弹窗外壳并留出 <slot> 空位，父组件把具体内容写在组件标签中间填进去。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '弹窗组件模板里写 <slot>暂无内容</slot>，父组件没有往这个组件里写任何内容，页面会显示什么？',
                options: [
                    '什么都不显示',
                    '显示「暂无内容」——slot 标签中间的文字是默认内容',
                    '显示「<slot>」这几个字符',
                    '页面报错'
                ],
                answer: 1,
                explain: 'slot 标签中间可以写默认内容：父组件没有提供内容时显示它；父组件提供了内容，默认内容会被替换掉。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '父组件要给弹窗外壳的默认插槽传内容，下面哪种写法正确？',
                options: [
                    '<base-modal :content="提示文字"></base-modal>',
                    '<base-modal>确定要删除这条记录吗？</base-modal>',
                    '<base-modal slot="默认插槽"></base-modal>',
                    '在弹窗组件的 setup 里写 props.slot'
                ],
                answer: 1,
                explain: '默认插槽的内容直接写在开始标签和结束标签之间；写在标签中间的内容会被渲染到子组件的 <slot> 位置。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '父组件在组件标签中间写的内容，会被渲染到子组件的哪个位置？',
                options: [
                    '子组件模板里 <slot> 所在的位置',
                    '子组件模板最顶部，标题栏上面',
                    '子组件标签外面、父组件的末尾',
                    '子组件 script 里 setup 的 return 之后'
                ],
                answer: 0,
                explain: '默认插槽：父组件写在组件标签中间的内容，会被分发到子组件模板里 <slot> 所在的空位。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '快递弹窗外壳的标题栏写死了「提示」、中间只有一个 <slot>；父组件把提示段落和底部两个按钮都写在 <base-modal> 标签中间。下面说法正确的是？',
                options: [
                    '提示段落进 <slot>，两个按钮因为显示在底部，会进单独的底部空位',
                    '提示段落和两个按钮都是标签中间的内容，一起进同一个 <slot>',
                    '按钮不会显示，因为外壳底部没有留空位',
                    '必须给按钮加 slot="footer" 才会显示'
                ],
                answer: 1,
                explain: '默认插槽只有一处内容空位：写在组件标签中间的提示段落和按钮都是内容的一部分，会一起被分发进同一个 <slot>；外壳并不单独认识按钮区。'
            },

            /* ---------- B 具名插槽 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '弹窗组件模板里写 <slot name="header">提示</slot>，父组件要把内容送到标题栏位置，应该写？',
                options: [
                    '<template #header>...</template>',
                    '<template name="header">...</template>',
                    '<template slot-header>...</template>',
                    '<template v-for="header">...</template>'
                ],
                answer: 0,
                explain: '父组件用 <template #header>（# 是 v-slot: 的简写）把内容送到子组件 name="header" 的具名插槽里。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '弹窗组件里只有两个插槽：<slot name="header"> 和 <slot name="footer">，没有默认插槽。父组件把一段文字直接写在 <base-modal> 标签中间，没有用 template 包起来，会出现什么情况？',
                options: [
                    '内容会自动出现在 header 插槽里',
                    '内容会替换 footer 插槽里的默认文字',
                    '没有默认插槽可接收，这段文字不会显示在任何位置',
                    '页面会报语法错误打不开'
                ],
                answer: 2,
                explain: '具名插槽要配 <template #名字> 才会送到对应位置；直接写在组件标签中间的内容只会去默认插槽，外壳里没有默认插槽就不会显示。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '一个弹窗的标题栏要放自定义标题，中间放提示文字，底部放操作按钮。弹窗组件里合理的插槽安排是？',
                options: [
                    '只在中间放一个默认插槽，标题和底部都写死',
                    '标题栏放 <slot name="header">，中间放默认插槽，底部放 <slot name="footer">',
                    '三个位置都叫 <slot name="item">',
                    '标题和底部用 props，中间用插槽'
                ],
                answer: 1,
                explain: '具名插槽就是给不同位置起名字：标题栏 name="header"、底部 name="footer"，中间没起名字的默认插槽放正文内容；父组件用 #header / #footer 分别送到对应位置。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '父组件要往 name="header" 的具名插槽里送内容，下面写法和 <template #header> 等价的是？',
                options: [
                    '<template v-slot:header>',
                    '<template v-slot="header">',
                    '<template slot-header>',
                    '<template #slot="header">'
                ],
                answer: 0,
                explain: '#header 是 v-slot:header 的简写，两种写法等价，都对应子组件 name="header" 的插槽。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '弹窗外壳的标题栏、中间内容区、底部按钮区都要父组件填，内容各不相同。如果把三处合并成一个 <slot>，最直接的问题是？',
                options: [
                    '合并后页面会直接报错打不开',
                    '父组件没法分清哪段内容放标题、哪段放正文、哪段放按钮，外壳的固定布局也保不住',
                    '合并后父组件不能在标签中间写标签',
                    'Vue 不允许在组件模板里写 <slot>'
                ],
                answer: 1,
                explain: '一个 <slot> 只能占一处位置：合并后所有内容都堆在同一处，分不清哪个是标题、哪个是按钮；多空位要起名字区分——这就是具名插槽。'
            },

            /* ---------- C 作用域插槽 ---------- */
            {
                id: 'C1', topic: 'C',
                stem: '两条学习任务的数据在子组件里，父组件想让每行操作区按任务的 status 显示不同内容。子组件插槽应该怎么写？',
                options: [
                    '<slot name="actions"></slot>',
                    '<slot name="actions" :item="item">未配置操作</slot>',
                    '<slot name="item" v-if="item.status"></slot>',
                    '<slot name="actions">{{ item.status }}</slot>'
                ],
                answer: 1,
                explain: '数据在子组件里时，子组件把当前行数据用插槽属性传出去：<slot name="actions" :item="item">；父组件通过这个属性拿到 item，才能按 item.status 决定怎么显示。'
            },
            {
                id: 'C2', topic: 'C',
                stem: '子组件写 <slot name="actions" :item="item">，父组件要使用这个插槽并拿到 item，正确写法是？',
                options: [
                    '<template #actions="item">...</template>，然后在里面用 item',
                    '<template #actions="{ item }">...</template>，然后在里面用 item',
                    '<template #item="{ actions }">...</template>',
                    '<template v-slot:actions :item>...</template>'
                ],
                answer: 1,
                explain: '父组件用 #actions="{ item }" 解构插槽属性（也可以写成 #actions="slotProps" 再用 slotProps.item）；:item="item" 传出的名字是 item，父组件要用同名接住。'
            },
            {
                id: 'C3', topic: 'C',
                stem: '两条学习任务：第一条状态「进行中」，第二条状态「已完成」。父组件用 <template #actions="{ item }"> 按 item.status 显示：进行中显示「继续学习」按钮，已完成显示「已完成」标签。渲染结果应该是？',
                options: [
                    '两条都显示「继续学习」按钮',
                    '第一条显示「已完成」标签，第二条显示「继续学习」按钮',
                    '第一条显示「继续学习」按钮，第二条显示「已完成」标签',
                    '两条都不显示，因为父组件拿不到 status'
                ],
                answer: 2,
                explain: '父组件通过插槽接住每一行的 item，用 v-if / v-else 按 item.status 判断：进行中显示按钮，已完成显示标签，所以两行显示不同内容。'
            },
            {
                id: 'C4', topic: 'C',
                stem: '运单列表子组件里已经用 v-for 渲染了两条运单，每行右侧操作区显示什么，父组件要根据运单状态决定。为什么这里要用作用域插槽，而不是普通具名插槽？',
                options: [
                    '普通具名插槽也拿不到子组件里的运单数据 item，父组件没法按 item.status 判断',
                    '普通具名插槽不能用 name 起名字',
                    '只有作用域插槽才能在按钮上写 @click 事件',
                    '因为运单列表需要用 v-for 渲染'
                ],
                answer: 0,
                explain: '数据在子组件里，普通插槽父组件拿不到 item；作用域插槽通过 :item="item" 把当前行数据传出来，父组件才能按 item.status 决定显示按钮还是标签。'
            },
            {
                id: 'C5', topic: 'C',
                stem: '子组件模板写 <slot name="actions" :item="item">未配置操作</slot>，父组件使用组件时只写了 <waybill-list></waybill-list>，没有用 #actions 填任何内容。每行操作区会显示什么？',
                options: [
                    '显示「未配置操作」——没有使用方提供内容时，显示 slot 标签中间的默认内容',
                    '什么都不显示',
                    '页面报错，因为作用域插槽必须填内容',
                    '直接显示 item 的数据'
                ],
                answer: 0,
                explain: '作用域插槽同样支持默认内容：父组件没填时显示 slot 标签中间的文字「未配置操作」；填了内容就用父组件提供的。'
            }
        ]
    },

    /* ==================== 项目一 Vue 初体验（「淘学集市」首页） ==================== */
    'p1-1': {
        title: '插值表达式',
        topics: {
            A: '插值表达式基本写法',
            B: '表达式与常见错误'
        },
        questions: [
            /* ---------- A 插值表达式基本写法 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '首页在售看板的数据 onSale 已经在 setup 末尾 return 出去，模板里要在页面上显示它的值，正确写法是？',
                options: [
                    '{{ onSale }}',
                    '{ onSale }',
                    '[[ onSale ]]',
                    '<onSale></onSale>'
                ],
                answer: 0,
                explain: '显示数据要用双大括号插值表达式 {{ }}；单大括号、双中括号、尖括号都不是 Vue 的插值写法。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '模板里写 {{ onSale }} 就能取到在售数量，这个 onSale 是从哪里来的？',
                options: [
                    '浏览器自带的全局变量',
                    'CSS 样式表里声明的',
                    'setup 里定义，并且 return 出来的数据',
                    'template 标签里写死的数字'
                ],
                answer: 2,
                explain: 'Vue 3 的 setup 里用 ref 定义数据，必须 return 出去，模板里的 {{ }} 才能按名字取到它。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'setup 里定义了 const categories = ref(["数码", "图书"])，但忘了在 return 里写上 categories，模板写 {{ categories.length }} 会怎样？',
                options: [
                    '正常显示 2',
                    '页面显示空白，控制台提示 categories 未定义',
                    '原样显示 categories.length 这几个字',
                    '自动从 ref 里取出数组，不受影响'
                ],
                answer: 1,
                explain: 'setup 里定义的数据必须 return 才能给模板使用；漏了 return，模板就找不到 categories，一般显示空白并在控制台提示未定义。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '在售看板要显示分类一共有几个，categories 是数组，插值表达式里怎么写？',
                options: [
                    '{{ categories.length }}',
                    '{{ categories.count }}',
                    '{{ count(categories) }}',
                    '{{ categories -> length }}'
                ],
                answer: 0,
                explain: '数组的个数用 length 属性；插值里可以直接写取值表达式，不需要额外调用 count 之类的函数，-> 也不是 JS 语法。'
            },
            {
                id: 'A5', topic: 'A',
                stem: 'onSale 的值是 12，模板里写 在售商品：{{ onSale }} 件，页面实际显示什么？',
                options: [
                    '在售商品：{{ onSale }} 件（原样显示）',
                    '在售商品：0 件',
                    '在售商品： 件（中间空白）',
                    '在售商品：12 件'
                ],
                answer: 3,
                explain: '双大括号里的内容会被替换成数据真正的值，两边的普通文字原样保留，所以显示成「在售商品：12 件」。'
            },

            /* ---------- B 表达式与常见错误 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '双大括号里只能写 JS 表达式，下面哪种写法是不能放进 {{ }} 里的？',
                options: [
                    '{{ onSale + 1 }}',
                    '{{ "共" + categories.length + " 类" }}',
                    '{{ onSale > 0 ? "有货" : "无货" }}',
                    '{{ if (onSale > 0) { "有货" } }}'
                ],
                answer: 3,
                explain: '插值里只能写有返回值的表达式（运算、拼接、三元等）；if、for 这些都是语句，不能写进 {{ }}，要判断条件可以用三元表达式。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '在售数量满 10 件时显示「热卖」，否则显示「正常」，插值表达式里正确的写法是？',
                options: [
                    '{{ if (onSale >= 10) { "热卖" } else { "正常" } }}',
                    '{{ onSale >= 10 ? "热卖" : "正常" }}',
                    '{{ onSale = 10 ? "热卖" : "正常" }}',
                    '{{ "onSale >= 10 ? 热卖 : 正常" }}'
                ],
                answer: 1,
                explain: '条件显示用三元表达式：条件 ? 条件成立时的值 : 不成立时的值。if 是语句不能写进插值；写成赋值 = 会改坏数据；整段加引号只会显示成普通文字。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '模板里写 {{ onSaleAmount }}，但 setup 里定义的变量名叫 onSale，页面上会出现什么？',
                options: [
                    '该处显示空白，控制台提示 onSaleAmount 未定义',
                    'Vue 会自动猜出是 onSale 并显示',
                    '原样显示 onSaleAmount 这几个字',
                    '自动显示成 0'
                ],
                answer: 0,
                explain: '模板里的变量名必须和 setup return 的名字完全一致；写错了就拿不到值，通常显示空白并在控制台提示未定义。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '首页轮播图想这样绑定图片地址：<img src="{{ banner }}">，这样写的问题是？',
                options: [
                    '没有问题，能正常显示图片',
                    'banner 这个名字不能用，要换成 img',
                    'HTML 属性里不能直接写 {{ }}，Vue 不会解析它，属性绑定要用 v-bind:src 或 :src',
                    '图片地址必须写在 CSS 里'
                ],
                answer: 2,
                explain: '双大括号只能放在标签中间输出文本；写在 src 这类 HTML 属性里不会生效，想让属性值跟着数据变要用 v-bind（简写是冒号）。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '有同学在模板里写 {{ onSale = 20 }}，想借此显示 20。下面说法正确的是？',
                options: [
                    '这是推荐写法，还会顺手把 onSale 改成 20',
                    '插值表达式只负责显示值，不应该在里面写赋值去改数据；要修改数据应放到事件处理函数里',
                    '这样写页面会显示字符串 "onSale = 20"',
                    '这样写 onSale 会变成字符串 "20"'
                ],
                answer: 1,
                explain: '插值表达式是用来「显示值」的，正常只写有返回值的表达式；赋值（=）会悄悄改掉数据、引起意料之外的问题，规范做法是把修改数据写在 @click 这类事件处理函数里。'
            }
        ]
    },
    'p1-2': {
        title: 'v-bind 属性绑定',
        topics: {
            A: 'v-bind 属性绑定基本写法',
            B: 'class 与 style 动态绑定'
        },
        questions: [
            /* ---------- A v-bind 属性绑定基本写法 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '首页轮播图的图片地址存在 setup 的 banner 里，要让 img 的 src 跟着 banner 变化，正确写法是？',
                options: [
                    '<img v-bind:src="banner">',
                    '<img src="{{ banner }}">',
                    '<img src="banner">',
                    '<img :="banner">'
                ],
                answer: 0,
                explain: '属性绑定用 v-bind:src="banner"：把引号里的 banner 当表达式取值；src="{{ banner }}" 不会解析，src="banner" 只是写死字符串，:="banner" 语法不对。'
            },
            {
                id: 'A2', topic: 'A',
                stem: 'v-bind:src="banner" 的简写形式是？',
                options: [
                    '@src="banner"',
                    '#src="banner"',
                    ':src="banner"',
                    'v-src="banner"'
                ],
                answer: 2,
                explain: '冒号是 v-bind 的简写，:src 和 v-bind:src 等价；@ 是 v-on 事件绑定，不是绑定属性。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '商品缩略图写成 <img src="imgUrl">（没写 v-bind 也没加冒号），页面会怎样？',
                options: [
                    '正常显示 imgUrl 变量里的图片',
                    '会把字符串 "imgUrl" 当成图片地址去加载，图片显示不出来',
                    '页面直接报语法错误打不开',
                    'Vue 会自动给它补上 v-bind'
                ],
                answer: 1,
                explain: '不加冒号时，src 的值就是一段普通字符串，所以浏览器会去找名叫 imgUrl 的图片；想用变量里的地址必须写 :src="imgUrl" 或 v-bind:src="imgUrl"。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '下面哪种写法能把商品缩略图地址 imgUrl 绑定到 img 的 src 上？',
                options: [
                    '<img src=":imgUrl">',
                    '<img v-bind:src=":imgUrl">',
                    '<img v-bind="imgUrl">',
                    '<img :src="imgUrl">'
                ],
                answer: 3,
                explain: 'v-bind:src 和 :src 都可以，冒号后面的引号里写的是表达式（变量名），不能再给变量名加冒号；v-bind="对象" 是批量绑定属性的写法，传一个字符串地址不对。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '轮播图模板里写 :src="banner"，这个 banner 可以在哪里定义？',
                options: [
                    '只能在 HTML 里写死',
                    '在 setup 里用 ref 定义并 return，模板就能拿到它的值',
                    '必须定义在 CSS 里',
                    '必须放到图片的 alt 属性里'
                ],
                answer: 1,
                explain: '模板里的数据都来自 setup 并 return 出来的内容；banner 用 ref 定义并 return 后，:src 就能按名字取到它的值。'
            },

            /* ---------- B class 与 style 动态绑定 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '轮播图指示点要根据当前轮播下标 current 是否为 0 加上 active 类，下面写法正确的是？',
                options: [
                    '<span :class="{ active: current === 0 }"></span>',
                    '<span class="{ active: current === 0 }"></span>',
                    '<span :class="active: current === 0"></span>',
                    '<span v-bind:class="{{ active: current === 0 }}"></span>'
                ],
                answer: 0,
                explain: '对象语法是 :class="{ 类名: 条件 }"，条件为真才加这个类；不能漏掉冒号，不能漏掉花括号，也不能写成 {{ }}。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '模板里写 :class="{ active: isCurrent }"，它表示什么？',
                options: [
                    '无条件给元素加上 active 类',
                    '只有当 isCurrent 是字符串时才加 active 类',
                    '当 isCurrent 为真（true）时给元素加上 active 类，为假时不加',
                    '把 isCurrent 的值当成类名'
                ],
                answer: 2,
                explain: '对象语法 { 类名: 条件 }：条件为真就加上这个类，为假就不加。类名 active 是固定的，冒号后面的 isCurrent 才是判断条件。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '商品价格 price 低于 20 元时文字变红，否则用默认颜色。用 :style 动态绑定，正确写法是？',
                options: [
                    '<p :style="color: price < 20 ? \'red\' : \'\'">价格</p>',
                    '<p style="{ color: price < 20 ? \'red\' : \'\' }">价格</p>',
                    '<p :style="{{ color: price < 20 ? \'red\' : \'\' }}">价格</p>',
                    '<p :style="{ color: price < 20 ? \'red\' : \'\' }">价格</p>'
                ],
                answer: 3,
                explain: ':style 同样用对象语法 { 样式名: 值 }，颜色值是字符串要加引号；少了花括号 Vue 不知道这是样式对象，不加冒号的 style 只是普通字符串，写成 {{ }} 也解析不了。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '下面哪一处是用 v-bind 动态绑定 class 或 style 的正确写法？',
                options: [
                    'class="box active"——两个类名写死，永远不会变',
                    ':class="boxClass"——跟着 setup 里 boxClass 的值变化',
                    'style="color"——把变量名当成了颜色值',
                    'class="{{ boxClass }}"——在属性里写插值'
                ],
                answer: 1,
                explain: ':class / :style 的值来自 setup 里的数据或表达式，会跟着数据变化；class="a b" 是写死的静态类名，style="color" 也是写死的无效样式，属性里写 {{ }} 不会被解析。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '商品缩略图要从变量 imgUrl 取图片地址，下面的写法中哪一个是把变量的值绑定到 src？',
                options: [
                    '<img src="imgUrl">',
                    '<img :src="\'imgUrl\'">',
                    '<img :src="imgUrl">',
                    '<img src="{{ imgUrl }}">'
                ],
                answer: 2,
                explain: '加了冒号后引号里是表达式：imgUrl 不加引号表示取变量；给它加引号（\'imgUrl\'）就变成了固定字符串；不加冒号或写成 src="{{ }}" 都绑定不上变量。'
            }
        ]
    },
    'p1-3': {
        title: 'v-on 事件绑定',
        topics: {
            A: '@click 事件绑定基本写法',
            B: '事件处理函数与传参'
        },
        questions: [
            /* ---------- A @click 事件绑定基本写法 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '点击分类按钮时要调用 setup 里的 select 函数，下面写法正确的是？',
                options: [
                    '<button v-click="select(cat)">数码</button>',
                    '<button onclick="select(cat)">数码</button>',
                    '<button :click="select(cat)">数码</button>',
                    '<button @click="select(cat)">数码</button>'
                ],
                answer: 3,
                explain: '事件绑定用 v-on:click，简写是 @click；v-click 不是 Vue 指令，:click 是 v-bind 绑属性，onclick 是原生写法，不会自动找到 setup 里的 select。'
            },
            {
                id: 'A2', topic: 'A',
                stem: 'v-on:click 的简写形式是？',
                options: [
                    '@click',
                    'v-click',
                    ':click',
                    '#click'
                ],
                answer: 0,
                explain: '@ 是 v-on 的简写：@click 就等于 v-on:click；冒号是 v-bind，用来绑属性不是绑事件。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '模板里写 @click="current = \'数码\'"，表示什么？',
                options: [
                    '点击时弹出提示框显示「数码」',
                    '点击后调用 current 函数并传入「数码」',
                    '点击后把 current 的值改成「数码」',
                    '点击后把 current 和「数码」做比较'
                ],
                answer: 2,
                explain: '引号里除了调用函数，也可以写简单语句；current = \'数码\' 是赋值，点击后数据变成「数码」，页面会跟着更新。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '下面哪个事件绑定写法能做到「点击时给点赞数 count 加 1」？',
                options: [
                    '@click="count++"',
                    '@click="count"',
                    ':click="count++"',
                    'v-on="count++"'
                ],
                answer: 0,
                explain: '行内语句可以直接写 @click="count++"；@click="count" 只是拿到变量值，不是调用函数，点了没效果；:click 是 v-bind；v-on 后面必须跟事件名。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '首页有 current 这个当前分类的数据，点击分类按钮时要切换到「数码」，最简洁的行内写法是？',
                options: [
                    '<button @on:click="current = \'数码\'">数码</button>',
                    '<button @click="current = \'数码\'">数码</button>',
                    '<button :click="current = \'数码\'">数码</button>',
                    '<button click="current = \'数码\'">数码</button>'
                ],
                answer: 1,
                explain: '事件绑定用 @click（v-on:click 的简写），引号里可以直接写赋值；@on:click 顺序写反了，:click 是绑定属性，只写 click 这个属性不会绑定事件。'
            },

            /* ---------- B 事件处理函数与传参 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: 'setup 里定义了 function select(cat) {...}，但忘了把它 return 出去，模板里写 @click="select(\'数码\')"，点击后会出现什么？',
                options: [
                    '分类正常切换成「数码」',
                    '点击时找不到 select，控制台提示未定义，分类没有变化',
                    '按钮直接变灰不能点',
                    'Vue 会自动把 select 注册成全局函数'
                ],
                answer: 1,
                explain: '模板里用到的数据、函数都要从 setup return 出去；漏了 return，模板里就拿不到 select，点击时只会提示未定义。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '点击分类按钮时，要把当前分类 cat 传给 setup 里的 select 函数，下面写法正确的是？',
                options: [
                    '<button @click="select">数码</button>',
                    '<button @click="select()">数码</button>',
                    '<button @click="select" + cat>数码</button>',
                    '<button @click="select(cat)">数码</button>'
                ],
                answer: 3,
                explain: '@click="select(cat)" 才是「调 select 并把 cat 传进去」；@click="select" 只是把函数本身交出去，收到的是事件对象而不是 cat；@click="select()" 什么都没传；引号里也不能写 select" + cat 这种拼接。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '写 @click="select"（不带括号）和 @click="select(cat)"（带括号）的区别，下面说法正确的是？',
                options: [
                    '不带括号时 Vue 会调用 select 并把原生事件对象 event 当第一个参数传进去；带括号时按括号里写的参数传，想拿事件对象要自己写 $event',
                    '两者完全一样，Vue 都会自动把 cat 传进去',
                    '带括号时不能传参数，只能写函数名',
                    '不带括号时 select 根本不会被调用'
                ],
                answer: 0,
                explain: '@click="select" 是直接把函数交给 Vue 调用，Vue 会把原生事件对象 event 当第一个参数；@click="select(cat)" 是自己调用，实参就是 cat，想同时拿事件对象就写 @click="select(cat, $event)"。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '按钮上写 @click="selectCat(cat)"，但 setup 里的函数名其实是 select，点按钮会怎样？',
                options: [
                    '照常执行 select，名字多写一点没关系',
                    '找不到 selectCat，点击没反应，控制台提示 selectCat 未定义',
                    'Vue 会自动纠正成 select 并执行',
                    '页面直接白屏'
                ],
                answer: 1,
                explain: '引号里的函数名必须和 setup return 的函数名一字不差；写错名字点击时找不到函数，自然没反应。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '一个分类按钮要把当前分类名字传给 select，另一个按钮要拿到原生事件对象。下面说法正确的是？',
                options: [
                    '只要写了 @click，不管带不带括号，参数都能同时拿到',
                    '@click="select" 能传参数，@click="select(cat)" 反而拿不到事件对象',
                    '带括号 @click="select(cat)" 按括号里写的参数传；不带括号 @click="select" 默认收到原生事件对象 event，要显式传事件对象可以写 $event',
                    '@click="select(cat)" 里的 cat 会被自动替换成原生事件对象'
                ],
                answer: 2,
                explain: '带括号是自己调用函数，参数就是括号里写的；不带括号是把函数交给 Vue 调用，Vue 会把原生事件对象当第一个参数传进去。想既带参数又拿事件对象，就写 @click="select(cat, $event)"。'
            }
        ]
    },

    /* ==================== 项目二 Vue 核心指令实战（「淘学集市」商品列表、购物车与订单） ==================== */
    'p2-1': {
        title: 'v-for 列表渲染',
        topics: {
            A: 'v-for 基本写法',
            B: 'index、key 与列表更新'
        },
        questions: [
            /* ---------- A v-for 基本写法 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: 'goods 数组已经在 setup 里定义并 return，要把它里面的每件商品渲染成一个 li，正确写法是？',
                options: [
                    '<li v-for="goods">{{ item.name }}</li>',
                    '<li v-for="item in goods">{{ goods.name }}</li>',
                    '<li v-for="item in goods">{{ item.name }}</li>',
                    '<li v-for="{{ item }} in goods">{{ item.name }}</li>'
                ],
                answer: 2,
                explain: 'v-for 的格式是 v-for="循环变量 in 数组名"，循环变量代表当前这一项，模板里用它取 name；指令引号里不能再套 {{ }}，也不能只写数组名。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '在 v-for="item in goods" 里，item 表示什么？',
                options: [
                    '整个 goods 数组',
                    '当前循环到的这一件商品',
                    '商品的索引（下标）',
                    'goods 数组的长度'
                ],
                answer: 1,
                explain: 'item 是循环变量，每一轮代表数组里的当前那一项；goods 才是整个数组，索引要用 (item, index) 的第二个变量接。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '商品列表里要显示每件商品的名称和价格，在 v-for="item in goods" 的 li 里，插值应该怎么写？',
                options: [
                    '{{ item.name }}、{{ item.price }}',
                    '{{ goods.name }}、{{ goods.price }}',
                    '{{ name }}、{{ price }}',
                    '{{ goods[item].name }}、{{ goods[item].price }}'
                ],
                answer: 0,
                explain: 'item 是当前商品对象，取属性写 item.name、item.price；goods 是整个数组没有 name 属性，直接写 name 模板里也没有这个变量。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '用 v-for="(item, index) in goods" 渲染列表，第一次循环时 index 的值是多少？',
                options: [
                    '0',
                    '1',
                    '商品的总数',
                    'undefined'
                ],
                answer: 0,
                explain: 'index 是数组下标，从 0 开始：第一项是 0，第二项是 1；想显示「第 1 个」要给 index 加 1。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '用 v-for="(item, index) in goods" 渲染列表，要在每项前面显示从 1 开始的序号，写法正确的是？',
                options: [
                    '{{ index }}. {{ item.name }}',
                    '{{ index + 1 }}. {{ item.name }}',
                    '{{ item.index }}. {{ item.name }}',
                    '{{ item + 1 }}. {{ item.name }}'
                ],
                answer: 1,
                explain: 'index 从 0 开始，显示 1、2、3 这种序号要写 index + 1；item.index 是商品对象上的属性，通常不存在，item + 1 则是把对象和数字相加。'
            },

            /* ---------- B index、key 与列表更新 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: 'v-for 渲染商品列表时，给每一项加 :key 的作用是？',
                options: [
                    '给列表每一项加边框样式',
                    '决定商品显示的顺序',
                    '就是数组的下标，可写可不写',
                    '区分每一项的身份，列表增删时 Vue 靠它准确更新对应项，避免内容错乱'
                ],
                answer: 3,
                explain: ':key 是给 Vue 的「身份证」：列表新增、删除、排序时，Vue 靠它认出每一项是谁；不写或写错，Vue 只能按位置复用，容易出现内容串位、输入框内容错乱。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '每件商品都有唯一的 id，列表用 v-for="(item, index) in goods" 渲染，下面哪种 :key 写法最合适？',
                options: [
                    ':key="item.id"',
                    'key="item.id"',
                    ':key="index"',
                    ':key="goods"'
                ],
                answer: 0,
                explain: ':key 要写能唯一标识这一项的值，商品自己的 id 最合适；key="item.id" 没加冒号只是普通字符串；index 在列表增删时容易串位；key 也不能是整个数组。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '商品列表已经渲染出来，之后往 goods 数组里 push 了一件新商品，页面会怎样？',
                options: [
                    '要手动刷新页面才会出现新商品',
                    '列表自动多出一项，显示新商品',
                    '页面报错，提示列表不能修改',
                    '原来的商品会全部消失'
                ],
                answer: 1,
                explain: 'goods 是 ref 响应式数据，往数组 push 新元素后 Vue 会自动重新渲染列表，不用手动操作 DOM，也不用刷新页面。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '有同学写 v-for="(item, index) in goods" 后，在 li 里写 {{ item.index }} 想显示序号，会显示什么？',
                options: [
                    '正常显示 0、1、2……',
                    '正常显示 1、2、3……',
                    '显示不出来，因为商品对象上通常没有 index 属性，序号应该用括号里声明的 index 变量',
                    '显示商品的总数'
                ],
                answer: 2,
                explain: 'index 是 v-for 括号里声明的第二个循环变量，不是 item 身上的属性；要显示序号应该写 {{ index }}（或 {{ index + 1 }}）。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '下面哪种 v-for 写法是错误的，渲染不出商品列表？',
                options: [
                    '<li v-for="item in goods" :key="item.id">{{ item.name }}</li>',
                    '<li v-for="(item) in goods">{{ item.name }}</li>',
                    '<li v-for="(item, index) in goods">{{ item.name }}</li>',
                    '<li v-for="goods">{{ item.name }}</li>'
                ],
                answer: 3,
                explain: 'v-for 要写清「循环变量 in 数组」，像 v-for="goods" 这种只写数组名、没有循环变量和 in 的写法是错的，渲染不出每一项。'
            }
        ]
    },
    'p2-2': {
        title: 'v-if 与 v-show',
        topics: {
            A: 'v-if 与 v-else 条件渲染',
            B: 'v-else-if 多分支与 v-show'
        },
        questions: [
            /* ---------- A v-if 与 v-else 条件渲染 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '商品有库存（stock > 0）时显示「立即购买」按钮，没库存时显示「已售罄」按钮，下面写法正确的是？',
                options: [
                    '<button v-show-if="stock > 0">立即购买</button><button v-else>已售罄</button>',
                    '<button v-if="stock > 0">立即购买</button><button v-else>已售罄</button>',
                    '<button v-if="stock > 0">立即购买</button><button v-else="stock <= 0">已售罄</button>',
                    '<button v-if="stock > 0">立即购买</button><button v-else-if>已售罄</button>'
                ],
                answer: 1,
                explain: '二选一用 v-if / v-else：条件写在 v-if 里，v-else 后面不写条件；v-show-if 不是 Vue 的指令；v-else-if 必须带条件，不写条件不合法。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '模板里写 <p v-if="stock > 0">在售</p>，当 stock 为 0 时，这个 p 元素会怎样？',
                options: [
                    '还在 DOM 里，只是被隐藏起来',
                    '还在 DOM 里，只是透明度变成 0',
                    '还在 DOM 里，只是文字被清空',
                    '整个元素不渲染，DOM 里找不到它'
                ],
                answer: 3,
                explain: 'v-if 是「真渲染、假销毁」：条件不成立时这一块根本不生成 DOM 节点；只藏起来、DOM 里还在的是 v-show。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '下面关于 v-if 和 v-else 的说法，正确的是？',
                options: [
                    'v-if 和 v-else 必须紧挨着写，中间不能夹别的元素，v-else 后面不写条件',
                    'v-else 后面也要再写一遍条件',
                    'v-if 和 v-else 之间可以随便夹一个 p 标签',
                    'v-else 可以单独使用，不需要 v-if'
                ],
                answer: 0,
                explain: 'v-if / v-else 是成对使用的：v-else 紧跟在 v-if（或 v-else-if）后面，中间不能插别的标签，自己也不写条件；单独写 v-else 不成立。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '只在一行文字里显示「在售 / 已售罄」，用插值表达式里的三元写法，正确的是？',
                options: [
                    '{{ if (stock > 0) "在售" else "已售罄" }}',
                    '{{ stock > 0 ? "在售" }}',
                    '{{ stock > 0 ? "在售" : "已售罄" }}',
                    '{{ stock ? "在售" : : "已售罄" }}'
                ],
                answer: 2,
                explain: '三元表达式是 条件 ? 成立时的值 : 不成立时的值，适合只切换一小段文字；if 是语句不能写进插值，三元少了冒号后面那一段也不对。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '想把整块商品卡片（图片、标题、按钮）在「有货 / 售罄」两种布局之间切换，为什么更适合用 v-if 而不是三元表达式？',
                options: [
                    '三元表达式只能产生文字，没法直接切换整块多个标签；v-if 可以按条件决定整块元素渲不渲染',
                    '三元表达式不能写条件判断',
                    'v-if 的执行速度一定比三元表达式快',
                    '因为 v-if 可以直接修改 CSS 样式'
                ],
                answer: 0,
                explain: '三元表达式适合在 {{ }} 里切换一段文字；一整个块、多个标签的切换交给 v-if / v-else，结构清晰也好维护。'
            },

            /* ---------- B v-else-if 多分支与 v-show ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '库存 stock 大于 10 显示「在售」，1~10 显示「仅剩少量」，等于 0 显示「已售罄」，下面写法正确的是？',
                options: [
                    '<p v-if="stock > 10">在售</p><p v-if="stock > 0">仅剩少量</p><p v-if="stock === 0">已售罄</p>',
                    '<p v-if="stock > 10">在售</p><p v-else-if>已售罄</p><p v-else>仅剩少量</p>',
                    '<p v-if="stock > 10">在售</p><p v-else-if="stock > 0">仅剩少量</p><p v-else>已售罄</p>',
                    '<p v-if="stock > 10">在售</p><p v-else>仅剩少量</p><p v-else>已售罄</p>'
                ],
                answer: 2,
                explain: '三个分支要连成一组：v-if → v-else-if → v-else，从上往下判断，前面条件成立就不再看后面。拆成多个 v-if 可能同时成立（比如 stock=20 时前两条都显示）；两个 v-else 不合法；v-else-if 必须写条件。'
            },
            {
                id: 'B2', topic: 'B',
                stem: 'v-if / v-else-if / v-else 这组多分支的判断顺序是？',
                options: [
                    '从上往下依次判断，遇到第一个成立的分支就渲染它，后面的不再判断',
                    '从下往上依次判断',
                    '所有成立的分支都会一起显示',
                    '随机挑一个成立的分支显示'
                ],
                answer: 0,
                explain: 'v-else-if 必须紧跟在上一个分支后面，按从上到下的顺序判断，命中第一个为真的分支后就停；所以条件范围要从大往小、或从特殊到一般写清楚。'
            },
            {
                id: 'B3', topic: 'B',
                stem: 'v-show 和 v-if 都能控制元素显示隐藏，下面说法正确的是？',
                options: [
                    'v-show 会把元素从 DOM 里删掉，v-if 只是加 display: none',
                    'v-show 只切换 CSS 的 display 来显示隐藏，元素还在 DOM 里；v-if 条件为假时元素根本不渲染',
                    '两者完全一样，没有区别',
                    'v-show 不能写条件表达式'
                ],
                answer: 1,
                explain: 'v-show 是「藏起来」：元素一直在页面里（DOM 里能找到），只是 display 变成 none；v-if 是「真销毁」：条件为假时节点不生成。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '商品卡片要保留在页面上，只是售罄时隐藏购买按钮，而且隐藏后 DOM 里还能找到这个按钮，应该用？',
                options: [
                    'v-if="stock > 0"',
                    'v-else-if="stock > 0"',
                    'v-model="stock > 0"',
                    'v-show="stock > 0"'
                ],
                answer: 3,
                explain: 'v-show 只改 display，元素还留在 DOM 里；v-if 会把元素整个移除。题目要求隐藏后还能在 DOM 里找到，就选 v-show；v-model 是做双向绑定的，不是控制显隐。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '模板这样写：<p v-if="stock > 0">在售</p><span>热卖推荐</span><p v-else>已售罄</p>。会有什么问题？',
                options: [
                    '没有问题，能正常显示已售罄',
                    'v-else 和 v-if 中间夹了别的标签，v-else 配对不上、不生效（还会报警告），应该把中间的标签挪开或改成 v-else-if 并重写条件',
                    '中间的 span 会被 Vue 自动删除',
                    'v-if 的条件会被 span 覆盖'
                ],
                answer: 1,
                explain: 'v-else 必须紧挨着对应的 v-if / v-else-if，中间不能夹任何元素；夹了标签就配不上，v-else 不起作用，控制台通常会给出警告。'
            }
        ]
    },
    'p2-3': {
        title: 'v-model 双向绑定',
        topics: {
            A: 'v-model 双向绑定基本用法',
            B: '搜索与分类筛选联动'
        },
        questions: [
            /* ---------- A v-model 双向绑定基本用法 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '搜索框输入的内容要存到 setup 里的 keyword，让输入框和 keyword 同步，正确写法是？',
                options: [
                    '<input value="keyword">',
                    '<input v-model="keyword">',
                    '<input :value="keyword">',
                    '<input v-bind:model="keyword">'
                ],
                answer: 1,
                explain: 'v-model 双向绑定：把 keyword 显示到输入框，同时把用户输入写回 keyword；value="keyword" 没加冒号只是写死字符串，:value 只是单向显示，v-bind:model 不是标准用法。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '搜索框用了 v-model="keyword" 后，下面哪种描述正确？',
                options: [
                    '只能把 keyword 的值显示到输入框，用户输入不会影响 keyword',
                    '只有用户输入会更新 keyword，keyword 变化不会反映到输入框',
                    'v-model 和 CSS 样式有关，跟数据无关',
                    '两边同步：用户输入时 keyword 自动更新，keyword 在代码里变化时输入框内容也跟着变'
                ],
                answer: 3,
                explain: 'v-model 是双向绑定：用户输入 → 数据更新；数据变化 → 输入框显示最新值。只显示不回写的是单向的 :value。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '分类下拉框要绑定 category：用户选中哪个分类，category 就存哪个分类值。下面写法正确的是？',
                options: [
                    '<select v-model="category"><option value="数码">数码</option><option value="图书">图书</option></select>',
                    '<select :value="category"><option value="数码">数码</option><option value="图书">图书</option></select>',
                    '<select value="category"><option value="数码">数码</option><option value="图书">图书</option></select>',
                    '<select v-model="select"><option value="数码">数码</option><option value="图书">图书</option></select>'
                ],
                answer: 0,
                explain: '下拉框用 v-model 绑定存放选中值的 ref（这里是 category），选中哪一项，该 option 的 value 就写进 category；:value 是单向的，value="category" 是写死字符串，v-model="select" 绑的名字在 setup 里不存在。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '搜索框写成 <input :value="keyword">，用户打字时 keyword 不会更新，原因是？',
                options: [
                    'input 标签不支持 :value',
                    'keyword 必须加 .value 才能绑定',
                    ':value 只把 keyword 的值显示到输入框（单向），用户输入不会写回 keyword；要双向同步得用 v-model',
                    '用户输入太快了，框架跟不上'
                ],
                answer: 2,
                explain: ':value 只负责把数据渲染到输入框，是单向的；v-model 才同时监听输入并把值写回数据。模板里 ref 会自动解包，不用写 .value。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '有同学在同一个输入框上写了 <input v-model="keyword" :value="keyword">，这样有什么问题？',
                options: [
                    '必须两个都写，少一个就不生效',
                    'v-model 已经负责显示和回写，再写 :value 会重复绑定，可能把用户刚输入的内容覆盖回旧值，只写 v-model 就行',
                    '会直接报语法错误，页面打不开',
                    '两个写在一起会自动变成下拉框'
                ],
                answer: 1,
                explain: 'v-model 本身就包含「把数据给输入框 + 把输入写回数据」，再写 :value 是重复绑定：手动绑的值可能盖住用户刚输入的内容，属于常见错误搭配。'
            },

            /* ---------- B 搜索与分类筛选联动 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '商品页有搜索关键词 keyword、分类 category 和商品数组 goods，下面哪个筛选思路是正确的？',
                options: [
                    '只按 keyword 过滤，分类条件不管',
                    '先把 goods 整个显示出来，让用户自己看哪条符合',
                    '写一个函数：从 goods 里筛出「名称包含关键词 且 分类对得上」的商品，模板用 v-for 渲染这个函数的返回结果',
                    '每次用户输入后手动操作 DOM，把不符合条件的行删掉'
                ],
                answer: 2,
                explain: '筛选要同时满足两个条件：关键词匹配 + 分类相等；把过滤逻辑写在 setup 的函数里，模板 v-for 渲染返回的数组，数据变了页面会自动更新。直接删 DOM 既麻烦又容易被冲掉。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '筛选函数写成 goods.value.filter(g => g.name.includes(keyword.value) && g.category === category.value)。用户把分类下拉改成「图书」时，还需要额外做什么才能让列表更新？',
                options: [
                    '什么都不用做：category 由 v-model 绑定，它变了筛选结果会跟着变，列表自动更新',
                    '要手动调用一次渲染函数重建 DOM',
                    '要把整个页面刷新一遍',
                    '要手动把 goods 重新赋值一次'
                ],
                answer: 0,
                explain: 'category 由 v-model 绑定，选了下拉框数据自动更新；筛选函数依赖的 keyword / category / goods 变了，Vue 会自动重新渲染并得到新的筛选结果，不需要手动操作 DOM 或刷新页面。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '搜索关键词 keyword 和分类 category 同时存在，下面哪个筛选条件是「两个条件都要满足」？',
                options: [
                    'g.name.includes(keyword.value) || g.category === category.value',
                    'g.name.includes(keyword.value)',
                    'g.category === category.value',
                    'g.name.includes(keyword.value) && g.category === category.value'
                ],
                answer: 3,
                explain: '「同时满足」用逻辑与 &&：关键词对得上、分类也对得上才留下来；写成 || 是只要满足一个就留下，结果会混进不该出现的商品。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '用户搜索「不存在的东西」后筛选结果为空，页面上最好怎么处理？',
                options: [
                    '什么都不显示，让页面一片空白',
                    '用 v-if 判断筛选结果长度是否为 0，为空时显示「没有找到相关商品」提示',
                    '把原始数据 goods 数组清空',
                    '弹出浏览器 alert 提示'
                ],
                answer: 1,
                explain: '结果为空是正常情况，用 v-if 判断筛选结果长度为 0 时显示一句空状态提示，体验更好；不要因为搜不到就把原始数据 goods 清掉，否则用户清空关键词后商品也回不来了。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '下面哪种写法是 v-model 的常见错误，会导致筛选不生效？',
                options: [
                    '<select v-model="category.value">',
                    '<input v-model="keyword">',
                    '<select v-model="category"><option value="全部">全部</option></select>',
                    '<input v-model="keyword" placeholder="搜商品">'
                ],
                answer: 0,
                explain: '模板里的 ref 会自动解包，直接写 v-model="keyword"、v-model="category" 就行；写成 category.value 反而绑到了一个不存在的值上，用户选了也没反应。'
            }
        ]
    },

    /* ==================== 项目五 前端工程化 ·「拾光校园」活动报名与签到平台 ==================== */
    'p5-1': {
        title: '用 Node 搭建活动报名数据接口',
        topics: {
            A: 'Node.js 与 CommonJS 模块基础',
            B: '用 Node 读写数据并提供接口'
        },
        questions: [
            /* ---------- A Node.js 与 CommonJS 模块基础 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '在「拾光校园」活动报名项目里，老师让大家用 Node 写一个数据接口。下面关于 Node.js 的说法，正确的是？',
                options: [
                    'Node.js 是一门和 JavaScript 不同的新编程语言',
                    'Node.js 是让 JavaScript 脱离浏览器、在服务器或本机运行的运行时环境',
                    'Node.js 只能用来写网页里的按钮点击效果',
                    'Node.js 是浏览器自带的调试工具，不需要安装'
                ],
                answer: 1,
                explain: 'Node.js 不是新语言，而是 JavaScript 的运行环境，它基于 V8 引擎，让 JS 能读写文件、启动 HTTP 服务。浏览器里的 JS 不能直接读本地文件、开端口，这正是要用 Node 的原因。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '已经写好了一个入口文件 server.js，要在命令行里用 Node 运行它，正确的命令是？',
                options: [
                    'npm server.js',
                    'run node server.js',
                    'node -html server.js',
                    'node server.js'
                ],
                answer: 3,
                explain: 'node 命令后面直接跟要执行的文件路径，如 node server.js。npm 是用来装包、跑 scripts 的；node 后面跟文件名即可，不需要额外参数。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'package.json 里写了 "scripts": { "start": "node server.js", "dev": "node server.js" }，下面哪个命令可以启动服务？',
                options: [
                    'node start',
                    'npm install start',
                    'npm start（或 npm run start / npm run dev）',
                    'package.json start'
                ],
                answer: 2,
                explain: 'scripts 里的每条命令通过 npm run 脚本名执行，start 是特殊名字，可以直接 npm start；node start 会去找叫 start 的文件，不是执行脚本。'
            },
            {
                id: 'A4', topic: 'A',
                stem: 'data.js 里用 module.exports = users 导出了活动报名数组，server.js 在同一个项目目录里想拿到它，正确写法是？',
                options: [
                    'import users from "data.js"',
                    'const users = require("data.js")',
                    'const users = require("./data.js")',
                    'const users = require("./data.js").module.exports'
                ],
                answer: 2,
                explain: 'CommonJS 用 require 引入，路径要以 ./ 或 ../ 开头，省略 ./ 会被当成 npm 包名去找而报错；import 是 ESM 写法，默认 CommonJS 项目里直接用会报错。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '同学在 CommonJS 项目里新建 hello.js，第一行写了 import users from "./data.js"，运行 node hello.js 报错 "Cannot use import statement outside a module"。下面哪种修改最对症？',
                options: [
                    '把文件名 hello.js 改成 hello.json',
                    '在文件里删掉所有分号',
                    '把 node 命令换成 npm start',
                    '改成 const users = require("./data.js")，和 data.js 里的 module.exports 配对'
                ],
                answer: 3,
                explain: '报错的意思是「这里不能用 import 语法」：CommonJS 默认用 require/module.exports。要么改用 require，要么在 package.json 里加 "type": "module" 并统一用 ESM，不能两种语法混着写。'
            },

            /* ---------- B 用 Node 读写数据并提供接口 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: 'server.js 里用 fs.readFileSync("./data/activities.json", "utf8") 读取活动数据，拿到的返回值是什么？',
                options: [
                    '已经解析好的 JavaScript 数组',
                    '文件内容的字符串，还要用 JSON.parse 才能变成数组或对象',
                    '数字类型的文件大小',
                    '一个 Promise 对象，要用 await 等'
                ],
                answer: 1,
                explain: 'readFileSync 读到的是文件里的原始文本（传了 utf8 得到字符串），不能直接当数组用；要先用 JSON.parse 解析成数组或对象。fs 同步读取不是 Promise，不需要 await。'
            },
            {
                id: 'B2', topic: 'B',
                stem: 'const raw = fs.readFileSync("./data/activities.json", "utf8"); const list = JSON.parse(raw); 这两行合起来完成了什么？',
                options: [
                    '把 JSON 字符串解析成可以在 JS 里遍历、取属性的数组或对象',
                    '把 JS 数组重新写回 JSON 文件',
                    '把活动文件删除并返回空数组',
                    '把文件内容压缩成一行'
                ],
                answer: 0,
                explain: 'JSON.parse 是「JSON 字符串 → JS 数据」；反过来把对象写回文件要 JSON.stringify。常见错误是忘了 JSON.parse 就去 list.length、list.map，结果拿到的是字符串长度或直接报错。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '浏览器访问 http://localhost:3000/api/activities 时，希望服务端返回活动列表 JSON，下面哪种处理思路是对的？',
                options: [
                    '直接把 data/activities.json 的路径当字符串返回',
                    '读 data/activities.json → JSON.parse 解析 → 设置 Content-Type: application/json → 用 JSON.stringify 写回响应',
                    '返回一句「活动列表」，让浏览器自己去读文件',
                    '只把活动打印到服务端终端，不写响应'
                ],
                answer: 1,
                explain: '接口要按路由 /api/activities 找到对应处理逻辑：读文件、解析数据、设置 JSON 响应头、用 JSON.stringify 把数据序列化后写回响应。只 console.log 不写响应，浏览器会一直等结果。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '服务启动时报错 Error: listen EADDRINUSE: address already in use :::3000，最可能的原因是？',
                options: [
                    '3000 端口已经被别的程序占用（比如上一次的服务还没关）',
                    'data.json 文件不存在',
                    '忘记写 JSON.parse',
                    'Node 没有安装'
                ],
                answer: 0,
                explain: 'EADDRINUSE 就是「地址已被占用」：同一台机器上一个端口只能被一个服务监听。可以关掉之前还在运行的服务，或换一个端口（如 3001）再启动。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '用 node server.js 启动服务后，浏览器访问 localhost:3000 正常；现在改了 server.js 里的返回内容，又刷新浏览器却没变化，最可能的原因是？',
                options: [
                    '浏览器缓存把接口永久缓存了，只能重装 Node',
                    '必须把端口改成 80 才会生效',
                    'Node 不会自动监听代码变化，需要 Ctrl+C 停掉服务再重新 node server.js',
                    '端口被占用，重启电脑才能解决'
                ],
                answer: 2,
                explain: '直接 node server.js 启动的服务不会自动重启：改了代码要手动 Ctrl+C 停止再重新运行（也可以用 nodemon 这类工具自动重启）。改完代码没反应先检查是不是没重启。'
            }
        ]
    },
    'p5-2': {
        title: '用 Vue CLI 创建活动报名页面',
        topics: {
            A: 'Vue CLI 工程创建与脚本',
            B: '单文件组件与入口启动'
        },
        questions: [
            /* ---------- A Vue CLI 工程创建与脚本 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '用 Vue CLI 在「拾光校园」创建新工程 activity-signup，正确的命令是？',
                options: [
                    'npm install activity-signup',
                    'vue new activity-signup',
                    'node create activity-signup',
                    'vue create activity-signup'
                ],
                answer: 3,
                explain: 'Vue CLI 创建项目用 vue create 项目名；npm install 是安装已有依赖包，不会生成脚手架；vue new / node create 都不是 Vue CLI 的创建命令。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '执行 vue create activity-signup 创建好项目后，要在本地开发调试页面，用哪个命令？',
                options: [
                    'npm run build',
                    'npm publish',
                    'npm run serve',
                    'vue start'
                ],
                answer: 2,
                explain: 'npm run serve 启动开发服务器（vue-cli-service serve），改代码会热更新，适合开发调试；npm run build 是打包上线用的，npm publish 是发布 npm 包。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '活动报名页面开发完成后要打包部署到服务器，应该执行哪个命令？',
                options: [
                    'npm run serve',
                    'npm install',
                    'npm run build',
                    'npm run preview-server'
                ],
                answer: 2,
                explain: 'npm run build 调用 vue-cli-service build 把项目打包成静态文件输出到 dist；serve 是开发服务器，不是上线部署产物。'
            },
            {
                id: 'A4', topic: 'A',
                stem: 'Vue CLI 生成的目录里，public/index.html 里的 <div id="app"></div> 是做什么的？',
                options: [
                    '存放所有组件代码的地方',
                    'Vue 应用挂载的容器，main.js 会把根组件挂载到它上面',
                    '只是一个装饰用的空标签，可以删掉',
                    '用来写 Node 接口的地方'
                ],
                answer: 1,
                explain: 'index.html 是页面模板，<div id="app"> 是挂载点，main.js 里 mount("#app") 就是往这个容器里渲染根组件；把它改掉或删掉，页面就挂不上。'
            },
            {
                id: 'A5', topic: 'A',
                stem: 'package.json 里写着 "serve": "vue-cli-service serve"，这里的 vue-cli-service 是什么？',
                options: [
                    '一个 npm 包的仓库地址',
                    '浏览器插件',
                    'Vue CLI 提供的命令行工具，负责启动开发服务器、执行构建等',
                    '后端 Node 服务器本身'
                ],
                answer: 2,
                explain: 'vue-cli-service 是 Vue CLI 项目里的命令行工具，npm run serve 实际执行的就是 vue-cli-service serve 启动开发服务器，npm run build 执行 vue-cli-service build。'
            },

            /* ---------- B 单文件组件与入口启动 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '下面哪个是 .vue 单文件组件的标准结构？',
                options: [
                    '一个文件里同时写 <template> 模板、<script> 逻辑、<style> 样式',
                    '一个文件只能写 HTML，JS 必须另放 .js',
                    '一个文件只能写 JS，样式必须写在 index.html 里',
                    '必须写在一个 .json 文件里'
                ],
                answer: 0,
                explain: '单文件组件（SFC）把一个组件的结构、逻辑、样式收在同一个 .vue 文件里，三段分别用 template、script、style 包起来；不需要把 HTML/JS 拆到别的文件。'
            },
            {
                id: 'B2', topic: 'B',
                stem: 'main.js 里写 createApp(App).mount("#app")，这行代码的含义是？',
                options: [
                    '把 index.html 里所有 div 替换成 App 的内容',
                    '用 App 作为根组件创建 Vue 应用，并挂载到页面中 id 为 app 的元素上',
                    '注册一个名字叫 app 的全局组件',
                    '启动一个监听 app 端口的 Node 服务'
                ],
                answer: 1,
                explain: 'createApp(App) 创建以 App.vue 为根组件的应用，mount("#app") 把它渲染到 index.html 的 <div id="app"> 里；不是注册组件也不是启后端服务。'
            },
            {
                id: 'B3', topic: 'B',
                stem: 'App.vue 的 <script setup> 里已经 import SignupForm from "./components/SignupForm.vue"。在模板里使用它，正确的写法是？',
                options: [
                    '直接写 <SignupForm />（模板里用对应标签）',
                    '必须再写 app.component 注册一次，否则不能显示',
                    '用 {{ SignupForm }} 插值显示组件',
                    '写 <signup-form src="./components/SignupForm.vue" />'
                ],
                answer: 0,
                explain: '在 <script setup> 里 import 的组件可以直接在模板里用（Vue 会按导入的名字识别），不需要手动全局注册；模板里也不能写 src 路径来加载组件。'
            },
            {
                id: 'B4', topic: 'B',
                stem: 'npm run build 打包后，构建产物默认输出到哪个目录？',
                options: [
                    'public 目录',
                    'src 目录',
                    'node_modules 目录',
                    'dist 目录'
                ],
                answer: 3,
                explain: 'Vue CLI 执行 build 后把压缩好的 index.html、js、css 等静态资源输出到 dist 目录，部署时把 dist 里的内容交给服务器；public 是源码里的静态模板目录，不是构建产物。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '同学不小心把 public/index.html 里的 <div id="app"></div> 改成了 <div id="root"></div>，但 main.js 里还是 mount("#app")，打开页面会怎样？',
                options: [
                    '一切正常，Vue 会自动找页面里第一个 div',
                    '页面空白，控制台提示找不到 #app 对应的元素',
                    '页面会弹出提示框让用户输入新 id',
                    '路由会自动跳转到首页'
                ],
                answer: 1,
                explain: 'mount("#app") 是去页面里找 id="app" 的元素，id 改成 root 后找不到挂载点，组件渲染不出来，页面就空白并伴随警告。HTML 挂载点和 main.js 里的选择器必须一致。'
            }
        ]
    },
    'p5-3': {
        title: '用 Vite 迁移并构建活动报名工程',
        topics: {
            A: 'Vite 与 Vue CLI 的差异和配置',
            B: 'Vite 构建与环境变量'
        },
        questions: [
            /* ---------- A Vite 与 Vue CLI 的差异和配置 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '同样规模的 Vue 项目，用 Vite 启动开发服务器通常比 Vue CLI 快很多，主要原因是？',
                options: [
                    'Vite 不需要编译 .vue 文件，直接用浏览器跑',
                    'Vite 开发时先用 esbuild 预构建依赖，其余按浏览器原生 ESM 按需编译，不用像 webpack 那样先把整个项目打包一遍',
                    'Vite 会自动删掉所有依赖包',
                    'Vite 只能用于没有组件的纯 HTML 项目'
                ],
                answer: 1,
                explain: 'Vue CLI 基于 webpack，启动时要把整个应用先打包再跑；Vite 开发服务器基于浏览器原生 ESM，用 esbuild 预构建第三方依赖，源码按请求按需编译，所以冷启动快。它仍然要编译 .vue（靠插件）。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '迁移到 Vite 后，vite.config.js 里要配好插件才能编译 .vue 文件，正确写法是？',
                options: [
                    'import { defineConfig } from "vite"; import vue from "@vitejs/plugin-vue"; export default defineConfig({ plugins: [vue()] })',
                    'export default { plugins: ["vue"] }',
                    'import Vue from "vue"; export default { vue: true }',
                    'defineConfig({ vuePlugin: true })'
                ],
                answer: 0,
                explain: 'Vite 本身不识别 .vue，需要安装 @vitejs/plugin-vue 并在 vite.config.js 的 plugins 数组里调用 vue() 注册；插件要 import 进来用函数调用，不能只写字符串名字。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'Vite 工程 package.json 里常见的脚本是 "dev": "vite"、"build": "vite build"、"preview": "vite preview"。本地开发启动项目应该用？',
                options: [
                    'npm run serve',
                    'npm run dev',
                    'npm run build',
                    'npm run preview'
                ],
                answer: 1,
                explain: 'Vite 开发服务器的脚本叫 dev（npm run dev），不是 Vue CLI 的 serve；build 是打包，preview 是用来预览打包产物的，不适合日常开发调试。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '执行 npm run build 之后，想在本地先看看打包产物跑起来是什么效果，应该用哪个命令？',
                options: [
                    'npm run dev',
                    'npm install',
                    'node dist/index.html',
                    'npm run preview'
                ],
                answer: 3,
                explain: 'vite preview 会起一个本地静态服务器来预览 dist 里的构建结果；直接用 node 运行 dist/index.html 不行（它是 HTML 不是 Node 脚本），dev 启动的是开发服务器，看的不是打包产物。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '在 Vite 项目里直接写 .vue 组件，但 vite.config.js 忘了配 @vitejs/plugin-vue，启动后最可能出现什么？',
                options: [
                    '页面样式全部丢失，但组件逻辑正常',
                    '浏览器可以自动识别 .vue，只是慢一点',
                    '解析 .vue 文件失败/报错，组件无法正常渲染',
                    'Vite 会偷偷自动安装插件，不受影响'
                ],
                answer: 2,
                explain: 'Vite 只认识 JS/TS/CSS 等原生格式，.vue 单文件组件必须靠 @vitejs/plugin-vue 编译；不配插件就会解析失败报错，页面无法正常渲染。'
            },

            /* ---------- B Vite 构建与环境变量 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '执行 vite build 打包后，默认会把产物输出到哪个目录？',
                options: [
                    'public',
                    'src',
                    'dist',
                    'build'
                ],
                answer: 2,
                explain: 'Vite 的 build 默认输出目录是 dist（可在 vite.config.js 里用 build.outDir 修改）；src 是源码目录，public 是原样拷贝的静态资源目录，build 是 Vue CLI/webpack 风格的叫法，Vite 默认不是它。'
            },
            {
                id: 'B2', topic: 'B',
                stem: 'Vite 项目里在 .env 中定义了 VITE_API_BASE=/api，组件里读取它的正确写法是？',
                options: [
                    'process.env.VITE_API_BASE',
                    'window.env.VITE_API_BASE',
                    'this.vite.VITE_API_BASE',
                    'import.meta.env.VITE_API_BASE'
                ],
                answer: 3,
                explain: 'Vite 用 import.meta.env 读取环境变量，且只有 VITE_ 前缀的变量会暴露给前端代码；process.env.xxx 是 Node 环境或 Vue CLI 的读取方式，在 Vite 浏览器端拿不到。'
            },
            {
                id: 'B3', topic: 'B',
                stem: 'Vite 的 .env 文件里写了 VITE_API_BASE=/api 和 DB_PASSWORD=123456，为什么浏览器代码里只能用 import.meta.env.VITE_API_BASE，读不到 DB_PASSWORD？',
                options: [
                    'Vite 只把 VITE_ 前缀的变量注入前端代码，防止把数据库密码等服务端敏感信息打包进浏览器可见的 JS',
                    '因为变量名太长了',
                    '因为 DB_PASSWORD 是数字，无法读取',
                    '因为 .env 里每行只能定义一个变量'
                ],
                answer: 0,
                explain: '前端代码会原样发到用户浏览器，任何人打开源码都能看到。Vite 用 VITE_ 前缀做「白名单」，避免把密钥、数据库密码等不该公开的变量打进产物；不带前缀的变量只能在 vite.config.js 这类 Node 侧使用。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '项目从 Vue CLI 迁移到 Vite，原来代码里写的是 process.env.VUE_APP_API_BASE，迁移后正确的改法是？',
                options: [
                    '保持原名，只需把 process 改成 window.process',
                    '把 VUE_APP_API_BASE 改成 NODE_ENV',
                    '把 .env 里的 VUE_APP_API_BASE 改成 VITE_API_BASE，代码改成 import.meta.env.VITE_API_BASE',
                    '什么都不用改，Vite 兼容 VUE_APP_ 前缀'
                ],
                answer: 2,
                explain: 'Vue CLI 用 VUE_APP_ 前缀 + process.env 读取环境变量；Vite 用 VITE_ 前缀 + import.meta.env，前缀和读取方式都变了，迁移时要一起改，否则拿到 undefined。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '从 Vue CLI 迁移到 Vite 时，下面哪一项是必须调整的？',
                options: [
                    '把所有 .vue 组件改写成 .html 文件',
                    '把入口 HTML 从 public/index.html 迁到项目根目录 index.html，并在 body 里用 <script type="module" src="/src/main.js"></script> 引入入口 JS',
                    '删除 src/main.js，改用 node 直接启动页面',
                    '把 package.json 删掉，Vite 不需要它'
                ],
                answer: 1,
                explain: 'Vite 以项目根目录的 index.html 作为入口，脚本用 <script type="module"> 指向 /src/main.js；Vue CLI 的 public/index.html 只是模板，不会自动被当成入口。组件不用改成 HTML，package.json 也要保留来管理依赖和脚本。'
            }
        ]
    },

    /* ==================== 项目六 Vue Router 路由 · 智慧食堂扫码点餐导航 ==================== */
    'p6-1': {
        title: '用路由跳转实现首页到菜单',
        topics: {
            A: '创建路由与挂载',
            B: 'router-link 与 router-view'
        },
        questions: [
            /* ---------- A 创建路由与挂载 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '在智慧食堂项目里创建路由器，下面写法正确的是？',
                options: [
                    'const router = createRouter({ history: createWebHashHistory(), routes: [...] })',
                    'const router = new VueRouter({ mode: "hash", routes: [...] })',
                    'const router = createRouter(routes)',
                    'const router = createRoute({ path: "/", component: Home })'
                ],
                answer: 0,
                explain: 'Vue Router 4 用 createRouter 创建路由器，参数里必须同时给 history（createWebHashHistory 或 createWebHistory）和 routes 数组；new VueRouter 是 Vue Router 3（Vue 2）的写法。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '智慧食堂要部署到一个只能托管静态文件、不能配置服务端重写规则的服务器上，选哪种 history 更省事？',
                options: [
                    'createWebHistory()，地址栏没有 #，但刷新任何子路径都得服务端配置回退到 index.html，不然 404',
                    'createWebHashHistory()，地址栏带 #（如 /#/menu），刷新不会 404，不需要服务端额外配置',
                    '两种完全一样，随便选',
                    'history 不用配置，createRouter 会自动判断'
                ],
                answer: 1,
                explain: 'hash 模式用 # 后面的部分当路径，服务器只看得到 index.html，刷新不会 404，适合纯静态托管；web（history）模式地址更干净，但刷新 /menu 时服务器要能把请求回退到 index.html，否则 404。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'routes 数组里每一项最基本的两个属性是什么？',
                options: [
                    'path 和 component',
                    'url 和 template',
                    'name 和 props',
                    'redirect 和 children'
                ],
                answer: 0,
                explain: '每条路由至少要有 path（匹配的路径）和 component（匹配后渲染的组件）；name、redirect、children 都是可选项。'
            },
            {
                id: 'A4', topic: 'A',
                stem: 'main.js 里已经 import router 并创建好了路由器，要让整个应用用上路由，还需要做什么？',
                options: [
                    '在 App.vue 里写 <router-link to="router">',
                    '调用 app.use(router)，再 app.mount("#app")',
                    '把 router 挂到 window.router 上',
                    '在 index.html 里加 <script src="router">'
                ],
                answer: 1,
                explain: '创建好的路由器要通过 app.use(router) 安装到应用上，之后 router-link、router-view 和 useRoute/useRouter 才能用；忘了 app.use 会提示找不到 router-link / router-view。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '路由配置里写 { path: "/menu", component: Menu }，这里的 Menu 应该是什么？',
                options: [
                    '字符串 "menu"',
                    'HTML 文件路径 "./menu.html"',
                    '一个返回 URL 的函数',
                    '已经 import 进来的 Menu.vue 组件对象'
                ],
                answer: 3,
                explain: 'component 要填组件对象（先 import Menu from "./views/Menu.vue" 再写 component: Menu），不是路径字符串也不是组件名；写成字符串 Vue 无法渲染该路由。'
            },

            /* ---------- B router-link 与 router-view ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '首页导航栏要放一个「菜单」入口，点击后切到 /menu，正确写法是？',
                options: [
                    '<a href="/menu">菜单</a>，只刷新整个页面',
                    '<router-link to="/menu">菜单</router-link>',
                    '<router-link href="/menu">菜单</router-link>',
                    '<router-outlet path="/menu"></router-outlet>'
                ],
                answer: 1,
                explain: 'router-link 用 to 指定目标路由，点击时由路由器切换组件、不刷新整页；href 是普通 a 标签的属性，整页刷新会丢掉 SPA 状态，router-link 也不用 href。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '点击 <router-link to="/menu">菜单</router-link> 后，下面哪个标签负责把对应的菜单组件显示出来？',
                options: [
                    '<component :is="router">',
                    '<slot name="router">',
                    '<router-view></router-view>',
                    '<router-link-view></router-link-view>'
                ],
                answer: 2,
                explain: 'router-view 是路由出口，当前路径匹配到哪个组件，就把它渲染在这里；页面里没有 router-view，路由跳转后组件没有地方显示，内容区会一直空白。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '首页 path 是 "/"，菜单 path 是 "/menu"，App.vue 里只有导航和 <router-view>。当浏览器地址是 /menu 时，router-view 里显示的是？',
                options: [
                    '同时显示首页和菜单两个组件',
                    '首页组件，因为 /menu 以 / 开头',
                    '什么都不显示，必须写 exact',
                    '菜单组件，/menu 精确匹配菜单路由'
                ],
                answer: 3,
                explain: 'Vue Router 4 按路径精确匹配：/menu 匹配菜单路由；/ 只匹配根路径，不会因为是前缀就同时显示首页组件（嵌套显示需要配置 children），也不需要额外写 exact。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '点导航链接后地址栏已经变成 /menu，但页面内容区还是首页不动，下面哪个原因最可能？',
                options: [
                    'App.vue 里忘了写 <router-view>',
                    'router-link 的 to 属性不能写 /menu',
                    '路由模式必须是 history 才能显示',
                    '菜单组件里没有写 style 样式'
                ],
                answer: 0,
                explain: '地址变了但内容区没变，常见原因是模板里缺少 <router-view>（路由出口），组件根本没地方渲染；另外也可能是路由没注册到路由器或没 app.use(router)，但最常见的是漏了出口。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '控制台出现警告 "Failed to resolve component: router-link"，页面导航链接直接变成了普通标签，最可能的原因是？',
                options: [
                    'router-link 组件名写错了，应该用 <router-view>',
                    '创建路由时 routes 写错了',
                    'main.js 里创建了 router 但忘了 app.use(router)',
                    '没有给路由设置 name'
                ],
                answer: 2,
                explain: 'router-link / router-view 是安装 router 插件时注册的组件，只创建 router 不 app.use(router)，Vue 不认识这些标签就会警告并当成普通标签处理；跟 routes 和 name 无关。'
            }
        ]
    },
    'p6-2': {
        title: '用动态路由按桌号进入菜单',
        topics: {
            A: '动态路由参数定义',
            B: '读取与跳转动态参数'
        },
        questions: [
            /* ---------- A 动态路由参数定义 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '智慧食堂菜单页要按桌号区分：/menu/3 是 3 号桌，/menu/8 是 8 号桌，但都用同一个 Menu.vue。routes 里 path 应该怎么写？',
                options: [
                    'path: "/menu"',
                    'path: "/menu/:tableNo"',
                    'path: "/menu/{tableNo}"',
                    'path: "/menu?tableNo"'
                ],
                answer: 1,
                explain: 'Vue Router 的动态路由用「:参数名」做占位符，写成 /menu/:tableNo；大括号 {} 不是 Vue Router 的语法，?tableNo 是 query 的写法，不是路径参数。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '路由写成 path: "/menu/:tableNo" 后，访问 /menu/8 时，8 会被放到哪里？',
                options: [
                    '放在 route.params.tableNo 里，在组件里能读到',
                    '放在 route.query.tableNo 里，变成 ?tableNo=8',
                    '放在 route.path 的字符串里，只能用字符串截取',
                    '直接丢弃，因为路径里的数字不会被匹配'
                ],
                answer: 0,
                explain: '冒号开头的 :tableNo 是路径参数占位符，访问 /menu/8 时 Vue Router 会把对应那一段提取到 params.tableNo；不是 query，也不需要自己截字符串。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '路由配置 { path: "/menu/:tableNo", component: Menu }，访问 /menu/3 和 /menu/8 时，Vue Router 渲染的是？',
                options: [
                    '3 号桌必须单独写一个 Menu3.vue，否则无法渲染',
                    '只渲染第一个访问过的桌号，后面的不生效',
                    '两个桌号都会渲染成空白页',
                    '都渲染同一个 Menu.vue 组件，只是 route.params.tableNo 的值不同'
                ],
                answer: 3,
                explain: '动态路由的意义就是「同一个组件，不同参数」：路径结构一样就共用 Menu.vue，组件里再用 route.params.tableNo 区分桌号，不用为每张桌复制一个组件。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '路由只配置了 { path: "/menu/:tableNo", component: Menu }，用户直接访问 /menu（没带桌号）会发生什么？',
                options: [
                    'tableNo 自动变成 1，正常进入 1 号桌菜单',
                    '自动跳转到 /menu/0',
                    '匹配不上这条路由，页面没有对应组件可渲染（控制台通常会提示 No match found）',
                    '会进入首页 /'
                ],
                answer: 2,
                explain: '动态路由要求 :tableNo 这一段必须存在，/menu 少了这一段就匹配不上；如果希望 /menu 也能进，需要另外定义一条 /menu 的路由，或在跳转时始终带上桌号。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '给菜单路由起名 { name: "menu", path: "/menu/:tableNo", component: Menu }，跳转时用 router.push({ name: "menu", params: { tableNo: 8 } }) 相比手拼字符串有什么好处？',
                options: [
                    '不用手拼 "/menu/" + tableNo，参数由路由器按 path 模板生成，后期改路径也不影响跳转代码',
                    '用了 name 之后就不需要传 tableNo 了',
                    '用 name 跳转可以跳过路由守卫',
                    'name 只是为了好看，没有任何实际作用'
                ],
                answer: 0,
                explain: '命名路由跳转时由路由器按 path 模板拼出地址，路径改了只要 name 不变，调用处不用改；params 仍然要传，否则会缺参数；守卫照常执行。'
            },

            /* ---------- B 读取与跳转动态参数 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '在 Menu.vue 的 <script setup> 里想拿到当前桌号，正确写法是？',
                options: [
                    'const router = useRouter(); router.params.tableNo',
                    'const route = useRoute(); route.tableNo',
                    'const route = useRoute(); route.params.tableNo',
                    '直接写 params.tableNo，不需要引入任何东西'
                ],
                answer: 2,
                explain: 'useRoute() 返回当前路由信息对象，动态参数在 route.params 里，按定义时的名字取 route.params.tableNo；useRouter() 是路由器实例，没有 params 属性。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '下面关于 useRoute() 和 useRouter() 的说法，正确的是？',
                options: [
                    '两者完全一样，随便用哪个都行',
                    'useRoute() 拿到当前路由信息（params、query 等），useRouter() 拿到路由器实例，用来 push/replace 跳转',
                    'useRoute() 用来跳转，useRouter() 用来读参数',
                    '只能在 main.js 里用，组件里不能用'
                ],
                answer: 1,
                explain: '口诀：Route 读信息，Router 做跳转。读桌号用 route.params.tableNo，点击按钮跳转用 router.push(...)；两个都是组合式 API，在 setup 里用。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '首页每个桌号旁边有「开始点餐」按钮，点击后要跳到对应桌号的菜单页，下面哪种写法正确？',
                options: [
                    'const router = useRouter(); router.push({ name: "menu", params: { tableNo: 8 } })（或 router.push("/menu/8")）',
                    'const route = useRoute(); route.push("/menu/8")',
                    'window.location.href = "/menu/8"（推荐的标准做法）',
                    'router.params.tableNo = 8'
                ],
                answer: 0,
                explain: '编程式跳转用 useRouter() 拿路由器再 push；useRoute() 只有路由信息没有 push 方法；window.location 会整页刷新，相当于重新打开页面，不是 SPA 路由跳转；params 也不能直接赋值。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '同学写 router.push({ path: "/menu/8", params: { tableNo: 8 } })，结果菜单页读到的 route.params.tableNo 是空的，为什么？',
                options: [
                    'params 里不能用数字，必须用字符串',
                    '必须把 path 改成 url 属性',
                    'Vue Router 不支持动态路由',
                    '用 path 跳转时 params 会被忽略，要么把参数写在 path 里，要么改用 name + params'
                ],
                answer: 3,
                explain: 'Vue Router 4 的规则：跳转对象写了 path 时，params 会被忽略。要么写 { name: "menu", params: { tableNo: 8 } }，要么直接 router.push("/menu/8")。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '桌号是菜单页路径的一部分（/menu/8），菜品分类只是可选筛选条件（?category=主食）。下面说法正确的是？',
                options: [
                    '桌号和分类都应该用 query',
                    '桌号和分类都应该用 params',
                    '桌号用 params 放在路径里，分类用 query 放在 ? 后面',
                    'params 只能传数字，query 只能传字符串，所以桌号不能放路径'
                ],
                answer: 2,
                explain: 'params 是资源路径的一部分，用来定位「哪张桌的菜单」，刷新后仍在路径里；query 是可选的键值对筛选条件，写成 ?category=主食。分类可变可省略，放路径里不合适。'
            }
        ]
    },
    'p6-3': {
        title: '用 query 参数切换菜品分类',
        topics: {
            A: 'query 参数读写',
            B: 'query 驱动页面状态'
        },
        questions: [
            /* ---------- A query 参数读写 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '在菜单页点击「主食」分类按钮，希望地址变成 /menu?category=主食，下面哪种写法正确？',
                options: [
                    'router.push({ path: "/menu", query: { category: "主食" } })',
                    'router.push({ path: "/menu", params: { category: "主食" } })',
                    'route.query.category = "主食"',
                    'router.push("/menu/" + "主食")'
                ],
                answer: 0,
                explain: 'query 写在 router.push 的 query 对象里，路由器会自动拼成 ?category=主食；params 是路径参数，会被拼成 /menu/主食；route.query 是当前路由信息，不能直接赋值改地址。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '地址是 /menu?category=主食，在 Menu.vue 的 setup 里读取当前分类，正确写法是？',
                options: [
                    'const router = useRouter(); router.query.category',
                    'const route = useRoute(); route.query.category',
                    'const route = useRoute(); route.params.category',
                    'location.category'
                ],
                answer: 1,
                explain: 'query 参数从 route.query 里取；useRouter() 是路由器实例，没有 query；params 对应路径里的 :参数，不是 ? 后面的键值对；location 是浏览器对象，跟 Vue Router 无关。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '用户直接访问 /menu（地址里没有 ?category=...），此时 route.query.category 的值是什么？',
                options: [
                    '空字符串 ""',
                    '数字 0',
                    'undefined，可以在代码里用 || "全部" 兜底默认分类',
                    '会直接报错，页面打不开'
                ],
                answer: 2,
                explain: '没有这个 query 参数时 route.query.category 就是 undefined，不报错；直接拿它去比较会筛不出东西，通常会写成 route.query.category || "全部" 给个默认分类。注意不是空字符串。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '下面哪种 URL 形态对应 query 参数 { category: "主食" }？',
                options: [
                    '/menu?category=主食',
                    '/menu/主食',
                    '/menu#主食',
                    '/menu&category=主食'
                ],
                answer: 0,
                explain: 'query 参数固定出现在 ? 后面，多个参数用 & 连接，如 /menu?category=主食&tableNo=8；/menu/主食 是路径参数（params）的样子；# 是 hash 不是 query。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '同学写 router.push({ path: "/menu", params: { category: "主食" } })，地址栏没有出现 category，菜单也没有按分类筛选。原因是？',
                options: [
                    '分类名「主食」不能用中文，必须改成拼音',
                    'query 和 params 不能同时出现在同一个对象里',
                    'router.push 只能传字符串，不能传对象',
                    '分类放在了 params 里，而 path 是固定路径 /menu，params 不会拼到 URL 上；应该放到 query 里'
                ],
                answer: 3,
                explain: 'path 里没有 :category 占位时，传 params 会被忽略，地址栏看不到也读不到。分类这种 ? 后面的键值对要用 query: { category: "主食" }，才能出现在 URL 里。'
            },

            /* ---------- B query 驱动页面状态 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '菜单页切换分类后刷新浏览器，刷新前后分类要保持一致。下面哪种做法能做到？',
                options: [
                    '把分类存在组件里的 ref 里，刷新后 ref 会保留',
                    '把分类存在 setup 里的普通局部变量里',
                    '把分类存进 URL 的 query（?category=...），页面用 route.query.category 来决定当前分类，刷新时从 URL 恢复',
                    '每次刷新都弹窗让用户重新选一次'
                ],
                answer: 2,
                explain: '组件里的 ref/局部变量刷新后就重置了；URL 里的 query 会保留，刷新时 route.query.category 还在，页面据此还原选中的分类。这也是用 query 管理筛选状态的核心好处。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '点击分类按钮后，希望地址栏和页面同时更新，下面做法正确的是？',
                options: [
                    '只改当前组件的 currentCategory ref，不动地址栏',
                    '调用 router.push({ query: { ...route.query, category: "主食" } })，让 URL 更新后页面再根据 route.query.category 重新筛选',
                    '直接写 route.query.category = "主食"',
                    '调用 router.push("/menu/主食")'
                ],
                answer: 1,
                explain: '状态由 query 驱动时，切换分类就是改 URL：router.push 更新 query，route.query.category 变了，依赖它的 computed 自动重算。只改 ref 会和地址栏脱节（刷新、后退、分享都对不上）；route.query 直接赋值不生效。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '页面里写了 const current = computed(() => route.query.category || "全部"); const list = computed(() => dishes.value.filter(d => current.value === "全部" || d.category === current.value))。点击分类按钮更新 query 后，列表会怎样？',
                options: [
                    '自动重新筛选并更新：route.query 是响应式的，current 和 list 会跟着重算',
                    '不会更新，必须手动再调一次筛选函数',
                    '只有刷新页面才会更新',
                    '会报错，因为 computed 里不能访问 route'
                ],
                answer: 0,
                explain: 'route 是响应式对象，computed 里读到的 route.query.category 会被追踪：query 变了，current 重新算，依赖 current 的 list 也跟着重算，模板自动更新，不用手动调函数或刷新。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '同学在 onMounted 里写 current.value = route.query.category || "全部"，之后点击分类只改了 URL 的 query，页面上的选中分类和列表却不变，为什么？',
                options: [
                    'onMounted 里的代码不能给 ref 赋值',
                    'query 改了之后浏览器不会通知任何代码',
                    'current 不是 ref，不能重新赋值',
                    'current 只是 onMounted 当时读到的快照，之后 query 变化不会再自动同步；应直接用 computed 读 route.query，或用 watch 监听 route.query.category 再更新 current'
                ],
                answer: 3,
                explain: 'onMounted 只在挂载时执行一次，把 query 值复制进 ref 后就和 URL 断了联系。要么直接用 computed 派生（推荐），要么用 watch(() => route.query.category, v => current.value = v || "全部") 跟随变化。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '把分类状态放进 URL query，相比只放在组件内 ref 里，下面哪项是额外的好处？',
                options: [
                    '可以少写一个变量，代码更短',
                    '链接可以直接分享给同学，打开就是同一个分类；浏览器前进后退也能正确切回之前的分类',
                    '接口请求会自动变得更快',
                    '刷新页面会自动清空分类，避免看错'
                ],
                answer: 1,
                explain: 'query 在地址栏里：复制链接发给同学能看到同一分类，刷新不丢，前进/后退也会按历史 URL 恢复状态。用组件内 ref，这些场景都会丢状态；它不会让接口变快，也不会帮你清空。'
            }
        ]
    },
    'p6-4': {
        title: '用路由守卫拦截未扫码访问',
        topics: {
            A: '全局前置守卫 beforeEach',
            B: '扫码状态与访问控制'
        },
        questions: [
            /* ---------- A 全局前置守卫 beforeEach ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '要在进入菜单页之前判断用户是否已扫码，下面注册全局前置守卫的写法正确的是？',
                options: [
                    'router.beforeEach = (to, from, next) => { ... }',
                    'router.beforeEach((to, from, next) => { ... })',
                    'router.onBeforeEnter((to, from) => { ... })',
                    'router.afterEach((to, from, next) => { ... })'
                ],
                answer: 1,
                explain: '全局前置守卫通过 router.beforeEach(回调) 注册，回调接收 to（目标路由）、from（来源路由）、next（放行/重定向函数）；afterEach 是导航完成后执行的「后置」钩子，不适合拦截。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '守卫回调里调用 next() 表示什么？',
                options: [
                    '放行，让导航继续进入 to 对应的页面',
                    '拦截并取消当前导航',
                    '跳转到登录页',
                    '刷新整个页面'
                ],
                answer: 0,
                explain: 'next() 不带参数是「放行」；next("/scan") 是重定向到别的地址；next(false) 是取消导航。守卫里必须作出决定，既不 next() 也不重定向，导航会卡住。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'router.beforeEach((to, from, next) => ...) 里的 to 和 from 分别代表？',
                options: [
                    'to 是路由表，from 是组件名',
                    'to 是当前地址的 query，from 是 params',
                    'to 是从哪个页面来，from 是要去哪个页面',
                    'to 是即将进入的目标路由信息，from 是即将离开的来源路由信息'
                ],
                answer: 3,
                explain: 'to 是「要去哪」，from 是「从哪来」，都是路由信息对象，可以读 to.path、to.fullPath、to.meta 等；不要把方向记反。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '只有菜单页需要先扫码，扫码页 /scan 和首页 / 不需要。下面哪种做法最清晰？',
                options: [
                    '在守卫里写死 if (to.path === "/menu") ...，其他页面以后要加校验只能继续加 if',
                    '给需要扫码的路由配置 meta: { requiresScan: true }，守卫里统一判断 if (to.meta.requiresScan) ...',
                    '把需要扫码的页面从 routes 里删掉',
                    '在每个组件里各写一遍是否扫码的判断'
                ],
                answer: 1,
                explain: '用 meta 元信息给路由打标记（如 requiresScan: true），守卫里统一读 to.meta 判断，新增需要拦截的页面只要加标记，不用改守卫逻辑；比写死路径更清晰好维护。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '用户未扫码访问 /menu，守卫里想把他重定向到扫码页 /scan，正确写法是？',
                options: [
                    'next() 之后紧接着再写一次 next("/scan")',
                    '在守卫里直接 location.href = "/scan"（最推荐）',
                    'if (需要拦截) { next("/scan"); return }，放行分支再 next()',
                    'return "/scan"，不用调用 next'
                ],
                answer: 2,
                explain: '重定向写 next("/scan")，并 return 结束，避免继续执行下面的 next() 被调用两次（多次调用 next 会导致导航异常）。守卫里一般不用 location.href 整页跳转，也不靠 return 字符串来重定向。'
            },

            /* ---------- B 扫码状态与访问控制 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '用户扫码后进入菜单页，刷新浏览器不能又被打回扫码页。扫码状态最合适存在哪里？',
                options: [
                    '组件里的 ref 变量，刷新会自动保留',
                    'setup 函数里的普通变量',
                    'console 里打印一下就行',
                    'localStorage（如 localStorage.setItem("hasScanned", "1")），刷新后还能读到'
                ],
                answer: 3,
                explain: 'ref/普通变量刷新就清零，也活不过整页刷新；扫码状态要跨刷新保留，用 localStorage.setItem 存，守卫里用 localStorage.getItem 读。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '下面哪段守卫逻辑能正确实现「需要扫码的路由，未扫码就跳 /scan，已扫码放行」？',
                options: [
                    'router.beforeEach((to, from, next) => { if (to.meta.requiresScan && !localStorage.getItem("hasScanned")) { next("/scan"); return } next() })',
                    'if (to.meta.requiresScan || !localStorage.getItem("hasScanned")) next("/scan"); next()',
                    'router.beforeEach((to, from, next) => { if (to.meta.requiresScan && localStorage.getItem("hasScanned")) next("/scan"); else next() })',
                    'router.beforeEach((to, from, next) => { localStorage.getItem("hasScanned") ? next() : next("/scan") })（完全不判断 to.meta）'
                ],
                answer: 0,
                explain: '条件要同时满足「这个路由需要扫码」且「本地还没有扫码记录」才拦截到 /scan，其余情况 next() 放行；用 || 会把不需要扫码的首页也拦掉，条件写反会把已扫码用户拦掉，不判断 to.meta 则所有页面都要扫码。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '未扫码用户访问 /menu 时被重定向到 /scan，扫码成功后希望回到他原本想去的 /menu（以后可能有其他受保护页面）。下面哪种思路更通用？',
                options: [
                    '扫码页固定写死 router.push("/menu")，无法适配其他页面',
                    '扫码成功后让用户自己手动重新输入地址',
                    '拦截时带上来源地址：next({ path: "/scan", query: { redirect: to.fullPath } })，扫码成功后跳回 route.query.redirect（没有就跳默认页）',
                    '把目标地址存进 console.log，让用户看着敲'
                ],
                answer: 2,
                explain: '通用做法是把原目标写在 query 里带到扫码页（如 /scan?redirect=/menu），扫码成功后读 route.query.redirect 再 router.replace 回去；没有 redirect 时给个默认首页，避免跳到空地址。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '守卫里写的是 if (to.meta.requiresScan && !localStorage.getItem("hasScanned")) { console.log("请先扫码") }，忘记调用 next("/scan") 也没调用 next()。用户点菜单会发生什么？',
                options: [
                    '自动放行进入菜单页',
                    '导航卡住：既没有跳到扫码页，也没进入菜单页，页面像没反应一样',
                    '自动跳回首页',
                    '浏览器会弹出确认框询问是否扫码'
                ],
                answer: 1,
                explain: '守卫回调必须明确调用 next()（放行）或 next(地址)（重定向）/next(false)（取消）。既不调用 next 又没有完成任何分支，导航会一直处于等待状态，表现为点了没反应。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '同学给所有路由都配置了 meta: { requiresScan: true }，守卫里未扫码就 next("/scan")。未扫码用户打开 /scan 会出现什么情况？',
                options: [
                    '正常显示扫码页',
                    '自动放行，因为 /scan 是扫码页',
                    '页面白屏但不报警告',
                    '进入 /scan 又被守卫拦回 /scan，形成无限重定向循环，浏览器报错'
                ],
                answer: 3,
                explain: '如果 /scan 自己也要求扫码，未扫码用户永远进不去，守卫会不停把它重定向回 /scan，形成循环。扫码页、登录页这类「入口页」不能要求已扫码，应单独排除（不设 requiresScan，或在守卫里白名单放行）。'
            }
        ]
    },

    /* ==================== 项目七 axios 接口请求 · 点餐菜单与订单接口对接 ==================== */
    'p7-1': {
        title: '用 axios 拉取菜单并渲染',
        topics: {
            A: 'axios 基本请求',
            B: '挂载后请求并渲染列表'
        },
        questions: [
            /* ---------- A axios 基本请求 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '用 axios 请求菜单接口 const res = await axios.get("/api/menu")，菜品数组应该从哪里取？',
                options: [
                    'res 本身就是菜品数组',
                    'res.data 里（axios 把接口返回的内容放在响应对象的 data 属性里）',
                    'res.body 里',
                    'res.json() 里'
                ],
                answer: 1,
                explain: 'axios.get 返回的是响应对象，包含 status、headers、data 等字段，后端返回的数据在 res.data。常见错误是直接把 res 当数组去 v-for，结果渲染不出来；res.json() 是 fetch 的写法。'
            },
            {
                id: 'A2', topic: 'A',
                stem: 'axios.get("/api/menu") 返回的是什么？',
                options: [
                    '菜品数组本身（同步返回）',
                    '一个字符串',
                    'undefined，必须用回调函数',
                    'Promise 对象，要用 await 或 .then 才能拿到响应结果'
                ],
                answer: 3,
                explain: 'axios 请求是异步的，axios.get 返回 Promise；写 await axios.get(...) 才能拿到响应对象，忘了 await 会把 Promise 当数据，拿到的是 "[object Promise]"。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '在 async 函数里用 await axios.get 请求菜单，接口出错时希望不中断页面并给出提示，正确做法是？',
                options: [
                    '用 try { ... } catch (err) { ... } 包住请求，在 catch 里设置错误提示或提示用户',
                    '不用管，接口永远不会出错',
                    '把 await 删掉，出错就不会抛异常',
                    '在 axios.get 后面加分号就能捕获错误'
                ],
                answer: 0,
                explain: 'await 一个失败的 Promise 会抛异常，不捕获会中断后续代码；用 try/catch 包住，在 catch 里处理错误（给用户提示、记录日志）。删掉 await 只会让错误更隐蔽。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '下面哪段 .then 写法和 const res = await axios.get("/api/menu"); const list = res.data 的效果等价？',
                options: [
                    'axios.get("/api/menu").then(res => { const list = res })',
                    'axios.get("/api/menu").then(list => { list.data })',
                    'axios.get("/api/menu").then(res => { const list = res.data }).catch(err => { ... })',
                    'axios.get("/api/menu").then().data'
                ],
                answer: 2,
                explain: '.then 的回调参数就是响应对象，要取 res.data；.then 里访问错属性或不 return 都拿不到数据。加 .catch 能处理失败，等价于 async/await 里的 try/catch。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '菜单接口返回了 500 状态码，await axios.get("/api/menu") 之后会怎样？',
                options: [
                    '正常返回，res.data 里是错误页面，不用处理',
                    'axios 会把 500 当成空数组返回',
                    '浏览器会自动刷新页面',
                    'axios 默认把非 2xx 当失败，会抛出错误进入 catch'
                ],
                answer: 3,
                explain: 'axios 默认状态码不在 2xx 就 reject，500/404 会进 catch；只有 2xx 才会走成功分支。所以成功分支里不用担心拿到 500 的内容，但失败分支必须处理。'
            },

            /* ---------- B 挂载后请求并渲染列表 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '进入菜单页后要自动请求菜单数据，最合适的写法是？',
                options: [
                    '在 setup 里用 onMounted(async () => { ... 发请求 ... })',
                    '在 <style> 里发请求',
                    '在 vite.config.js 里发请求',
                    '在模板的插值 {{ axios.get("/api/menu") }} 里发请求'
                ],
                answer: 0,
                explain: 'onMounted 是组件挂载完成时执行的生命周期钩子，适合做初始化数据请求；模板插值和样式里不能写请求逻辑，配置文件也不是干这个的。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '要把请求到的菜品数组存起来给模板渲染，下面哪种写法符合 Vue 3 组合式 API 的常规做法？',
                options: [
                    'let menu = []，然后在 onMounted 里 menu = res.data',
                    'const menu = ref([])，请求成功后 menu.value = res.data，模板里 v-for 直接用 menu',
                    'const menu = window.menu = res.data',
                    'const menu = reactive("")，赋值为数组'
                ],
                answer: 1,
                explain: '列表数据用 ref([]) 初始化为空数组，setup 里用 menu.value 赋值，模板里 ref 会自动解包直接用 menu；普通 let 变量改了不会触发页面更新，reactive 传字符串也不是数组。'
            },
            {
                id: 'B3', topic: 'B',
                stem: 'menu 是菜品数组，每道菜有 id、name、price，在模板里渲染菜品列表的正确写法是？',
                options: [
                    '<li v-for="menu">{{ menu.name }}</li>',
                    '<li v-for="menu in menus" :key="menu.id">{{ menu.name }}</li>',
                    '<li v-for="dish in menu" :key="dish.id">{{ dish.name }} ￥{{ dish.price }}</li>',
                    '<li v-for="dish in menu" src="dish">{{ name }}</li>'
                ],
                answer: 2,
                explain: 'v-for 格式是「循环变量 in 数组」，循环变量 dish 代表当前菜，取 dish.name、dish.price；数组变量名要写对为 menu；:key 用唯一 id 最合适。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '菜单请求比较慢，为了在加载时显示「加载中…」，应该怎么处理 loading 状态？',
                options: [
                    '请求前 loading.value = false，请求后 loading.value = true',
                    '不需要 loading，用户会自己等',
                    '把 loading 写在 style 里，用 CSS 控制请求',
                    '请求前把 loading.value 设为 true，请求结束后（finally 里）设为 false，模板用 v-if="loading" 显示加载提示'
                ],
                answer: 3,
                explain: 'loading 状态是「发出请求 → 加载中 → 请求结束（无论成功失败）→ 结束加载」。用 try/finally 保证失败时也能把 loading 关掉，否则接口报错后页面会一直卡在加载中。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '菜单接口请求失败进入 catch 后，页面最好怎么处理？',
                options: [
                    '什么都不做，让页面保持空白',
                    '设置 errorMsg 提示用户「菜单加载失败，请稍后重试」，同时让菜单列表保持为空数组，不要显示一堆报错',
                    '把整个页面用 throw 抛出去，让浏览器白屏',
                    '自动跳到首页并清空用户登录状态'
                ],
                answer: 1,
                explain: '请求失败是常见情况，要给用户清晰提示（模板用 v-if 显示 errorMsg），并保证 menu 仍是数组，v-for 不会因为数据是 undefined 而报错；不要白屏、不要误清登录态。'
            }
        ]
    },
    'p7-2': {
        title: '用 axios 拦截器统一请求与错误提示',
        topics: {
            A: 'axios.create 实例与请求拦截器',
            B: '响应拦截器与统一错误处理'
        },
        questions: [
            /* ---------- A axios.create 实例与请求拦截器 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '项目里很多接口都要用同一个 baseURL 和超时时间，最合适的做法是？',
                options: [
                    '用 axios.create({ baseURL: "/api", timeout: 5000 }) 创建实例，后面都用这个实例发请求',
                    '每次请求都把完整地址和超时时间写一遍',
                    '直接改 axios.get 的默认超时长度',
                    '把 baseURL 写进每个 .vue 的 CSS 里'
                ],
                answer: 0,
                explain: 'axios.create 创建一个带公共配置的实例，baseURL、timeout、拦截器都挂在这个实例上，各接口调用更统一；每次手写容易漏、改地址要改很多处。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '创建了 const request = axios.create({ baseURL: "/api" })，之后调用 request.get("/menu")，实际请求的地址是？',
                options: [
                    '/menu',
                    '/api/menu',
                    '/api/api/menu',
                    'http://localhost/menu'
                ],
                answer: 1,
                explain: 'baseURL 会自动拼在相对路径前面，/api + /menu 得到 /api/menu；传了完整 http 地址则不会被拼接。'
            },
            {
                id: 'A3', topic: 'A',
                stem: 'axios.create 里配置 timeout: 5000 是什么作用？',
                options: [
                    '限制每 5 秒才能发一次请求',
                    '5 秒后自动重试一次请求',
                    '请求超过 5000 毫秒还没返回就当失败处理，进入错误回调，避免页面一直等',
                    '把响应时间控制在 5 秒内返回数据'
                ],
                answer: 2,
                explain: 'timeout 是请求超时时间（毫秒）：等服务端响应超过 5 秒就中止并 reject，进入 catch / 错误拦截器；它不是重试，也不是限制发送频率。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '要在每个请求头里自动带上登录 token，请求拦截器应该怎么写？',
                options: [
                    'request.interceptors.request.use(config => { config.headers.Authorization = "Bearer " + token })（不 return）',
                    'request.interceptors.request.use(config => { config.token = token; return token })',
                    '在响应拦截器里加 token 就行',
                    'request.interceptors.request.use(config => { config.headers.Authorization = "Bearer " + token; return config })'
                ],
                answer: 3,
                explain: '请求拦截器接收 config，改完请求头后必须 return config，axios 会用返回的 config 发请求；不 return 或 return 错的东西，请求配置会丢失导致报错。改请求头要在请求拦截器里做，响应拦截器是拿到响应之后才执行的。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '请求拦截器里写了 config.headers.Authorization = token，但最后忘了 return config，会怎样？',
                options: [
                    '完全没影响，axios 会自己找到 config',
                    '后续拿不到 config，请求配置变成 undefined，请求发不出去或报错',
                    '只是少了一个请求头，请求仍能正常发出',
                    '会自动变成响应拦截器，不影响请求'
                ],
                answer: 1,
                explain: '请求拦截器是链式的：返回的 config 会交给下一个拦截器/真正发送请求。不 return config 就等于把配置丢了，axios 拿到 undefined 会报错；这是拦截器最常见的坑，不是「只少个请求头」那么轻。'
            },

            /* ---------- B 响应拦截器与统一错误处理 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '响应拦截器里写 request.interceptors.response.use(res => res.data, err => { ... })，之后业务里 const data = await request.get("/menu") 拿到的 data 是？',
                options: [
                    '接口返回的数据本身（已经帮你剥掉了 response 外壳，不是 res.data.data）',
                    '完整的响应对象',
                    'undefined，因为拦截器不能改返回值',
                    'Promise 对象'
                ],
                answer: 0,
                explain: '响应拦截器成功回调的返回值就是业务代码 await 到的结果。返回 res.data 后，业务里直接拿到数据，不用再写 res.data.data；如果不 return，业务拿到的就是 undefined。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '错误拦截器里想按状态给提示：const status = error.response.status，接口超时的时候会发生什么？',
                options: [
                    'status 会变成 "timeout" 字符串',
                    'status 会是 408',
                    '没有影响，超时也会返回 500',
                    '超时时 error.response 是 undefined，直接取 .status 会再抛一个错误；要先判断 error.response 是否存在，再区分超时/网络错误'
                ],
                answer: 3,
                explain: '只有服务端返回了响应才有 error.response；超时、断网时没有响应，error.response 是 undefined，直接取 .status 会让错误处理本身报错。应先用 if (!error.response) 处理超时/网络错误，再根据 status 判断 401、404、500。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '错误拦截器里统一提示后，为什么还要 return Promise.reject(error)？',
                options: [
                    '不需要，提示完就够了，调用方不用知道出错',
                    '把错误继续抛出去，调用方的 catch 才能感知失败、恢复 loading 状态并停止后续逻辑；只提示不 reject，调用方会以为请求成功了',
                    '为了让错误信息打印到控制台',
                    '为了让请求自动重试一次'
                ],
                answer: 1,
                explain: '响应拦截器的错误回调相当于「拦住错误」：如果不 reject，Promise 会当作成功继续往下走，业务代码就会拿 undefined 当数据、也不进 catch。处理完提示后必须 return Promise.reject(error) 让调用方也能感知。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '下面哪种错误统一处理方式最合理？',
                options: [
                    '401 提示登录已失效并清 token/跳登录页，404 提示接口不存在，超时提示网络超时，500 提示服务器开小差了，各页面不用重复写',
                    '所有错误都只弹一句「请求失败」',
                    '把错误全部吞掉不提示',
                    '每个页面各自写一遍重复提示逻辑'
                ],
                answer: 0,
                explain: '统一处理的价值是按类型给准确提示并做对应动作：401 清登录态跳登录、404 提示资源不存在、超时提示检查网络、500 提示服务异常；全用一句「失败」用户不知道怎么办，吞掉错误或每页重复写都不好。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '响应拦截器的成功回调只写了 res => { console.log(res.data) }，没有 return，业务里 const list = await request.get("/menu") 得到什么？',
                options: [
                    '完整的响应对象',
                    '接口返回的菜品数组',
                    'undefined，后续 list.length、v-for 都会出错',
                    '会自动返回 res.data'
                ],
                answer: 2,
                explain: '拦截器回调不 return 就相当于返回 undefined，await 的结果也是 undefined；页面渲染时访问 list.length 或 v-for 就会报错或空白。成功回调记得 return res.data（或 return res）。'
            }
        ]
    },
    'p7-3': {
        title: '用 axios 提交订单并轮询状态',
        topics: {
            A: '提交订单请求',
            B: '轮询订单状态'
        },
        questions: [
            /* ---------- A 提交订单请求 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '提交订单接口 POST /api/orders 需要传桌号和菜品列表，下面 axios 写法正确的是？',
                options: [
                    'axios.post("/api/orders", { tableNo: 8, items: cart })',
                    'axios.post("/api/orders", null, { tableNo: 8, items: cart })',
                    'axios.post("/api/orders?tableNo=8", items)',
                    'axios.get("/api/orders", { tableNo: 8, items: cart })'
                ],
                answer: 0,
                explain: 'axios.post(url, data) 第二个参数才是请求体数据；第三参是配置对象（headers 等），把数据塞第三参会传到错误位置；提交订单应该用 POST，不是 GET。'
            },
            {
                id: 'A2', topic: 'A',
                stem: '购物车里有选好的菜品列表，提交订单时发给后端的请求体最合理的是？',
                options: [
                    '只传一个菜品名字符串',
                    '把整个 DOM 页面 HTML 发给后端',
                    '只传桌号，菜品让后端自己猜',
                    '把桌号 tableNo 和选好的菜品信息（如菜品 id、数量）组装成对象 { tableNo, items: [...] } 作为第二个参数传给 axios.post'
                ],
                answer: 3,
                explain: '后端需要知道哪张桌、点了哪些菜、各几份，所以要按接口约定组装成对象传过去；只传名字或不传菜品，后端没法生成订单。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '用户连点「提交订单」按钮，可能会生成两笔重复订单。下面哪种做法能防重复提交？',
                options: [
                    '用 submitting ref：点击时先 if (submitting.value) return，再 submitting.value = true，请求结束后 finally 里恢复 false，并给按钮 :disabled="submitting"',
                    '在按钮旁边写一句「请勿重复点击」文字就够了',
                    '每次点击都直接再发一次请求，反正后端会处理',
                    '把按钮文字改大一点，让用户不容易点到'
                ],
                answer: 0,
                explain: '防重复提交要有状态锁：请求期间 submitting 为 true，重复点击直接 return，按钮也禁用；不管成功失败都要在 finally 里恢复 false，否则按钮会一直锁死。只写提示文字拦不住。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '订单提交成功后，后端返回 { ok: true, orderId: "ORD20261228" }，页面接下来应该怎么做？',
                options: [
                    '再提交一次订单，看能不能拿到第二个订单号',
                    '忽略 orderId，直接显示「下单成功」就结束',
                    '从响应里取出 orderId（如 res.data.orderId，或拦截器剥壳后的 data.orderId），显示给用户并拿它去查询订单状态',
                    '把 orderId 当成桌号使用'
                ],
                answer: 2,
                explain: 'orderId 是后续查订单状态、取餐、退单的凭证；拿到后既展示给用户，也用来轮询状态。不能用它当桌号，也不要为了拿状态重复提交订单。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '提交订单请求失败了（进入 catch / 错误拦截器），关于按钮状态和后续流程，正确做法是？',
                options: [
                    '保持 loading 状态不变，用户刷新页面才能再点',
                    '恢复 submitting 为 false、按钮可点，提示失败原因，并且不要开始轮询订单状态',
                    '照样开始轮询，说不定订单已经成功',
                    '直接跳转到订单完成页假装成功'
                ],
                answer: 1,
                explain: '提交失败就没有订单号，既不能轮询也不能假装成功；要把 loading/按钮状态恢复，让用户可以修改后重试，并把错误原因提示清楚。'
            },

            /* ---------- B 轮询订单状态 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '提交订单拿到 orderId 后，每 2 秒查询一次订单状态。下面哪个停止轮询的条件最合理？',
                options: [
                    '查询 100 次后自动停止，中间状态不管',
                    '永远不停，直到用户关闭浏览器',
                    '第一次查到状态就停止，不管是什么状态',
                    '查到终态（如「已出餐」「已完成」或「已取消/失败」）时 clearInterval 停止，并设置最大次数/超时兜底'
                ],
                answer: 3,
                explain: '轮询要有明确的停止条件：业务终态（已出餐/已完成/失败取消）立刻停止；同时要有最大轮询次数或超时兜底，避免接口异常时无限请求下去。只看第一次状态或永远不停都不对。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '用 const timer = setInterval(checkOrder, 2000) 开始轮询，要停止它，正确写法是？',
                options: [
                    'clearInterval(timer)',
                    'clearInterval(checkOrder)',
                    'timer.stop()',
                    'clearTimeout(checkOrder)'
                ],
                answer: 0,
                explain: 'setInterval 返回一个定时器 ID，必须用 clearInterval(同一个 ID) 才能清掉；传回调函数名清不掉，「停止」要用 clearInterval 不是 clearTimeout。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '订单页在用 setInterval 轮询状态，用户点返回离开页面后，网络面板还看到请求一直发。最可能的原因和修复方式是？',
                options: [
                    '接口太快，属于正常现象，不用管',
                    '路由器会自动清定时器，只是显示延迟',
                    '组件卸载时没有清理定时器，应在 onUnmounted 里 clearInterval(timer)（或路由离开前清理）',
                    '把轮询间隔改成 0 毫秒就不会再发了'
                ],
                answer: 2,
                explain: 'setInterval 不会跟着组件销毁自动停止，组件卸载后回调还在跑，会不断发请求、操作已销毁的组件状态，造成泄漏。在 onUnmounted 里 clearInterval 清理；把间隔改小只会请求更频繁。'
            },
            {
                id: 'B4', topic: 'B',
                stem: '查询订单状态的接口有时候比较慢。下面关于 setInterval 和 setTimeout 递归轮询的说法，正确的是？',
                options: [
                    'setInterval 会等上一次请求完成再发下一次',
                    'setInterval 固定间隔发请求，上一次没回来也会继续发，请求慢时可能堆积；用 setTimeout 在上一次查询完成后再安排下一次，可以避免堆积',
                    'setTimeout 只能执行一次，不能用来做轮询',
                    'setInterval 比 setTimeout 更省资源，任何场景都该用 setInterval'
                ],
                answer: 1,
                explain: 'setInterval 按固定时间发，不考虑上一次是否完成，接口慢时会雪崩式堆积；setTimeout 递归写法是「查完 → 再等 2 秒 → 查下一次」，节奏更可控（同理，停止时用 clearTimeout 清掉保存的 ID）。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '同学把 let timer = setInterval(checkOrder, 2000) 写在了一个普通函数 startPolling() 里面，结果在 onUnmounted 里没法 clearInterval(timer)。问题出在哪、怎么改？',
                options: [
                    'setInterval 不能写在函数里，只能写在 onMounted 顶层',
                    'onUnmounted 里不能调用 clearInterval，只能用 clearTimeout',
                    '需要在 onUnmounted 里重新调用一次 startPolling 才能停止',
                    'timer 是函数内部局部变量，外面拿不到；应把 timer 声明在 setup 顶层（如 let timer = null），startPolling 里给它赋值，停止和 onUnmounted 就能拿到同一个 ID 清理'
                ],
                answer: 3,
                explain: '清理定时器要用到 setInterval 返回的那个 ID，所以 timer 必须放在 setup 顶层或 ref 里，让启动函数、停止函数和 onUnmounted 共享；写成 startPolling 内部局部变量，外面根本拿不到，也就清不掉。'
            }
        ]
    },
    'p7-4': {
        title: '用 axios 并发请求菜单与桌台信息',
        topics: {
            A: 'Promise.all 并发请求',
            B: '并发加载的合并渲染与状态'
        },
        questions: [
            /* ---------- A Promise.all 并发请求 ---------- */
            {
                id: 'A1', topic: 'A',
                stem: '点餐页要同时拿到菜单（GET /api/menu）和桌台信息（GET /api/table/8），下面哪种写法能让两个请求真正同时发出去？',
                options: [
                    'const menu = await axios.get("/api/menu"); const table = await axios.get("/api/table/8");',
                    'const results = await Promise.all([axios.get("/api/menu"), axios.get("/api/table/8")]);',
                    'const results = await Promise.all(axios.get("/api/menu"), axios.get("/api/table/8"));',
                    'const results = Promise.all([axios.get("/api/menu"), axios.get("/api/table/8")]);'
                ],
                answer: 1,
                explain: 'Promise.all 接收一个「装着 Promise 的数组」：数组里第一个 axios.get 一执行请求就发出去了，紧接着第二个也发出去，两个同时在飞。选项 A 是两个 await 接龙，必须等第一个回来才发第二个，是串行；选项 C 少写了数组方括号；选项 D 漏了 await，results 是 Promise 不是结果数组。'
            },
            {
                id: 'A2', topic: 'A',
                stem: 'await Promise.all([axios.get("/api/menu"), axios.get("/api/table/8")]) 得到的结果数组，顺序是？',
                options: [
                    '谁先回来谁在前，按接口响应快慢排',
                    '按接口地址的字母顺序排',
                    '固定先菜单、再桌台，和传入顺序无关',
                    '和传入顺序完全一致：results[0] 是菜单的响应，results[1] 是桌台的响应'
                ],
                answer: 3,
                explain: 'Promise.all 的结果数组按「传入时的顺序」排，不是按谁先回来。就算桌台接口 300 毫秒就回来了、菜单要 600 毫秒，results[0] 依然是菜单，results[1] 依然是桌台，所以按下标取数据不会乱。'
            },
            {
                id: 'A3', topic: 'A',
                stem: '桌台接口 300 毫秒就回来了，菜单接口要 600 毫秒。用 await Promise.all([...]) 之后，紧接着的下一行代码大概什么时候执行？',
                options: [
                    '等最慢的菜单也回来（约 600 毫秒）之后才继续向下走，先回来的桌台结果会先存着',
                    '最快的桌台一回来（约 300 毫秒）就继续向下走',
                    '两个请求各自跑各自的，后面的代码不等它们',
                    '会一直卡住，因为两个接口返回时间不同步'
                ],
                answer: 0,
                explain: 'Promise.all 的规则是「全部成功才算成功」，并且把结果按传入顺序凑成数组一起给你。所以要等最慢的那个也回来，await 后面的代码才继续执行；快的结果不会丢，只是先存着等慢的。'
            },
            {
                id: 'A4', topic: 'A',
                stem: '菜单接口要 1 秒，桌台接口也要 1 秒。改成用 Promise.all 并发请求后，拿到两个数据的总耗时大约是？',
                options: [
                    '约 2 秒，两个接口的时间要加起来',
                    '0 秒，因为两个请求是同时发出去的',
                    '约 1 秒，两个请求同时在飞，总时间取决于最慢的那个',
                    '约 0.5 秒，并发会把请求时间平分'
                ],
                answer: 2,
                explain: '两个请求同时发出、同时在等服务器，总耗时由最慢的那个决定，大约是 1 秒；要是写两个 await 串行等，才是 1+1=2 秒。并发不会让单个请求变快，只是把两段等待时间叠在一起用。'
            },
            {
                id: 'A5', topic: 'A',
                stem: '写了 const results = Promise.all([axios.get("/api/menu"), axios.get("/api/table/8")]); 就马上读 results[0].data，会发生什么？',
                options: [
                    '读不到数据：results 还是 Promise 对象，results[0] 是 undefined，再取 .data 会报错',
                    '正常拿到菜单数据，写不写 await 都一样',
                    'results 是数组，但两个元素都是 undefined',
                    '代码会一直停在这一行，等接口返回后再继续'
                ],
                answer: 0,
                explain: 'Promise.all 返回的也是 Promise，不写 await 拿到的就还是这个 Promise 本身，它没有 [0] 这种下标，results[0] 是 undefined，读 .data 直接报错。记住：await Promise.all([...]) 才能拿到结果数组。'
            },

            /* ---------- B 并发加载的合并渲染与状态 ---------- */
            {
                id: 'B1', topic: 'B',
                stem: '并发加载函数里 loading 应该怎么写，才能保证接口失败时页面不会一直卡在「加载中…」？',
                options: [
                    '请求前 loading.value = true，请求成功后 loading.value = false，失败时不用管',
                    '请求前 loading.value = true，请求结束后（放在 finally 里）不管成功失败都 loading.value = false',
                    '请求前 loading.value = false，请求结束后再改成 true',
                    '不用 loading，v-if 会自动判断请求有没有完成'
                ],
                answer: 1,
                explain: 'loading 的规律是「开始请求打开，请求结束关掉」。接口失败时 try 里后面的代码不会执行，所以关 loading 这一句必须写在 finally 里（或 try/catch 之后），保证成功失败都会走到；写在 try 末尾的话，一失败页面就永远转圈。'
            },
            {
                id: 'B2', topic: 'B',
                stem: '用 Promise.all 同时请求菜单和桌台，菜单成功、桌台 500 失败。接下来会怎样？',
                options: [
                    'Promise.all 只返回成功的那一个，菜单数据照常拿到',
                    '桌台的失败被忽略，等菜单回来就当作成功',
                    '两个请求都算失败，连菜单数据也拿不到',
                    '只要有一个请求失败，整个 Promise.all 就 reject，直接跳到 catch 统一提示'
                ],
                answer: 3,
                explain: 'Promise.all 是「一荣俱荣、一损俱损」：全部成功才成功；只要其中任何一个 reject，整体立刻 reject，await 的地方抛错跳到 catch。所以两个请求的失败可以用一个 catch 统一处理。'
            },
            {
                id: 'B3', topic: 'B',
                stem: '桌台接口失败了（菜单其实成功了）。在 catch 里给出提示之后，页面怎么处理最合适？',
                options: [
                    '把只有菜单、桌台空着的数据继续渲染出来，当作正常页面',
                    '把菜单也清空，页面什么都不显示，让用户自己刷新',
                    '整块显示错误提示（比如「桌台信息加载失败，请稍后重试」），不要把只回来一半的数据当成完整页面渲染，等重新加载成功再一起显示',
                    '忽略错误，让页面一直保持「加载中…」的画面'
                ],
                answer: 2,
                explain: '两个接口是一起等的，缺了桌台用户就不知道自己在哪张桌点餐，把半成品当完整页面渲染容易出问题（桌号空白还照样显示菜单）。正确做法是模板用 v-else-if 显示统一错误提示，内容区先不渲染，等重试成功后菜单和桌台一起出来。'
            },
            {
                id: 'B4', topic: 'B',
                stem: 'const results = await Promise.all([axios.get("/api/menu"), axios.get("/api/table/8")]); 下面取数据的写法正确的是？',
                options: [
                    'menu.value = results[0].data.data; table.value = results[1].data.data;',
                    'menu.value = results[1].data.data; table.value = results[0].data.data;',
                    'menu.value = results.menu.data; table.value = results.table.data;',
                    'menu.value = results[0].data; table.value = results[1].data;'
                ],
                answer: 0,
                explain: 'results 是数组，按下标取：第 1 个请求是菜单所以在 results[0]，第 2 个是桌台所以在 results[1]。每个元素是 axios 的响应对象，接口数据在 response.data 里，而接口格式是 { code, message, data }，还要再点一层 .data，写成 results[0].data.data。'
            },
            {
                id: 'B5', topic: 'B',
                stem: '点「模拟桌台接口失败」后页面出现错误提示，再点「重新加载」却还停在错误提示，最可能漏了哪一步？',
                options: [
                    '漏写了 finally，loading 一直没关',
                    '漏了给按钮加 disabled，按钮还能点',
                    '漏了在请求开始时把 error 清空（error.value = ""），并把 loading 重新打开走一遍加载流程',
                    '漏了把接口地址改成新的'
                ],
                answer: 2,
                explain: '重新加载时要先把上一次的错误提示清掉（error.value = ""）、把 loading 重新打开，请求成功后 error 是空的，模板才会从错误分支切回内容分支。如果不清空 error，就算数据回来成功了，v-else-if="error" 还成立，页面会一直卡在错误提示上。'
            }
        ]
    }
};
