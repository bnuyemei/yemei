/* 关卡数据：目标、通关要点、提示、参考代码、评测用例
 * 所有价格与文案均取自教学源文件，不得随意改动
 *
 * 按 section 分组，每个 section 的关卡 no 从 1 开始。
 * 向后兼容：window.LEVELS 默认指向 p3-1，旧代码不改也能跑。
 *
 * codeTemplate 是本关完整可运行的 Vue 页面（HTML 结构 + CSS 样式 + 根模板 + script），
 *   // TODO_A ... // TODO_A_END   标记 JS 计算属性挖空位置
 *   {{ TODO_B }}                   标记模板绑定挖空位置
 * 学生可以把整份代码复制到 IDE 里开发，写完后整块粘回来即可。
 * 模板用的是根目录的 in-DOM 模板（<div id="app">），不涉及组件化、工程化。
 * 评测骨架（public/levels/levelN.html）保持原样，由 runner.js 拼完整代码 eval。
 */

/* ==================== p3-1：计算属性 ==================== */
const P3_1_LEVELS = [
    {
        no: 1,
        title: '查出选中的快递类型',
        prop: 'typeLabel',
        file: 'level1.html',
        targetSrc: '/previews/module1.html',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>模块1：从列表里查出选中的文字</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        label { display: block; margin: 6px 0; cursor: pointer; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 模块1：从列表里查出选中的文字</h1>

    <div id="app">
        <!-- ① 选择快递类型 -->
        <div class="card">
            <label v-for="t in expressTypes" :key="t.value">
                <input type="radio" :value="t.value" v-model="expressType" />
                {{ t.label }}（{{ t.tip }}）
            </label>
        </div>

        <!-- ② 面单显示位置：把下面的 TODO_B 改成你的计算属性名 -->
        <div class="card">
            当前快递类型：<span class="result" data-check="typeLabel">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：单选绑定的是 value（代号），计算属性负责把代号翻译成显示文字；模板里直接写名字，不用加括号。</p>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, computed } = Vue;

        createApp({
            setup() {
                const expressType = ref("standard");
                const expressTypes = ref([
                    { value: "standard", label: "标准快递", tip: "3-4 天" },
                    { value: "urgent", label: "加急快递", tip: "1-2 天" },
                    { value: "nextday", label: "次日达", tip: "次日送达" }
                ]);

                // TODO_A 在这里写你的计算属性：变量名用任务要求里的那个，用 computed 创建；写在本页任意位置都有效
                // TODO_A_END

                return { expressType, expressTypes, typeLabel };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '根据选中的快递类型代号，查出对应的中文名称',
        points: [
            '单选题 v-model 绑定的是 value（代号），不是显示文字',
            '计算属性负责把代号翻译成面单上的中文'
        ],
        codePre: 'const expressType = ref("standard");\n' +
            'const expressTypes = ref([\n' +
            '    { value: "standard", label: "标准快递", tip: "3-4 天" },\n' +
            '    { value: "urgent", label: "加急快递", tip: "1-2 天" },\n' +
            '    { value: "nextday", label: "次日达", tip: "次日送达" }\n' +
            ']);\n\n' +
            '// ① 计算属性创建处：根据 expressType 从 expressTypes 里查出对应的 label',
        codePost: '\n\nreturn { expressType, expressTypes, typeLabel };',
        tplPre: '<span class="result" data-check="typeLabel">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: '先想一想：选中的只是一个代号（standard / urgent / nextday），你要拿着这个代号去 expressTypes 列表里挨个比对，找到那一项之后，把它的 label 返回出去。一个都没找到就返回空字符串。',
            2: 'const typeLabel = computed(function () {\n    for (let i in expressTypes.value) {\n        if (____________) {\n            return expressTypes.value[i].label;\n        }\n    }\n    return "";\n});\n\n模板里写：typeLabel（只写名字，不加 {{ }}）',
            3: 'const typeLabel = computed(function () {\n    for (let i in expressTypes.value) {\n        if (expressTypes.value[i].value === expressType.value) {\n            return expressTypes.value[i].label;\n        }\n    }\n    return "";\n});\n\n模板里写：typeLabel'
        },
        bAnswer: 'typeLabel',
        react: function (t) { t.expressType.value = 'urgent'; },
        cases: [
            { name: '选标准快递', set: function (t) { t.expressType.value = 'standard'; }, expect: '标准快递' },
            { name: '选加急快递', set: function (t) { t.expressType.value = 'urgent'; }, expect: '加急快递' },
            { name: '选次日达', set: function (t) { t.expressType.value = 'nextday'; }, expect: '次日达' },
            { name: '代号不存在时为空', set: function (t) { t.expressType.value = 'unknown'; }, expect: '' }
        ]
    },
    {
        no: 2,
        title: '拼接目的地地址',
        prop: 'destAddress',
        file: 'level2.html',
        targetSrc: '/previews/module2.html',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>模块2：拼接目的地地址</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        label { display: block; margin: 6px 0; cursor: pointer; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 模块2：拼接目的地地址</h1>

    <div id="app">
        <div class="card">
            <label>
                目的地省份：
                <select v-model="province">
                    <option value="">请选择省份</option>
                    <option v-for="p in provinces" :key="p" :value="p">{{ p }}</option>
                </select>
            </label>
            <label>
                详细地址：<input type="text" v-model.trim="address" placeholder="市 / 区 / 街道 / 门牌号" style="width: 240px" />
            </label>
        </div>

        <!-- 面单显示位置：把下面的 TODO_B 改成你的计算属性名 -->
        <div class="card">
            面单上的目的地：<span class="result" data-check="destAddress">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：怎么拼、缺了怎么显示，逻辑全写在计算属性里，模板只留一个显示位置；省份没选时也能正常显示地址。</p>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, computed } = Vue;

        createApp({
            setup() {
                const province = ref("");
                const address = ref("");
                const provinces = ref(["广东省", "浙江省", "江苏省", "四川省", "北京市", "上海市"]);

                // TODO_A 在这里写你的计算属性：变量名用任务要求里的那个，用 computed 创建；写在本页任意位置都有效
                // TODO_A_END

                return { province, address, provinces, destAddress };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '把省份和详细地址拼成面单上的目的地',
        points: [
            '省份没选、只填了地址时，也要能显示地址',
            '什么都没填时才显示"未填写"'
        ],
        codePre: 'const province = ref("");\n' +
            'const address = ref("");\n' +
            'const provinces = ref(["广东省", "浙江省", "江苏省", "四川省", "北京市", "上海市"]);\n\n' +
            '// ① 计算属性创建处：拼接省份和详细地址',
        codePost: '\n\nreturn { province, address, provinces, destAddress };',
        tplPre: '<span class="result" data-check="destAddress">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: '分两步想：① 有没有详细地址？有地址时，省份有值就"省份 + 空格 + 地址"，省份为空就只显示地址。② 没有地址时，省份有值就显示省份，两个都空就显示"未填写"。',
            2: 'const destAddress = computed(function () {\n    if (address.value) {\n        return ____________;\n    }\n    return ____________;\n});\n\n模板里写：destAddress',
            3: 'const destAddress = computed(function () {\n    if (address.value) {\n        return province.value ? province.value + " " + address.value : address.value;\n    }\n    return province.value || "未填写";\n});\n\n模板里写：destAddress'
        },
        bAnswer: 'destAddress',
        react: function (t) { t.address.value = '测试路 1 号'; },
        cases: [
            {
                name: '省份 + 地址',
                set: function (t) { t.province.value = '广东省'; t.address.value = '天河路1号'; },
                expect: '广东省 天河路1号'
            },
            {
                name: '省份为空，只填地址',
                set: function (t) { t.province.value = ''; t.address.value = '天河路1号'; },
                expect: '天河路1号'
            },
            {
                name: '地址为空，只选省份',
                set: function (t) { t.province.value = '浙江省'; t.address.value = ''; },
                expect: '浙江省'
            },
            {
                name: '都为空',
                set: function (t) { t.province.value = ''; t.address.value = ''; },
                expect: '未填写'
            }
        ]
    },
    {
        no: 3,
        title: '计算运费',
        prop: 'postage',
        file: 'level3.html',
        targetSrc: '/previews/module3.html',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>模块3：计算运费</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        label { display: block; margin: 6px 0; cursor: pointer; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 模块3：计算运费</h1>

    <div id="app">
        <div class="card">
            <label v-for="t in expressTypes" :key="t.value">
                <input type="radio" :value="t.value" v-model="expressType" />
                {{ t.label }}（首重 ¥{{ t.first }} / 续重 ¥{{ t.next }}/kg）
            </label>
            <label>
                预计重量：<input type="number" v-model.number="weight" min="0" step="0.5" placeholder="单位：kg" style="width: 120px" /> kg
            </label>
        </div>

        <!-- 运费显示位置：把下面的 TODO_B 改成你的计算属性名 -->
        <div class="card">
            运费：<span class="result" data-check="postage">¥{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：运费同时依赖"快递类型"和"重量"两个数据，任何一个变了都会重新计算；不满 1 kg 按首重算，超出部分不足 1 kg 按 1 kg 算。</p>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, computed } = Vue;

        createApp({
            setup() {
                const expressType = ref("standard");
                const expressTypes = ref([
                    { value: "standard", label: "标准快递", first: 8, next: 2 },
                    { value: "urgent", label: "加急快递", first: 12, next: 4 },
                    { value: "nextday", label: "次日达", first: 15, next: 5 }
                ]);
                const weight = ref(1);

                // TODO_A 在这里写你的计算属性：变量名用任务要求里的那个，用 computed 创建；写在本页任意位置都有效
                // TODO_A_END

                return { expressType, expressTypes, weight, postage };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '按快递类型和重量算出运费',
        points: [
            '运费同时依赖快递类型和重量两个数据',
            '不超过 1kg 只收首重；超出部分不足 1kg 按 1kg 算'
        ],
        codePre: 'const expressType = ref("standard");\n' +
            'const expressTypes = ref([\n' +
            '    { value: "standard", label: "标准快递", first: 8, next: 2 },\n' +
            '    { value: "urgent", label: "加急快递", first: 12, next: 4 },\n' +
            '    { value: "nextday", label: "次日达", first: 15, next: 5 }\n' +
            ']);\n' +
            'const weight = ref(1);\n\n' +
            '// ① 计算属性创建处：先找类型，再按重量算钱',
        codePost: '\n\nreturn { expressType, expressTypes, weight, postage };',
        tplPre: '¥{{ ',
        tplPost: ' }}',
        hints: {
            1: '两步：① 先找出当前选中的快递类型对象（里面有首重 first 和续重 next）；② 再看重量：小于等于 0 返回 0；不超过 1kg 返回首重；超过 1kg 就是"首重 + 超出部分向上取整 × 续重"。',
            2: 'const postage = computed(function () {\n    let type = expressTypes.value[0];\n    for (let i in expressTypes.value) {\n        if (____________) { type = expressTypes.value[i]; }\n    }\n    const w = Number(weight.value);\n    if (w <= 0) { return 0; }\n    if (w <= 1) { return ____________; }\n    return type.first + Math.ceil(w - 1) * type.next;\n});\n\n模板里写：postage',
            3: 'const postage = computed(function () {\n    let type = expressTypes.value[0];\n    for (let i in expressTypes.value) {\n        if (expressTypes.value[i].value === expressType.value) {\n            type = expressTypes.value[i];\n        }\n    }\n    const w = Number(weight.value);\n    if (w <= 0) {\n        return 0;\n    }\n    if (w <= 1) {\n        return type.first;\n    }\n    return type.first + Math.ceil(w - 1) * type.next;\n});\n\n模板里写：postage'
        },
        bAnswer: 'postage',
        react: function (t) { t.weight.value = 5; },
        cases: [
            { name: '重量 0', set: function (t) { t.expressType.value = 'standard'; t.weight.value = 0; }, expect: '0' },
            { name: '重量 0.8（只收首重）', set: function (t) { t.expressType.value = 'standard'; t.weight.value = 0.8; }, expect: '8' },
            { name: '重量刚好 1kg', set: function (t) { t.expressType.value = 'standard'; t.weight.value = 1; }, expect: '8' },
            { name: '标快 3.5kg = 8 + 3×2', set: function (t) { t.expressType.value = 'standard'; t.weight.value = 3.5; }, expect: '14' },
            { name: '加急 3.5kg = 12 + 3×4', set: function (t) { t.expressType.value = 'urgent'; t.weight.value = 3.5; }, expect: '24' }
        ]
    },
    {
        no: 4,
        title: '生成计费说明',
        prop: 'postageDetail',
        file: 'level4.html',
        targetSrc: '/previews/module4.html',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>模块4：生成计费说明</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        label { display: block; margin: 6px 0; cursor: pointer; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 模块4：生成计费说明</h1>

    <div id="app">
        <div class="card">
            <label v-for="t in expressTypes" :key="t.value">
                <input type="radio" :value="t.value" v-model="expressType" />
                {{ t.label }}（首重 ¥{{ t.first }} / 续重 ¥{{ t.next }}/kg）
            </label>
            <label>
                预计重量：<input type="number" v-model.number="weight" min="0" step="0.5" placeholder="单位：kg" style="width: 120px" /> kg
            </label>
        </div>

        <!-- 计费说明显示位置：把下面的 TODO_B 改成你的计算属性名 -->
        <div class="card">
            计费说明：<span class="result" data-check="postageDetail">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：计算属性不只能算数字，也能返回一段文字，文字内容会跟着数据自动更新。</p>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, computed } = Vue;

        createApp({
            setup() {
                const expressType = ref("standard");
                const expressTypes = ref([
                    { value: "standard", label: "标准快递", first: 8, next: 2 },
                    { value: "urgent", label: "加急快递", first: 12, next: 4 },
                    { value: "nextday", label: "次日达", first: 15, next: 5 }
                ]);
                const weight = ref(1);

                // TODO_A 在这里写你的计算属性：变量名用任务要求里的那个，用 computed 创建；写在本页任意位置都有效
                // TODO_A_END

                return { expressType, expressTypes, weight, postageDetail };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '用一句话说明这笔运费是怎么算出来的',
        points: [
            '计算属性也能返回一段文字',
            '意思说对就行：空格、标点随意，换个说法也算对，只要快递类型、金额、份数这些数字都对'
        ],
        codePre: 'const expressType = ref("standard");\n' +
            'const expressTypes = ref([\n' +
            '    { value: "standard", label: "标准快递", first: 8, next: 2 },\n' +
            '    { value: "urgent", label: "加急快递", first: 12, next: 4 },\n' +
            '    { value: "nextday", label: "次日达", first: 15, next: 5 }\n' +
            ']);\n' +
            'const weight = ref(1);\n\n' +
            '// ① 计算属性创建处：返回一句计费说明',
        codePost: '\n\nreturn { expressType, expressTypes, weight, postageDetail };',
        tplPre: '{{ ',
        tplPost: ' }}',
        hints: {
            1: '还是先找类型、再判断重量，只不过这次返回的是文字。三种情况：① 重量为 0："重量未填写，运费暂按 0 元估算"；② 不超过 1kg：类型名 + "：首重 X 元（W kg 未超 1 kg）"；③ 超过 1kg：类型名 + "：首重 X 元 + 续重 Y 元/kg × N kg"，N 是向上取整后的续重份数。',
            2: 'const postageDetail = computed(function () {\n    let type = expressTypes.value[0];\n    for (let i in expressTypes.value) {\n        if (expressTypes.value[i].value === expressType.value) { type = expressTypes.value[i]; }\n    }\n    const w = Number(weight.value);\n    if (w <= 0) {\n        return "重量未填写，运费暂按 0 元估算";\n    }\n    if (w <= 1) {\n        return ____________;\n    }\n    return ____________;\n});\n\n模板里写：postageDetail',
            3: 'const postageDetail = computed(function () {\n    let type = expressTypes.value[0];\n    for (let i in expressTypes.value) {\n        if (expressTypes.value[i].value === expressType.value) {\n            type = expressTypes.value[i];\n        }\n    }\n    const w = Number(weight.value);\n    if (w <= 0) {\n        return "重量未填写，运费暂按 0 元估算";\n    }\n    if (w <= 1) {\n        return type.label + "：首重 " + type.first + " 元（" + w + " kg 未超 1 kg）";\n    }\n    return type.label + "：首重 " + type.first + " 元 + 续重 " + type.next + " 元/kg × " + Math.ceil(w - 1) + " kg";\n});\n\n模板里写：postageDetail'
        },
        bAnswer: 'postageDetail',
        react: function (t) { t.weight.value = 4; },
        cases: [
            {
                name: '重量 0 的说明',
                set: function (t) { t.expressType.value = 'standard'; t.weight.value = 0; },
                expect: '重量未填写，运费暂按 0 元估算',
                numbers: [0],
                words: ['重量', '运费']
            },
            {
                name: '标快 0.8kg 的说明',
                set: function (t) { t.expressType.value = 'standard'; t.weight.value = 0.8; },
                expect: '标准快递：首重 8 元（0.8 kg 未超 1 kg）',
                numbers: [8, 0.8, 1],
                words: ['标准快递', '首重']
            },
            {
                name: '标快 3.5kg 的说明',
                set: function (t) { t.expressType.value = 'standard'; t.weight.value = 3.5; },
                expect: '标准快递：首重 8 元 + 续重 2 元/kg × 3 kg',
                numbers: [8, 2, 3],
                words: ['标准快递', '首重', '续重']
            },
            {
                name: '加急 2kg 的说明',
                set: function (t) { t.expressType.value = 'urgent'; t.weight.value = 2; },
                expect: '加急快递：首重 12 元 + 续重 4 元/kg × 1 kg',
                numbers: [12, 4, 1],
                words: ['加急快递', '首重', '续重']
            }
        ]
    },
    {
        no: 5,
        title: '累加增值服务费',
        prop: 'serviceFee',
        file: 'level5.html',
        targetSrc: '/previews/module5.html',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>模块5：累加增值服务费</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        label { display: block; margin: 6px 0; cursor: pointer; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 模块5：累加增值服务费</h1>

    <div id="app">
        <div class="card">
            <label v-for="s in serviceOptions" :key="s.name">
                <input type="checkbox" :value="s.name" v-model="extraServices" />
                {{ s.name }}（¥{{ s.price }}）
            </label>
        </div>

        <!-- 增值服务费显示位置：把下面的 TODO_B 改成你的计算属性名 -->
        <div class="card">
            增值服务费：<span class="result" data-check="serviceFee">¥{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：计算属性可以依赖数组，选中的服务挨个去价格表里查价、累加；服务和价格写在同一个对象里，不用维护两份数据。</p>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, computed } = Vue;

        createApp({
            setup() {
                const extraServices = ref([]);
                const serviceOptions = ref([
                    { name: "签收回执", price: 3 },
                    { name: "包装服务", price: 5 },
                    { name: "代收货款", price: 8 },
                    { name: "定时配送", price: 4 }
                ]);

                // TODO_A 在这里写你的计算属性：变量名用任务要求里的那个，用 computed 创建；写在本页任意位置都有效
                // TODO_A_END

                return { extraServices, serviceOptions, serviceFee };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '把勾选的增值服务价格累加起来',
        points: [
            '计算属性可以依赖数组',
            '服务名和价格写在同一个对象里，查价时不用维护两份数据'
        ],
        codePre: 'const extraServices = ref([]);\n' +
            'const serviceOptions = ref([\n' +
            '    { name: "签收回执", price: 3 },\n' +
            '    { name: "包装服务", price: 5 },\n' +
            '    { name: "代收货款", price: 8 },\n' +
            '    { name: "定时配送", price: 4 }\n' +
            ']);\n\n' +
            '// ① 计算属性创建处：勾选服务逐个查价后累加',
        codePost: '\n\nreturn { extraServices, serviceOptions, serviceFee };',
        tplPre: '¥{{ ',
        tplPost: ' }}',
        hints: {
            1: '勾选的结果是一个服务名数组。外层循环遍历选中的服务名，内层循环去 serviceOptions 里找同名的那一项，找到就把 price 累加到总和里。',
            2: 'const serviceFee = computed(function () {\n    let sum = 0;\n    for (let i in extraServices.value) {\n        const name = extraServices.value[i];\n        for (let j in serviceOptions.value) {\n            if (____________) {\n                sum = sum + ____________;\n            }\n        }\n    }\n    return sum;\n});\n\n模板里写：serviceFee',
            3: 'const serviceFee = computed(function () {\n    let sum = 0;\n    for (let i in extraServices.value) {\n        const name = extraServices.value[i];\n        for (let j in serviceOptions.value) {\n            if (serviceOptions.value[j].name === name) {\n                sum = sum + serviceOptions.value[j].price;\n            }\n        }\n    }\n    return sum;\n});\n\n模板里写：serviceFee'
        },
        bAnswer: 'serviceFee',
        react: function (t) { t.extraServices.value = ['包装服务']; },
        cases: [
            { name: '一个都不勾', set: function (t) { t.extraServices.value = []; }, expect: '0' },
            { name: '只勾签收回执', set: function (t) { t.extraServices.value = ['签收回执']; }, expect: '3' },
            {
                name: '勾签收回执 + 代收货款',
                set: function (t) { t.extraServices.value = ['签收回执', '代收货款']; },
                expect: '11'
            },
            {
                name: '全部勾选',
                set: function (t) { t.extraServices.value = ['签收回执', '包装服务', '代收货款', '定时配送']; },
                expect: '20'
            }
        ]
    },
    {
        no: 6,
        title: '总费用链式派生',
        prop: 'totalFee',
        file: 'level6.html',
        targetSrc: '/previews/module6.html',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>模块6：总费用（计算属性依赖计算属性）</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        label { display: block; margin: 6px 0; cursor: pointer; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 模块6：总费用 = 运费 + 服务费</h1>

    <div id="app">
        <div class="card">
            <label v-for="t in expressTypes" :key="t.value">
                <input type="radio" :value="t.value" v-model="expressType" />
                {{ t.label }}（¥{{ t.price }}）
            </label>
            <label v-for="s in serviceOptions" :key="s.name">
                <input type="checkbox" :value="s.name" v-model="extraServices" />
                {{ s.name }}（¥{{ s.price }}）
            </label>
        </div>

        <div class="card">
            <p>运费：¥{{ postage }}</p>
            <p>增值服务费：¥{{ serviceFee }}</p>
            <!-- 总费用显示位置：把下面的 TODO_B 改成你的计算属性名 -->
            <p class="result" data-check="totalFee">预计总费用：¥{{ TODO_B }}</p>
        </div>

        <p class="tip">通关要点：totalFee 依赖另外两个计算属性，postage 或 serviceFee 一变，totalFee 自动跟着重算，不用手动算、也不用侦听器。</p>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, computed } = Vue;

        createApp({
            setup() {
                const expressType = ref("standard");
                const expressTypes = ref([
                    { value: "standard", label: "标准快递", price: 8 },
                    { value: "urgent", label: "加急快递", price: 12 },
                    { value: "nextday", label: "次日达", price: 15 }
                ]);
                const extraServices = ref([]);
                const serviceOptions = ref([
                    { name: "签收回执", price: 3 },
                    { name: "包装服务", price: 5 },
                    { name: "代收货款", price: 8 },
                    { name: "定时配送", price: 4 }
                ]);

                // 下面两个计算属性已经写好了，直接引用即可
                const postage = computed(function () {
                    for (let i in expressTypes.value) {
                        if (expressTypes.value[i].value === expressType.value) {
                            return expressTypes.value[i].price;
                        }
                    }
                    return 0;
                });

                const serviceFee = computed(function () {
                    let sum = 0;
                    for (let i in extraServices.value) {
                        for (let j in serviceOptions.value) {
                            if (serviceOptions.value[j].name === extraServices.value[i]) {
                                sum = sum + serviceOptions.value[j].price;
                            }
                        }
                    }
                    return sum;
                });

                // TODO_A 在这里写你的计算属性：变量名用任务要求里的那个，用 computed 创建；写在本页任意位置都有效
                // TODO_A_END

                return { expressType, expressTypes, extraServices, serviceOptions, postage, serviceFee, totalFee };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '用已有的 postage 和 serviceFee 算出总费用',
        points: [
            'totalFee 依赖另外两个计算属性',
            '上游计算属性一变，下游自动重算，不用侦听器'
        ],
        requireRefs: ['postage.value', 'serviceFee.value'],
        codePre: 'const expressType = ref("standard");\n' +
            'const expressTypes = ref([\n' +
            '    { value: "standard", label: "标准快递", price: 8 },\n' +
            '    { value: "urgent", label: "加急快递", price: 12 },\n' +
            '    { value: "nextday", label: "次日达", price: 15 }\n' +
            ']);\n' +
            'const extraServices = ref([]);\n' +
            'const serviceOptions = ref([\n' +
            '    { name: "签收回执", price: 3 },\n' +
            '    { name: "包装服务", price: 5 },\n' +
            '    { name: "代收货款", price: 8 },\n' +
            '    { name: "定时配送", price: 4 }\n' +
            ']);\n\n' +
            '// 下面两个计算属性已经写好了，直接引用即可\n' +
            'const postage = computed(function () {\n' +
            '    for (let i in expressTypes.value) {\n' +
            '        if (expressTypes.value[i].value === expressType.value) {\n' +
            '            return expressTypes.value[i].price;\n' +
            '        }\n' +
            '    }\n' +
            '    return 0;\n' +
            '});\n\n' +
            'const serviceFee = computed(function () {\n' +
            '    let sum = 0;\n' +
            '    for (let i in extraServices.value) {\n' +
            '        for (let j in serviceOptions.value) {\n' +
            '            if (serviceOptions.value[j].name === extraServices.value[i]) {\n' +
            '                sum = sum + serviceOptions.value[j].price;\n' +
            '            }\n' +
            '        }\n' +
            '    }\n' +
            '    return sum;\n' +
            '});\n\n' +
            '// ① 计算属性创建处：总费用 = 运费 + 服务费',
        codePost: '\n\nreturn { expressType, expressTypes, extraServices, serviceOptions, postage, serviceFee, totalFee };',
        tplPre: '¥{{ ',
        tplPost: ' }}',
        hints: {
            1: '这一关不用重新算运费和服务费，直接把上面两个计算属性的结果加起来。注意：在 script 里读取计算属性的值，要写 .value。',
            2: 'const totalFee = computed(function () {\n    return ____________ + ____________;\n});\n\n模板里写：totalFee',
            3: 'const totalFee = computed(function () {\n    return postage.value + serviceFee.value;\n});\n\n模板里写：totalFee'
        },
        bAnswer: 'totalFee',
        react: function (t) { t.expressType.value = 'nextday'; },
        cases: [
            {
                name: '标准快递，不要服务',
                set: function (t) { t.expressType.value = 'standard'; t.extraServices.value = []; },
                expect: '8'
            },
            {
                name: '标准快递 + 签收回执',
                set: function (t) { t.expressType.value = 'standard'; t.extraServices.value = ['签收回执']; },
                expect: '11'
            },
            {
                name: '加急 + 签收回执 + 代收货款',
                set: function (t) { t.expressType.value = 'urgent'; t.extraServices.value = ['签收回执', '代收货款']; },
                expect: '23'
            },
            {
                name: '次日达 + 包装服务 + 定时配送',
                set: function (t) { t.expressType.value = 'nextday'; t.extraServices.value = ['包装服务', '定时配送']; },
                expect: '24'
            }
        ]
    }
];

/* ==================== p3-3：生命周期函数 ==================== */
const P3_3_LEVELS = [
    {
        no: 1,
        title: '挂载时自动带出上次寄件人',
        prop: 'senderName',
        file: 'level3-1.html',
        targetSrc: '/previews/p3-3-module1.html',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>第 1 关 · 挂载时自动带出上次寄件人</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; font-weight: 700; }
        .row { display: flex; padding: 5px 0; font-size: 13px; }
        .row .k { width: 78px; color: #93A8A3; flex: 0 0 auto; }
        .result { color: #E8574F; font-weight: 700; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 6px; }
    </style>
</head>
<body>
<div class="wrap" id="app">
    <div class="panel">
        <h3>快递寄件工作台</h3>
        <div class="row"><span class="k">收件人</span><span class="result" data-check="senderName">{{ TODO_B }} · {{ sender.phone || '未填' }}</span></div>
        <div class="row"><span class="k">电话</span><span>{{ sender.phone || '—' }}</span></div>
        <div class="row"><span class="k">地址</span><span>{{ sender.address || '—' }}</span></div>
        <p class="tip">页面刚打开时，把"上次寄件人"的姓名自动带出来——这就是 onMounted 的典型用法：<b>做初始化</b>。</p>
    </div>
</div>
<script src="../vue.global.js"></script>
<script>
const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        const sender = ref({ name: "", phone: "", address: "" });
        const lastSender = { name: "张明", phone: "138 0013 8000", address: "广东省 深圳市 南山区 科技园 1 号" };

        // TODO_A 在这里用 onMounted 把 lastSender 的姓名、电话、地址赋给 sender
        // TODO_A_END

        return { sender };
    }
}).mount("#app");
</script>
</body>
</html>`,
        goal: '页面挂载后，把"上次寄件人"的信息自动填入表单',
        points: [
            'onMounted 在页面渲染完成后自动执行一次',
            '把 lastSender 的三项赋给 sender，模板会自动更新'
        ],
        codePre: 'const sender = ref({name:"", phone:"", address:""});\n' +
            'const lastSender = {name:"张明", phone:"138 0013 8000", address:"广东省 深圳市 南山区 科技园 1 号"};\n\n' +
            '// TODO ① 引入 onMounted：从 Vue 解构里把它加进来\n' +
            '// TODO ② 在 setup 里写 onMounted(function () { ... })，把 lastSender 的三项赋给 sender',
        codePost: '\n\nreturn { sender };',
        tplPre: '{{ ',
        tplPost: ' }}',
        hints: {
            1: '页面刚打开时，sender 是空的。onMounted 是"页面挂载完成后自动执行一次"的钩子。你要在这个钩子里把 lastSender 的三个字段逐个赋给 sender。',
            2: 'const { createApp, ref, onMounted } = Vue;\n\n// ... 数据声明 ...\n\nonMounted(function () {\n    sender.value.name = lastSender.name;\n    sender.value.phone = lastSender.phone;\n    sender.value.address = lastSender.address;\n});',
            3: '完整代码：\nonMounted(function () {\n    sender.value.name = lastSender.name;\n    sender.value.phone = lastSender.phone;\n    sender.value.address = lastSender.address;\n});\n\n模板里：{{ sender.name }}'
        },
        bAnswer: 'sender.name',
        react: function (t) { t.sender.value.name = "李四"; },
        cases: [
            { name: '挂载后自动带出收件人信息', set: function (t) {}, expect: '李四 · 138 0013 8000' }
        ],
        checkMounted: true,
        waitAfterReact: 30
    },
    {
        no: 2,
        title: '数据改了就记一次重绘',
        prop: 'updateCount',
        file: 'level3-2.html',
        targetSrc: '/previews/p3-3-module2.html',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>第 2 关 · 数据改了就记一次重绘</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; font-weight: 700; }
        .row { display: flex; align-items: center; padding: 5px 0; font-size: 13px; }
        .row .k { width: 78px; color: #93A8A3; flex: 0 0 auto; }
        input[type="number"] { width: 80px; padding: 3px 6px; border: 1px solid #DFEDE8; border-radius: 4px; }
        .result { color: #E8574F; font-weight: 700; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 6px; }
    </style>
</head>
<body>
<div class="wrap" id="app">
    <div class="panel">
        <h3>包裹信息</h3>
        <div class="row">
            <span class="k">件数</span>
            <input type="number" v-model.number="packageCount" min="1" /> 件
        </div>
    </div>
    <div class="panel">
        <h3>重绘计数器</h3>
        <div class="row"><span class="k">已重绘</span><span class="result" data-check="updateCount">{{ TODO_B }}</span> 次</div>
        <p class="tip">每改一次件数，onUpdated 就触发一次，计数器 +1。</p>
    </div>
</div>
<script src="../vue.global.js"></script>
<script>
const { createApp, ref, onUpdated } = Vue;

createApp({
    setup() {
        const packageCount = ref(1);
        const updateCount = ref(0);

        // TODO_A 在这里用 onUpdated 记录"件数改动次数"：只有件数真的变了才 +1，别让计数器自己触发死循环
        // TODO_A_END

        return { packageCount, updateCount };
    }
}).mount("#app");
</script>
</body>
</html>`,
        goal: '每改一次件数，onUpdated 触发一次，计数器 +1',
        points: [
            'onUpdated 在数据改变、页面重新渲染后自动执行',
            '计数器要放在 ref 里，++ 后页面会显示新值',
            '在 onUpdated 里改响应式计数器会再次触发更新，要先判断"件数是否变化"避免死循环'
        ],
        codePre: 'const packageCount = ref(1);\n' +
            'const updateCount = ref(0);\n\n' +
            '// TODO ① 引入 onUpdated：从 Vue 解构里把它加进来\n' +
            '// TODO ② 在 setup 里写 onUpdated，只有件数变了才让计数器 +1',
        codePost: '\n\nreturn { packageCount, updateCount };',
        tplPre: '',
        tplPost: '',
        hints: {
            1: 'packageCount 一变，页面就会重新渲染一次，onUpdated 随即触发。但 updateCount 本身也是响应式数据：直接写 updateCount.value++ 会再次触发更新，Vue 发现递归更新超过 100 次就会停下——你会看到计数器直接跳到 100。所以先用一个普通变量记住上次的件数，只有件数真的变了才 +1。',
            2: 'let lastCount = packageCount.value;\n\nonUpdated(function () {\n    if (packageCount.value === lastCount) return;\n    lastCount = packageCount.value;\n    updateCount.value = updateCount.value + 1;\n});',
            3: '完整代码：\nlet lastCount = packageCount.value;\n\nonUpdated(function () {\n    if (packageCount.value === lastCount) return;\n    lastCount = packageCount.value;\n    updateCount.value++;\n});'
        },
        bAnswer: 'updateCount',
        react: function (t) { t.packageCount.value = 3; },
        cases: [
            { name: '改件数后计数器加 1', set: function (t) {}, expect: '1' }
        ],
        checkUpdated: true,
        waitAfterReact: 30
    },
    {
        no: 3,
        title: '挂载时启动时钟 + 写清理钩子',
        prop: 'clockTick',
        file: 'level3-3.html',
        targetSrc: '/previews/p3-3-module3.html',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>第 3 关 · 挂载时启动时钟 + 写清理钩子</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; font-weight: 700; }
        .row { display: flex; padding: 5px 0; font-size: 13px; }
        .row .k { width: 90px; color: #93A8A3; flex: 0 0 auto; }
        .result { color: #E8574F; font-weight: 700; font-size: 15px; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 6px; }
    </style>
</head>
<body>
<div class="wrap" id="app">
    <div class="panel">
        <h3>寄件页营业时钟</h3>
        <div class="row"><span class="k">时钟跳动</span><span class="result" data-check="clockTick">{{ TODO_B }}</span></div>
        <p class="tip">onMounted 里启动 setInterval 让时钟每秒跳一次。onUnmounted 里用 clearInterval 清掉——<b>防止组件没了定时器还在后台跑（内存泄漏）</b>。</p>
    </div>
</div>
<script src="../vue.global.js"></script>
<script>
const { createApp, ref, onMounted, onUnmounted } = Vue;

createApp({
    setup() {
        let clockTimer = null;
        const clockTick = ref(0);

        // TODO_A ① onMounted 里用 setInterval 每秒让 clockTick +1；② onUnmounted 里用 clearInterval 清理
        // TODO_A_END

        return { clockTick };
    }
}).mount("#app");
</script>
</body>
</html>`,
        goal: 'onMounted 里启动定时器让时钟每秒跳一次；onUnmounted 里清掉定时器防止内存泄漏',
        points: [
            'onMounted 里启动 setInterval，onUnmounted 里 clearInterval',
            '定时器变量要声明在 setup 顶层，两个钩子都能访问',
            '内存泄漏：组件没了但定时器还在后台跑'
        ],
        codePre: 'let clockTimer = null;\nconst clockTick = ref(0);\n\n' +
            '// TODO ① 从 Vue 解构里同时引入 onMounted 和 onUnmounted\n' +
            '// TODO ② onMounted 里启动 setInterval，每秒让 clockTick +1\n' +
            '// TODO ③ onUnmounted 里 clearInterval 清掉定时器',
        codePost: '\n\nreturn { clockTick };',
        tplPre: '',
        tplPost: '',
        hints: {
            1: 'setInterval 会每隔一段时间执行一次回调。clockTick 是个 ref，每次 +1 页面就自动刷新。注意清理：组件卸载时定时器不会自动停，必须用 clearInterval 手动清。',
            2: 'const { createApp, ref, onMounted, onUnmounted } = Vue;\n\nlet clockTimer = null;\nonMounted(function () {\n    clockTimer = setInterval(function () {\n        clockTick.value++;\n    }, 1000);\n});\nonUnmounted(function () {\n    if (clockTimer) clearInterval(clockTimer);\n});',
            3: '完整代码：\nonMounted(function () {\n    clockTimer = setInterval(function () {\n        clockTick.value++;\n    }, 1000);\n});\nonUnmounted(function () {\n    if (clockTimer) clearInterval(clockTimer);\n});'
        },
        bAnswer: 'clockTick',
        react: function (t) { t.clockTick.value = 0; },
        cases: [
            { name: '时钟在走（至少跳 1 次）', set: function (t) {}, expect: '至少 1', min: 1 }
        ],
        checkMounted: true,
        checkUnmounted: true,
        waitAfterReact: 1600
    }
];

/* ==================== p4-1：组件注册（运单卡片） ====================
 * 组件关卡和计算属性关卡不一样：学生写的是「组件对象 / 注册语句 / 局部注册」，
 * 没有模板绑定那一处空，所以 kind = 'component'，判对错全靠真实挂载后读 DOM、点按钮看变化。
 * DOM 约定（骨架里已经把样式给好）：
 *   .waybill-card 卡片外层  .status 状态文字  .sign-btn 签收按钮  .waybill-list 列表外层
 */
const P4_1_LEVELS = [
    {
        no: 1,
        title: '定义运单卡组件',
        kind: 'component',
        file: 'p4-1-1.html',
        targetSrc: '/previews/p4-1-module1.html',
        prop: 'waybillCard',
        holeTip: 'setup 里的状态数据（TODO_A）、组件对象里的模板引用 id（TODO_C）、模板里的数据渲染（TODO_B）、把组件全局注册成标签（TODO_E）、根模板里的组件标签（TODO_D）',
        needC: true,
        needD: true,
        needE: true,
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 1 关 · 定义运单卡组件</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 4px; padding: 1px 8px; margin: 8px 0; }
        .waybill-card .sign-btn { margin-top: 8px; padding: 6px 13px; border: none; border-radius: 6px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单</h3>
            <div class="cards">
                <!-- TODO_D 在这里写一行组件标签，把组件用到页面上（写 <waybill-card></waybill-card>） -->
                <!-- TODO_D_END -->
            </div>
            <p class="tip">组件写好、模板接上数据、注册成标签，最后在页面里写上标签，它才会出现。</p>
        </div>
    </div>

    <!-- 模板仓库：结构已经写好了，只留数据渲染的位置给你 -->
    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <div class="no">运单号 WX20261201001</div>
            <div class="name">收件人 张明</div>
            <!-- 数据渲染位置：把 TODO_B 换成 setup 里 return 出来的数据名 -->
            <div class="status">{{ TODO_B }}</div>
            <!-- v-if 已经写好了：只有「待揽收」时才显示按钮，签收后按钮自动消失 -->
            <button v-if="status === '待揽收'" class="sign-btn" @click="sign">确认签收</button>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillCard = {
            // 模板外置：这一行要引用上面 <template> 标签的 id，把 TODO_C 换成那个 id
            template: '#TODO_C',
            setup: function () {
                // TODO_A 在这行和下面的 TODO_A_END 之间写这张卡自己的数据：
                //   ① const status = ref("待揽收");
                //   ② 写 sign 函数，把 status 改成 "已签收"
                //   ③ return 出 status 和 sign（模板里的插值和按钮都靠它）
                // TODO_A_END
            }
        };

        // 全局注册要自己写：组件不登记，页面上写了标签也不会显示
        const app = createApp({});
        // TODO_E 在这里把 WaybillCard 注册成 waybill-card 标签（格式：app.component('标签名', 组件对象);）
        // TODO_E_END
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '用模板外置的写法定义一个运单卡组件：填好模板引用、把卡片数据接上、把组件注册成标签，再在页面里写上标签，点按钮能把状态改成「已签收」',
        points: [
            'TODO_A：setup 里造 status（初始「待揽收」）和 sign 函数，最后 return 出去',
            "TODO_C：组件对象的 template 填 '#waybill-card-tpl'，照抄上面 template 标签的 id",
            'TODO_B：模板里写 {{ status }}，页面才会显示这份数据',
            "TODO_E：把组件注册成标签：app.component('waybill-card', WaybillCard);",
            'TODO_D：在根模板 .cards 里写一行 <waybill-card></waybill-card>',
            '按钮不用改：v-if 已经写好，签收后自动消失'
        ],
        hints: {
            1: '这一关结构和模板已经全部写好了，你要填五处，顺序就是它诞生的顺序：① 在 setup 里造这份数据——const status = ref("待揽收")，写 sign 函数把 status 改成"已签收"，最后 return 出 status 和 sign；② 组件对象里 template: \'#TODO_C\'，把 TODO_C 换成上面那个 <template> 标签的 id（看它 id="..." 写的是什么）；③ 模板里状态那一行现在是 {{ TODO_B }} 占位，换成 setup 里 return 出来的数据名（status）；④ 在 TODO_E 处把组件登记成标签——app.component(\'waybill-card\', WaybillCard)；⑤ 根模板的 .cards 里写一行 <waybill-card></waybill-card>，把组件摆到页面上。注册就是"把模具发下去"，不注册，页面上写的标签没人认领，不会显示。',
            2: "setup 里写：\nconst status = ref(\"待揽收\");\nfunction sign() {\n    ____________\n}\nreturn { status: status, sign: sign };\n\ntemplate: '#waybill-card-tpl'\n\n模板那一行改成：<div class=\"status\">{{ status }}</div>\n\n注册：\napp.component('waybill-card', WaybillCard);\n\n根模板里写：<waybill-card></waybill-card>",
            3: "完整写法：\n\nsetup：\nconst status = ref(\"待揽收\");\nfunction sign() {\n    status.value = \"已签收\";\n}\nreturn { status: status, sign: sign };\n\ntemplate: '#waybill-card-tpl'\n\n模板：\n<div class=\"status\">{{ status }}</div>\n\n注册：\nconst app = createApp({});\napp.component('waybill-card', WaybillCard);\napp.mount(\"#app\");\n\n根模板：<waybill-card></waybill-card>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cardsOf = function () { return doc.querySelectorAll('.waybill-card'); };
            const statusOf = function (card) {
                if (!card) return '';
                const el = card.querySelector('.status');
                const txt = el ? el.textContent : card.textContent;
                if (txt.indexOf('已签收') !== -1) return '已签收';
                if (txt.indexOf('待揽收') !== -1) return '待揽收';
                return '';
            };
            const n = cardsOf().length;
            checks.push({
                name: '渲染出 1 张运单卡',
                ok: n === 1,
                detail: n === 1 ? '卡片已出现'
                    : (n === 0 ? '一张卡都没有：先检查 TODO_E 的注册语句写没写，再看标签写没写'
                        : '现在有 ' + n + ' 张，卡片最外层 class 要用 waybill-card')
            });
            const s0 = statusOf(cardsOf()[0]);
            checks.push({
                name: '状态初始是「待揽收」',
                ok: s0 === '待揽收',
                detail: s0 ? '读到「' + s0 + '」' : '没读到状态文字，检查 .status 那一行'
            });
            const card = cardsOf()[0];
            const btn = card ? (card.querySelector('.sign-btn') || card.querySelector('button')) : null;
            if (btn) btn.click();
            await tick();
            const s1 = statusOf(cardsOf()[0]);
            let btnDetail;
            if (s1) {
                btnDetail = '点完读到「' + s1 + '」';
            } else if (!btn) {
                btnDetail = '卡片里没有按钮：按钮上的 v-if 依赖 status，先把模板里的数据名和 setup 补好';
            } else {
                btnDetail = '点完没读到状态文字';
            }
            checks.push({
                name: '点「确认签收」后变成「已签收」',
                ok: s1 === '已签收',
                detail: btnDetail
            });
            const stillHasBtn = !!(cardsOf()[0] && cardsOf()[0].querySelector('.sign-btn'));
            checks.push({
                name: '签收后按钮消失',
                ok: !stillHasBtn,
                detail: stillHasBtn ? '状态变了但按钮还在，检查模板里按钮那行的 v-if' : '按钮已隐藏，签收只能做一次'
            });
            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '运单卡组件复用',
        kind: 'component',
        file: 'p4-1-2.html',
        targetSrc: '/previews/p4-1-module2.html',
        prop: 'waybillCard',
        holeTip: '根模板里的三个组件标签（TODO_A）',
        needB: true,
        blockKey: 'A',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 2 关 · 运单卡组件复用</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 4px; padding: 1px 8px; margin: 8px 0; }
        .waybill-card .sign-btn { margin-top: 8px; padding: 6px 13px; border: none; border-radius: 6px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单</h3>
            <div class="cards">
                <!-- TODO_A 在这里写三个标签，一行一个：<waybill-card></waybill-card> -->
                <!-- TODO_A_END -->
            </div>
            <p class="tip">同一个组件，标签写几个就出现几张卡，每张卡各管各的状态。</p>
        </div>
    </div>

    <!-- 模板仓库：结构已经写好了，这一关不用改它 -->
    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <div class="no">运单号 WX20261201001</div>
            <div class="name">收件人 张明</div>
            <div class="status">{{ status }}</div>
            <button v-if="status === '待揽收'" class="sign-btn" @click="sign">确认签收</button>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        // 组件对象已经写好了，这一关不用改它：模板外置，setup 造状态
        const WaybillCard = {
            template: '#waybill-card-tpl',
            setup: function () {
                const status = ref("待揽收");
                function sign() {
                    status.value = "已签收";
                }
                return { status: status, sign: sign };
            }
        };

        // 全局注册上一关已经练过，这一关写好了：把 WaybillCard 登记成 waybill-card 标签
        const app = createApp({});
        app.component('waybill-card', WaybillCard);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '注册和模板都已经写好，这一关只做一件事：在页面上把 waybill-card 标签写三次，得到三张各管各状态的运单卡',
        points: [
            '组件已经注册好了：app.component(\'waybill-card\', WaybillCard)，标签名就是 waybill-card',
            '模板也外置好了：组件对象的 template 指向 <template id="waybill-card-tpl">',
            'TODO_A：在根模板 .cards 里写三行 <waybill-card></waybill-card>',
            '标签写几个就出现几张卡，每张卡各管各的 status：点第 1 张，另外两张不受影响'
        ],
        hints: {
            1: '这一关组件对象、模板、注册都写好了，只剩一个空：在 HTML 的 TODO_A 处把 <waybill-card></waybill-card> 写三遍。组件只登记了一次，标签写几个就复用它几次，每张卡各自拥有一份 status。',
            2: '模板里写三行：\n<waybill-card></waybill-card>\n<waybill-card></waybill-card>\n<waybill-card></waybill-card>',
            3: '完整写法：\n<div class="cards">\n    <waybill-card></waybill-card>\n    <waybill-card></waybill-card>\n    <waybill-card></waybill-card>\n</div>\n\n注意：注册语句 app.component(\'waybill-card\', WaybillCard) 已经写好了，不用再写一遍。'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cardsOf = function () { return doc.querySelectorAll('.waybill-card'); };
            const statusOf = function (card) {
                if (!card) return '';
                const el = card.querySelector('.status');
                const txt = el ? el.textContent : card.textContent;
                if (txt.indexOf('已签收') !== -1) return '已签收';
                if (txt.indexOf('待揽收') !== -1) return '待揽收';
                return '';
            };
            const n = cardsOf().length;
            checks.push({
                name: '渲染出 3 张运单卡',
                ok: n === 3,
                detail: n === 3 ? '三张卡都出现了' : '现在有 ' + n + ' 张，检查 .cards 里的标签写了几行'
            });
            const init = [0, 1, 2].map(function (i) { return statusOf(cardsOf()[i]); });
            checks.push({
                name: '三张卡初始都是「待揽收」',
                ok: init.length === 3 && init[0] === '待揽收' && init[1] === '待揽收' && init[2] === '待揽收',
                detail: init.join('、') || '没读到状态'
            });
            const c0 = cardsOf()[0];
            const btn = c0 ? (c0.querySelector('.sign-btn') || c0.querySelector('button')) : null;
            if (btn) btn.click();
            await tick();
            const after = [0, 1, 2].map(function (i) { return statusOf(cardsOf()[i]); });
            checks.push({
                name: '点第 1 张，只有它变成「已签收」',
                ok: after[0] === '已签收' && after[1] === '待揽收' && after[2] === '待揽收',
                detail: after.join('、') || '没读到状态'
            });
            const btnState = [0, 1, 2].map(function (i) {
                const c = cardsOf()[i];
                return !!(c && c.querySelector('.sign-btn'));
            });
            checks.push({
                name: '只有第 1 张的签收按钮消失',
                ok: btnState[0] === false && btnState[1] === true && btnState[2] === true,
                detail: btnState[0] === false && btnState[1] === true && btnState[2] === true
                    ? '第 1 张按钮没了，另两张还在'
                    : '三张按钮状态是 ' + btnState.map(function (b) { return b ? '在' : '没了'; }).join('、') + '，检查模板里按钮那行的 v-if'
            });
            return { checks: checks };
        }
    },
    {
        no: 3,
        title: '组件的注册范围',
        kind: 'component',
        file: 'p4-1-3.html',
        targetSrc: '/previews/p4-1-module3.html',
        prop: 'waybillList',
        holeTip: '列表组件的局部注册与模板（TODO_A）、把列表组件注册成标签（TODO_B）、根模板里使用列表标签（TODO_C）',
        needE: true,
        needD: true,
        regKey: 'B',
        tagKey: 'C',
        regTip: "在 TODO_B 处把列表组件注册成 waybill-list 标签：app.component('waybill-list', WaybillList);",
        tagTip: '在根模板「运单列表」下面写一行 <waybill-list></waybill-list>，把列表组件摆到页面上',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 3 关 · 组件的注册范围</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .waybill-list { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 4px; padding: 1px 8px; margin: 8px 0; }
        .waybill-card .sign-btn { margin-top: 8px; padding: 6px 13px; border: none; border-radius: 6px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
        .stray { border: 2px dashed #E8574F; border-radius: 9px; padding: 10px; margin-top: 12px; min-height: 62px; background: #FDF3F2; }
        .stray-badge { display: inline-block; font-size: 11px; font-weight: 700; color: #fff; background: #E8574F; border-radius: 4px; padding: 1px 7px; margin-bottom: 6px; }
        .stray-cap { font-size: 12px; color: #B4574F; line-height: 1.7; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>运单列表</h3>
            <!-- TODO_C 在这里写一行列表组件标签，把列表摆到页面上（写 <waybill-list></waybill-list>） -->
            <!-- TODO_C_END -->

            <div class="stray">
                <span class="stray-badge">✗ 错误示范</span>
                <!-- ❌ 错误示范：这一行 <waybill-card> 别写在这儿，根组件没登记它，渲染不出来 -->
                <waybill-card></waybill-card>
                <span class="stray-cap">这一行标签写在根组件里，但 waybill-card 只登记给了列表组件，所以这里渲染不出卡片。</span>
            </div>
            <p class="tip">列表里的卡片是正确用法；标着「✗ 错误示范」的这一段，别照它写。</p>
        </div>
    </div>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        // 组件对象已经写好了，这一关不用改它
        const WaybillCard = {
            template: \`
                <div class="waybill-card">
                    <div class="no">运单号 WX20261201001</div>
                    <div class="name">收件人 张明</div>
                    <div class="status">{{ status }}</div>
                    <button v-if="status === '待揽收'" class="sign-btn" @click="sign">确认签收</button>
                </div>
            \`,
            setup: function () {
                const status = ref("待揽收");
                function sign() {
                    status.value = "已签收";
                }
                return { status: status, sign: sign };
            }
        };

        const WaybillList = {
            // TODO_A 在这里写列表组件：
            //   ① 用 components 把 waybill-card 局部注册进来（只登记给这个列表组件）
            //   ② template 里用一个 class="waybill-list" 的 div 包住两张 <waybill-card> 标签
            // TODO_A_END
        };

        // 列表组件本身要出现在页面上，所以它也要注册成标签
        const app = createApp({});
        // TODO_B 在这里把列表组件全局注册成 waybill-list 标签（格式：app.component('标签名', 组件对象);）
        // TODO_B_END
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '写三处：列表组件本体、把列表组件注册成 waybill-list 标签、在根模板里用一次标签；代码里标着「✗ 错误示范」的 waybill-card 不要照它写',
        points: [
            'TODO_A：列表组件里用 components 局部注册 waybill-card，模板用 class="waybill-list" 包住两张卡',
            'TODO_B：把列表组件注册成标签：app.component(\'waybill-list\', WaybillList);',
            'TODO_C：在根模板「运单列表」下面写一行 <waybill-list></waybill-list>，列表才会出现',
            '代码里标着「✗ 错误示范」的那段 <waybill-card> 别照写：根组件没登记 waybill-card，写在这里也渲染不出来'
        ],
        hints: {
            1: '这一关要写三处：① TODO_A 列表组件本体——用 components 局部注册 waybill-card，模板用 .waybill-list 包住两张卡；② TODO_B 把列表组件注册成 waybill-list，页面上的 <waybill-list> 才认得出它；③ TODO_C 在根模板「运单列表」下面写一行 <waybill-list></waybill-list>。代码里标着「✗ 错误示范」的那段 <waybill-card> 是反面例子：它写在根组件里，而根组件没登记 waybill-card，所以渲染不出来，也别把 waybill-card 注册给整个应用。',
            2: '列表组件（TODO_A）：\nconst WaybillList = {\n    components: { \'waybill-card\': WaybillCard },\n    template: `\n        <div class="waybill-list">\n            <waybill-card></waybill-card>\n            <waybill-card></waybill-card>\n        </div>\n    `\n};\n\n注册这一行（TODO_B）：\napp.component(\'waybill-list\', WaybillList);\n\n根模板里写（TODO_C）：\n<waybill-list></waybill-list>',
            3: '完整写法：\n// TODO_A：列表组件\nconst WaybillList = {\n    components: { \'waybill-card\': WaybillCard },\n    template: `\n        <div class="waybill-list">\n            <waybill-card></waybill-card>\n            <waybill-card></waybill-card>\n        </div>\n    `\n};\n\n// TODO_B：把列表组件注册成标签\nconst app = createApp({});\napp.component(\'waybill-list\', WaybillList);\napp.mount("#app");\n\n<!-- TODO_C：根模板里用一次列表标签 -->\n<waybill-list></waybill-list>'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const inList = doc.querySelectorAll('.waybill-list .waybill-card').length;
            checks.push({
                name: '列表里渲染出 2 张运单卡',
                ok: inList === 2,
                detail: inList === 2 ? '两张卡都在列表里' : '现在有 ' + inList + ' 张，先看列表组件有没有注册成 waybill-list，再检查局部注册和两个标签'
            });
            const stray = doc.querySelectorAll('.stray .waybill-card').length;
            checks.push({
                name: '根组件里那一行标签没有渲染出卡片',
                ok: stray === 0,
                detail: stray
                    ? '渲染出了 ' + stray + ' 张——说明你把 waybill-card 登记给了整个应用，这一关要的是只登记给列表组件'
                    : '没有渲染，符合预期：范围之外用不了'
            });
            return { checks: checks };
        }
    }
];

/* ==================== 按 section 分组的关卡索引 ==================== */
window.LEVELS_BY_SECTION = {
    'p3-1': P3_1_LEVELS,
    'p3-3': P3_3_LEVELS,
    'p4-1': P4_1_LEVELS
};

/* 向后兼容：默认指向 p3-1 */
window.LEVELS = window.LEVELS_BY_SECTION['p3-1'];

/* ==================== 关卡开场白与鼓励语（按 section 分，避免串台） ==================== */
window.LEVEL_TALK = {
    'p3-1': [
        '第 1 关来了！这关要解决一个很常见的问题：单选框拿到的是代号，面单上却要显示中文。',
        '第 2 关：把省份和详细地址拼成面单上的目的地。省份没选时，面单上也要显示详细地址；省份和地址都没填，才显示"未填写"。',
        '第 3 关：算运费。首重 + 续重，重量超一点点也要多算一公斤的钱。',
        '第 4 关：把刚才的运费算账过程，写成一句人能看懂的话。',
        '第 5 关：勾了哪些增值服务，就把它们的价格加在一起。',
        '最后一关：把运费和服务费加起来得到总费用。这一关要用到前面两个计算属性。'
    ],
    'p3-3': [
        '第 1 关：onMounted 是"页面渲染完成后自动执行"的钩子。你要在里面把"上次寄件人"的信息重新带出来，让用户不用每次重填。',
        '第 2 关：数据一变，页面重新渲染完成，onUpdated 就会触发一次。这关用计数器记录"件数改动了几次"，顺便看清一个坑：计数器自己也是响应式数据，直接在里面 ++ 会无限触发，得先判断件数有没有变。',
        '第 3 关：onMounted 里启动一个 setInterval 让时钟每秒跳一次。注意：组件被卸载时（比如点"离开寄件页"）必须用 clearInterval 清掉，否则即使组件没了定时器还在后台跑，这叫"内存泄漏"。'
    ],
    'p4-1': [
        '第 1 关：先把「一张运单卡」写成一个组件对象——setup 造一份「待揽收」的状态，template 指向写好的模板，再把它注册成 waybill-card 标签，页面上写一次标签就能看到这张卡。',
        '第 2 关：注册上一关已经练过了，这一关只做一件事——组件登记了一次，标签写几个就复用它几次，三张卡各管各的状态。',
        '第 3 关：这是难点。先把列表组件注册成 waybill-list 标签，让它出现在页面上；再让它把运单卡只登记给自己——列表里两张卡正常，根组件里那一行同样的标签没登记，就显示不出来。谁登记，谁才能用。'
    ]
};
