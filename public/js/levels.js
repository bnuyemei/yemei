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
    <title>第1关：从列表里查出选中的文字</title>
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
    <h1>📦 第1关：从列表里查出选中的文字</h1>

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
    <title>第2关：拼接目的地地址</title>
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
    <h1>📦 第2关：拼接目的地地址</h1>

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
    <title>第3关：计算运费</title>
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
    <h1>📦 第3关：计算运费</h1>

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
    <title>第4关：生成计费说明</title>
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
    <h1>📦 第4关：生成计费说明</h1>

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
    <title>第5关：累加增值服务费</title>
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
    <h1>📦 第5关：累加增值服务费</h1>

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
    <title>第6关：总费用（计算属性依赖计算属性）</title>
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
    <h1>📦 第6关：总费用 = 运费 + 服务费</h1>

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

/* ==================== p3-2：侦听器 ====================
 * 认知链：能写 watch → 理解触发条件 → 深层侦听 → 首次执行 → 拿到新旧值
 * watchEffect 与多源侦听留给拓学，助训只守主线五关
 */
const P3_2_LEVELS = [
    {
        no: 1,
        title: '重量超限就提醒',
        prop: 'overTip',
        file: 'p3-2-1.html',
        kind: 'watch',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第1关：重量超限就提醒</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        input { padding: 6px 8px; border: 1px solid #d9e2ec; border-radius: 6px; font: inherit; font-size: 14px; width: 110px; }
        .result { font-size: 17px; font-weight: bold; color: #e8574f; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 第1关：重量超限就提醒</h1>

    <div id="app">
        <div class="card">
            重量：<input type="number" v-model.number="weight" min="0" step="0.5" /> kg
            <p class="tip">普快单件不超过 10kg，超过要提醒客户拆分包裹。</p>
        </div>

        <!-- ② 面单提示位置：把下面的 TODO_B 改成你的变量名 -->
        <div class="card">
            超重提醒：<span class="result" data-check="overTip">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：watch 的第一个参数写 weight 本身，不是 weight.value；改的是 overTip.value。</p>
    </div>

    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, watch } = Vue;

        createApp({
            setup() {
                const weight = ref(3);
                const overTip = ref("");

                // TODO_A 在这里写 watch：重量超过 10kg 就把 overTip 改成"超重，需拆分包裹"，否则清空
                // TODO_A_END

                return { weight, overTip };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '重量超过 10kg 时，面单上出现超重提示；不超过就清空',
        points: [
            'watch 的第一个参数写 weight 本身，不是 weight.value',
            '回调里改 overTip.value，面单上的提示才会跟着变'
        ],
        codePre: 'const weight = ref(3);\n' +
            'const overTip = ref("");\n\n' +
            '// ① 侦听器写在这里：盯住 weight，超过 10 就改提示',
        codePost: '\n\nreturn { weight, overTip };',
        tplPre: '<span class="result" data-check="overTip">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: '分两步：① 用 watch 盯住 weight；② 在回调里判断新值有没有超过 10，超了就把 overTip.value 写成"超重，需拆分包裹"，没超就写成空字符串。注意 watch 的第一个参数要写 weight 本身。',
            2: 'watch(______, function (n) {\n    if (______) {\n        overTip.value = "超重，需拆分包裹";\n    } else {\n        overTip.value = "";\n    }\n});\n\n模板里写：overTip',
            3: 'watch(weight, function (n) {\n    if (n > 10) {\n        overTip.value = "超重，需拆分包裹";\n    } else {\n        overTip.value = "";\n    }\n});\n\n模板里写：overTip'
        },
        bAnswer: 'overTip',
        skipReact: true,
        react: function (t) { t.weight.value = 12; },
        cases: [
            { name: '重量 0', set: function (t) { t.weight.value = 0; }, expect: '' },
            { name: '重量 8（正常范围内）', set: function (t) { t.weight.value = 8; }, expect: '' },
            { name: '重量正好 10（还没超）', set: function (t) { t.weight.value = 10; }, expect: '' },
            { name: '重量 10.5（刚超一点）', set: function (t) { t.weight.value = 10.5; }, expect: '超重，需拆分包裹' },
            { name: '重量 12', set: function (t) { t.weight.value = 12; }, expect: '超重，需拆分包裹' },
            { name: '改回 6（提示要清空）', set: function (t) { t.weight.value = 6; }, expect: '' }
        ]
    },
    {
        no: 2,
        title: '重量没变就不重复提交',
        prop: 'submitCount',
        file: 'p3-2-2.html',
        kind: 'watch',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第2关：重量没变就不重复提交</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        input { padding: 6px 8px; border: 1px solid #d9e2ec; border-radius: 6px; font: inherit; font-size: 14px; width: 110px; }
        .result { font-size: 17px; font-weight: bold; color: #e8574f; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 第2关：重量没变就不重复提交</h1>

    <div id="app">
        <div class="card">
            重量：<input type="number" v-model.number="weight" min="0" step="0.5" /> kg
            <p class="tip">重量每调整一次，就要把新重量提交给后台计费系统。</p>
        </div>

        <!-- ② 提交次数显示位置：把下面的 TODO_B 改成你的变量名 -->
        <div class="card">
            已提交次数：<span class="result" data-check="submitCount">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：Vue 的 watch 自己会跳过"值没变"，你不用写 if 判断。</p>
    </div>

    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, watch } = Vue;

        createApp({
            setup() {
                const weight = ref(12);
                const submitCount = ref(0);

                // TODO_A 在这里写 watch：重量真的变了，就把 submitCount 加一
                // TODO_A_END

                return { weight, submitCount };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '重量真的发生变化时提交次数 +1；传同一个值不算变化，不增加',
        points: [
            'watch 只在值真的变了才触发，重复赋同一个值不会触发',
            '所以不需要自己写"值有没有变"的判断'
        ],
        codePre: 'const weight = ref(12);\n' +
            'const submitCount = ref(0);\n\n' +
            '// ① 侦听器写在这里：值变了就把次数加一',
        codePost: '\n\nreturn { weight, submitCount };',
        tplPre: '<span class="result" data-check="submitCount">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: '这关不用判断重量大小，只要"值变了就记一次"。用 watch 盯 weight，回调里把 submitCount.value 加一。注意：Vue 的 watch 本身就会跳过"同一个值"，你不用自己写 if。',
            2: 'watch(______, function () {\n    submitCount.______;\n});\n\n模板里写：submitCount',
            3: 'watch(weight, function () {\n    submitCount.value++;\n});\n\n模板里写：submitCount'
        },
        bAnswer: 'submitCount',
        skipReact: true,
        checkFirstPaint: { name: '页面打开时还没提交过（初始值不算一次）', expect: '0' },
        react: function (t) { t.weight.value = 8; },
        cases: [
            { name: '改成 8（提交一次）', set: function (t) { t.weight.value = 8; }, expect: '1' },
            { name: '又填 8（值没变，不重复提交）', set: function (t) { t.weight.value = 8; }, expect: '1' },
            { name: '改成 15（再提交一次）', set: function (t) { t.weight.value = 15; }, expect: '2' },
            { name: '又填 15（值没变，还是不提交）', set: function (t) { t.weight.value = 15; }, expect: '2' }
        ]
    },
    {
        no: 3,
        title: '表单里改了某一项也要响应',
        prop: 'completeTip',
        file: 'p3-2-3.html',
        kind: 'watch',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第3关：表单里改了某一项也要响应</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        input { padding: 6px 8px; border: 1px solid #d9e2ec; border-radius: 6px; font: inherit; font-size: 14px; width: 180px; }
        .result { font-size: 17px; font-weight: bold; color: #2ea86a; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 第3关：表单里改了某一项也要响应</h1>

    <div id="app">
        <div class="card">
            姓名：<input type="text" v-model="sender.name" placeholder="例如：张三" /><br>
            电话：<input type="text" v-model="sender.phone" placeholder="例如：13800138000" />
            <p class="tip">这两项装在一个对象里。改其中一项，整个对象并不会被替换。</p>
        </div>

        <!-- ② 核对结果显示位置：把下面的 TODO_B 改成你的变量名 -->
        <div class="card">
            信息完整性：<span class="result" data-check="completeTip">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：改对象内部属性不会让 ref 本身变化，默认的 watch 看不到。</p>
    </div>

    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, watch } = Vue;

        createApp({
            setup() {
                const sender = ref({ name: "", phone: "" });
                const completeTip = ref("");

                // TODO_A 在这里写 watch：姓名和电话都填了才提示完整
                // TODO_A_END

                return { sender, completeTip };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '姓名和电话都填了才提示完整，改对象里的某一项也要重新判断',
        points: [
            '改对象内部属性时，ref 本身没有换，默认的 watch 看不到',
            '加 { deep: true } 才能侦听到对象内部的变化'
        ],
        codePre: 'const sender = ref({ name: "", phone: "" });\n' +
            'const completeTip = ref("");\n\n' +
            '// ① 侦听器写在这里：盯住整个 sender 对象，包括里面的属性',
        codePost: '\n\nreturn { sender, completeTip };',
        tplPre: '<span class="result" data-check="completeTip">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: '寄件人是个对象，客户改的是 sender.value.name 这种"对象里面的属性"。默认的 watch 只盯对象本身换没换，看不到内部改动，所以要加一个配置让它往里面看。',
            2: 'watch(______, function () {\n    if (sender.value.name && sender.value.phone) {\n        completeTip.value = "寄件人信息已完整";\n    } else {\n        completeTip.value = "";\n    }\n}, ______);\n\n模板里写：completeTip',
            3: 'watch(sender, function () {\n    if (sender.value.name && sender.value.phone) {\n        completeTip.value = "寄件人信息已完整";\n    } else {\n        completeTip.value = "";\n    }\n}, { deep: true });\n\n模板里写：completeTip'
        },
        bAnswer: 'completeTip',
        skipReact: true,
        react: function (t) { t.sender.value.phone = '13800138000'; },
        cases: [
            { name: '只填姓名（还不完整）', set: function (t) { t.sender.value.name = '张三'; }, expect: '' },
            { name: '再填电话（完整了）', set: function (t) { t.sender.value.phone = '13800138000'; }, expect: '寄件人信息已完整' },
            { name: '把电话清空（又不完整）', set: function (t) { t.sender.value.phone = ''; }, expect: '' },
            { name: '整体换成一个完整的对象', set: function (t) { t.sender.value = { name: '李四', phone: '13900139000' }; }, expect: '寄件人信息已完整' }
        ]
    },
    {
        no: 4,
        title: '页面一打开就校验一次',
        prop: 'overTip',
        file: 'p3-2-4.html',
        kind: 'watch',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第4关：页面一打开就校验一次</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        input { padding: 6px 8px; border: 1px solid #d9e2ec; border-radius: 6px; font: inherit; font-size: 14px; width: 110px; }
        .result { font-size: 17px; font-weight: bold; color: #e8574f; }
        .tip { font-size: 13px; color: #8a94a0; }
        .from { font-size: 13px; color: #b08900; background: #fff8e1; border-radius: 6px; padding: 6px 9px; }
    </style>
</head>
<body>
    <h1>📦 第4关：页面一打开就校验一次</h1>

    <div id="app">
        <div class="card">
            重量：<input type="number" v-model.number="weight" min="0" step="0.5" /> kg
            <p class="from">这一单是从后台带进来的，一打开就是 12kg，客户没动过输入框。</p>
        </div>

        <!-- ② 面单提示位置：把下面的 TODO_B 改成你的变量名 -->
        <div class="card">
            超重提醒：<span class="result" data-check="overTip">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：watch 默认只在值变化时触发，首屏不会执行；有个配置能让它先跑一次。</p>
    </div>

    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, watch } = Vue;

        createApp({
            setup() {
                const weight = ref(12);
                const overTip = ref("");

                // TODO_A 在这里写 watch：页面打开时就要先判断一次，之后重量变了也要判断
                // TODO_A_END

                return { weight, overTip };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '页面带着 12kg 打开时，超重提示在首屏就该出现，不用等客户改动',
        points: [
            'watch 默认只在值变化时触发，首屏不会执行',
            '{ immediate: true } 让它在建立侦听的那一刻先跑一次'
        ],
        codePre: 'const weight = ref(12);\n' +
            'const overTip = ref("");\n\n' +
            '// ① 侦听器写在这里：打开页面就先判断一次',
        codePost: '\n\nreturn { weight, overTip };',
        tplPre: '<span class="result" data-check="overTip">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: '想一想：页面刚打开，weight 就是 12，从来没"变"过，watch 会触发吗？不会。有个配置可以让它在建立的那一刻先执行一次，把首屏的情况也算进去。',
            2: 'watch(weight, function (n) {\n    if (n > 10) {\n        overTip.value = "超重，需拆分包裹";\n    } else {\n        overTip.value = "";\n    }\n}, ______);\n\n模板里写：overTip',
            3: 'watch(weight, function (n) {\n    if (n > 10) {\n        overTip.value = "超重，需拆分包裹";\n    } else {\n        overTip.value = "";\n    }\n}, { immediate: true });\n\n模板里写：overTip'
        },
        bAnswer: 'overTip',
        skipReact: true,
        checkFirstPaint: { name: '页面一打开就提示超重（客户没改过）', expect: '超重，需拆分包裹' },
        react: function (t) { t.weight.value = 6; },
        cases: [
            { name: '改成 6（不超重了）', set: function (t) { t.weight.value = 6; }, expect: '' },
            { name: '改成 12（又超重）', set: function (t) { t.weight.value = 12; }, expect: '超重，需拆分包裹' }
        ]
    },
    {
        no: 5,
        title: '记下每一次重量调整',
        prop: 'lastChange',
        file: 'p3-2-5.html',
        kind: 'watch',
        codeTemplate:
`<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第5关：记下每一次重量调整</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; max-width: 520px; margin: 32px auto; padding: 0 16px; color: #2c3e50; line-height: 1.8; }
        h1 { font-size: 20px; }
        .card { border: 1px solid #dfe6ec; border-radius: 10px; padding: 14px 16px; margin: 12px 0; }
        input { padding: 6px 8px; border: 1px solid #d9e2ec; border-radius: 6px; font: inherit; font-size: 14px; width: 110px; }
        .result { font-size: 17px; font-weight: bold; color: #2f6fbf; }
        .tip { font-size: 13px; color: #8a94a0; }
    </style>
</head>
<body>
    <h1>📦 第5关：记下每一次重量调整</h1>

    <div id="app">
        <div class="card">
            重量：<input type="number" v-model.number="weight" min="0" step="0.5" /> kg
            <p class="tip">客户每改一次重量，面单底部留一条调整记录，方便售后核对。</p>
        </div>

        <!-- ② 记录显示位置：把下面的 TODO_B 改成你的变量名 -->
        <div class="card">
            重量变化：<span class="result" data-check="lastChange">{{ TODO_B }}</span>
        </div>

        <p class="tip">通关要点：回调的两个参数是 (新值, 旧值)；写"改之前 → 改之后"要用"旧值 → 新值"。</p>
    </div>

    <script src="../vue.global.js"></script>
    <script>
        const { createApp, ref, watch } = Vue;

        createApp({
            setup() {
                const weight = ref(12);
                const lastChange = ref("");

                // TODO_A 在这里写 watch：把"改之前的重量 → 改之后的重量"记进 lastChange
                // TODO_A_END

                return { weight, lastChange };
            }
        }).mount("#app");
    </script>
</body>
</html>`,
        goal: '每改一次重量，面单上记下"改之前 → 改之后"，例如 12kg → 8kg',
        points: [
            'watch 回调的两个参数顺序是 (新值, 旧值)，别写反',
            '写"改之前 → 改之后"，就是把旧值放前面、新值放后面'
        ],
        codePre: 'const weight = ref(12);\n' +
            'const lastChange = ref("");\n\n' +
            '// ① 侦听器写在这里：拿到新旧值，拼成"旧 → 新"',
        codePost: '\n\nreturn { weight, lastChange };',
        tplPre: '<span class="result" data-check="lastChange">{{ ',
        tplPost: ' }}</span>',
        hints: {
            1: 'watch 的回调能拿到两个参数：这次的值和上一次的值。要写"改之前 → 改之后"，就是"上一次 → 这一次"。注意顺序，很多人在这一步写反，结果正好反过来。',
            2: 'watch(weight, function (______, ______) {\n    lastChange.value = ______ + "kg → " + ______ + "kg";\n});\n\n模板里写：lastChange',
            3: 'watch(weight, function (n, o) {\n    lastChange.value = o + "kg → " + n + "kg";\n});\n\n模板里写：lastChange'
        },
        bAnswer: 'lastChange',
        skipReact: true,
        react: function (t) { t.weight.value = 5; },
        cases: [
            { name: '12 改成 8', set: function (t) { t.weight.value = 8; }, expect: '12kg → 8kg' },
            { name: '8 改成 5', set: function (t) { t.weight.value = 5; }, expect: '8kg → 5kg' },
            { name: '5 改成 15', set: function (t) { t.weight.value = 15; }, expect: '5kg → 15kg' }
        ]
    }
];

/* ==================== 按 section 分组的关卡索引 ==================== */
/* ==================== p4-2：组件切换（运单详情标签切换） ====================
 * 学生写：切换变量、组件名换算、往 tabs 加「费用明细」、切换占位、注册新组件。
 * DOM 约定：.tabs button  .panel .info  .panel .track  .panel .fee
 */
const P4_2_LEVELS = [
    {
        no: 1,
        title: '加一个「费用明细」选项卡',
        kind: 'component',
        file: 'p4-2-1.html',
        targetSrc: '/previews/p4-2-module1.html',
        prop: 'currentComp',
        holeTip: '切换变量 current、组件名换算 currentComp、把「费用明细」加进 tabs（TODO_A）；切换占位（TODO_B）；注册费用明细组件（TODO_E）',
        needE: true,
        regTip: "在 TODO_E 处写 app.component('fee-detail', FeeDetail);",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 加一个「费用明细」选项卡</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%); padding: 16px; color: #2c3e50; }
    .wrap { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; text-align: center; margin-bottom: 12px; }
    .tabs { display: flex; gap: 8px; margin-bottom: 12px; }
    .tabs button { flex: 1; padding: 8px 0; border: none; border-radius: 8px; background: #f2f5fa; color: #7c8798; font: inherit; font-size: 13px; cursor: pointer; }
    .tabs button.on { background: #4f86f7; color: #fff; font-weight: 700; }
    .panel { background: #fff; border-radius: 12px; box-shadow: 0 8px 24px rgba(64,92,140,.10); padding: 18px 20px; min-height: 160px; }
    .info p { font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .info p:last-child { border-bottom: none; }
    .track { list-style: none; }
    .track li { position: relative; padding: 0 0 12px 16px; font-size: 13px; }
    .track li:last-child { padding-bottom: 0; }
    .track li::before { content: ""; position: absolute; left: 2px; top: 5px; width: 8px; height: 8px; border-radius: 50%; background: #4f86f7; }
    .fee p { display: flex; justify-content: space-between; font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .fee p:last-child { font-weight: 700; color: #4f86f7; border-bottom: none; }
</style>
</head>
<body>
<div class="wrap" id="app">
    <h1>运单详情</h1>

    <div class="tabs">
        <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>
    </div>

    <div class="panel">
        <!-- TODO_B 在这里写切换占位：用 <component :is="currentComp"> 把组件放进面板 -->
        <!-- TODO_B_END -->
    </div>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref, computed } = Vue;

const WaybillInfo = { template: '<div class="info"><p>寄件人：张伟</p><p>收件人：李娜</p><p>始发：杭州西湖揽收点</p></div>' };
const TrackTimeline = { template: '<ul class="track"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };
const FeeDetail = { template: '<div class="fee"><p><span>基础运费</span><b>¥12.00</b></p><p><span>保价费</span><b>¥2.00</b></p><p><span>包装费</span><b>¥1.00</b></p><p><span>合计</span><b>¥15.00</b></p></div>' };

const app = createApp({
    setup: function () {
        const tabs = [
            { key: 'info', label: '基本信息', comp: 'waybill-info' },
            { key: 'track', label: '物流轨迹', comp: 'track-timeline' }
        ];
        // TODO_A 在这里补切换逻辑：current、currentComp、把「费用明细」加进 tabs、最后 return
        // TODO_A_END
    }
});

app.component('waybill-info', WaybillInfo);
app.component('track-timeline', TrackTimeline);
// TODO_E 在这里注册费用明细组件
// TODO_E_END
app.mount("#app");
<\/script>
</body>
</html>`,
        goal: '在已有的运单详情页上新增「费用明细」选项卡：写好切换逻辑、把新标签加进 tabs、注册组件，并保证三个标签都能正常切换',
        points: [
            'TODO_A：写 current（初值 info）、currentComp（按 key 找到组件名），把费用明细加进 tabs（写进数组字面量或 push 都行），最后 return 出去',
            'TODO_B：面板里写 <component :is="currentComp"></component>',
            "TODO_E：注册费用明细组件 app.component('fee-detail', FeeDetail);",
            '三个标签都要能切；同一时间面板里只显示一块内容'
        ],
        hints: {
            1: "这一关只加一个标签，但要把切换逻辑补全。顺序：① setup 里写 current（初值 info）；② 写 currentComp，用 for 循环在 tabs 里找 key 等于 current 的那一项，返回它的 comp；③ 把「费用明细」加进 tabs：直接写进数组字面量，或者 tabs.push({ key: 'fee', label: '费用明细', comp: 'fee-detail' })；④ return { current, tabs, currentComp }；⑤ 面板里写 <component :is=\"currentComp\"></component>；⑥ 注册：app.component('fee-detail', FeeDetail)。",
            2: "setup 里写：\nconst current = ref('info');\nconst currentComp = computed(function () {\n    for (let i = 0; i < tabs.length; i++) {\n        if (tabs[i].key === current.value) {\n            return tabs[i].comp;\n        }\n    }\n    return 'waybill-info';\n});\ntabs.push({ key: 'fee', label: '费用明细', comp: 'fee-detail' });\nreturn { current, tabs, currentComp };\n\n面板：<component :is=\"currentComp\"></component>\n\n注册：app.component('fee-detail', FeeDetail);",
            3: "完整写法：\n\nsetup 末尾：\nconst current = ref('info');\nconst currentComp = computed(function () {\n    for (let i = 0; i < tabs.length; i++) {\n        if (tabs[i].key === current.value) {\n            return tabs[i].comp;\n        }\n    }\n    return 'waybill-info';\n});\ntabs.push({ key: 'fee', label: '费用明细', comp: 'fee-detail' });\nreturn { current, tabs, currentComp };\n\n面板：\n<component :is=\"currentComp\"></component>\n\n注册：\napp.component('fee-detail', FeeDetail);"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const tabBtns = doc.querySelectorAll('.tabs button');
            const has = function (cls) { return !!doc.querySelector('.panel .' + cls); };
            const panelCount = function () { return ['info', 'track', 'fee'].filter(has).length; };
            const btnByText = function (txt) {
                for (let i = 0; i < tabBtns.length; i++) {
                    if ((tabBtns[i].textContent || '').indexOf(txt) !== -1) return tabBtns[i];
                }
                return null;
            };

            checks.push({
                name: '标签栏渲染出 3 个按钮',
                ok: tabBtns.length === 3,
                detail: tabBtns.length === 3 ? '三个标签都在' : '现在有 ' + tabBtns.length + ' 个按钮：检查 tabs 里有没有加费用明细'
            });
            checks.push({
                name: '初始只显示「基本信息」',
                ok: has('info') && !has('track') && !has('fee'),
                detail: has('info') ? '初始面板正确' : '初始没有显示基本信息：检查 current 初值是不是 info，以及面板里有没有写 <component :is>'
            });

            const feeBtn = btnByText('费用明细');
            if (feeBtn) feeBtn.click();
            await tick();
            checks.push({
                name: '点「费用明细」能切到费用面板',
                ok: !has('info') && has('fee'),
                detail: has('fee') ? '已切到费用明细' : '点了没切过去：检查 currentComp 是否找到 fee-detail，以及 fee-detail 有没有注册'
            });

            const trackBtn = btnByText('物流轨迹');
            if (trackBtn) trackBtn.click();
            await tick();
            checks.push({
                name: '点「物流轨迹」能切回轨迹',
                ok: !has('fee') && has('track'),
                detail: has('track') ? '已切回物流轨迹' : '点了没切回：检查 current 是否跟着按钮改变'
            });

            checks.push({
                name: '同一时间只显示一块面板',
                ok: panelCount() === 1,
                detail: panelCount() === 1 ? '面板互斥正常' : '现在同时显示了 ' + panelCount() + ' 块：切换应该用 <component :is>，不要用 v-if 把多块都放进去'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '再加一个「电子回单」选项卡',
        kind: 'component',
        file: 'p4-2-2.html',
        targetSrc: '/previews/p4-2-module2.html',
        prop: 'currentComp',
        holeTip: '往 tabs 里加「电子回单」（TODO_A）；注册电子回单组件（TODO_E）',
        needE: true,
        regTip: "在 TODO_E 处写 app.component('e-receipt', EReceipt);",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 再加一个「电子回单」选项卡</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%); padding: 16px; color: #2c3e50; }
    .wrap { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; text-align: center; margin-bottom: 12px; }
    .tabs { display: flex; gap: 8px; margin-bottom: 12px; }
    .tabs button { flex: 1; padding: 8px 0; border: none; border-radius: 8px; background: #f2f5fa; color: #7c8798; font: inherit; font-size: 13px; cursor: pointer; }
    .tabs button.on { background: #4f86f7; color: #fff; font-weight: 700; }
    .panel { background: #fff; border-radius: 12px; box-shadow: 0 8px 24px rgba(64,92,140,.10); padding: 18px 20px; min-height: 160px; }
    .info p { font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .info p:last-child { border-bottom: none; }
    .track { list-style: none; }
    .track li { position: relative; padding: 0 0 12px 16px; font-size: 13px; }
    .track li:last-child { padding-bottom: 0; }
    .track li::before { content: ""; position: absolute; left: 2px; top: 5px; width: 8px; height: 8px; border-radius: 50%; background: #4f86f7; }
    .fee p { display: flex; justify-content: space-between; font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .fee p:last-child { font-weight: 700; color: #4f86f7; border-bottom: none; }
    .receipt p { font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .receipt p:last-child { border-bottom: none; }
</style>
</head>
<body>
<div class="wrap" id="app">
    <h1>运单详情</h1>
    <div class="tabs">
        <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>
    </div>
    <div class="panel">
        <component :is="currentComp"></component>
    </div>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref, computed } = Vue;

const WaybillInfo = { template: '<div class="info"><p>寄件人：张伟</p><p>收件人：李娜</p><p>始发：杭州西湖揽收点</p></div>' };
const TrackTimeline = { template: '<ul class="track"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };
const FeeDetail = { template: '<div class="fee"><p><span>基础运费</span><b>¥12.00</b></p><p><span>保价费</span><b>¥2.00</b></p><p><span>包装费</span><b>¥1.00</b></p><p><span>合计</span><b>¥15.00</b></p></div>' };
const EReceipt = { template: '<div class="receipt"><p>回单编号：ER20251201088</p><p>签收人：待签收</p></div>' };

const app = createApp({
    setup: function () {
        const tabs = [
            { key: 'info', label: '基本信息', comp: 'waybill-info' },
            { key: 'track', label: '物流轨迹', comp: 'track-timeline' },
            { key: 'fee', label: '费用明细', comp: 'fee-detail' }
        ];
        const current = ref('info');
        const currentComp = computed(function () {
            for (let i = 0; i < tabs.length; i++) {
                if (tabs[i].key === current.value) {
                    return tabs[i].comp;
                }
            }
            return 'waybill-info';
        });
        // TODO_A 把「电子回单」加进 tabs（直接写进数组字面量或 push 都可以）
        // TODO_A_END
        return { current, tabs, currentComp };
    }
});

app.component('waybill-info', WaybillInfo);
app.component('track-timeline', TrackTimeline);
app.component('fee-detail', FeeDetail);
// TODO_E 在这里注册电子回单组件
// TODO_E_END
app.mount("#app");
<\/script>
</body>
</html>`,
        goal: '再加一个「电子回单」选项卡：只改数组和注册两处，验证「加标签只加一项」',
        points: [
            "TODO_A：把「电子回单」加进 tabs（写进数组字面量或 push 都行），key 用 receipt，comp 用 e-receipt",
            "TODO_E：app.component('e-receipt', EReceipt);",
            '四个标签都能切；同一时间只显示一块面板',
            '切换占位那一行不用改'
        ],
        hints: {
            1: "这一关不写切换逻辑，它已经在骨架里。只做两件事：① 把电子回单加进 tabs（key 用 receipt，comp 用 e-receipt；直接写进数组字面量或 push 都可以）；② 注册 e-receipt。加完刷新预览，标签栏会自动多出一个按钮。",
            2: "setup 里写：\ntabs.push({ key: 'receipt', label: '电子回单', comp: 'e-receipt' });\n\n注册：\napp.component('e-receipt', EReceipt);",
            3: "完整写法：\n\ntabs.push({ key: 'receipt', label: '电子回单', comp: 'e-receipt' });\n\napp.component('e-receipt', EReceipt);"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const tabBtns = doc.querySelectorAll('.tabs button');
            const has = function (cls) { return !!doc.querySelector('.panel .' + cls); };
            const panelCount = function () { return ['info', 'track', 'fee', 'receipt'].filter(has).length; };
            const btnByText = function (txt) {
                for (let i = 0; i < tabBtns.length; i++) {
                    if ((tabBtns[i].textContent || '').indexOf(txt) !== -1) return tabBtns[i];
                }
                return null;
            };

            checks.push({
                name: '标签栏渲染出 4 个按钮',
                ok: tabBtns.length === 4,
                detail: tabBtns.length === 4 ? '四个标签都在' : '现在有 ' + tabBtns.length + ' 个按钮：检查 tabs 里有没有加电子回单'
            });
            checks.push({
                name: '初始只显示「基本信息」',
                ok: has('info') && panelCount() === 1,
                detail: has('info') ? '初始面板正确' : '初始没有显示基本信息'
            });

            const receiptBtn = btnByText('电子回单');
            if (receiptBtn) receiptBtn.click();
            await tick();
            checks.push({
                name: '点「电子回单」能切到回单面板',
                ok: !has('info') && has('receipt'),
                detail: has('receipt') ? '已切到电子回单' : '点了没切过去：检查 tabs 里 receipt 的 comp 是不是 e-receipt，以及有没有注册'
            });

            const feeBtn = btnByText('费用明细');
            if (feeBtn) feeBtn.click();
            await tick();
            checks.push({
                name: '点「费用明细」能切回去',
                ok: !has('receipt') && has('fee'),
                detail: has('fee') ? '已切到费用明细' : '点了没切过去：检查原有标签是否被破坏'
            });

            const trackBtn = btnByText('物流轨迹');
            if (trackBtn) trackBtn.click();
            await tick();
            checks.push({
                name: '原来的「物流轨迹」仍然正常',
                ok: !has('fee') && has('track'),
                detail: has('track') ? '原有标签正常' : '原有标签被破坏了：检查有没有改动切换逻辑'
            });

            checks.push({
                name: '同一时间只显示一块面板',
                ok: panelCount() === 1,
                detail: panelCount() === 1 ? '面板互斥正常' : '同时显示了 ' + panelCount() + ' 块'
            });

            return { checks: checks };
        }
    },
    {
        no: 3,
        title: '切走再切回，备注还在',
        kind: 'component',
        file: 'p4-2-3.html',
        targetSrc: '/previews/p4-2-module3.html',
        prop: 'remark',
        holeTip: 'remark 状态（TODO_A）、备注输入框（TODO_B）、keep-alive 包住切换占位（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 3 关 · 切走再切回，备注还在</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: linear-gradient(135deg,#eef3fb 0%,#f7f9fc 100%); padding: 16px; color: #2c3e50; }
    .wrap { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; text-align: center; margin-bottom: 12px; }
    .tabs { display: flex; gap: 8px; margin-bottom: 12px; }
    .tabs button { flex: 1; padding: 8px 0; border: none; border-radius: 8px; background: #f2f5fa; color: #7c8798; font: inherit; font-size: 13px; cursor: pointer; }
    .tabs button.on { background: #4f86f7; color: #fff; font-weight: 700; }
    .panel { background: #fff; border-radius: 12px; box-shadow: 0 8px 24px rgba(64,92,140,.10); padding: 18px 20px; min-height: 170px; }
    .info p { font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .info p:last-child { border-bottom: none; }
    .info input { width: 100%; margin-top: 8px; padding: 8px 10px; border: 1px solid #dbe3ef; border-radius: 8px; font: inherit; font-size: 12px; outline: none; box-sizing: border-box; }
    .track { list-style: none; }
    .track li { position: relative; padding: 0 0 12px 16px; font-size: 13px; }
    .track li:last-child { padding-bottom: 0; }
    .track li::before { content: ""; position: absolute; left: 2px; top: 5px; width: 8px; height: 8px; border-radius: 50%; background: #4f86f7; }
    .fee p { display: flex; justify-content: space-between; font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .fee p:last-child { font-weight: 700; color: #4f86f7; border-bottom: none; }
    .receipt p { font-size: 13px; padding: 8px 0; border-bottom: 1px dashed #eef1f6; }
    .receipt p:last-child { border-bottom: none; }
</style>
</head>
<body>
<div class="wrap" id="app">
    <h1>运单详情</h1>
    <div class="tabs">
        <button v-for="t in tabs" :key="t.key" :class="{ on: current === t.key }" @click="current = t.key">{{ t.label }}</button>
    </div>
    <div class="panel">
        <!-- TODO_D 在这里用 <keep-alive> 包住切换占位 -->
        <!-- TODO_D_END -->
    </div>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref, computed } = Vue;

const WaybillInfo = {
    template: \`
        <div class="info">
            <p>寄件人：张伟</p>
            <p>收件人：李娜</p>
            <!-- TODO_B 在这里写备注输入框，class 用 remark -->
            <!-- TODO_B_END -->
        </div>
    \`,
    setup: function () {
        // TODO_A 在这里定义 remark，并 return 出去
        // TODO_A_END
    }
};

const TrackTimeline = { template: '<ul class="track"><li>已揽收 12-01 09:20</li><li>运输中 12-01 15:40</li><li>待派送 预计 12-02 18:00</li></ul>' };
const FeeDetail = { template: '<div class="fee"><p><span>基础运费</span><b>¥12.00</b></p><p><span>保价费</span><b>¥2.00</b></p><p><span>包装费</span><b>¥1.00</b></p><p><span>合计</span><b>¥15.00</b></p></div>' };
const EReceipt = { template: '<div class="receipt"><p>回单编号：ER20251201088</p><p>签收人：待签收</p></div>' };

const app = createApp({
    setup: function () {
        const tabs = [
            { key: 'info', label: '基本信息', comp: 'waybill-info' },
            { key: 'track', label: '物流轨迹', comp: 'track-timeline' },
            { key: 'fee', label: '费用明细', comp: 'fee-detail' },
            { key: 'receipt', label: '电子回单', comp: 'e-receipt' }
        ];
        const current = ref('info');
        const currentComp = computed(function () {
            for (let i = 0; i < tabs.length; i++) {
                if (tabs[i].key === current.value) {
                    return tabs[i].comp;
                }
            }
            return 'waybill-info';
        });
        return { current, tabs, currentComp };
    }
});

app.component('waybill-info', WaybillInfo);
app.component('track-timeline', TrackTimeline);
app.component('fee-detail', FeeDetail);
app.component('e-receipt', EReceipt);
app.mount("#app");
<\/script>
</body>
</html>`,
        goal: '给「基本信息」加一个备注输入框，再用 keep-alive 包住切换占位：切到别的标签再切回来，备注还在',
        points: [
            "TODO_A：在 WaybillInfo 的 setup 里写 const remark = ref(''); return { remark };",
            'TODO_B：模板末尾写 <input class="remark" v-model="remark" placeholder="添加备注">',
            'TODO_D：面板里写 <keep-alive><component :is="currentComp"></component></keep-alive>',
            '输入备注 → 切到费用明细 → 切回基本信息，备注不能丢'
        ],
        hints: {
            1: "这一关三处：①基本信息组件里要有自己的状态 remark，并在 setup 里 return；②模板里加一个输入框，class 必须是 remark，用 v-model 绑定 remark；③面板里把 <component> 用 <keep-alive> 包起来。keep-alive 的作用是切走时缓存组件，不销毁。",
            2: "setup：\nconst remark = ref('');\nreturn { remark };\n\n模板：\n<input class=\"remark\" v-model=\"remark\" placeholder=\"添加备注\">\n\n面板：\n<keep-alive><component :is=\"currentComp\"></component></keep-alive>",
            3: "完整写法：\n\nsetup：\nconst remark = ref('');\nreturn { remark };\n\n模板末尾：\n<input class=\"remark\" v-model=\"remark\" placeholder=\"添加备注\">\n\n面板：\n<keep-alive><component :is=\"currentComp\"></component></keep-alive>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const tabBtns = doc.querySelectorAll('.tabs button');
            const has = function (cls) { return !!doc.querySelector('.panel .' + cls); };
            const panelCount = function () { return ['info', 'track', 'fee', 'receipt'].filter(has).length; };
            const input = doc.querySelector('.panel .remark');
            const btnByText = function (txt) {
                for (let i = 0; i < tabBtns.length; i++) {
                    if ((tabBtns[i].textContent || '').indexOf(txt) !== -1) return tabBtns[i];
                }
                return null;
            };

            checks.push({
                name: '基本信息里有备注输入框',
                ok: !!input,
                detail: input ? '找到 .remark 输入框' : '没找到 .remark：检查 TODO_B 的 input 有没有写 class="remark"'
            });
            checks.push({
                name: '四个标签都还在',
                ok: tabBtns.length === 4,
                detail: tabBtns.length === 4 ? '标签完整' : '标签数量变少了，检查有没有改动 tabs'
            });

            if (input) {
                input.value = '测试备注';
                input.dispatchEvent(new Event('input', { bubbles: true }));
                await tick();
                const feeBtn = btnByText('费用明细');
                if (feeBtn) feeBtn.click();
                await tick();
                const infoBtn = btnByText('基本信息');
                if (infoBtn) infoBtn.click();
                await tick();
                const back = doc.querySelector('.panel .remark');
                checks.push({
                    name: '切走再切回，备注还在',
                    ok: !!back && back.value === '测试备注',
                    detail: back && back.value === '测试备注'
                        ? '备注被保留：keep-alive 生效'
                        : '备注丢了：面板里是不是没有用 <keep-alive> 包住 <component>'
                });
            }

            checks.push({
                name: '同一时间只显示一块面板',
                ok: panelCount() === 1,
                detail: panelCount() === 1 ? '面板互斥正常' : '同时显示了 ' + panelCount() + ' 块'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p4-3：父向子传值（运单列表渲染） ====================
 * 认知链：props 声明接收 → 父组件 :waybill 传一份 → 子组件模板取值
 *        → v-for 渲染列表（每条各自的运单 + :key）
 * 组件关卡判分同样只看真实挂载后的 DOM，不比对源码写法。
 */
const P4_3_LEVELS = [
    {
        no: 1,
        title: '把运单数据传给卡片',
        kind: 'component',
        file: 'p4-3-1.html',
        targetSrc: '/previews/p4-3-module1.html',
        prop: 'waybill',
        holeTip: '子组件声明 props（TODO_A）、模板里用 waybill 的字段显示数据（TODO_B）、父组件标签上用 :waybill 传值（TODO_C）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 1 关 · 把运单数据传给卡片</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 4px; padding: 1px 8px; margin-top: 8px; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单</h3>
            <div class="cards">
                <!-- TODO_C 在这里写一行组件标签，把 setup 里的 waybill 传进去：<waybill-card :waybill="waybill"></waybill-card> -->
                <!-- TODO_C_END -->
            </div>
            <p class="tip">卡片自己不造数据，数据在父组件这里，靠 :waybill 递进去。</p>
        </div>
    </div>

    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <!-- TODO_B 在这里写三行，用 waybill 上的字段显示数据：
                 运单号用 waybill.no，收件人用 waybill.receiver，状态用 waybill.status -->
            <!-- TODO_B_END -->
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillCard = {
            template: '#waybill-card-tpl',
            // TODO_A 在这里声明 props：数组里写上要接收的名字 waybill
            // TODO_A_END
            setup: function () {
                // 卡片自己不造数据，数据从父组件通过 props 传进来
                return {};
            }
        };

        const app = createApp({
            setup: function () {
                const waybill = ref({
                    no: 'WX20261201001',
                    receiver: '张明',
                    status: '待揽收'
                });
                return { waybill: waybill };
            }
        });
        app.component('waybill-card', WaybillCard);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '给运单卡组件声明 props，父组件用 :waybill 传一份数据进去，卡片上显示运单号、收件人和状态',
        points: [
            'TODO_A：在组件对象里写 props: [\'waybill\']，声明这张卡要接收一个叫 waybill 的数据',
            'TODO_B：模板里写三行，用 {{ waybill.no }}、{{ waybill.receiver }}、{{ waybill.status }} 取数据',
            'TODO_C：父组件标签写成 <waybill-card :waybill="waybill"></waybill-card>，冒号不能少',
            '不带冒号的 waybill="waybill" 传的是字符串，不是数据'
        ],
        hints: {
            1: '这一关要打通「父给、子收、子显示」三步：① 子组件的 props 数组里写上 waybill；② 模板里用 {{ waybill.no }} 这样从对象上取字段；③ 父组件模板里写 <waybill-card :waybill="waybill"></waybill-card>，冒号表示把变量传下去，不加冒号就只是个字符串。',
            2: '子组件：\nprops: [\'waybill\']\n\n模板：\n<div class="no">运单号 {{ waybill.no }}</div>\n<div class="name">收件人 {{ waybill.receiver }}</div>\n<div class="status">{{ waybill.status }}</div>\n\n父组件模板：\n<waybill-card :waybill="waybill"></waybill-card>',
            3: '完整写法：\n\nconst WaybillCard = {\n    template: \'#waybill-card-tpl\',\n    props: [\'waybill\'],\n    setup: function () {\n        return {};\n    }\n};\n\n模板：\n<div class="waybill-card">\n    <div class="no">运单号 {{ waybill.no }}</div>\n    <div class="name">收件人 {{ waybill.receiver }}</div>\n    <div class="status">{{ waybill.status }}</div>\n</div>\n\n根模板：\n<waybill-card :waybill="waybill"></waybill-card>'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cardsOf = function () { return doc.querySelectorAll('.waybill-card'); };
            const textOf = function (i) {
                const c = cardsOf()[i];
                return c ? c.textContent : '';
            };
            const n = cardsOf().length;
            checks.push({
                name: '渲染出 1 张运单卡',
                ok: n === 1,
                detail: n === 1 ? '卡片已出现' : (n === 0 ? '一张卡都没有：先看 TODO_C 有没有写组件标签，再看 TODO_A 的 props 声明' : '现在有 ' + n + ' 张，卡片外层 class 要用 waybill-card')
            });
            const t0 = textOf(0);
            checks.push({
                name: '卡片显示运单号 WX20261201001',
                ok: t0.indexOf('WX20261201001') !== -1,
                detail: t0.indexOf('WX20261201001') !== -1 ? '运单号已显示' : '没读到运单号：模板里用 {{ waybill.no }} 取数据，别把文字写死'
            });
            checks.push({
                name: '卡片显示收件人「张明」',
                ok: t0.indexOf('张明') !== -1,
                detail: t0.indexOf('张明') !== -1 ? '收件人已显示' : '没读到收件人：模板里用 {{ waybill.receiver }} 取数据'
            });
            checks.push({
                name: '卡片显示状态「待揽收」',
                ok: t0.indexOf('待揽收') !== -1,
                detail: t0.indexOf('待揽收') !== -1 ? '状态已显示' : '没读到状态：模板里用 {{ waybill.status }} 取数据'
            });

            // 动态验证：父组件数据一变，卡片要跟着变，证明数据真的来自 props
            let dynOk = false;
            let dynDetail = '没找到父组件的 waybill 数据';
            try {
                const t = win.__test__;
                if (t && t.waybill && t.waybill.value) {
                    t.waybill.value.receiver = '李娜';
                    await tick();
                    dynOk = textOf(0).indexOf('李娜') !== -1;
                    dynDetail = dynOk
                        ? '父组件数据一变，卡片立即跟着更新'
                        : '改了父组件的数据，卡片没跟着变：模板里可能把文字写死了，应该绑定 waybill 的字段';
                }
            } catch (e) {
                dynDetail = '检查时出错：' + (e && e.message ? e.message : e);
            }
            checks.push({
                name: '改父组件数据，卡片跟着更新',
                ok: dynOk,
                detail: dynDetail
            });
            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '用 v-for 渲染运单列表',
        kind: 'component',
        file: 'p4-3-2.html',
        targetSrc: '/previews/p4-3-module2.html',
        prop: 'waybills',
        holeTip: '父组件模板里的 v-for 列表渲染（TODO_A）：循环 waybills、写 :key、把每一项用 :waybill 传给卡片',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 2 关 · 用 v-for 渲染运单列表</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 4px; padding: 1px 8px; margin-top: 8px; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单</h3>
            <div class="cards">
                <!-- TODO_A 用 v-for 把 waybills 里的每一条都渲染成一张卡：
                     循环写成 v-for="item in waybills"，加 :key="item.no"，
                     再用 :waybill="item" 把当前这一条交给卡片 -->
                <!-- TODO_A_END -->
            </div>
            <p class="tip">数据是一条一条的，列表就把每一条分别交给同一个卡片组件。</p>
        </div>
    </div>

    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <div class="no">运单号 {{ waybill.no }}</div>
            <div class="name">收件人 {{ waybill.receiver }}</div>
            <div class="status">{{ waybill.status }}</div>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        // 上一关已经写好了：卡片声明 props 接收一份 waybill
        const WaybillCard = {
            template: '#waybill-card-tpl',
            props: ['waybill'],
            setup: function () {
                return {};
            }
        };

        const app = createApp({
            setup: function () {
                // 父组件的运单数据：三条，每条内容都不一样
                const waybills = ref([
                    { no: 'WX20261201001', receiver: '张明', status: '待揽收' },
                    { no: 'WX20261201002', receiver: '李娜', status: '运输中' },
                    { no: 'WX20261201003', receiver: '王芳', status: '已签收' }
                ]);
                return { waybills: waybills };
            }
        });
        app.component('waybill-card', WaybillCard);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '用 v-for 循环 waybills，把每一条运单分别传给卡片组件，页面渲染出三张内容不同的运单卡',
        points: [
            'TODO_A：写 <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>',
            'v-for 负责「每一条都来一次」，item 是当前这一条',
            ':key 用不会重复的字段（这里的运单号 item.no），帮 Vue 认出每一项',
            ':waybill="item" 里的冒号不能少，否则传下去的是字符串 "item"'
        ],
        hints: {
            1: '列表渲染只写一行标签：v-for 让标签按数组长度重复，item 是当前这一条，:key 用运单号区分每一项，:waybill="item" 把当前这条交给卡片。三个属性缺一个都会出问题。',
            2: '<waybill-card\n    v-for="item in waybills"\n    :key="item.no"\n    :waybill="item"\n></waybill-card>',
            3: '完整写法：\n<div class="cards">\n    <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>\n</div>\n\n检查三处：v-for 循环的是 waybills；:key 用 item.no；:waybill 传的是 item（不是 waybills）。'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cardsOf = function () { return doc.querySelectorAll('.waybill-card'); };
            const textOf = function (i) {
                const c = cardsOf()[i];
                return c ? c.textContent : '';
            };
            const n = cardsOf().length;
            checks.push({
                name: '渲染出 3 张运单卡',
                ok: n === 3,
                detail: n === 3 ? '三张卡都出现了' : '现在有 ' + n + ' 张：检查 TODO_A 的 v-for 是否循环 waybills'
            });
            const t0 = textOf(0);
            const t1 = textOf(1);
            const t2 = textOf(2);
            checks.push({
                name: '第 1 张显示张明的运单',
                ok: t0.indexOf('WX20261201001') !== -1 && t0.indexOf('张明') !== -1,
                detail: t0.indexOf('WX20261201001') !== -1 && t0.indexOf('张明') !== -1
                    ? '第 1 张数据正确'
                    : '第 1 张读到：' + (t0 || '空') + '，检查 :waybill 是否传的 item'
            });
            checks.push({
                name: '第 2 张显示李娜的运单',
                ok: t1.indexOf('WX20261201002') !== -1 && t1.indexOf('李娜') !== -1,
                detail: t1.indexOf('WX20261201002') !== -1 && t1.indexOf('李娜') !== -1
                    ? '第 2 张数据正确'
                    : '第 2 张读到：' + (t1 || '空') + '，三张卡是不是显示成了同一条数据'
            });
            checks.push({
                name: '第 3 张显示王芳的运单',
                ok: t2.indexOf('WX20261201003') !== -1 && t2.indexOf('王芳') !== -1 && t2.indexOf('已签收') !== -1,
                detail: t2.indexOf('WX20261201003') !== -1 && t2.indexOf('王芳') !== -1 && t2.indexOf('已签收') !== -1
                    ? '第 3 张数据正确'
                    : '第 3 张读到：' + (t2 || '空') + '，检查每条数据是否都传给了自己的卡片'
            });
            return { checks: checks };
        }
    }
];

/* ==================== p4-4：子向父通信（签收状态上报） ====================
 * 认知链：子组件声明 emits → 点击时 emit 发事件 → 父组件 @事件名 监听
 *        → 父组件收到后改自己的数据（带参时先用运单号定位）
 * 组件关卡判分只看真实挂载后点击产生的 DOM 变化，不比对源码写法。
 */
const P4_4_LEVELS = [
    {
        no: 1,
        title: '把签收事件发出来',
        kind: 'component',
        file: 'p4-4-1.html',
        targetSrc: '/previews/p4-4-module1.html',
        prop: 'sign',
        holeTip: '子组件声明 emits（TODO_A）、点击时 context.emit 发事件（TODO_B）、父组件标签 @sign 监听（TODO_C）、onSign 里改状态并计数（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 1 关 · 把签收事件发出来</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .kpi { padding: 9px 12px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; font-size: 12px; color: #6B807B; margin-bottom: 10px; }
        .kpi b { font-size: 16px; color: #3E8F83; margin: 0 2px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 11px; font-weight: 700; color: #E8574F; background: #FDEDEB; border-radius: 20px; padding: 3px 10px; margin-top: 8px; }
        .waybill-card .status.done { color: #3E8F83; background: #E4F4EF; }
        .sign-btn { margin-left: 10px; padding: 4px 11px; border: none; border-radius: 7px; background: #3E8F83; color: #fff; font: inherit; font-size: 11.5px; cursor: pointer; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单 · 签收</h3>
            <p class="kpi">今日已签收：<b>{{ signedCount }}</b> 单</p>
            <div class="cards">
                <!-- TODO_C 把运单递给卡片，并用 @sign 接住子组件发来的事件 -->
                <!-- TODO_C_END -->
            </div>
            <p class="tip">卡片只负责发「有人签收了」，状态和计数都由父组件改。</p>
        </div>
    </div>

    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <div class="no">运单号 {{ waybill.no }}</div>
            <div class="name">收件人 {{ waybill.name }}</div>
            <span class="status" :class="{ done: waybill.status === '已签收' }">{{ waybill.status }}</span>
            <button class="sign-btn" @click="onSignClick">签收</button>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillCard = {
            template: '#waybill-card-tpl',
            props: ['waybill'],
            // TODO_A 声明这个组件会发出一个叫 sign 的事件
            // TODO_A_END
            setup(props, context) {
                function onSignClick() {
                    // TODO_B 把 sign 事件发出去
                    // TODO_B_END
                }
                return { onSignClick: onSignClick };
            }
        };

        const app = createApp({
            setup() {
                const waybill = ref({ no: 'WX20261201001', name: '张明', status: '待签收' });
                const signedCount = ref(0);
                function onSign() {
                    // TODO_D 把运单改成已签收，再让签收计数加一
                    // TODO_D_END
                }
                return { waybill: waybill, signedCount: signedCount, onSign: onSign };
            }
        });
        app.component('waybill-card', WaybillCard);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '子组件被点击时把「有人签收了」报给父组件，父组件收到后把这张运单改成已签收，并让签收计数加一',
        points: [
            "TODO_A：子组件里写 emits: ['sign']，先登记这个事件名",
            "TODO_B：onSignClick 里写 context.emit('sign')，点击时把事件发出去",
            'TODO_C：父组件模板写 <waybill-card :waybill="waybill" @sign="onSign"></waybill-card>，@sign 负责监听',
            "TODO_D：onSign 里写 waybill.value.status = '已签收'，再让 signedCount 加一",
            '不用改：卡片模板和运单数据已经写好了'
        ],
        hints: {
            1: "这一关打通「发—接—改」三步：① 子组件 emits 里登记 sign；② 点击函数里 context.emit('sign') 把事件发出去；③ 父组件标签用 @sign=\"onSign\" 监听；④ onSign 里改状态、加计数。四个位置缺一个，点签收都不会有反应。",
            2: "子组件：\nemits: ['sign']\n\nfunction onSignClick() {\n    context.emit('sign');\n}\n\n父组件模板：\n<waybill-card :waybill=\"waybill\" @sign=\"onSign\"></waybill-card>\n\nonSign：\nwaybill.value.status = '已签收';\nsignedCount.value = signedCount.value + 1;",
            3: "完整写法：\n\nconst WaybillCard = {\n    template: '#waybill-card-tpl',\n    props: ['waybill'],\n    emits: ['sign'],\n    setup(props, context) {\n        function onSignClick() {\n            context.emit('sign');\n        }\n        return { onSignClick: onSignClick };\n    }\n};\n\n父组件模板：\n<waybill-card :waybill=\"waybill\" @sign=\"onSign\"></waybill-card>\n\nfunction onSign() {\n    waybill.value.status = '已签收';\n    signedCount.value = signedCount.value + 1;\n}"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cards = function () { return doc.querySelectorAll('.waybill-card'); };
            const cardAt = function (i) { return cards()[i] || null; };
            const statusOf = function (i) {
                const c = cardAt(i);
                const s = c ? c.querySelector('.status') : null;
                return s ? s.textContent : '';
            };
            const kpiText = function () {
                const el = doc.querySelector('.kpi');
                return el ? el.textContent : '';
            };
            const countNow = function () {
                const m = kpiText().match(/(\d+)/);
                return m ? Number(m[1]) : -1;
            };
            const buttonAt = function (i) {
                const c = cardAt(i);
                return c ? c.querySelector('.sign-btn') : null;
            };

            const n = cards().length;
            checks.push({
                name: '渲染出 1 张运单卡',
                ok: n === 1,
                detail: n === 1 ? '卡片已出现' : (n === 0 ? '一张卡都没有：先看 TODO_C 有没有写组件标签' : '现在有 ' + n + ' 张，本关只需要一张')
            });
            checks.push({
                name: '初始是待签收、计数 0',
                ok: n === 1 && statusOf(0).indexOf('待签收') !== -1 && countNow() === 0,
                detail: n === 1 && statusOf(0).indexOf('待签收') !== -1 && countNow() === 0
                    ? '初始状态正确'
                    : '初始应是「待签收」、计数 0；现在状态：' + (statusOf(0) || '空') + '，计数：' + countNow()
            });

            const btn = buttonAt(0);
            checks.push({
                name: '卡片上有签收按钮',
                ok: !!btn,
                detail: btn ? '找到签收按钮' : '没找到 .sign-btn：检查卡片模板有没有被改动'
            });

            if (btn) {
                btn.click();
                await tick();
            }
            checks.push({
                name: '点签收后卡片变「已签收」',
                ok: statusOf(0).indexOf('已签收') !== -1,
                detail: statusOf(0).indexOf('已签收') !== -1 ? '状态已改变' : '状态没变：检查 TODO_B 的 emit 和 TODO_D 的改状态'
            });
            checks.push({
                name: '点签收后计数变 1',
                ok: countNow() === 1,
                detail: countNow() === 1 ? '计数已加一' : '计数还是 ' + countNow() + '：检查 TODO_D 里 signedCount 有没有加一'
            });
            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '告诉父组件是哪一单',
        kind: 'component',
        file: 'p4-4-2.html',
        targetSrc: '/previews/p4-4-module2.html',
        prop: 'no',
        holeTip: '子组件声明 emits（TODO_A）、emit 时带上运单号（TODO_B）、父组件 v-for 渲染并 @sign 监听（TODO_C）、onSign(no) 里用 for 循环定位并只改这一单（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 2 关 · 告诉父组件是哪一单</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .kpi { padding: 9px 12px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; font-size: 12px; color: #6B807B; margin-bottom: 10px; }
        .kpi b { font-size: 16px; color: #3E8F83; margin: 0 2px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 11px; font-weight: 700; color: #E8574F; background: #FDEDEB; border-radius: 20px; padding: 3px 10px; margin-top: 8px; }
        .waybill-card .status.done { color: #3E8F83; background: #E4F4EF; }
        .sign-btn { margin-left: 10px; padding: 4px 11px; border: none; border-radius: 7px; background: #3E8F83; color: #fff; font: inherit; font-size: 11.5px; cursor: pointer; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单 · 签收</h3>
            <p class="kpi">今日已签收：<b>{{ signedCount }}</b> 单</p>
            <div class="cards">
                <!-- TODO_C 用 v-for 把两张运单都渲染成卡片，并用 @sign 接住子组件发来的事件 -->
                <!-- TODO_C_END -->
            </div>
            <p class="tip">点哪张卡，只有那张变已签收；父组件靠子组件报上来的运单号认人。</p>
        </div>
    </div>

    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <div class="no">运单号 {{ waybill.no }}</div>
            <div class="name">收件人 {{ waybill.name }}</div>
            <span class="status" :class="{ done: waybill.status === '已签收' }">{{ waybill.status }}</span>
            <button class="sign-btn" @click="onSignClick">签收</button>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillCard = {
            template: '#waybill-card-tpl',
            props: ['waybill'],
            // TODO_A 声明这个组件会发出一个叫 sign 的事件
            // TODO_A_END
            setup(props, context) {
                function onSignClick() {
                    // TODO_B 把 sign 事件发出去，第二个参数带上这条运单的运单号
                    // TODO_B_END
                }
                return { onSignClick: onSignClick };
            }
        };

        const app = createApp({
            setup() {
                const waybills = ref([
                    { no: 'WX20261201001', name: '张明', status: '待签收' },
                    { no: 'WX20261201002', name: '李娜', status: '待签收' }
                ]);
                const signedCount = ref(0);
                function onSign(no) {
                    // TODO_D 用运单号 no 找到对应的运单，只把这一条改成已签收，再让签收总数加一
                    // TODO_D_END
                }
                return { waybills: waybills, signedCount: signedCount, onSign: onSign };
            }
        });
        app.component('waybill-card', WaybillCard);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '子组件把运单号一起报给父组件，父组件只把被点的那一张改成已签收，另一张保持不动',
        points: [
            "TODO_A：子组件里写 emits: ['sign']",
            "TODO_B：写 context.emit('sign', props.waybill.no)，把运单号作为第二个参数发出去",
            'TODO_C：父组件模板用 v-for="item in waybills" 渲染两张卡，每条 :waybill="item"、@sign="onSign"',
            'TODO_D：onSign(no) 里用 for 循环一条条比 waybills.value[i].no === no，找到 target',
            "找到后只写 target.status = '已签收'，再让 signedCount 加一",
            '不用改：卡片模板已经写好了'
        ],
        hints: {
            1: "这一关的关键是「认人」：子组件 emit 时把运单号作为第二个参数带上；父组件的处理函数写成 onSign(no) 接住它，再用 for 循环在 waybills 里一条一条比对，找到 no 相等的那一条才改。只报「有人签收了」，父组件就不知道改哪张。",
            2: "子组件：\ncontext.emit('sign', props.waybill.no);\n\n父组件模板：\n<waybill-card v-for=\"item in waybills\" :key=\"item.no\" :waybill=\"item\" @sign=\"onSign\"></waybill-card>\n\nonSign(no) 里：\nlet target = null;\nfor (let i = 0; i < waybills.value.length; i++) {\n    if (waybills.value[i].no === no) {\n        target = waybills.value[i];\n    }\n}",
            3: "完整写法：\n\nconst WaybillCard = {\n    template: '#waybill-card-tpl',\n    props: ['waybill'],\n    emits: ['sign'],\n    setup(props, context) {\n        function onSignClick() {\n            context.emit('sign', props.waybill.no);\n        }\n        return { onSignClick: onSignClick };\n    }\n};\n\n父组件模板：\n<waybill-card v-for=\"item in waybills\" :key=\"item.no\" :waybill=\"item\" @sign=\"onSign\"></waybill-card>\n\n父组件的 onSign：\nfunction onSign(no) {\n    let target = null;\n    for (let i = 0; i < waybills.value.length; i++) {\n        if (waybills.value[i].no === no) {\n            target = waybills.value[i];\n        }\n    }\n    if (target) target.status = '已签收';\n    signedCount.value = signedCount.value + 1;\n}\n\n注意：只改 target 这一条，不要动整张列表。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cards = function () { return doc.querySelectorAll('.waybill-card'); };
            const cardAt = function (i) { return cards()[i] || null; };
            const statusOf = function (i) {
                const c = cardAt(i);
                const s = c ? c.querySelector('.status') : null;
                return s ? s.textContent : '';
            };
            const kpiText = function () {
                const el = doc.querySelector('.kpi');
                return el ? el.textContent : '';
            };
            const countNow = function () {
                const m = kpiText().match(/(\d+)/);
                return m ? Number(m[1]) : -1;
            };
            const buttonAt = function (i) {
                const c = cardAt(i);
                return c ? c.querySelector('.sign-btn') : null;
            };

            const n = cards().length;
            checks.push({
                name: '渲染出 2 张运单卡',
                ok: n === 2,
                detail: n === 2 ? '两张卡都出现了' : '现在有 ' + n + ' 张：检查 TODO_C 的 v-for 是否循环 waybills'
            });
            checks.push({
                name: '初始两张都是待签收、计数 0',
                ok: n === 2 && statusOf(0).indexOf('待签收') !== -1 && statusOf(1).indexOf('待签收') !== -1 && countNow() === 0,
                detail: n === 2 && statusOf(0).indexOf('待签收') !== -1 && statusOf(1).indexOf('待签收') !== -1 && countNow() === 0
                    ? '初始状态正确'
                    : '初始应两张都「待签收」、计数 0；现在：' + (statusOf(0) || '空') + ' / ' + (statusOf(1) || '空') + '，计数 ' + countNow()
            });

            const b0 = buttonAt(0);
            const b1 = buttonAt(1);
            checks.push({
                name: '两张卡上都有签收按钮',
                ok: !!b0 && !!b1,
                detail: (!!b0 && !!b1) ? '按钮齐全' : '没找到签收按钮：检查卡片模板有没有被改动'
            });

            if (b0) {
                b0.click();
                await tick();
            }
            checks.push({
                name: '点第 1 张：第 1 张变「已签收」',
                ok: statusOf(0).indexOf('已签收') !== -1,
                detail: statusOf(0).indexOf('已签收') !== -1 ? '第 1 张已签收' : '第 1 张没变：检查 emit 有没有带运单号、onSign 有没有改 target 的状态'
            });
            checks.push({
                name: '点第 1 张：第 2 张仍是「待签收」',
                ok: statusOf(1).indexOf('已签收') === -1 && statusOf(1).indexOf('待签收') !== -1,
                detail: (statusOf(1).indexOf('已签收') === -1 && statusOf(1).indexOf('待签收') !== -1)
                    ? '没有改错卡'
                    : '第 2 张被一起改了：父组件只该改运单号对上的那一条'
            });
            checks.push({
                name: '点第 1 张：计数变 1',
                ok: countNow() === 1,
                detail: countNow() === 1 ? '计数已加一' : '计数是 ' + countNow() + '，检查 signedCount 有没有加一'
            });

            if (b1) {
                const again = buttonAt(1);
                if (again) again.click();
                await tick();
            }
            checks.push({
                name: '再点第 2 张：第 2 张变「已签收」、计数变 2',
                ok: statusOf(1).indexOf('已签收') !== -1 && countNow() === 2,
                detail: (statusOf(1).indexOf('已签收') !== -1 && countNow() === 2)
                    ? '两张都签收，计数正确'
                    : '第 2 张状态：' + (statusOf(1) || '空') + '，计数：' + countNow() + '；检查运单号是否传对'
            });
            return { checks: checks };
        }
    },
    {
        no: 3,
        title: '补齐业务账',
        kind: 'component',
        file: 'p4-4-3.html',
        targetSrc: '/previews/p4-4-module3.html',
        prop: 'log',
        holeTip: 'emit 带运单号（TODO_B）、v-for 渲染并 @sign 监听（TODO_C）、onSign 里定位+改状态+计数+记录（TODO_D）、按钮加 v-if 已签收就隐藏（TODO_E）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 3 关 · 补齐业务账</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .kpi { padding: 9px 12px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; font-size: 12px; color: #6B807B; margin-bottom: 8px; }
        .kpi b { font-size: 16px; color: #3E8F83; margin: 0 2px; }
        .log { padding: 9px 12px; background: #FBFEFD; border: 1px dashed #DFEDE8; border-radius: 9px; font-size: 12px; color: #93A8A3; margin-bottom: 10px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 6px; }
        .waybill-card .name { font-size: 14px; font-weight: 700; }
        .waybill-card .status { display: inline-block; font-size: 11px; font-weight: 700; color: #E8574F; background: #FDEDEB; border-radius: 20px; padding: 3px 10px; margin-top: 8px; }
        .waybill-card .status.done { color: #3E8F83; background: #E4F4EF; }
        .sign-btn { margin-left: 10px; padding: 4px 11px; border: none; border-radius: 7px; background: #3E8F83; color: #fff; font: inherit; font-size: 11.5px; cursor: pointer; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日运单 · 签收</h3>
            <p class="kpi">今日已签收：<b>{{ signedCount }}</b> 单</p>
            <p class="log">操作记录：{{ log || '（还没有操作）' }}</p>
            <div class="cards">
                <!-- TODO_C 用 v-for 把两张运单都渲染成卡片，并用 @sign 接住子组件发来的事件 -->
                <!-- TODO_C_END -->
            </div>
            <p class="tip">状态、总数、操作记录都由父组件改；已签收的卡不再显示签收按钮。</p>
        </div>
    </div>

    <template id="waybill-card-tpl">
        <div class="waybill-card">
            <div class="no">运单号 {{ waybill.no }}</div>
            <div class="name">收件人 {{ waybill.name }}</div>
            <span class="status" :class="{ done: waybill.status === '已签收' }">{{ waybill.status }}</span>
            <!-- TODO_E 给按钮加 v-if：运单已签收就不再显示按钮 -->
            <button class="sign-btn" @click="onSignClick">签收</button>
            <!-- TODO_E_END -->
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillCard = {
            template: '#waybill-card-tpl',
            props: ['waybill'],
            // TODO_A 声明这个组件会发出一个叫 sign 的事件
            // TODO_A_END
            setup(props, context) {
                function onSignClick() {
                    // TODO_B 把 sign 事件发出去，第二个参数带上这条运单的运单号
                    // TODO_B_END
                }
                return { onSignClick: onSignClick };
            }
        };

        const app = createApp({
            setup() {
                const waybills = ref([
                    { no: 'WX20261201001', name: '张明', status: '待签收' },
                    { no: 'WX20261201002', name: '李娜', status: '待签收' }
                ]);
                const signedCount = ref(0);
                const log = ref('');
                function onSign(no) {
                    // TODO_D 找到这一单并改成已签收，签收总数加一，再写一条带运单号的操作记录
                    // TODO_D_END
                }
                return { waybills: waybills, signedCount: signedCount, log: log, onSign: onSign };
            }
        });
        app.component('waybill-card', WaybillCard);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '签收后除了改状态、加总数，还要留一条带运单号的操作记录；已签收的卡片不再显示签收按钮',
        points: [
            "TODO_A：子组件里写 emits: ['sign']",
            "TODO_B：context.emit('sign', props.waybill.no)，把运单号一起发出去",
            'TODO_C：父组件模板用 v-for 渲染两张卡，每条 :waybill="item"、@sign="onSign"',
            'TODO_D：onSign(no) 里用 for 循环找到 target，改状态、签收总数加一',
            "TODO_D：再写 log.value = '收到 ' + no + ' 要签收'，记录里要带上运单号",
            'TODO_E：给签收按钮加 v-if="waybill.status !== \'已签收\'"，已签收就不再显示',
            '不用改：卡片结构和运单数据已经写好了'
        ],
        hints: {
            1: "这一关在上一关基础上多两件事：① onSign 里除了改状态、加总数，再更新 log，记录里要出现运单号；② 卡片按钮加 v-if=\"waybill.status !== '已签收'\"，签收后按钮自己消失，防止重复点。",
            2: "onSign(no) 里：\nlet target = null;\nfor (let i = 0; i < waybills.value.length; i++) {\n    if (waybills.value[i].no === no) {\n        target = waybills.value[i];\n    }\n}\nif (target) target.status = '已签收';\nsignedCount.value = signedCount.value + 1;\nlog.value = '收到 ' + no + ' 要签收';\n\n按钮：\n<button class=\"sign-btn\" v-if=\"waybill.status !== '已签收'\" @click=\"onSignClick\">签收</button>",
            3: "完整写法：\n\nconst WaybillCard = {\n    template: '#waybill-card-tpl',\n    props: ['waybill'],\n    emits: ['sign'],\n    setup(props, context) {\n        function onSignClick() {\n            context.emit('sign', props.waybill.no);\n        }\n        return { onSignClick: onSignClick };\n    }\n};\n\n父组件模板：\n<waybill-card v-for=\"item in waybills\" :key=\"item.no\" :waybill=\"item\" @sign=\"onSign\"></waybill-card>\n\n父组件的 onSign：\nfunction onSign(no) {\n    let target = null;\n    for (let i = 0; i < waybills.value.length; i++) {\n        if (waybills.value[i].no === no) {\n            target = waybills.value[i];\n        }\n    }\n    if (target) target.status = '已签收';\n    signedCount.value = signedCount.value + 1;\n    log.value = '收到 ' + no + ' 要签收';\n}\n\n卡片按钮：\n<button class=\"sign-btn\" v-if=\"waybill.status !== '已签收'\" @click=\"onSignClick\">签收</button>\n\n三个检查点：log 里要拼进 no；v-if 写的是 !== '已签收'；状态、总数、记录三行都写在父组件里。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cards = function () { return doc.querySelectorAll('.waybill-card'); };
            const cardAt = function (i) { return cards()[i] || null; };
            const statusOf = function (i) {
                const c = cardAt(i);
                const s = c ? c.querySelector('.status') : null;
                return s ? s.textContent : '';
            };
            const kpiText = function () {
                const el = doc.querySelector('.kpi');
                return el ? el.textContent : '';
            };
            const countNow = function () {
                const m = kpiText().match(/(\d+)/);
                return m ? Number(m[1]) : -1;
            };
            const logText = function () {
                const el = doc.querySelector('.log');
                return el ? el.textContent : '';
            };
            const buttonAt = function (i) {
                const c = cardAt(i);
                return c ? c.querySelector('.sign-btn') : null;
            };

            const n = cards().length;
            checks.push({
                name: '渲染出 2 张运单卡',
                ok: n === 2,
                detail: n === 2 ? '两张卡都出现了' : '现在有 ' + n + ' 张：检查 TODO_C 的 v-for'
            });
            checks.push({
                name: '初始计数 0、记录为空',
                ok: n === 2 && countNow() === 0 && logText().indexOf('还没有操作') !== -1,
                detail: n === 2 && countNow() === 0 && logText().indexOf('还没有操作') !== -1
                    ? '初始状态正确'
                    : '初始应计数 0、记录显示「还没有操作」；现在计数 ' + countNow() + '，记录：' + logText()
            });

            const b0 = buttonAt(0);
            const b1 = buttonAt(1);
            checks.push({
                name: '两张卡上都有签收按钮',
                ok: !!b0 && !!b1,
                detail: (!!b0 && !!b1) ? '按钮齐全' : '没找到签收按钮：检查 TODO_E 的 v-if 是不是写反了'
            });

            if (b0) {
                b0.click();
                await tick();
            }
            checks.push({
                name: '点第 1 张：状态、计数、记录都对',
                ok: statusOf(0).indexOf('已签收') !== -1 && statusOf(1).indexOf('待签收') !== -1 && countNow() === 1 && logText().indexOf('WX20261201001') !== -1,
                detail: (statusOf(0).indexOf('已签收') !== -1 && statusOf(1).indexOf('待签收') !== -1 && countNow() === 1 && logText().indexOf('WX20261201001') !== -1)
                    ? '状态、计数、记录都正确'
                    : '检查：第 1 张状态 ' + (statusOf(0) || '空') + '，第 2 张 ' + (statusOf(1) || '空') + '，计数 ' + countNow() + '，记录：' + logText()
            });
            checks.push({
                name: '第 1 张签收后按钮消失',
                ok: !buttonAt(0),
                detail: !buttonAt(0) ? '按钮已隐藏' : '按钮还在：TODO_E 的 v-if 写成 waybill.status !== \'已签收\''
            });

            if (b1) {
                const again = buttonAt(1);
                if (again) again.click();
                await tick();
            }
            checks.push({
                name: '再点第 2 张：计数 2、记录更新、按钮消失',
                ok: statusOf(1).indexOf('已签收') !== -1 && countNow() === 2 && logText().indexOf('WX20261201002') !== -1 && !buttonAt(1),
                detail: (statusOf(1).indexOf('已签收') !== -1 && countNow() === 2 && logText().indexOf('WX20261201002') !== -1 && !buttonAt(1))
                    ? '两张都签收，账也记得对'
                    : '第 2 张状态：' + (statusOf(1) || '空') + '，计数：' + countNow() + '，记录：' + logText()
            });
            return { checks: checks };
        }
    }
];

/* ==================== p4-5：双向通信（面单备注同步） ====================
 * 认知链：子组件用 props modelValue 接值 → 输入时 emit('update:modelValue', 新值)
 *        → 父组件用 :model-value + @update:model-value 接住（v-model 就是这两步的简写）
 *        → 父组件改 remark 时，子组件输入框靠 :value="modelValue" 跟着变
 *        → 列表里每张运单各自 v-model 绑定自己的 remark，互不串值。
 * 组件关卡判分只看真实挂载后输入/点击产生的 DOM 变化，不比对源码写法。
 */
const P4_5_LEVELS = [
    {
        no: 1,
        title: '把备注写回寄件单',
        kind: 'component',
        file: 'p4-5-1.html',
        targetSrc: '/previews/p4-5-module1.html',
        prop: 'remark',
        holeTip: '子组件声明 update:modelValue 事件（TODO_A）、输入时 emit 回传新值（TODO_B）、父组件 onRemarkUpdate 里更新 remark（TODO_C）、父组件模板用 :model-value + @update:model-value 绑定（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 1 关 · 把备注写回寄件单</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .kpi { padding: 9px 12px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; font-size: 12px; color: #6B807B; margin-bottom: 10px; }
        .kpi b { font-size: 15px; color: #3E8F83; margin: 0 2px; }
        .remark-box { display: flex; align-items: center; gap: 8px; }
        .remark-box .rb-label { font-size: 12px; color: #6B807B; white-space: nowrap; }
        .remark-input { flex: 1; padding: 8px 10px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12.5px; color: #3F4A4A; outline: none; }
        .remark-input:focus { border-color: #3E8F83; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>寄件单 · 面单备注</h3>
            <p class="kpi">面单备注：<b class="remark-text">{{ remark || '无' }}</b></p>
            <!-- TODO_D 用 :model-value 把 remark 递给备注组件，并用 @update:model-value 接住子组件回传的新值 -->
            <!-- TODO_D_END -->
            <p class="tip">输入框是备注子组件，面单预览在父组件；子组件只回传新值，remark 由父组件改。</p>
        </div>
    </div>

    <template id="remark-input-tpl">
        <div class="remark-box">
            <span class="rb-label">备注</span>
            <input class="remark-input" :value="modelValue" @input="onInput" placeholder="如：放快递柜、轻拿轻放">
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillRemark = {
            template: '#remark-input-tpl',
            props: ['modelValue'],
            // TODO_A 声明这个组件会发出 update:modelValue 事件
            // TODO_A_END
            setup(props, context) {
                function onInput(event) {
                    // TODO_B 把输入框里的值通过 update:modelValue 回传给父组件
                    // TODO_B_END
                }
                return { onInput: onInput };
            }
        };

        const app = createApp({
            setup() {
                const remark = ref('');
                function onRemarkUpdate(value) {
                    // TODO_C 把父组件的 remark 更新为子组件回传的新值
                    // TODO_C_END
                }
                return { remark: remark, onRemarkUpdate: onRemarkUpdate };
            }
        });
        app.component('waybill-remark', WaybillRemark);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '在备注子组件里输入文字，通过 update:modelValue 事件把新值报给父组件，让面单预览跟着变',
        points: [
            "TODO_A：子组件里写 emits: ['update:modelValue']，先登记回传事件",
            "TODO_B：onInput 里写 context.emit('update:modelValue', event.target.value)",
            'TODO_C：父组件 onRemarkUpdate(value) 里写 remark.value = value',
            'TODO_D：父组件模板写 <waybill-remark :model-value="remark" @update:model-value="onRemarkUpdate"></waybill-remark>',
            '不用改：输入框的 :value="modelValue" 和面单预览已经写好了'
        ],
        hints: {
            1: "这一关打通「子组件回传 → 父组件接住」：① 子组件 emits 里登记 update:modelValue；② 输入函数里用 context.emit 把 event.target.value 发出去；③ 父组件模板用 :model-value 把 remark 递下去、@update:model-value 监听；④ onRemarkUpdate 里把 remark 改成新值。四处缺一处，面单预览都不会变。",
            2: "子组件：\nemits: ['update:modelValue']\n\nfunction onInput(event) {\n    context.emit('update:modelValue', event.target.value);\n}\n\n父组件模板：\n<waybill-remark :model-value=\"remark\" @update:model-value=\"onRemarkUpdate\"></waybill-remark>\n\n父组件函数：\nfunction onRemarkUpdate(value) {\n    remark.value = value;\n}",
            3: "完整写法：\n\nconst WaybillRemark = {\n    template: '#remark-input-tpl',\n    props: ['modelValue'],\n    emits: ['update:modelValue'],\n    setup(props, context) {\n        function onInput(event) {\n            context.emit('update:modelValue', event.target.value);\n        }\n        return { onInput: onInput };\n    }\n};\n\n父组件模板：\n<waybill-remark :model-value=\"remark\" @update:model-value=\"onRemarkUpdate\"></waybill-remark>\n\n父组件函数：\nfunction onRemarkUpdate(value) {\n    remark.value = value;\n}"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const input = doc.querySelector('.remark-input');
            const preview = function () {
                const el = doc.querySelector('.remark-text');
                return el ? el.textContent.trim() : '';
            };
            const fire = function (value) {
                if (!input) return;
                input.value = value;
                input.dispatchEvent(new win.Event('input', { bubbles: true }));
            };

            checks.push({
                name: '渲染出备注输入框',
                ok: !!input,
                detail: input ? '找到备注输入框' : '没找到 .remark-input：先看 TODO_D 有没有把备注组件标签挂到父组件模板里'
            });
            checks.push({
                name: '初始面单备注显示「无」',
                ok: preview() === '无',
                detail: preview() === '无' ? '初始状态正确' : '初始应显示「无」；现在显示：' + (preview() || '空')
            });

            fire('轻拿轻放');
            await tick();
            checks.push({
                name: '输入「轻拿轻放」后面单预览同步更新',
                ok: preview().indexOf('轻拿轻放') !== -1,
                detail: preview().indexOf('轻拿轻放') !== -1
                    ? '面单预览已更新'
                    : '预览还是「' + (preview() || '空') + '」：检查 TODO_B 的 emit 事件名和 TODO_C 的赋值、TODO_D 的监听名是否都写成 update:modelValue'
            });

            fire('放快递柜');
            await tick();
            checks.push({
                name: '改成另一条备注也能同步',
                ok: preview().indexOf('放快递柜') !== -1,
                detail: preview().indexOf('放快递柜') !== -1
                    ? '再次输入也正确'
                    : '预览是「' + (preview() || '空') + '」：检查 onInput 每次有没有把最新输入值发出去'
            });
            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '常用备注一键套用',
        kind: 'component',
        file: 'p4-5-2.html',
        targetSrc: '/previews/p4-5-module2.html',
        prop: 'remark',
        holeTip: '子组件声明 update:modelValue 事件（TODO_A）、输入时 emit 回传（TODO_B）、父组件模板用 v-model 绑定（TODO_C）、子组件输入框绑上 :value="modelValue" 让父组件改值时输入框跟着变（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 2 关 · 常用备注一键套用</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .kpi { padding: 9px 12px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; font-size: 12px; color: #6B807B; margin-bottom: 10px; }
        .kpi b { font-size: 15px; color: #3E8F83; margin: 0 2px; }
        .quick-row { display: flex; gap: 8px; flex-wrap: wrap; margin: 0 0 10px; }
        .quick-btn { padding: 4px 10px; border: 1px solid #CFE3DD; background: #F5FAF8; color: #3E8F83; border-radius: 7px; font: inherit; font-size: 11.5px; cursor: pointer; }
        .quick-btn:hover { background: #E4F4EF; }
        .remark-box { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
        .remark-box .rb-label { font-size: 12px; color: #6B807B; white-space: nowrap; }
        .remark-input { flex: 1; padding: 8px 10px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12.5px; color: #3F4A4A; outline: none; }
        .remark-input:focus { border-color: #3E8F83; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>寄件单 · 常用备注</h3>
            <p class="kpi">面单备注：<b class="remark-text">{{ remark || '无' }}</b></p>
            <div class="quick-row">
                <button class="quick-btn" @click="applyRemark('放快递柜')">放快递柜</button>
                <button class="quick-btn" @click="applyRemark('轻拿轻放')">轻拿轻放</button>
                <button class="quick-btn" @click="applyRemark('')">清空</button>
            </div>
            <!-- TODO_C 用 v-model 把 remark 双向绑定到备注组件上（它是 :model-value + @update:model-value 的简写） -->
            <!-- TODO_C_END -->
            <p class="tip">按钮在父组件里改 remark，备注子组件的输入框也要跟着同步。</p>
        </div>
    </div>

    <template id="remark-input-tpl">
        <div class="remark-box">
            <span class="rb-label">备注</span>
            <!-- TODO_D 给输入框加 :value="modelValue"：父组件改 remark 时输入框才会跟着变 -->
            <input class="remark-input" @input="onInput" placeholder="如：放快递柜、轻拿轻放">
            <!-- TODO_D_END -->
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const WaybillRemark = {
            template: '#remark-input-tpl',
            props: ['modelValue'],
            // TODO_A 声明这个组件会发出 update:modelValue 事件
            // TODO_A_END
            setup(props, context) {
                function onInput(event) {
                    // TODO_B 把输入框里的值通过 update:modelValue 回传给父组件
                    // TODO_B_END
                }
                return { onInput: onInput };
            }
        };

        const app = createApp({
            setup() {
                const remark = ref('');
                function applyRemark(text) {
                    remark.value = text;
                }
                return { remark: remark, applyRemark: applyRemark };
            }
        });
        app.component('waybill-remark', WaybillRemark);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '父组件点「常用备注」按钮改 remark 时，备注子组件的输入框也要同步显示新备注；同时输入框打字仍能更新面单预览',
        points: [
            "TODO_A：子组件里写 emits: ['update:modelValue']",
            "TODO_B：onInput 里写 context.emit('update:modelValue', event.target.value)",
            'TODO_C：父组件模板直接写 <waybill-remark v-model="remark"></waybill-remark>',
            'TODO_D：子组件输入框加 :value="modelValue"，父组件改 remark 时输入框才会跟着变',
            '不用改：三个快捷按钮和 applyRemark 函数已经写好了'
        ],
        hints: {
            1: "这一关验证「双向」的另一个方向：父组件改 remark 时，子组件输入框得跟着变。① 父组件模板可以直接用 v-model=\"remark\"，它就是 :model-value + @update:model-value 的简写；② 子组件输入框要绑 :value=\"modelValue\"，值从父组件传下来才会刷新到输入框里。",
            2: "父组件模板：\n<waybill-remark v-model=\"remark\"></waybill-remark>\n\n子组件模板：\n<input class=\"remark-input\" :value=\"modelValue\" @input=\"onInput\" placeholder=\"如：放快递柜、轻拿轻放\">\n\n子组件 setup：\nemits: ['update:modelValue']\nfunction onInput(event) {\n    context.emit('update:modelValue', event.target.value);\n}",
            3: "完整写法：\n\nconst WaybillRemark = {\n    template: '#remark-input-tpl',\n    props: ['modelValue'],\n    emits: ['update:modelValue'],\n    setup(props, context) {\n        function onInput(event) {\n            context.emit('update:modelValue', event.target.value);\n        }\n        return { onInput: onInput };\n    }\n};\n\n父组件模板：\n<waybill-remark v-model=\"remark\"></waybill-remark>\n\n子组件模板里的输入框：\n<input class=\"remark-input\" :value=\"modelValue\" @input=\"onInput\" placeholder=\"如：放快递柜、轻拿轻放\">\n\n提示：写成 :model-value=\"remark\" @update:model-value=\"remark = $event\" 也一样能过。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const input = doc.querySelector('.remark-input');
            const preview = function () {
                const el = doc.querySelector('.remark-text');
                return el ? el.textContent.trim() : '';
            };
            const buttons = doc.querySelectorAll('.quick-btn');
            const findBtn = function (label) {
                for (let i = 0; i < buttons.length; i++) {
                    if (String(buttons[i].textContent).indexOf(label) !== -1) return buttons[i];
                }
                return null;
            };
            const fire = function (value) {
                if (!input) return;
                input.value = value;
                input.dispatchEvent(new win.Event('input', { bubbles: true }));
            };

            checks.push({
                name: '渲染出备注输入框和快捷按钮',
                ok: !!input && !!findBtn('放快递柜'),
                detail: (!!input && !!findBtn('放快递柜')) ? '控件齐全' : '没找到输入框或快捷按钮：检查 TODO_C 有没有把备注组件挂到父组件模板里'
            });
            checks.push({
                name: '初始面单备注「无」、输入框为空',
                ok: preview() === '无' && !!input && input.value === '',
                detail: (preview() === '无' && !!input && input.value === '') ? '初始状态正确' : '初始应是面单显示「无」且输入框为空'
            });

            const bQuick = findBtn('放快递柜');
            if (bQuick) {
                bQuick.click();
                await tick();
            }
            checks.push({
                name: '点「放快递柜」：面单和输入框同步显示',
                ok: preview().indexOf('放快递柜') !== -1 && !!input && input.value === '放快递柜',
                detail: (preview().indexOf('放快递柜') !== -1 && !!input && input.value === '放快递柜')
                    ? '父组件改 remark 后两边都同步了'
                    : '预览是「' + (preview() || '空') + '」，输入框是「' + (input ? input.value : '') + '」：检查 TODO_C 的 v-model 和 TODO_D 的 :value="modelValue"'
            });

            const bClear = findBtn('清空');
            if (bClear) {
                bClear.click();
                await tick();
            }
            checks.push({
                name: '点「清空」：面单回到「无」、输入框清空',
                ok: preview() === '无' && !!input && input.value === '',
                detail: (preview() === '无' && !!input && input.value === '')
                    ? '清空同步正确'
                    : '预览是「' + (preview() || '空') + '」，输入框是「' + (input ? input.value : '') + '」：检查输入框的 :value 有没有绑上'
            });

            fire('电话联系');
            await tick();
            checks.push({
                name: '在输入框打字仍能同步到面单预览',
                ok: preview().indexOf('电话联系') !== -1,
                detail: preview().indexOf('电话联系') !== -1
                    ? '子组件回传父组件正常'
                    : '预览还是「' + (preview() || '空') + '」：检查 TODO_A / TODO_B 的 emits 与 emit 写法'
            });

            const bLight = findBtn('轻拿轻放');
            if (bLight) {
                bLight.click();
                await tick();
            }
            checks.push({
                name: '再点「轻拿轻放」：输入框同步成新备注',
                ok: preview().indexOf('轻拿轻放') !== -1 && !!input && input.value === '轻拿轻放',
                detail: (preview().indexOf('轻拿轻放') !== -1 && !!input && input.value === '轻拿轻放')
                    ? '双向同步都通过'
                    : '预览是「' + (preview() || '空') + '」，输入框是「' + (input ? input.value : '') + '」：父组件改值时子组件输入框没有跟着变'
            });
            return { checks: checks };
        }
    },
    {
        no: 3,
        title: '两张运单各自备注',
        kind: 'component',
        file: 'p4-5-3.html',
        targetSrc: '/previews/p4-5-module3.html',
        prop: 'waybills',
        holeTip: '子组件声明 update:modelValue 事件（TODO_A）、输入时 emit 回传（TODO_B）、父组件在 v-for 里把 item.remark 双向绑定到备注组件（TODO_C）、子组件输入框绑上 :value="modelValue"（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 3 关 · 两张运单各自备注</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .kpi { padding: 9px 12px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; font-size: 12px; color: #6B807B; margin-bottom: 10px; }
        .kpi b { font-size: 15px; color: #3E8F83; margin: 0 2px; }
        .cards { display: flex; flex-direction: column; gap: 10px; }
        .waybill-card { border: 1px solid #DFEDE8; border-radius: 9px; padding: 12px 14px; background: #FBFEFD; }
        .waybill-card .no { font-size: 12px; color: #93A8A3; margin-bottom: 4px; }
        .waybill-card .name { font-size: 13.5px; font-weight: 700; margin-bottom: 8px; }
        .waybill-card .show { font-size: 12px; color: #6B807B; margin-top: 8px; }
        .waybill-card .show b { color: #3E8F83; }
        .remark-box { display: flex; align-items: center; gap: 8px; }
        .remark-box .rb-label { font-size: 12px; color: #6B807B; white-space: nowrap; }
        .remark-input { flex: 1; padding: 8px 10px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12.5px; color: #3F4A4A; outline: none; }
        .remark-input:focus { border-color: #3E8F83; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>今日寄件 · 每张运单一条备注</h3>
            <p class="kpi">已填备注：<b class="filled-count">{{ filledCount }}</b> / 2 张</p>
            <div class="cards">
                <div class="waybill-card" v-for="item in waybills" :key="item.no">
                    <div class="no">运单号 {{ item.no }}</div>
                    <div class="name">收件人 {{ item.name }}</div>
                    <!-- TODO_C 把这一条运单的 remark 双向绑定到备注组件上 -->
                    <!-- TODO_C_END -->
                    <p class="show">备注：<b class="show-remark">{{ item.remark || '无' }}</b></p>
                </div>
            </div>
            <p class="tip">每张运单有自己的 remark，改一张不该影响另一张。</p>
        </div>
    </div>

    <template id="remark-input-tpl">
        <div class="remark-box">
            <span class="rb-label">备注</span>
            <!-- TODO_D 给输入框加 :value="modelValue"：已有的备注才显示得进输入框 -->
            <input class="remark-input" @input="onInput" placeholder="填写这一单的备注">
            <!-- TODO_D_END -->
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref, computed } = Vue;

        const WaybillRemark = {
            template: '#remark-input-tpl',
            props: ['modelValue'],
            // TODO_A 声明这个组件会发出 update:modelValue 事件
            // TODO_A_END
            setup(props, context) {
                function onInput(event) {
                    // TODO_B 把输入框里的值通过 update:modelValue 回传给父组件
                    // TODO_B_END
                }
                return { onInput: onInput };
            }
        };

        const app = createApp({
            setup() {
                const waybills = ref([
                    { no: 'WX20261201001', name: '张明', remark: '放快递柜' },
                    { no: 'WX20261201002', name: '李娜', remark: '' }
                ]);
                const filledCount = computed(function () {
                    let n = 0;
                    for (let i = 0; i < waybills.value.length; i++) {
                        if (String(waybills.value[i].remark || '').trim() !== '') {
                            n = n + 1;
                        }
                    }
                    return n;
                });
                return { waybills: waybills, filledCount: filledCount };
            }
        });
        app.component('waybill-remark', WaybillRemark);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '两张运单各自带一个备注组件，每张把自己的 item.remark 双向绑定到组件上：改一张只影响这一张，已填备注数同步更新',
        points: [
            "TODO_A：子组件里写 emits: ['update:modelValue']",
            "TODO_B：onInput 里写 context.emit('update:modelValue', event.target.value)",
            'TODO_C：在卡片的 TODO_C 处写 <waybill-remark v-model="item.remark"></waybill-remark>',
            'TODO_D：子组件输入框加 :value="modelValue"，第一张运单原本的备注「放快递柜」才会显示进输入框',
            '不用改：两张运单数据、已填备注计数和卡片外层结构已经写好了'
        ],
        hints: {
            1: "这一关把双向绑定放进列表：卡片外层已经用 v-for 渲染好了，你只需在每张卡里放一个备注组件，并把它绑定到这一条数据的 remark 上。注意不是共享同一个 remark，而是各用各的 item.remark。",
            2: "每张卡里的 TODO_C 写：\n<waybill-remark v-model=\"item.remark\"></waybill-remark>\n\n子组件输入框补上：\n<input class=\"remark-input\" :value=\"modelValue\" @input=\"onInput\" placeholder=\"填写这一单的备注\">\n\n子组件 emits: ['update:modelValue']，onInput 里 context.emit('update:modelValue', event.target.value)。",
            3: "完整写法：\n\n<!-- 卡片里的 TODO_C -->\n<waybill-remark v-model=\"item.remark\"></waybill-remark>\n\n<!-- 子组件模板里的输入框 -->\n<input class=\"remark-input\" :value=\"modelValue\" @input=\"onInput\" placeholder=\"填写这一单的备注\">\n\n<!-- 子组件对象 -->\nemits: ['update:modelValue']\nfunction onInput(event) {\n    context.emit('update:modelValue', event.target.value);\n}\n\n提示：不用 v-model 简写也可以，写成 :model-value=\"item.remark\" @update:model-value=\"item.remark = $event\" 同样能过。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cards = function () { return doc.querySelectorAll('.waybill-card'); };
            const inputs = function () { return doc.querySelectorAll('.remark-input'); };
            const showOf = function (i) {
                const c = cards()[i];
                const el = c ? c.querySelector('.show-remark') : null;
                return el ? el.textContent.trim() : '';
            };
            const filledNow = function () {
                const el = doc.querySelector('.filled-count');
                const m = el ? String(el.textContent).match(/(\d+)/) : null;
                return m ? Number(m[1]) : -1;
            };
            const fire = function (i, value) {
                const el = inputs()[i];
                if (!el) return;
                el.value = value;
                el.dispatchEvent(new win.Event('input', { bubbles: true }));
            };

            const n = cards().length;
            checks.push({
                name: '渲染出 2 张运单和 2 个备注输入框',
                ok: n === 2 && inputs().length === 2,
                detail: (n === 2 && inputs().length === 2)
                    ? '两张卡的备注组件都出现了'
                    : '现在有 ' + n + ' 张卡、' + inputs().length + ' 个输入框：检查 TODO_C 有没有给每张卡放备注组件'
            });
            checks.push({
                name: '第一张初始备注「放快递柜」、第二张「无」',
                ok: n === 2 && showOf(0).indexOf('放快递柜') !== -1 && showOf(1).indexOf('无') !== -1,
                detail: (n === 2 && showOf(0).indexOf('放快递柜') !== -1 && showOf(1).indexOf('无') !== -1)
                    ? '初始数据正确'
                    : '第 1 张显示「' + showOf(0) + '」，第 2 张显示「' + showOf(1) + '」：检查卡片里的 show-remark 和运单数据有没有被动过'
            });
            checks.push({
                name: '第一张输入框能显示原有备注「放快递柜」',
                ok: inputs().length === 2 && inputs()[0].value === '放快递柜' && inputs()[1].value === '',
                detail: (inputs().length === 2 && inputs()[0].value === '放快递柜' && inputs()[1].value === '')
                    ? '输入框与原有备注同步'
                    : '第 1 个输入框是「' + (inputs()[0] ? inputs()[0].value : '') + '」：检查 TODO_D 有没有给输入框加 :value="modelValue"'
            });

            fire(1, '轻拿轻放');
            await tick();
            checks.push({
                name: '给第二张填备注：只改第二张',
                ok: showOf(1).indexOf('轻拿轻放') !== -1 && showOf(0).indexOf('放快递柜') !== -1 && filledNow() === 2,
                detail: (showOf(1).indexOf('轻拿轻放') !== -1 && showOf(0).indexOf('放快递柜') !== -1 && filledNow() === 2)
                    ? '第二张更新、第一张不受影响，计数变 2'
                    : '第 1 张「' + showOf(0) + '」，第 2 张「' + showOf(1) + '」，已填计数 ' + filledNow() + '：检查 v-model 是否绑定到 item.remark'
            });

            fire(0, '');
            await tick();
            checks.push({
                name: '清空第一张备注：第二张保持不变、计数变 1',
                ok: showOf(0).indexOf('无') !== -1 && showOf(1).indexOf('轻拿轻放') !== -1 && filledNow() === 1,
                detail: (showOf(0).indexOf('无') !== -1 && showOf(1).indexOf('轻拿轻放') !== -1 && filledNow() === 1)
                    ? '两张运单各自备注互不干扰'
                    : '第 1 张「' + showOf(0) + '」，第 2 张「' + showOf(1) + '」，已填计数 ' + filledNow()
            });
            return { checks: checks };
        }
    }
];

/* ==================== p4-6：组件插槽（弹窗内容与列表操作区定制） ====================
 * 认知链：默认插槽（弹窗外壳留出内容区，父组件往标签中间写内容）
 *        → 具名插槽（#header / #footer 各归各位）
 *        → 作用域插槽（任务列表组件把每行 item 通过插槽属性交给父组件决定操作区）
 * 判分只读真实渲染 DOM 与点击结果，不比对源码写法。
 */
const P4_6_LEVELS = [
    {
        no: 1,
        title: '弹窗里装进不同内容',
        kind: 'component',
        file: 'p4-6-1.html',
        targetSrc: '/previews/p4-6-module1.html',
        prop: 'slot',
        holeTip: '弹窗外壳里写默认插槽和后备内容（TODO_A）、父组件往 base-modal 标签中间写确认删除的提示和按钮（TODO_B）、全局注册 base-modal 组件（TODO_C）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 1 关 · 弹窗里装进不同内容</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .modal-card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; overflow: hidden; margin-bottom: 10px; box-shadow: 0 4px 14px rgba(63,120,110,.08); }
        .modal-head { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: #F3FAF7; border-bottom: 1px solid #DFEDE8; }
        .modal-title { font-size: 13px; font-weight: 700; color: #3E8F83; }
        .modal-close { font-size: 15px; color: #93A8A3; line-height: 1; }
        .modal-body { padding: 14px 16px; min-height: 46px; }
        .modal-body p { margin: 3px 0; font-size: 12.5px; color: #6B807B; }
        .modal-body .msg { font-size: 13px; color: #3F4A4A; line-height: 1.7; }
        .actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; }
        .btn { padding: 5px 13px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12px; cursor: pointer; background: #F5FAF8; color: #3E8F83; }
        .btn.ghost { background: #fff; color: #6B807B; }
        .btn.danger { background: #FDEDEC; border-color: #F3C4C0; color: #C0504A; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 4px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>同一个弹窗外壳，装不同内容</h3>
            <base-modal title="确认删除">
                <!-- TODO_B 在标签中间写确认内容：<p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>，下面 <div class="actions"> 里放两个按钮 <button class="btn ghost">取消</button> 和 <button class="btn danger">删除</button> -->
                <!-- TODO_B_END -->
            </base-modal>
            <base-modal title="空弹窗"></base-modal>
            <p class="tip">第二个弹窗什么都没写：组件里插槽的后备内容应该显示「暂无内容」。</p>
        </div>
    </div>

    <template id="modal-tpl">
        <div class="modal-card">
            <div class="modal-head">
                <span class="modal-title">{{ title }}</span>
                <span class="modal-close">×</span>
            </div>
            <div class="modal-body">
                <!-- TODO_A 写默认插槽，并带后备内容「暂无内容」：<slot>暂无内容</slot> -->
                <!-- TODO_A_END -->
            </div>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const BaseModal = {
            template: '#modal-tpl',
            props: ['title']
        };

        const app = createApp({
            setup() {
                const pageName = ref('弹窗示例');
                return { pageName: pageName };
            }
        });
        // TODO_C 全局注册组件 base-modal：app.component('base-modal', BaseModal);
        // TODO_C_END
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '给弹窗外壳留一个默认插槽：父组件往 base-modal 标签中间写的内容会显示在弹窗里；没写内容的弹窗显示后备文字「暂无内容」',
        points: [
            'TODO_A：子组件模板的 .modal-body 里写 <slot>暂无内容</slot>，给弹窗留出默认插槽和后备内容',
            "TODO_C：注册组件 app.component('base-modal', BaseModal);",
            'TODO_B：父组件「确认删除」弹窗标签中间写 <p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>，再写 <div class="actions"> 放「取消」「删除」两个按钮',
            '不用改：弹窗的标题栏、关闭按钮和两个 base-modal 标签已经写好了'
        ],
        hints: {
            1: '弹窗外壳组件已经写好了（标题栏和关闭按钮），你只要在内容区留一个默认插槽 <slot>暂无内容</slot>，再把 base-modal 注册好；然后在「确认删除」弹窗标签中间写提示文字和两个按钮，就会显示进弹窗里。',
            2: '弹窗模板：\n<div class="modal-body">\n  <slot>暂无内容</slot>\n</div>\n\n注册组件：\napp.component("base-modal", BaseModal);\n\n父组件：\n<base-modal title="确认删除">\n  <p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>\n  <div class="actions">\n    <button class="btn ghost">取消</button>\n    <button class="btn danger">删除</button>\n  </div>\n</base-modal>',
            3: '完整写法：\n\nconst BaseModal = {\n    template: "#modal-tpl",\n    props: ["title"]\n};\napp.component("base-modal", BaseModal);\n\n弹窗模板里：\n<div class="modal-body">\n  <slot>暂无内容</slot>\n</div>\n\n父组件里：\n<base-modal title="确认删除">\n  <p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>\n  <div class="actions">\n    <button class="btn ghost">取消</button>\n    <button class="btn danger">删除</button>\n  </div>\n</base-modal>'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const modals = doc.querySelectorAll('.modal-card');
            checks.push({
                name: '渲染出两个弹窗外壳',
                ok: modals.length === 2,
                detail: modals.length === 2 ? 'base-modal 组件挂载成功' : '现在有 ' + modals.length + ' 个 .modal-card：检查 TODO_C 组件有没有注册'
            });
            if (modals.length >= 1) {
                const body0 = modals[0].querySelector('.modal-body');
                const t0 = body0 ? String(body0.textContent) : '';
                const btns = body0 ? body0.querySelectorAll('.btn') : [];
                let hasCancel = false;
                let hasDel = false;
                for (let i = 0; i < btns.length; i++) {
                    if (String(btns[i].textContent).indexOf('取消') !== -1) hasCancel = true;
                    if (String(btns[i].textContent).indexOf('删除') !== -1) hasDel = true;
                }
                checks.push({
                    name: '「确认删除」弹窗显示提示文字',
                    ok: !!body0 && t0.indexOf('确定要删除') !== -1,
                    detail: (!!body0 && t0.indexOf('确定要删除') !== -1)
                        ? '内容成功填进默认插槽'
                        : '第一张弹窗内容区现在是「' + t0.trim() + '」：检查 TODO_B 有没有把提示段落写进 base-modal 标签中间'
                });
                checks.push({
                    name: '「确认删除」弹窗出现「取消」「删除」按钮',
                    ok: hasCancel && hasDel,
                    detail: (hasCancel && hasDel) ? '两个按钮都在插槽里显示出来了' : '内容区按钮没找全：检查 TODO_B 里有没有写 <div class="actions"> 和两个 .btn 按钮'
                });
            }
            if (modals.length >= 2) {
                const body1 = modals[1].querySelector('.modal-body');
                const t1 = body1 ? String(body1.textContent) : '';
                checks.push({
                    name: '「空弹窗」显示后备内容「暂无内容」',
                    ok: t1.indexOf('暂无内容') !== -1,
                    detail: t1.indexOf('暂无内容') !== -1 ? '默认插槽后备内容生效' : '第二个弹窗现在显示「' + t1.trim() + '」：检查 TODO_A 是否写了 <slot>暂无内容</slot>'
                });
            }
            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '标题栏和按钮区各归各位',
        kind: 'component',
        file: 'p4-6-2.html',
        targetSrc: '/previews/p4-6-module2.html',
        prop: 'slot',
        holeTip: '弹窗外壳里写具名插槽 header 和 footer（TODO_A、TODO_B）、父组件用 <template #header> 定制标题栏（TODO_C）、用 <template #footer> 放两个操作按钮（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 2 关 · 标题栏和按钮区各归各位</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .modal-card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(63,120,110,.08); }
        .modal-head { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: #F3FAF7; border-bottom: 1px solid #DFEDE8; min-height: 42px; }
        .modal-head .title { font-size: 13px; font-weight: 700; color: #3E8F83; }
        .modal-head .default-title { font-size: 13px; font-weight: 700; color: #3E8F83; }
        .modal-close { font-size: 15px; color: #93A8A3; line-height: 1; }
        .modal-body { padding: 14px 16px; }
        .modal-body p { margin: 3px 0; font-size: 12.5px; color: #6B807B; }
        .modal-body .msg { font-size: 13px; color: #3F4A4A; line-height: 1.7; }
        .modal-foot { padding: 10px 14px; border-top: 1px solid #EEF5F2; display: flex; gap: 8px; justify-content: flex-end; }
        .btn { padding: 5px 13px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12px; cursor: pointer; background: #F5FAF8; color: #3E8F83; }
        .btn.primary { background: #3E8F83; border-color: #3E8F83; color: #fff; }
        .btn.ghost { background: #fff; color: #6B807B; }
        .notice { margin-top: 10px; padding: 8px 11px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 8px; font-size: 12px; color: #6B807B; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>登录弹窗 · 标题和按钮都能换</h3>
            <base-modal>
                <!-- TODO_C 用 <template #header> 定制标题栏：写 <span class="title">账号登录</span>（保留右侧关闭按钮） -->
                <!-- TODO_C_END -->
                <p class="msg">请输入账号和密码后登录。</p>
                <!-- TODO_D 用 <template #footer> 放两个按钮：<button class="btn primary" @click="doLogin">登录</button> 和 <button class="btn ghost" @click="cancel">取消</button> -->
                <!-- TODO_D_END -->
            </base-modal>
            <p class="notice">{{ notice }}</p>
            <p class="tip">标题栏和底部按钮区的位置由弹窗组件的具名插槽决定，父组件用 #名字 往对应位置放内容。</p>
        </div>
    </div>

    <template id="modal-tpl">
        <div class="modal-card">
            <div class="modal-head">
                <!-- TODO_A 写具名插槽占位：<slot name="header"><span class="default-title">提示</span></slot> -->
                <!-- TODO_A_END -->
                <span class="modal-close">×</span>
            </div>
            <div class="modal-body">
                <slot>暂无内容</slot>
            </div>
            <div class="modal-foot">
                <!-- TODO_B 写具名插槽占位：<slot name="footer">暂无操作</slot> -->
                <!-- TODO_B_END -->
            </div>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const BaseModal = {
            template: '#modal-tpl'
        };

        const app = createApp({
            setup() {
                const notice = ref('还没有操作');
                function doLogin() {
                    notice.value = '登录成功，欢迎回来';
                }
                function cancel() {
                    notice.value = '已取消登录';
                }
                return { notice: notice, doLogin: doLogin, cancel: cancel };
            }
        });
        app.component('base-modal', BaseModal);
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '给弹窗外壳的标题栏和底部按钮区分别留出具名插槽：父组件用 #header 定制标题栏、用 #footer 定制底部按钮区，点击按钮后页面给出反馈',
        points: [
            'TODO_A：.modal-head 里写 <slot name="header"><span class="default-title">提示</span></slot>',
            'TODO_B：.modal-foot 里写 <slot name="footer">暂无操作</slot>，后备内容「暂无操作」',
            'TODO_C：父组件用 <template #header><span class="title">账号登录</span></template> 定制标题栏',
            'TODO_D：父组件用 <template #footer> 放两个按钮：<button class="btn primary" @click="doLogin">登录</button> 和 <button class="btn ghost" @click="cancel">取消</button>',
            '不用改：中间提示文字、notice 提示行和 doLogin / cancel 函数已经写好了'
        ],
        hints: {
            1: '具名插槽就是给弹窗里的位置起名字：标题栏用 name="header"，底部按钮区用 name="footer"，中间内容仍用默认插槽。父组件用 <template #header>、<template #footer> 把内容送到对应位置；标题栏里关闭按钮要留在插槽外面。',
            2: '弹窗模板：\n<div class="modal-head">\n  <slot name="header"><span class="default-title">提示</span></slot>\n  <span class="modal-close">×</span>\n</div>\n<div class="modal-foot"><slot name="footer">暂无操作</slot></div>\n\n父组件：\n<base-modal>\n  <template #header><span class="title">账号登录</span></template>\n  <p class="msg">请输入账号和密码后登录。</p>\n  <template #footer>\n    <button class="btn primary" @click="doLogin">登录</button>\n    <button class="btn ghost" @click="cancel">取消</button>\n  </template>\n</base-modal>',
            3: '完整写法：\n\n弹窗模板：\n<div class="modal-head">\n  <slot name="header"><span class="default-title">提示</span></slot>\n  <span class="modal-close">×</span>\n</div>\n<div class="modal-body"><slot>暂无内容</slot></div>\n<div class="modal-foot"><slot name="footer">暂无操作</slot></div>\n\n父组件：\n<base-modal>\n  <template #header><span class="title">账号登录</span></template>\n  <p class="msg">请输入账号和密码后登录。</p>\n  <template #footer>\n    <button class="btn primary" @click="doLogin">登录</button>\n    <button class="btn ghost" @click="cancel">取消</button>\n  </template>\n</base-modal>'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const modal = doc.querySelector('.modal-card');
            const head = doc.querySelector('.modal-head');
            const body = doc.querySelector('.modal-body');
            const foot = doc.querySelector('.modal-foot');
            const noticeEl = doc.querySelector('.notice');
            const btns = doc.querySelectorAll('.modal-foot .btn');
            const findBtn = function (label) {
                for (let i = 0; i < btns.length; i++) {
                    if (String(btns[i].textContent).indexOf(label) !== -1) return btns[i];
                }
                return null;
            };
            checks.push({
                name: '渲染出弹窗外壳',
                ok: !!modal && !!head && !!body && !!foot,
                detail: (!!modal && !!head && !!body && !!foot) ? '外壳结构完整' : '没找到 .modal-card 或标题/内容/底部区域：检查组件注册和模板'
            });
            checks.push({
                name: '标题栏显示「账号登录」（覆盖默认标题）',
                ok: !!head && String(head.textContent).indexOf('账号登录') !== -1 && String(head.textContent).indexOf('提示') === -1,
                detail: (!!head && String(head.textContent).indexOf('账号登录') !== -1 && String(head.textContent).indexOf('提示') === -1)
                    ? '标题栏具名插槽生效'
                    : '标题栏现在是「' + (head ? head.textContent.trim() : '') + '」：检查 TODO_A 的 name="header" 和 TODO_C 的 #header'
            });
            checks.push({
                name: '中间内容正常显示',
                ok: !!body && String(body.textContent).indexOf('请输入账号和密码') !== -1,
                detail: (!!body && String(body.textContent).indexOf('请输入账号和密码') !== -1) ? '默认插槽内容正常' : '中间内容不对：不要把原有的提示段落删掉了'
            });
            checks.push({
                name: '底部出现「登录」和「取消」按钮',
                ok: !!foot && !!findBtn('登录') && !!findBtn('取消'),
                detail: (!!foot && !!findBtn('登录') && !!findBtn('取消'))
                    ? '底部具名插槽生效'
                    : '底部按钮没找全：检查 TODO_B 的 name="footer" 和 TODO_D 的 <template #footer>'
            });

            const bLogin = findBtn('登录');
            if (bLogin) { bLogin.click(); await tick(); }
            checks.push({
                name: '点「登录」给出成功反馈',
                ok: !!noticeEl && String(noticeEl.textContent).indexOf('登录成功') !== -1,
                detail: (!!noticeEl && String(noticeEl.textContent).indexOf('登录成功') !== -1)
                    ? '按钮点击调用到了 doLogin'
                    : '提示行现在是「' + (noticeEl ? noticeEl.textContent.trim() : '') + '」：检查「登录」按钮有没有写 @click="doLogin"'
            });

            const bCancel = findBtn('取消');
            if (bCancel) { bCancel.click(); await tick(); }
            checks.push({
                name: '点「取消」给出取消反馈',
                ok: !!noticeEl && String(noticeEl.textContent).indexOf('已取消') !== -1,
                detail: (!!noticeEl && String(noticeEl.textContent).indexOf('已取消') !== -1)
                    ? '按钮点击调用到了 cancel'
                    : '提示行现在是「' + (noticeEl ? noticeEl.textContent.trim() : '') + '」：检查「取消」按钮有没有写 @click="cancel"'
            });
            return { checks: checks };
        }
    },
    {
        no: 3,
        title: '作用域插槽：列表操作区由父组件决定',
        kind: 'component',
        file: 'p4-6-3.html',
        targetSrc: '/previews/p4-6-module3.html',
        prop: 'slot',
        holeTip: '任务列表组件里写具名作用域插槽 name="actions" 并用 :item="item" 把当前任务传给父组件（TODO_A）、父组件用 #actions="{ item }" 按 item.status 决定显示「继续学习」按钮还是「已完成」标签（TODO_B）、全局注册 task-list 组件（TODO_C）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>第 3 关 · 作用域插槽：列表操作区由父组件决定</title>
    <style>
        body { font-family: "Microsoft YaHei", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 14px; }
        .wrap { max-width: 480px; margin: 0 auto; }
        .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
        .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 10px; }
        .list { display: flex; flex-direction: column; gap: 10px; }
        .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 10px; padding: 11px 13px; }
        .row-main p { margin: 2px 0; }
        .row-main .name { font-size: 13.5px; font-weight: 700; color: #2F3F3B; }
        .row-main .status { font-size: 12px; color: #93A8A3; }
        .row-actions { flex: 0 0 auto; display: flex; align-items: center; gap: 6px; }
        .btn { padding: 5px 12px; border: 1px solid #CFE3DD; background: #F5FAF8; color: #3E8F83; border-radius: 8px; font: inherit; font-size: 12px; cursor: pointer; }
        .btn.primary { background: #3E8F83; border-color: #3E8F83; color: #fff; }
        .done-tag { padding: 4px 10px; border-radius: 999px; background: #E4F4EF; color: #2F7D6E; font-size: 11.5px; font-weight: 700; }
        .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
    </style>
</head>
<body>
    <div class="wrap" id="app">
        <div class="panel">
            <h3>学习任务列表 · 操作区由父组件决定</h3>
            <task-list>
                <!-- TODO_B 用作用域插槽接收子组件传出来的 item：写 <template #actions="{ item }">，里面按 item.status 判断：进行中显示 <button class="btn primary">继续学习</button>，已完成显示 <span class="done-tag">已完成</span> -->
                <!-- TODO_B_END -->
            </task-list>
            <p class="tip">两条任务的数据在子组件里；父组件通过插槽拿到 item，决定操作区显示什么。</p>
        </div>
    </div>

    <template id="task-list-tpl">
        <div class="list">
            <div class="row" v-for="item in tasks" :key="item.id">
                <div class="row-main">
                    <p class="name">{{ item.name }}</p>
                    <p class="status">状态：{{ item.status }}</p>
                </div>
                <div class="row-actions">
                    <!-- TODO_A 写具名作用域插槽：<slot name="actions" :item="item">未配置操作</slot> -->
                    <!-- TODO_A_END -->
                </div>
            </div>
        </div>
    </template>

    <!-- vue.global.js 与本文件放在同一目录时，把路径改成 ./vue.global.js -->
    <script src="../vue.global.js"><\/script>
    <script>
        const { createApp, ref } = Vue;

        const TaskList = {
            template: '#task-list-tpl',
            setup() {
                const tasks = ref([
                    { id: 1, name: '完成 Vue 组件练习', status: '进行中' },
                    { id: 2, name: '整理课堂笔记', status: '已完成' }
                ]);
                return { tasks: tasks };
            }
        };

        const app = createApp({
            setup() {
                return {};
            }
        });
        // TODO_C 全局注册组件 task-list：app.component('task-list', TaskList);
        // TODO_C_END
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '任务列表组件把每一行的 item 通过作用域插槽交给父组件；父组件拿到 item 后按状态决定操作区显示「继续学习」按钮还是「已完成」标签',
        points: [
            'TODO_A：子组件 .row-actions 里写 <slot name="actions" :item="item">未配置操作</slot>，把当前这一行的任务传出去',
            'TODO_C：全局注册组件 app.component("task-list", TaskList);',
            'TODO_B：父组件写 <template #actions="{ item }">，里面用 v-if / v-else 判断 item.status：进行中显示 <button class="btn primary">继续学习</button>，已完成显示 <span class="done-tag">已完成</span>',
            '不用改：两条任务数据和子组件里的 v-for 渲染已经写好了'
        ],
        hints: {
            1: '作用域插槽：数据在子组件里，但操作区显示成什么样由父组件决定。子组件用 <slot name="actions" :item="item"> 把当前行的任务传出去；父组件用 <template #actions="{ item }"> 接住，再用 v-if / v-else 按 item.status 显示不同内容。',
            2: '子组件插槽：\n<slot name="actions" :item="item">未配置操作</slot>\n\n父组件：\n<task-list>\n  <template #actions="{ item }">\n    <button class="btn primary" v-if="item.status === \'进行中\'">继续学习</button>\n    <span class="done-tag" v-else>已完成</span>\n  </template>\n</task-list>\n\n注册：\napp.component("task-list", TaskList);',
            3: '完整写法：\n\n<slot name="actions" :item="item">未配置操作</slot>\n\n<task-list>\n  <template #actions="{ item }">\n    <button class="btn primary" v-if="item.status === \'进行中\'">继续学习</button>\n    <span class="done-tag" v-else>已完成</span>\n  </template>\n</task-list>\n\napp.component("task-list", TaskList);\napp.mount("#app");'
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const rows = doc.querySelectorAll('.row');
            checks.push({
                name: '渲染出两条任务',
                ok: rows.length === 2,
                detail: rows.length === 2 ? 'task-list 组件挂载成功' : '现在有 ' + rows.length + ' 行：检查 TODO_C 组件有没有注册'
            });
            if (rows.length >= 2) {
                const main0 = rows[0].querySelector('.row-main');
                const act0 = rows[0].querySelector('.row-actions');
                const main1 = rows[1].querySelector('.row-main');
                const act1 = rows[1].querySelector('.row-actions');
                const txt0 = act0 ? String(act0.textContent) : '';
                const txt1 = act1 ? String(act1.textContent) : '';
                checks.push({
                    name: '两条任务都显示名称和状态',
                    ok: String(main0 ? main0.textContent : '').indexOf('完成 Vue 组件练习') !== -1 &&
                        String(main0 ? main0.textContent : '').indexOf('进行中') !== -1 &&
                        String(main1 ? main1.textContent : '').indexOf('整理课堂笔记') !== -1 &&
                        String(main1 ? main1.textContent : '').indexOf('已完成') !== -1,
                    detail: '任务信息由子组件的 v-for 渲染，不应被改动'
                });
                checks.push({
                    name: '第一条（进行中）显示「继续学习」按钮',
                    ok: !!act0 && !!act0.querySelector('.btn') &&
                        String(act0.querySelector('.btn').textContent).indexOf('继续学习') !== -1 &&
                        !act0.querySelector('.done-tag'),
                    detail: (!!act0 && !!act0.querySelector('.btn') && !act0.querySelector('.done-tag'))
                        ? '按 item.status 正确显示了按钮'
                        : '第一行操作区现在是「' + txt0.trim() + '」：检查 TODO_B 的 v-if 判断和按钮文字'
                });
                checks.push({
                    name: '第二条（已完成）显示「已完成」标签且没有按钮',
                    ok: !!act1 && !!act1.querySelector('.done-tag') &&
                        String(act1.querySelector('.done-tag').textContent).indexOf('已完成') !== -1 &&
                        !act1.querySelector('.btn'),
                    detail: (!!act1 && !!act1.querySelector('.done-tag') && !act1.querySelector('.btn'))
                        ? '按 item.status 正确显示了标签'
                        : '第二行操作区现在是「' + txt1.trim() + '」：检查 TODO_B 里 v-else 的标签和文字，以及 TODO_A 有没有 :item="item"'
                });
                checks.push({
                    name: '操作区没有露出后备文字',
                    ok: txt0.indexOf('未配置操作') === -1 && txt1.indexOf('未配置操作') === -1,
                    detail: (txt0.indexOf('未配置操作') === -1 && txt1.indexOf('未配置操作') === -1)
                        ? '父组件插槽内容生效'
                        : '操作区显示「未配置操作」：检查 TODO_B 的模板名是否叫 #actions'
                });
            }
            return { checks: checks };
        }
    }
];
window.LEVELS_BY_SECTION = {
    'p3-1': P3_1_LEVELS,
    'p3-2': P3_2_LEVELS,
    'p3-3': P3_3_LEVELS,
    'p4-1': P4_1_LEVELS,
    'p4-2': P4_2_LEVELS,
    'p4-3': P4_3_LEVELS,
    'p4-4': P4_4_LEVELS,
    'p4-5': P4_5_LEVELS,
    'p4-6': P4_6_LEVELS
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
    'p3-2': [
        '第 1 关：客户改重量，面单上要跟着出现超重提醒。用 watch 盯住 weight，回调里改 overTip。这里有个最常见的坑：第一个参数写 weight，不是 weight.value——写了 .value 就悄悄失效，页面一动不动。',
        '第 2 关：重量每改一次就要提交一次，但重复填同一个值不该重复提交。Vue 的 watch 自己就会跳过同一个值，所以这关不用写判断，别画蛇添足。',
        '第 3 关：寄件人是一个对象，客户改的是对象里面的属性。默认的 watch 只盯对象本身换没换，看不到里面动了，得加 { deep: true } 才看得进去。',
        '第 4 关：这一单是从后台带进来的，一打开就是 12kg，客户没动过输入框。可 watch 默认只在"变了"的时候才触发，首屏根本不会跑。加 { immediate: true } 让它建立的那一刻先执行一次。',
        '最后一关：要记下"改之前 → 改之后"。回调的两个参数是新值和旧值，顺序是 (n, o)，写反了记录就变成倒着的——这是这一节最高频的 bug。'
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
    ],
    'p4-2': [
        '第 1 关：运单详情页已经有两个标签了。这一关要加第三个「费用明细」，同时把切换逻辑补全：一个变量记住当前选谁，一个占位标签按变量放组件。',
        '第 2 关：这一关不写切换逻辑，只做两件事——往 tabs 里加「电子回单」、注册对应组件。做完你会发现，加一个标签真的只加一项。',
        '第 3 关：给基本信息加一个备注框，再用 keep-alive 包住切换占位。切到别的标签再切回来，备注要还在——这就是缓存组件状态。'
    ],
    'p4-3': [
        '第 1 关：卡片自己不造数据，数据在父组件。你要做三件事：子组件声明 props 接收 waybill、模板里用 waybill 的字段显示、父组件标签上用 :waybill 把数据递进去。',
        '第 2 关：一条数据变成三条。用 v-for 让同一行标签按数组长度重复，再用 :key 区分每一项、:waybill="item" 把当前这一条交给卡片。'
    ],
    'p4-4': [
        '第 1 关：子组件点签收，得先把「有人签收了」这个事件报给父组件。子组件声明 emits、点击时 emit 发出去、父组件用 @sign 接住，收到后改状态、加计数。',
        '第 2 关：这是难点。两张卡，光报「有人签收了」不够——得把运单号一起发出去，父组件用 for 循环按运单号找到那一单再改。判分会点两张卡，改错卡就过不了。',
        '第 3 关：把业务账补齐：签收总数、操作记录都要更新；已经签收的卡按钮要消失，防止重复点。'
    ],
    'p4-5': [
        '第 1 关：面单上的备注写在子组件的输入框里。用 update:modelValue 事件把新值报给父组件，面单预览才会跟着变。',
        '第 2 关：点「常用备注」按钮是父组件在改 remark。子组件的输入框要绑上 :value="modelValue" 才能跟着刷新，父组件模板也可以用 v-model="remark" 简写。',
        '第 3 关：两张运单各有自己的 remark。在 v-for 的每张卡里把 item.remark 双向绑定到备注组件，改一张不能影响另一张。'
    ],
    'p4-6': [
        '第 1 关：把弹窗外壳抽成 base-modal 组件，外壳里用 <slot> 留一个默认插槽；父组件把提示文字和按钮写在 base-modal 标签中间，就会出现在弹窗里；没写内容的弹窗显示后备文字。',
        '第 2 关：给弹窗里的空位起名字：标题栏用 name="header"、底部按钮区用 name="footer"；父组件用 <template #header>、<template #footer> 把内容送到对应的位置。',
        '第 3 关：这一关是难点。任务数据在子组件里，子组件用 <slot name="actions" :item="item"> 把当前任务传出来；父组件用 #actions="{ item }" 接住，再按 item.status 决定显示「继续学习」按钮还是「已完成」标签。'
    ]
};
