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
        holeTip: '弹窗外壳里写默认插槽和默认内容（TODO_A）、父组件往 base-modal 标签中间写确认删除的提示和按钮（TODO_B）、全局注册 base-modal 组件（TODO_C）',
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
                <!-- TODO_B 在「确认删除」弹窗标签中间写确认内容：提示段落 + 两个操作按钮（取消 / 删除） -->
                <!-- TODO_B_END -->
            </base-modal>
            <base-modal title="空弹窗"></base-modal>
            <p class="tip">第二个弹窗什么都没写：组件里插槽的默认内容应该显示「暂无内容」。</p>
        </div>
    </div>

    <template id="modal-tpl">
        <div class="modal-card">
            <div class="modal-head">
                <span class="modal-title">{{ title }}</span>
                <span class="modal-close">×</span>
            </div>
            <div class="modal-body">
                <!-- TODO_A 在这里写默认插槽，并带上默认内容「暂无内容」 -->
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
        // TODO_C 在这里把 BaseModal 组件全局注册成 base-modal 标签
        // TODO_C_END
        app.mount("#app");
    <\/script>
</body>
</html>`,
        goal: '给弹窗外壳留一个默认插槽：父组件往 base-modal 标签中间写的内容会显示在弹窗里；没写内容的弹窗显示默认文字「暂无内容」',
        points: [
            'TODO_A：子组件模板的 .modal-body 里写 <slot>暂无内容</slot>，给弹窗留出默认插槽和默认内容',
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
                    name: '「空弹窗」显示默认内容「暂无内容」',
                    ok: t1.indexOf('暂无内容') !== -1,
                    detail: t1.indexOf('暂无内容') !== -1 ? '默认插槽默认内容生效' : '第二个弹窗现在显示「' + t1.trim() + '」：检查 TODO_A 是否写了 <slot>暂无内容</slot>'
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
                <!-- TODO_C 用具名插槽 #header 定制标题栏：标题文字改成「账号登录」 -->
                <!-- TODO_C_END -->
                <p class="msg">请输入账号和密码后登录。</p>
                <!-- TODO_D 用具名插槽 #footer 在底部放两个按钮：「登录」（主按钮）和「取消」（次按钮），分别绑定 doLogin 和 cancel -->
                <!-- TODO_D_END -->
            </base-modal>
            <p class="notice">{{ notice }}</p>
            <p class="tip">标题栏和底部按钮区的位置由弹窗组件的具名插槽决定，父组件用 #名字 往对应位置放内容。</p>
        </div>
    </div>

    <template id="modal-tpl">
        <div class="modal-card">
            <div class="modal-head">
                <!-- TODO_A 在标题栏位置写具名插槽 header，默认内容显示「提示」 -->
                <!-- TODO_A_END -->
                <span class="modal-close">×</span>
            </div>
            <div class="modal-body">
                <slot>暂无内容</slot>
            </div>
            <div class="modal-foot">
                <!-- TODO_B 在底部按钮区写具名插槽 footer，默认内容显示「暂无操作」 -->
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
            'TODO_B：.modal-foot 里写 <slot name="footer">暂无操作</slot>，默认内容「暂无操作」',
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
                <!-- TODO_B 用作用域插槽接收子组件传出来的 item（插槽名 actions），按 item.status 判断：进行中显示「继续学习」按钮，已完成显示「已完成」标签 -->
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
                    <!-- TODO_A 在操作区写具名作用域插槽：名字 actions，把当前行的 item 传出去，默认内容「未配置操作」 -->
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
        // TODO_C 在这里把 TaskList 组件全局注册成 task-list 标签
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
                    name: '操作区没有露出默认文字',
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
/* ==================== p1-1：插值表达式（淘学集市首页看板） ====================
 * 基础指令关卡同样走「整页直跑 + 真实 DOM 交互」判分：
 *   kind = 'basic'，学生可以在 TODO 之外任意改写，判分只看渲染结果和点击后的变化。
 * 挖空：模板里的 TODO_A / TODO_B / TODO_C 由学生替换成真正的插值表达式。
 */
const P1_1_LEVELS = [
    {
        no: 1,
        title: '用插值显示在售数量',
        kind: 'basic',
        file: 'p1-1-1.html',
        prop: '插值表达式',
        holeTip: '在售数量写成插值 {{ onSale }}（TODO_A）、分类个数写成 {{ categories.length }}（TODO_B）、欢迎语的店名写成 {{ shopName }}（TODO_C）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 用插值显示在售数量</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .welcome { font-size: 14px; font-weight: 700; text-align: center; color: #2F6F65; margin-bottom: 10px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .line { font-size: 13.5px; padding: 6px 0; }
    .line b { font-size: 17px; color: #3E8F83; margin: 0 3px; }
    .btn { margin-top: 10px; padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 首页</h1>
    <p class="welcome">欢迎来到 {{ TODO_C }}</p>
    <div class="card">
        <!-- TODO_A 在售数量：把 TODO_A 换成插值表达式（双大括号包住 setup 里的 onSale） -->
        <p class="line">在售 <b class="on-sale">{{ TODO_A }}</b> 件</p>
        <!-- TODO_B 分类个数：把 TODO_B 换成插值表达式（categories 数组的 length） -->
        <p class="line">共 <b class="cat-count">{{ TODO_B }}</b> 个分类</p>
        <button class="btn" @click="onSale = onSale + 1">补货一件</button>
    </div>
    <p class="tip">通关要点：双大括号里直接写 setup return 出来的数据名，不用写 .value；数组有几项用 .length 取。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const shopName = ref('淘学集市');
        const onSale = ref(128);
        const categories = ref(['数码', '图书', '运动', '美妆', '家居', '食品']);
        return { shopName, onSale, categories };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '把写死在页面上的在售数量、分类个数和店名改成插值表达式，让页面内容跟着 setup 里的数据走',
        points: [
            'TODO_A：在售数量改成插值表达式 {{ onSale }}',
            'TODO_B：分类个数改成插值表达式 {{ categories.length }}',
            'TODO_C：欢迎语里的店名改成插值表达式 {{ shopName }}',
            '点「补货一件」后在售数量要从 128 变成 129，说明页面跟着数据变'
        ],
        hints: {
            1: "这一关三处都是把写死的文字换成插值：① 在售数量在 setup 里叫 onSale，把 TODO_A 换成双大括号包住 onSale；② 分类个数是 categories 数组的长度，用 categories.length；③ 欢迎语的店名用 shopName。模板里直接写名字，不用写 .value。",
            2: "在售数量：{{ onSale }}\n分类个数：{{ categories.length }}\n店名：{{ shopName }}",
            3: "完整写法：\n在售 <b class=\"on-sale\">{{ onSale }}</b> 件\n共 <b class=\"cat-count\">{{ categories.length }}</b> 个分类\n欢迎来到 {{ shopName }}"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const pageText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ').trim();
            };
            const btnByText = function (txt) {
                const list = doc.querySelectorAll('button');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').indexOf(txt) !== -1) return list[i];
                }
                return null;
            };

            const t0 = pageText();
            const okSale = /在售\s*128\s*件/.test(t0);
            checks.push({
                name: '在售数量显示 128',
                ok: okSale,
                detail: okSale ? '在售数量已绑定 onSale' : '页面上没看到「在售 128 件」：TODO_A 要写成插值表达式 {{ onSale }}，不能写死数字'
            });
            const okCat = /共\s*6\s*个分类/.test(t0);
            checks.push({
                name: '分类数量显示 6',
                ok: okCat,
                detail: okCat ? '分类数量已绑定 categories.length' : '页面上没看到「共 6 个分类」：TODO_B 要写成插值表达式 {{ categories.length }}（用 .length 数数组有几项）'
            });
            const okShop = /欢迎来到\s*淘学集市/.test(t0);
            checks.push({
                name: '欢迎语显示店名「淘学集市」',
                ok: okShop,
                detail: okShop ? '店名已绑定 shopName' : '页面上没看到「欢迎来到 淘学集市」：TODO_C 要写成插值表达式 {{ shopName }}'
            });

            const btn = btnByText('补货一件');
            if (btn) btn.click();
            await tick();
            const t1 = pageText();
            const okAfter = /在售\s*129\s*件/.test(t1);
            checks.push({
                name: '点「补货一件」后在售数量变成 129',
                ok: okAfter,
                detail: okAfter ? '数据变化后页面自动更新：插值生效' : '点了「补货一件」后在售数量没有变成 129：检查 TODO_A 是不是真的绑定了 onSale（写死数字不会跟着变）'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '用表达式显示状态和文案',
        kind: 'basic',
        file: 'p1-1-2.html',
        prop: '插值表达式与三元运算',
        holeTip: "状态标签写成三元表达式 {{ onSale >= 100 ? '热卖中' : '补货中' }}（TODO_A），分类文案写成字符串拼接 {{ '共 ' + categories.length + ' 个分类' }}（TODO_B）",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 用表达式显示状态和文案</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .line { font-size: 13.5px; padding: 6px 0; }
    .line b { font-size: 17px; color: #3E8F83; margin: 0 3px; }
    .state { display: inline-block; font-size: 12px; font-weight: 700; color: #2F8F6F; background: #E4F4EF; border-radius: 999px; padding: 2px 10px; }
    .btn { margin-top: 10px; padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 首页看板</h1>
    <div class="card">
        <p class="line">在售 <b class="on-sale">{{ onSale }}</b> 件</p>
        <!-- TODO_A 状态标签：把 TODO_A 换成三元表达式，onSale 大于等于 100 显示「热卖中」，否则显示「补货中」 -->
        <p class="line">状态：<span class="state">{{ TODO_A }}</span></p>
        <!-- TODO_B 分类文案：把 TODO_B 换成字符串拼接，显示「共 6 个分类」 -->
        <p class="line">{{ TODO_B }}</p>
        <button class="btn" @click="onSale = onSale - 80">售出 80 件</button>
    </div>
    <p class="tip">通关要点：双大括号里也能写表达式——三元判断、字符串拼接都可以，表达式里的数据一变，页面结果自动跟着变。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const onSale = ref(128);
        const categories = ref(['数码', '图书', '运动', '美妆', '家居', '食品']);
        return { onSale, categories };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用三元表达式和字符串拼接，让状态标签和分类文案随 onSale、categories 自动变化',
        points: [
            "TODO_A：状态标签改成三元表达式 {{ onSale >= 100 ? '热卖中' : '补货中' }}",
            "TODO_B：分类文案改成字符串拼接 {{ '共 ' + categories.length + ' 个分类' }}",
            '初始显示「热卖中」和「共 6 个分类」',
            '点「售出 80 件」后数量变 48，状态自动变「补货中」'
        ],
        hints: {
            1: "两处都是表达式：① 状态标签用三元表达式判断——onSale 大于等于 100 就显示「热卖中」，否则显示「补货中」，字符串要加引号，整个表达式放在双大括号里；② 分类文案用字符串拼接：'共 ' + categories.length + ' 个分类'，也放在双大括号里。",
            2: "状态：{{ onSale >= 100 ? '热卖中' : '补货中' }}\n分类文案：{{ '共 ' + categories.length + ' 个分类' }}",
            3: "完整写法：\n<p class=\"line\">状态：<span class=\"state\">{{ onSale >= 100 ? '热卖中' : '补货中' }}</span></p>\n<p class=\"line\">{{ '共 ' + categories.length + ' 个分类' }}</p>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const pageText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ').trim();
            };
            const btnByText = function (txt) {
                const list = doc.querySelectorAll('button');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').indexOf(txt) !== -1) return list[i];
                }
                return null;
            };

            const t0 = pageText();
            const okState0 = t0.indexOf('热卖中') !== -1 && t0.indexOf('补货中') === -1;
            checks.push({
                name: '初始状态显示「热卖中」',
                ok: okState0,
                detail: okState0 ? 'onSale=128 时三元表达式给出「热卖中」' : "初始（128 件）状态应该显示「热卖中」（现在读到：" + (okState0 ? '' : t0.slice(0, 60)) + "）：TODO_A 写成 {{ onSale >= 100 ? '热卖中' : '补货中' }}"
            });
            const okCat = /共\s*6\s*个分类/.test(t0);
            checks.push({
                name: '初始文案显示「共 6 个分类」',
                ok: okCat,
                detail: okCat ? '字符串拼接结果正确' : "初始应该显示「共 6 个分类」：TODO_B 写成 {{ '共 ' + categories.length + ' 个分类' }}"
            });

            const btn = btnByText('售出 80 件');
            if (btn) btn.click();
            await tick();
            const t1 = pageText();
            const okSale1 = /在售\s*48\s*件/.test(t1);
            checks.push({
                name: '点「售出 80 件」后在售数量变成 48',
                ok: okSale1,
                detail: okSale1 ? '数量随 onSale 更新为 48' : '点「售出 80 件」后在售数量不是 48：检查页面上是否真的绑定了 onSale，不要写死数字'
            });
            const okState1 = t1.indexOf('补货中') !== -1 && t1.indexOf('热卖中') === -1;
            checks.push({
                name: '点「售出 80 件」后状态变成「补货中」',
                ok: okState1,
                detail: okState1 ? 'onSale=48 时三元表达式给出「补货中」' : "售出后 onSale=48，状态应该变成「补货中」：检查 TODO_A 的三元条件是不是 onSale >= 100，且表达式真的引用了 onSale"
            });

            return { checks: checks };
        }
    }
];

/* ==================== p1-2：v-bind（首页轮播与动态样式） ==================== */
const P1_2_LEVELS = [
    {
        no: 1,
        title: '绑定轮播图与跳转链接',
        kind: 'basic',
        file: 'p1-2-1.html',
        prop: 'v-bind 属性绑定',
        holeTip: '图片地址 :src="slides[current].img"（TODO_A）、说明文字 :alt="slides[current].alt"（TODO_B）、跳转链接 :href="slides[current].link"（TODO_C）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 绑定轮播图与跳转链接</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .banner-title { font-size: 14px; font-weight: 700; color: #2F6F65; margin-bottom: 8px; }
    .banner-img { width: 100%; height: 110px; border-radius: 8px; object-fit: cover; background: #EAF7F3; display: block; }
    .banner-link { display: inline-block; margin-top: 8px; font-size: 12.5px; font-weight: 700; color: #3E8F83; text-decoration: none; }
    .dots { display: flex; gap: 8px; justify-content: center; margin: 10px 0; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: #C8E3DA; }
    .dot.active { background: #3E8F83; transform: scale(1.2); }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 首页轮播</h1>
    <div class="card">
        <p class="banner-title">{{ slides[current].title }}</p>
        <!-- TODO_A 图片地址：把 :src="TODO_A" 里的 TODO_A 换成 slides[current].img -->
        <!-- TODO_B 图片说明：把 :alt="TODO_B" 里的 TODO_B 换成 slides[current].alt -->
        <img class="banner-img" :src="TODO_A" :alt="TODO_B" />
        <!-- TODO_C 跳转链接：把 :href="TODO_C" 里的 TODO_C 换成 slides[current].link -->
        <a class="banner-link" :href="TODO_C">查看活动 →</a>
        <div class="dots">
            <span class="dot" v-for="(s, i) in slides" :key="i" :class="{ active: current === i }"></span>
        </div>
        <button class="btn" @click="current = (current + 1) % slides.length">下一张</button>
    </div>
    <p class="tip">通关要点：属性绑定要加冒号（v-bind 的简写），冒号后面直接写表达式，不要加双大括号；不加冒号，传过去的就是普通字符串。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const slides = ref([
            { img: '/images/shop-banner-1.svg', alt: '开学季轮播图', link: '#banner-1', title: '淘学集市 · 开学季' },
            { img: '/images/shop-banner-2.svg', alt: '限时秒杀轮播图', link: '#banner-2', title: '限时秒杀' }
        ]);
        const current = ref(0);
        return { slides, current };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 v-bind（冒号简写）把轮播图的图片地址、说明文字、跳转链接绑定到当前轮播数据上',
        points: [
            'TODO_A：图片地址写成 :src="slides[current].img"',
            'TODO_B：图片说明写成 :alt="slides[current].alt"',
            'TODO_C：链接地址写成 :href="slides[current].link"',
            '点「下一张」后图片、说明文字、链接都要跟着切到第 2 张'
        ],
        hints: {
            1: "这一关是给属性绑定数据：图片地址、说明文字、链接地址都在 slides 数组的当前项 slides[current] 里。把 TODO_A 换成 slides[current].img、TODO_B 换成 slides[current].alt、TODO_C 换成 slides[current].link。注意属性前面的冒号不能丢，属性值里不要加双大括号。",
            2: "图片：<img class=\"banner-img\" :src=\"slides[current].img\" :alt=\"slides[current].alt\" />\n链接：<a class=\"banner-link\" :href=\"slides[current].link\">查看活动 →</a>",
            3: "完整写法：\n<img class=\"banner-img\" :src=\"slides[current].img\" :alt=\"slides[current].alt\" />\n<a class=\"banner-link\" :href=\"slides[current].link\">查看活动 →</a>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const img = doc.querySelector('.banner-img');
            const link = doc.querySelector('.banner-link');
            const src0 = img ? String(img.getAttribute('src') || '') : '';
            const alt0 = img ? String(img.getAttribute('alt') || '') : '';
            const href0 = link ? String(link.getAttribute('href') || '') : '';

            const okSrc0 = src0.indexOf('shop-banner-1') !== -1;
            checks.push({
                name: '初始图片地址指向第 1 张轮播图（banner-1）',
                ok: okSrc0,
                detail: okSrc0 ? 'src 已绑定 slides[current].img' : "初始图片地址不对（读到：" + (src0 || '空') + "）：TODO_A 写成 :src=\"slides[current].img\"，冒号不能漏，属性值不要加双大括号"
            });
            const okAltHref0 = alt0.indexOf('开学季') !== -1 && href0.indexOf('#banner-1') !== -1;
            checks.push({
                name: '初始图片说明和链接绑定正确',
                ok: okAltHref0,
                detail: okAltHref0 ? 'alt 绑定 slides[current].alt、href 绑定 slides[current].link' : "初始 alt / href 不对（读到 alt：" + (alt0 || '空') + "，href：" + (href0 || '空') + "）：TODO_B 写成 :alt=\"slides[current].alt\"，TODO_C 写成 :href=\"slides[current].link\""
            });

            const btn = (function () {
                const list = doc.querySelectorAll('button');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').indexOf('下一张') !== -1) return list[i];
                }
                return null;
            })();
            if (btn) btn.click();
            await tick();
            const img1 = doc.querySelector('.banner-img');
            const link1 = doc.querySelector('.banner-link');
            const src1 = img1 ? String(img1.getAttribute('src') || '') : '';
            const alt1 = img1 ? String(img1.getAttribute('alt') || '') : '';
            const href1 = link1 ? String(link1.getAttribute('href') || '') : '';

            const okImg1 = src1.indexOf('shop-banner-2') !== -1 && alt1.indexOf('限时秒杀') !== -1;
            checks.push({
                name: '点「下一张」后图片地址和说明同步换成第 2 张',
                ok: okImg1,
                detail: okImg1 ? '图片跟着 current 切换' : "点「下一张」后图片没有换到第 2 张（读到 src：" + (src1 || '空') + "，alt：" + (alt1 || '空') + "）：检查 TODO_A / TODO_B 是否真的跟着 slides[current] 取值"
            });
            const okHref1 = href1.indexOf('#banner-2') !== -1;
            checks.push({
                name: '点「下一张」后链接同步换成第 2 张的活动',
                ok: okHref1,
                detail: okHref1 ? '链接跟着 current 切换' : "点「下一张」后链接没有变（读到 href：" + (href1 || '空') + "）：TODO_C 写成 :href=\"slides[current].link\"，冒号不能漏"
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '动态 class 与 style',
        kind: 'basic',
        file: 'p1-2-2.html',
        prop: '动态 class 与 style',
        holeTip: '指示点 :class="{ active: current === i }"（TODO_A）、库存标签 :style="{ color: item.stock > 0 ? \'#2f8f6f\' : \'#e8574f\' }"（TODO_B）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 动态 class 与 style</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .thumbs { display: flex; gap: 8px; }
    .thumb { flex: 1; border: 2px solid #E3F0EC; border-radius: 8px; padding: 4px; cursor: pointer; }
    .thumb.on { border-color: #3E8F83; background: #EAF7F3; }
    .thumb img { width: 100%; height: 48px; object-fit: cover; border-radius: 5px; display: block; }
    .current-name { font-size: 12.5px; color: #5C716C; margin: 8px 0 6px; }
    .dots { display: flex; gap: 8px; justify-content: center; margin-bottom: 10px; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: #C8E3DA; }
    .dot.active { background: #3E8F83; transform: scale(1.2); }
    .stock-row { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-top: 1px dashed #E3EEEA; font-size: 12.5px; }
    .stock-name { flex: 1; font-weight: 700; }
    .stock-tag { font-size: 12px; font-weight: 700; }
    .soldout-btn { padding: 4px 10px; border: 1px solid #E3D2CF; border-radius: 6px; background: #fff; color: #C0504A; font: inherit; font-size: 12px; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 商品缩略图</h1>
    <div class="card">
        <div class="thumbs">
            <div class="thumb" v-for="(item, i) in thumbs" :key="item.id" :class="{ on: current === i }" @click="current = i">
                <img :src="item.img" :alt="item.name" />
            </div>
        </div>
        <p class="current-name">{{ thumbs[current].name }}</p>
        <div class="dots">
            <!-- TODO_A 指示点高亮：把 :class="TODO_A" 里的 TODO_A 换成对象语法，current === i 时加上 active 类 -->
            <span class="dot" v-for="(item, i) in thumbs" :key="item.id" :class="TODO_A"></span>
        </div>
        <div class="stock-list">
            <div class="stock-row" v-for="item in thumbs" :key="item.id">
                <span class="stock-name">{{ item.name }}</span>
                <!-- TODO_B 库存标签颜色：把 :style="TODO_B" 里的 TODO_B 换成对象语法，item.stock > 0 用 #2f8f6f，否则用 #e8574f -->
                <span class="stock-tag" :style="TODO_B">{{ item.stock > 0 ? '有货 ' + item.stock + ' 件' : '已售罄' }}</span>
                <button class="soldout-btn" @click="item.stock = 0">售罄</button>
            </div>
        </div>
    </div>
    <p class="tip">通关要点：:class 用对象语法 { 类名: 条件 }，条件为真就加上这个类；:style 也用对象语法 { 样式属性: 值 }，值可以写三元表达式。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const thumbs = ref([
            { id: 1, img: '/images/shop-banner-1.svg', name: '无线鼠标', stock: 12 },
            { id: 2, img: '/images/shop-banner-2.svg', name: '机械键盘', stock: 5 },
            { id: 3, img: '/images/shop-banner-1.svg', name: '蓝牙耳机', stock: 8 }
        ]);
        const current = ref(0);
        return { thumbs, current };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 :class 对象语法让指示点跟着 current 高亮，用 :style 对象语法让库存标签文字颜色随库存变化',
        points: [
            'TODO_A：指示点写成 :class="{ active: current === i }"，当前项带 active 类',
            "TODO_B：库存标签写成 :style=\"{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }\"",
            '点第 2 张缩略图后 active 高亮跟着切换',
            '点「售罄」把库存改成 0 后，标签文字颜色从绿色变红色'
        ],
        hints: {
            1: "① 指示点用 :class 的对象语法：当前下标 current 和指示点下标 i 相等时加 active 类，写成 { active: current === i }；② 库存标签用 :style 的对象语法：库存大于 0 文字用绿色 #2f8f6f，否则用红色 #e8574f，值写三元表达式。注意两个都是对象 { } 包起来。",
            2: "指示点：:class=\"{ active: current === i }\"\n库存标签：:style=\"{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }\"",
            3: "完整写法：\n<span class=\"dot\" v-for=\"(item, i) in thumbs\" :key=\"item.id\" :class=\"{ active: current === i }\"></span>\n\n<span class=\"stock-tag\" :style=\"{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }\">{{ item.stock > 0 ? '有货 ' + item.stock + ' 件' : '已售罄' }}</span>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const dots = function () { return doc.querySelectorAll('.dot'); };
            const tags = function () { return doc.querySelectorAll('.stock-tag'); };
            const thumbs = function () { return doc.querySelectorAll('.thumb'); };
            const soldouts = function () { return doc.querySelectorAll('.soldout-btn'); };
            const colorOf = function (el) {
                if (!el) return '';
                return String(win.getComputedStyle(el).color || '').replace(/\s+/g, '');
            };
            const GREEN = 'rgb(47,143,111)';
            const RED = 'rgb(232,87,79)';

            const d0 = dots();
            const okDot0 = d0.length === 3 && d0[0].classList.contains('active') && !d0[1].classList.contains('active') && !d0[2].classList.contains('active');
            checks.push({
                name: '初始第 1 个指示点带 active 高亮',
                ok: okDot0,
                detail: okDot0 ? '第 1 个指示点带 active 类（初始 current 为 0）' : "指示点共 " + d0.length + " 个，初始第 1 个没有带上 active 类：TODO_A 写成 :class=\"{ active: current === i }\""
            });

            const t0 = tags();
            let allGreen = t0.length === 3;
            for (let i = 0; i < t0.length; i++) {
                if (colorOf(t0[i]) !== GREEN) allGreen = false;
            }
            checks.push({
                name: '库存大于 0 的标签文字为绿色 rgb(47, 143, 111)',
                ok: allGreen,
                detail: allGreen ? '库存大于 0 的标签颜色正确（#2f8f6f）' : "库存大于 0 时文字颜色应为 rgb(47, 143, 111)（#2f8f6f），现在读到 " + (t0.length ? colorOf(t0[0]) : '（没找到 .stock-tag）') + "：TODO_B 写成 :style=\"{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }\""
            });

            const th = thumbs();
            if (th[1]) th[1].click();
            await tick();
            const d1 = dots();
            const okDot1 = d1.length === 3 && d1[1].classList.contains('active') && !d1[0].classList.contains('active');
            checks.push({
                name: '点第 2 张缩略图后 active 高亮跟着切换',
                ok: okDot1,
                detail: okDot1 ? 'active 类跟着 current 切换' : '点第 2 张缩略图后第 2 个指示点没有高亮：检查 TODO_A 的条件是不是 current === i（用 i 跟当前下标比）'
            });

            const so = soldouts();
            if (so[0]) so[0].click();
            await tick();
            const t1 = tags();
            const okRed = t1.length === 3 && colorOf(t1[0]) === RED;
            checks.push({
                name: '点「售罄」把库存改成 0 后标签文字变红 rgb(232, 87, 79)',
                ok: okRed,
                detail: okRed ? '库存变成 0 后颜色变红（#e8574f）' : "点第一行「售罄」后颜色应为 rgb(232, 87, 79)（#e8574f），现在读到 " + (t1.length ? colorOf(t1[0]) : '（没找到 .stock-tag）') + "：TODO_B 的三元条件要判断 item.stock > 0，为假时取 '#e8574f'"
            });

            return { checks: checks };
        }
    }
];

/* ==================== p1-3：事件绑定（首页分类导航） ==================== */
const P1_3_LEVELS = [
    {
        no: 1,
        title: '点击分类切换高亮',
        kind: 'basic',
        file: 'p1-3-1.html',
        prop: '事件绑定 @click',
        holeTip: '给分类按钮写 @click="current = item"（TODO_A），点哪个分类就把 current 改成哪个分类',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 点击分类切换高亮</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .cats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
    .cat-btn { padding: 7px 14px; border: none; border-radius: 8px; background: #EEF3F1; color: #5C716C; font: inherit; font-size: 12.5px; cursor: pointer; }
    .cat-btn.active { background: #3E8F83; color: #fff; font-weight: 700; }
    .line { font-size: 13.5px; padding: 6px 0; border-top: 1px dashed #E3EEEA; }
    .line b { color: #3E8F83; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 分类导航</h1>
    <div class="card">
        <div class="cats">
            <!-- TODO_A 给分类按钮绑定点击事件：把 @click="TODO_A" 里的 TODO_A 换成 current = item -->
            <button class="cat-btn" v-for="item in categories" :key="item" :class="{ active: current === item }" @click="TODO_A">{{ item }}</button>
        </div>
        <p class="line">当前分类：<b class="cur">{{ current }}</b></p>
    </div>
    <p class="tip">通关要点：@click 是 v-on:click 的简写，等号后面可以直接写一句赋值，也可以调用 setup 里的函数。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const categories = ref(['推荐', '数码', '图书', '运动']);
        const current = ref('推荐');
        return { categories, current };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 @click 给分类按钮绑定点击事件，点击后更新 current，让按钮高亮和「当前分类」同步切换',
        points: [
            'TODO_A：分类按钮上写 @click="current = item"',
            '点哪个分类，哪个分类按钮就带 active 高亮',
            '下方「当前分类」跟着显示被点的分类名'
        ],
        hints: {
            1: "按钮上已经有 :class 高亮判断了，缺的是「点下去做什么」：点某个分类按钮时，把 current 改成这个按钮的分类名。分类名就是 v-for 里的 item，所以 @click 后面写一句赋值：current = item。",
            2: "@click=\"current = item\"",
            3: "完整写法：\n<button class=\"cat-btn\" v-for=\"item in categories\" :key=\"item\" :class=\"{ active: current === item }\" @click=\"current = item\">{{ item }}</button>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const btns = function () { return doc.querySelectorAll('.cat-btn'); };
            const btnByLabel = function (label) {
                const list = btns();
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').trim() === label) return list[i];
                }
                return null;
            };
            const activeLabel = function () {
                const list = btns();
                for (let i = 0; i < list.length; i++) {
                    if (list[i].classList.contains('active')) return String(list[i].textContent || '').trim();
                }
                return '';
            };
            const pageText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ');
            };

            const ok0 = btns().length === 4 && activeLabel() === '推荐' && /当前分类：\s*推荐/.test(pageText());
            checks.push({
                name: '初始高亮「推荐」并显示当前分类为推荐',
                ok: ok0,
                detail: ok0 ? '初始状态正确：推荐高亮、当前分类为推荐' : '初始应该高亮「推荐」且显示「当前分类：推荐」：检查模板里的高亮类、current 初值有没有被改坏'
            });

            const d = btnByLabel('数码');
            if (d) d.click();
            await tick();
            const ok1 = activeLabel() === '数码' && /当前分类：\s*数码/.test(pageText());
            checks.push({
                name: '点「数码」后按钮高亮且当前分类变成数码',
                ok: ok1,
                detail: ok1 ? '点「数码」后按钮高亮、当前分类都变成数码' : "点「数码」后没有切换：TODO_A 写成 @click=\"current = item\"（item 是当前按钮的分类名），不要写死成推荐"
            });

            const s = btnByLabel('运动');
            if (s) s.click();
            await tick();
            const ok2 = activeLabel() === '运动' && /当前分类：\s*运动/.test(pageText());
            checks.push({
                name: '点「运动」后按钮高亮且当前分类变成运动',
                ok: ok2,
                detail: ok2 ? '点「运动」后按钮高亮、当前分类都变成运动' : '点「运动」后没有切换：检查 TODO_A 的赋值是不是把当前按钮的 item 赋给了 current'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '带参调用处理函数',
        kind: 'basic',
        file: 'p1-3-2.html',
        prop: '带参事件处理函数',
        holeTip: "在 setup 里写 function select(item) 更新 current 和 jumpTip（TODO_A），按钮上写 @click=\"select(item)\"（TODO_B）",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 带参调用处理函数</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .cats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
    .cat-btn { padding: 7px 14px; border: none; border-radius: 8px; background: #EEF3F1; color: #5C716C; font: inherit; font-size: 12.5px; cursor: pointer; }
    .cat-btn.active { background: #3E8F83; color: #fff; font-weight: 700; }
    .line { font-size: 13.5px; padding: 6px 0; border-top: 1px dashed #E3EEEA; }
    .line b { color: #3E8F83; }
    .jump-tip { color: #B7791F; font-weight: 700; min-height: 22px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 分类跳转</h1>
    <div class="card">
        <div class="cats">
            <!-- TODO_B 带参调用：把 @click="TODO_B" 里的 TODO_B 换成 select(item) -->
            <button class="cat-btn" v-for="item in categories" :key="item" :class="{ active: current === item }" @click="TODO_B">{{ item }}</button>
        </div>
        <p class="line">当前分类：<b class="cur">{{ current }}</b></p>
        <p class="line jump-tip">{{ jumpTip }}</p>
    </div>
    <p class="tip">通关要点：@click="select(item)" 会把当前分类作为参数传给 select；在 setup 里改 ref 要写 .value，函数写了才有人可调。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const categories = ref(['推荐', '数码', '图书', '运动']);
        const current = ref('推荐');
        const jumpTip = ref('');
        // TODO_A 在这里写 select 函数：接收分类名 item，把 current.value 改成 item，
        // 并把 jumpTip.value 设成「正在前往：xxx 频道」（用字符串拼接）。
        // TODO_A_END
        // 下面的 return 已经帮你把 select 接好了：写完上面的 function select(item)，模板里的 select(item) 就能调用
        return { categories, current, jumpTip, select: typeof select !== 'undefined' ? select : function () {} };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 setup 里写带参处理函数 select(item)，按钮上用 @click="select(item)" 传参调用，带动高亮和跳转提示一起更新',
        points: [
            "TODO_A：在 setup 里写 function select(item) { current.value = item; jumpTip.value = '正在前往：' + item + ' 频道'; }",
            'TODO_B：分类按钮写 @click="select(item)"，把当前分类作为参数传进去',
            '初始高亮推荐、提示为空；点「图书」后高亮图书且提示「正在前往：图书 频道」',
            '再点「数码」，高亮和提示都跟着变成数码'
        ],
        hints: {
            1: "这一关要自己写处理函数再带参调用：① 在 setup 的 TODO_A 处写 function select(item) { ... }，把 current.value 改成 item，再把 jumpTip.value 设成 '正在前往：' + item + ' 频道'；② 按钮上把 TODO_B 换成 select(item)，括号里传 item。函数不用你加进 return，下面已经接好了。",
            2: "setup 里：\nfunction select(item) {\n    current.value = item;\n    jumpTip.value = '正在前往：' + item + ' 频道';\n}\n\n按钮上：\n@click=\"select(item)\"",
            3: "完整写法：\n\nsetup 的 TODO_A 处：\nfunction select(item) {\n    current.value = item;\n    jumpTip.value = '正在前往：' + item + ' 频道';\n}\n\n按钮上：\n<button class=\"cat-btn\" v-for=\"item in categories\" :key=\"item\" :class=\"{ active: current === item }\" @click=\"select(item)\">{{ item }}</button>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const btns = function () { return doc.querySelectorAll('.cat-btn'); };
            const btnByLabel = function (label) {
                const list = btns();
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').trim() === label) return list[i];
                }
                return null;
            };
            const activeLabel = function () {
                const list = btns();
                for (let i = 0; i < list.length; i++) {
                    if (list[i].classList.contains('active')) return String(list[i].textContent || '').trim();
                }
                return '';
            };
            const pageText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ');
            };
            const tipText = function () {
                const el = doc.querySelector('.jump-tip');
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : pageText().trim();
            };

            const ok0 = activeLabel() === '推荐' && tipText().indexOf('正在前往') === -1;
            checks.push({
                name: '初始高亮「推荐」且跳转提示为空',
                ok: ok0,
                detail: ok0 ? '初始状态正确：还没有跳转提示' : '初始状态不对：应该高亮「推荐」，且提示区为空（不要预先写死提示文字）'
            });

            const b = btnByLabel('图书');
            if (b) b.click();
            await tick();
            const ok1 = activeLabel() === '图书' && /当前分类：\s*图书/.test(pageText());
            checks.push({
                name: '点「图书」后按钮高亮且当前分类变成图书',
                ok: ok1,
                detail: ok1 ? '高亮与当前分类都切到图书' : "点「图书」后高亮没变：TODO_B 写成 @click=\"select(item)\"，TODO_A 的 select 里写 current.value = item"
            });
            const ok2 = /正在前往：\s*图书\s*频道/.test(pageText());
            checks.push({
                name: '点「图书」后提示显示「正在前往：图书 频道」',
                ok: ok2,
                detail: ok2 ? '带参调用生效：提示文字正确' : "提示没有出现「正在前往：图书 频道」：TODO_A 里写 jumpTip.value = '正在前往：' + item + ' 频道'，TODO_B 写成 @click=\"select(item)\""
            });

            const s = btnByLabel('数码');
            if (s) s.click();
            await tick();
            const ok3 = activeLabel() === '数码' && /正在前往：\s*数码\s*频道/.test(pageText()) && pageText().indexOf('正在前往：图书') === -1;
            checks.push({
                name: '再点「数码」提示更新为「正在前往：数码 频道」',
                ok: ok3,
                detail: ok3 ? '参数跟着按钮变化：提示更新为数码' : "再点「数码」后提示没有更新：检查 TODO_B 的 @click=\"select(item)\" 有没有把 item 传进去，以及 select 里是否用 item 拼接提示"
            });

            return { checks: checks };
        }
    }
];

/* ==================== p2-1：v-for（商品列表渲染） ==================== */
const P2_1_LEVELS = [
    {
        no: 1,
        title: '渲染商品列表',
        kind: 'basic',
        file: 'p2-1-1.html',
        prop: 'v-for 列表渲染',
        holeTip: '用 <li class="good" v-for="item in goods" :key="item.id"> 循环渲染商品（TODO_A），里面用插值显示 {{ item.name }} 和 ¥{{ item.price }}',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 渲染商品列表</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .goods { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    .good { background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; padding: 10px 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .good-name { flex: 1; font-weight: 700; }
    .good-price { color: #E8574F; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 商品列表</h1>
    <div class="card">
        <ul class="goods">
            <!-- TODO_A 在这里写商品列表：
                 li 上写 class="good"、v-for="item in goods"、:key="item.id"，
                 li 里面用插值显示商品名 item.name 和价格 ¥{{ item.price }} -->
            <!-- TODO_A_END -->
        </ul>
    </div>
    <p class="tip">通关要点：v-for 写在要重复的标签上，写清「item in 数组」，并用 :key 给每一项一个唯一身份。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const goods = ref([
            { id: 1, name: '无线鼠标', price: 59 },
            { id: 2, name: '机械键盘', price: 199 },
            { id: 3, name: '蓝牙耳机', price: 99 }
        ]);
        return { goods };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 v-for 把 goods 数组循环渲染成商品列表，每条显示商品名和价格',
        points: [
            'TODO_A：用 <li class="good" v-for="item in goods" :key="item.id"> 循环渲染商品',
            '每一项用插值显示商品名 {{ item.name }} 和价格 ¥{{ item.price }}',
            '页面渲染出 3 个商品，名称和价格分别对应 goods 里的数据'
        ],
        hints: {
            1: "商品在 goods 数组里，用 v-for 让一个 li 跟着数组重复：li 上写 v-for=\"item in goods\" 和 :key=\"item.id\"，class 用 good；li 里面用插值显示 item.name 和 ¥ 加 item.price。",
            2: "<li class=\"good\" v-for=\"item in goods\" :key=\"item.id\">\n    <span class=\"good-name\">{{ item.name }}</span>\n    <span class=\"good-price\">¥{{ item.price }}</span>\n</li>",
            3: "完整写法：\n<ul class=\"goods\">\n    <li class=\"good\" v-for=\"item in goods\" :key=\"item.id\">\n        <span class=\"good-name\">{{ item.name }}</span>\n        <span class=\"good-price\">¥{{ item.price }}</span>\n    </li>\n</ul>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const rows = function () { return doc.querySelectorAll('.good'); };
            const rowText = function (row) {
                return String(row.textContent || '').replace(/\s+/g, ' ').trim();
            };
            const list = rows();
            checks.push({
                name: '列表渲染出 3 个商品',
                ok: list.length === 3,
                detail: list.length === 3 ? '3 个商品行都在' : '现在渲染出 ' + list.length + ' 个 .good 商品行：TODO_A 的 li 要写 class="good" 和 v-for="item in goods" :key="item.id"'
            });

            const names = ['无线鼠标', '机械键盘', '蓝牙耳机'];
            const got = [];
            let okNames = list.length === 3;
            for (let i = 0; i < list.length; i++) {
                const t = rowText(list[i]);
                got.push(t);
                if (i < names.length && t.indexOf(names[i]) === -1) okNames = false;
            }
            checks.push({
                name: '三个商品名称都显示出来',
                ok: okNames,
                detail: okNames ? '商品名由 item.name 渲染' : '商品名称不对（读到：' + (got.join(' / ') || '空') + '）：TODO_A 的 li 里用插值显示 item.name'
            });

            const prices = ['59', '199', '99'];
            let okPrices = list.length === 3;
            for (let j = 0; j < list.length; j++) {
                const t = rowText(list[j]);
                if (j < prices.length && !(new RegExp('¥\\s*' + prices[j]).test(t))) okPrices = false;
            }
            checks.push({
                name: '三个商品价格都显示出来（¥59 / ¥199 / ¥99）',
                ok: okPrices,
                detail: okPrices ? '价格由 item.price 渲染' : '商品价格不对（读到：' + (got.join(' / ') || '空') + '）：TODO_A 的 li 里用 ¥ 加插值显示 item.price'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '序号、key 与列表更新',
        kind: 'basic',
        file: 'p2-1-2.html',
        prop: 'v-for 序号与 key',
        holeTip: 'v-for 改成 v-for="(item, index) in goods"（TODO_A），序号写 {{ index + 1 }}（TODO_B），上架新商品后列表要自动多一项',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 序号、key 与列表更新</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .goods { list-style: none; display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
    .good { background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; padding: 10px 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .good-index { width: 20px; color: #93A8A3; font-size: 12px; font-weight: 700; }
    .good-name { flex: 1; font-weight: 700; }
    .good-price { color: #E8574F; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 商品列表（带序号）</h1>
    <div class="card">
        <ul class="goods">
            <!-- TODO_A 把下面 li 上的 v-for 改成带序号的写法：(item, index) in goods（:key 保留 item.id） -->
            <li class="good" v-for="item in goods" :key="item.id">
                <!-- TODO_B 在下面显示序号（从 1 开始）：把 TODO_B 换成插值表达式 -->
                <span class="good-index">{{ TODO_B }}</span>
                <span class="good-name">{{ item.name }}</span>
                <span class="good-price">¥{{ item.price }}</span>
            </li>
        </ul>
        <button class="btn" @click="addGood">上架新商品</button>
    </div>
    <p class="tip">通关要点：要拿下标写 (item, index) in 数组，index 从 0 开始，序号用 index + 1；:key 用唯一 id，列表更新才认得住每一项。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const goods = ref([
            { id: 1, name: '无线鼠标', price: 59 },
            { id: 2, name: '机械键盘', price: 199 },
            { id: 3, name: '蓝牙耳机', price: 99 }
        ]);
        function addGood() {
            goods.value.push({ id: 4, name: '充电宝', price: 79 });
        }
        return { goods, addGood };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 v-for 里拿下标 index 显示序号，保留 :key，上架新商品后列表自动多出一项',
        points: [
            'TODO_A：把 v-for 写成 v-for="(item, index) in goods"，保留 :key="item.id"',
            'TODO_B：序号位置写插值 {{ index + 1 }}，第一项显示 1',
            '初始 3 项，序号依次为 1、2、3',
            '点「上架新商品」后自动多出第 4 项，显示「充电宝」且序号为 4'
        ],
        hints: {
            1: "这一关要两件事：① 把 v-for 改成能拿下标的写法 (item, index) in goods（index 从 0 开始），:key 保持 item.id；② 序号 span 里用插值写 index + 1，这样第一项显示 1。",
            2: "li 上：v-for=\"(item, index) in goods\" :key=\"item.id\"\n序号：<span class=\"good-index\">{{ index + 1 }}</span>",
            3: "完整写法：\n<li class=\"good\" v-for=\"(item, index) in goods\" :key=\"item.id\">\n    <span class=\"good-index\">{{ index + 1 }}</span>\n    <span class=\"good-name\">{{ item.name }}</span>\n    <span class=\"good-price\">¥{{ item.price }}</span>\n</li>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const rows = function () { return doc.querySelectorAll('.good'); };
            const idxOf = function (row) {
                const el = row.querySelector('.good-index');
                if (el) return String(el.textContent || '').trim();
                const m = String(row.textContent || '').match(/^\s*(\d+)/);
                return m ? m[1] : '';
            };
            const rowText = function (row) {
                return String(row.textContent || '').replace(/\s+/g, ' ').trim();
            };

            const list0 = rows();
            checks.push({
                name: '初始渲染 3 个商品',
                ok: list0.length === 3,
                detail: list0.length === 3 ? '初始 3 个商品都在' : '现在渲染出 ' + list0.length + ' 个商品：检查模板里的 v-for 是否还在遍历 goods'
            });
            const idx0 = [];
            for (let i = 0; i < list0.length; i++) idx0.push(idxOf(list0[i]));
            const okIdx = list0.length === 3 && idx0[0] === '1' && idx0[1] === '2' && idx0[2] === '3';
            checks.push({
                name: '每项显示序号 1 / 2 / 3',
                ok: okIdx,
                detail: okIdx ? '序号从 1 开始依次显示' : '序号不对（读到：' + (idx0.join(' / ') || '空') + '）：TODO_A 把 v-for 写成 v-for="(item, index) in goods"，TODO_B 写成插值 index + 1'
            });

            const btn = (function () {
                const bs = doc.querySelectorAll('button');
                for (let i = 0; i < bs.length; i++) {
                    if (String(bs[i].textContent || '').indexOf('上架新商品') !== -1) return bs[i];
                }
                return null;
            })();
            if (btn) btn.click();
            await tick();
            const list1 = rows();
            checks.push({
                name: '点「上架新商品」后列表多出第 4 项',
                ok: list1.length === 4,
                detail: list1.length === 4 ? '列表跟着数组更新为 4 项' : '点「上架新商品」后商品数量是 ' + list1.length + '：检查 v-for 是否遍历 goods（写死列表不会更新）'
            });
            const last = list1[3];
            const lastText = last ? rowText(last) : '';
            const lastIdx = last ? idxOf(last) : '';
            const okLast = list1.length === 4 && lastText.indexOf('充电宝') !== -1 && lastIdx === '4';
            checks.push({
                name: '第 4 项显示「充电宝」且序号为 4',
                ok: okLast,
                detail: okLast ? '新商品和序号 4 都正确' : '第 4 项不对（读到：' + (lastText || '空') + '，序号：' + (lastIdx || '空') + '）：检查 :key 是否用 item.id，TODO_A 的 v-for 是否写成 (item, index) in goods，TODO_B 是否写 index + 1'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p2-2：v-if / v-else（商品在售状态与三态库存提示） ==================== */
const P2_2_LEVELS = [
    {
        no: 1,
        title: '在售与已售罄二选一',
        kind: 'basic',
        file: 'p2-2-1.html',
        prop: 'v-if 与 v-else',
        holeTip: '库存大于 0 显示「在售」，否则显示「已售罄」（TODO_A），用 v-if / v-else 写两块紧挨着的兄弟标签',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 在售与已售罄二选一</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .goods { display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; }
    .good-card { background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; padding: 10px 12px; }
    .good-name { font-size: 13px; font-weight: 700; margin-bottom: 6px; }
    .state { display: inline-block; font-size: 11.5px; font-weight: 700; border-radius: 999px; padding: 2px 10px; border: none; }
    .state.on { background: #E4F4EF; color: #2F8F6F; }
    .state.off { background: #FDEDEB; color: #C0504A; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 在售状态</h1>
    <div class="card">
        <div class="goods">
            <div class="good-card" v-for="item in goods" :key="item.id">
                <p class="good-name">{{ item.name }}（库存 {{ item.stock }}）</p>
                <!-- TODO_A 在这里用 v-if / v-else 根据 item.stock 显示状态：
                     库存大于 0 显示「在售」，否则显示「已售罄」，两块紧挨着写 -->
                <!-- TODO_A_END -->
            </div>
        </div>
        <button class="btn" @click="toggleStock">切换第 1 件库存</button>
    </div>
    <p class="tip">通关要点：v-if 和 v-else 必须紧挨着写在相邻的兄弟标签上，条件为真显示 v-if 那一块，否则显示 v-else 那一块。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const goods = ref([
            { id: 1, name: '无线鼠标', stock: 5 },
            { id: 2, name: '机械键盘', stock: 0 }
        ]);
        function toggleStock() {
            if (goods.value[0].stock > 0) {
                goods.value[0].stock = 0;
            } else {
                goods.value[0].stock = 5;
            }
        }
        return { goods, toggleStock };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 v-if / v-else 按 item.stock 决定显示「在售」还是「已售罄」，库存切换后状态跟着变',
        points: [
            'TODO_A：库存大于 0 显示「在售」（v-if="item.stock > 0"），否则显示「已售罄」（v-else）',
            '两块内容紧挨着写在相邻的兄弟标签上',
            '初始第 1 件显示「在售」，第 2 件显示「已售罄」',
            '点「切换第 1 件库存」后，第 1 件在「在售」和「已售罄」之间切换'
        ],
        hints: {
            1: "卡片里要根据 item.stock 二选一显示：库存大于 0 显示「在售」，否则显示「已售罄」。用两个紧挨着的兄弟标签：第一个写 v-if=\"item.stock > 0\"，第二个写 v-else，文字分别是「在售」和「已售罄」。",
            2: "<span v-if=\"item.stock > 0\" class=\"state on\">在售</span>\n<span v-else class=\"state off\">已售罄</span>",
            3: "完整写法：\n<div class=\"good-card\" v-for=\"item in goods\" :key=\"item.id\">\n    <p class=\"good-name\">{{ item.name }}（库存 {{ item.stock }}）</p>\n    <span v-if=\"item.stock > 0\" class=\"state on\">在售</span>\n    <span v-else class=\"state off\">已售罄</span>\n</div>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const cards = function () { return doc.querySelectorAll('.good-card'); };
            const cardText = function (i) {
                const list = cards();
                if (!list[i]) return '';
                return String(list[i].textContent || '').replace(/\s+/g, ' ').trim();
            };
            const btn = (function () {
                const list = doc.querySelectorAll('button');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').indexOf('切换') !== -1) return list[i];
                }
                return null;
            })();

            const c0 = cardText(0);
            const ok0 = cards().length === 2 && c0.indexOf('在售') !== -1 && c0.indexOf('已售罄') === -1;
            checks.push({
                name: '第 1 件（库存 5）显示「在售」',
                ok: ok0,
                detail: ok0 ? '第 1 件按库存大于 0 显示「在售」' : '第 1 件没有显示「在售」（读到：' + (c0 || '空') + '）：TODO_A 用 v-if="item.stock > 0" 显示「在售」、v-else 显示「已售罄」'
            });
            const c1 = cardText(1);
            const ok1 = cards().length === 2 && c1.indexOf('已售罄') !== -1 && c1.indexOf('在售') === -1;
            checks.push({
                name: '第 2 件（库存 0）显示「已售罄」',
                ok: ok1,
                detail: ok1 ? '第 2 件按库存为 0 显示「已售罄」' : '第 2 件没有显示「已售罄」（读到：' + (c1 || '空') + '）：TODO_A 的 v-if 条件要判断 item.stock > 0（注意不是写死数字）'
            });

            if (btn) btn.click();
            await tick();
            const c0b = cardText(0);
            const ok2 = c0b.indexOf('已售罄') !== -1 && c0b.indexOf('在售') === -1;
            checks.push({
                name: '点「切换第 1 件库存」后第 1 件变成「已售罄」',
                ok: ok2,
                detail: ok2 ? '库存变 0 后状态自动切到「已售罄」' : '点了切换按钮后第 1 件应显示「已售罄」（读到：' + (c0b || '空') + '）：检查 v-if 条件是否真的在判断 item.stock，而不是写死'
            });

            if (btn) btn.click();
            await tick();
            const c0c = cardText(0);
            const ok3 = c0c.indexOf('在售') !== -1 && c0c.indexOf('已售罄') === -1;
            checks.push({
                name: '再点一次切回「在售」',
                ok: ok3,
                detail: ok3 ? '库存恢复后重新显示「在售」：v-if / v-else 跟着数据切换' : '再点一次切换后第 1 件应恢复「在售」（读到：' + (c0c || '空') + '）：检查 v-if 和 v-else 是否写在同一对紧挨着的兄弟标签上'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '三态库存提示',
        kind: 'basic',
        file: 'p2-2-2.html',
        prop: 'v-if / v-else-if / v-else 与 v-show',
        holeTip: '库存充足（TODO_A，v-if）、仅剩少量（TODO_B，v-else-if）、已售罄（TODO_C，v-else），补货中提示用 v-show（TODO_D）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 三态库存提示</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .line { font-size: 13.5px; padding: 6px 0; }
    .line b { font-size: 17px; color: #3E8F83; margin: 0 3px; }
    .states { min-height: 26px; padding: 4px 0 8px; }
    .state { display: inline-block; font-size: 11.5px; font-weight: 700; border-radius: 999px; padding: 2px 10px; }
    .state.ok { background: #E4F4EF; color: #2F8F6F; }
    .state.warn { background: #FFF4E3; color: #B7791F; }
    .state.bad { background: #FDEDEB; color: #C0504A; }
    .show-tip { font-size: 12px; font-weight: 700; color: #C0504A; padding: 2px 0 8px; }
    .ops { display: flex; gap: 8px; }
    .btn { padding: 8px 16px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 库存状态</h1>
    <div class="card">
        <p class="line">当前库存：<b class="stock-num">{{ stock }}</b> 件</p>
        <p class="states">
            <!-- 下面这个隐藏锚点保证三个分支没写全时页面也能正常编译，可以保留 -->
            <span v-if="false" style="display: none"></span>
            <!-- TODO_A 库存大于 10 显示「库存充足」：用 v-if，class 用 state ok -->
            <!-- TODO_A_END -->
            <!-- TODO_B 库存大于 0（且不超过 10）显示「仅剩少量」：用 v-else-if，class 用 state warn -->
            <!-- TODO_B_END -->
            <!-- TODO_C 其余情况显示「已售罄」：用 v-else，class 用 state bad -->
            <!-- TODO_C_END -->
        </p>
        <!-- TODO_D 库存为 0 时显示补货提示：用 v-show（不是 v-if），class 用 show-tip，文字「补货中」 -->
        <!-- TODO_D_END -->
        <div class="ops">
            <button class="btn" @click="stock = stock - 5">-5</button>
            <button class="btn" @click="stock = stock + 5">+5</button>
        </div>
    </div>
    <p class="tip">通关要点：v-if / v-else-if / v-else 要紧挨着写、按顺序判断，只命中一个；v-show 的元素一直留在页面里，只是用 display: none 藏起来。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const stock = ref(15);
        return { stock };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 v-if / v-else-if / v-else 显示三态库存提示，用 v-show 控制「补货中」的显示与隐藏',
        points: [
            'TODO_A：库存大于 10 显示「库存充足」：<span v-if="stock > 10" class="state ok">库存充足</span>',
            'TODO_B：库存大于 0 显示「仅剩少量」：<span v-else-if="stock > 0" class="state warn">仅剩少量</span>',
            'TODO_C：其余情况显示「已售罄」：<span v-else class="state bad">已售罄</span>',
            'TODO_D：库存为 0 时用 v-show 显示「补货中」：<p v-show="stock === 0" class="show-tip">补货中</p>'
        ],
        hints: {
            1: "三态提示按顺序判断：① 库存大于 10 显示「库存充足」，用 v-if；② 否则库存大于 0 显示「仅剩少量」，用 v-else-if；③ 都不满足显示「已售罄」，用 v-else。三个 span 必须紧挨着写，class 分别是 state ok / state warn / state bad。补货提示要用 v-show（元素还在页面里，只是隐藏），条件是 stock === 0，class 用 show-tip。",
            2: "<span v-if=\"stock > 10\" class=\"state ok\">库存充足</span>\n<span v-else-if=\"stock > 0\" class=\"state warn\">仅剩少量</span>\n<span v-else class=\"state bad\">已售罄</span>\n\n<p v-show=\"stock === 0\" class=\"show-tip\">补货中</p>",
            3: "完整写法：\n<p class=\"states\">\n    <span v-if=\"stock > 10\" class=\"state ok\">库存充足</span>\n    <span v-else-if=\"stock > 0\" class=\"state warn\">仅剩少量</span>\n    <span v-else class=\"state bad\">已售罄</span>\n</p>\n<p v-show=\"stock === 0\" class=\"show-tip\">补货中</p>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const bodyText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ');
            };
            const shownStates = function () {
                const t = bodyText();
                const list = ['库存充足', '仅剩少量', '已售罄'];
                const out = [];
                for (let i = 0; i < list.length; i++) {
                    if (t.indexOf(list[i]) !== -1) out.push(list[i]);
                }
                return out;
            };
            const tipEl = function () {
                const el = doc.querySelector('.show-tip');
                if (el) return el;
                const list = doc.querySelectorAll('p, span, div');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').trim() === '补货中' && !list[i].children.length) return list[i];
                }
                return null;
            };
            const isHidden = function (el) {
                if (!el) return true;
                const cs = win.getComputedStyle(el);
                return cs.display === 'none' || cs.visibility === 'hidden';
            };
            const btnByText = function (txt) {
                const list = doc.querySelectorAll('button');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').trim() === txt) return list[i];
                }
                return null;
            };

            const s0 = shownStates().join('/');
            checks.push({
                name: '初始库存 15 显示「库存充足」',
                ok: s0 === '库存充足',
                detail: s0 === '库存充足' ? '初始三态判断正确' : '初始 stock 为 15，应该只显示「库存充足」（现在读到：' + (s0 || '空') + '）：TODO_A 写成 <span v-if="stock > 10" class="state ok">库存充足</span>，注意和 TODO_B、TODO_C 紧挨着写'
            });

            const tip0 = tipEl();
            const okTip0 = !!tip0 && isHidden(tip0);
            checks.push({
                name: '「补货中」用 v-show 渲染：元素存在但初始隐藏',
                ok: okTip0,
                detail: okTip0 ? 'v-show 生效：元素在页面里，但被 display: none 藏起来了' : (!tip0 ? '页面里没找到「补货中」提示元素：TODO_D 要写 <p v-show="stock === 0" class="show-tip">补货中</p>（要用 v-show，元素才会一直在页面里）' : '库存在 15 时「补货中」不应该显示：检查 TODO_D 的 v-show 条件是不是 stock === 0')
            });

            const minus = btnByText('-5');
            const plus = btnByText('+5');
            if (minus) minus.click();
            await tick();
            const s1 = shownStates().join('/');
            checks.push({
                name: '点一次「-5」（库存 10）显示「仅剩少量」',
                ok: s1 === '仅剩少量',
                detail: s1 === '仅剩少量' ? '边界判断正确：10 不大于 10，显示仅剩少量' : '库存减到 10 时应该显示「仅剩少量」（现在读到：' + (s1 || '空') + '）：TODO_B 写成 <span v-else-if="stock > 0" class="state warn">仅剩少量</span>'
            });

            if (minus) minus.click();
            await tick();
            if (minus) minus.click();
            await tick();
            const s2 = shownStates().join('/');
            const tip2 = tipEl();
            const ok2 = s2 === '已售罄' && !!tip2 && !isHidden(tip2);
            checks.push({
                name: '库存减到 0 显示「已售罄」且「补货中」出现',
                ok: ok2,
                detail: ok2 ? '三态与 v-show 一起生效：已售罄 + 补货中可见' : '库存为 0 时应该只显示「已售罄」且「补货中」可见（现在读到：' + (s2 || '空') + '，补货中' + (!tip2 ? '元素不存在' : (isHidden(tip2) ? '仍隐藏' : '可见')) + '）：TODO_C 写成 <span v-else class="state bad">已售罄</span>，TODO_D 的 v-show 条件写成 stock === 0'
            });

            if (plus) plus.click();
            await tick();
            const s3 = shownStates().join('/');
            const tip3 = tipEl();
            const ok3 = s3 === '仅剩少量' && !!tip3 && isHidden(tip3);
            checks.push({
                name: '点「+5」（库存 5）变回「仅剩少量」且「补货中」隐藏',
                ok: ok3,
                detail: ok3 ? '库存回到 5：仅剩少量，补货中重新隐藏' : '库存回到 5 时应该显示「仅剩少量」且「补货中」隐藏（现在读到：' + (s3 || '空') + '）：检查 TODO_B 的 v-else-if 和 TODO_D 的 v-show 条件是否跟着 stock 变化'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p2-3：v-model（关键词搜索与分类筛选） ==================== */
const P2_3_LEVELS = [
    {
        no: 1,
        title: '关键词搜索',
        kind: 'basic',
        file: 'p2-3-1.html',
        prop: 'v-model 双向绑定',
        holeTip: '搜索框写 v-model="keyword"（TODO_A），列表写 v-for="item in filterGoods()" :key="item.id"（TODO_B）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 关键词搜索</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .bar { display: flex; gap: 8px; margin-bottom: 10px; }
    .search { flex: 1; padding: 8px 10px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12.5px; background: #fff; outline: none; }
    .goods { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    .good { background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; padding: 9px 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .gname { flex: 1; font-weight: 700; }
    .cat { font-size: 11px; color: #93A8A3; background: #F1F6F4; border-radius: 999px; padding: 1px 8px; }
    .empty { text-align: center; font-size: 12px; color: #93A8A3; padding: 10px 0 2px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 商品搜索</h1>
    <div class="card">
        <div class="bar">
            <!-- TODO_A 给搜索框双向绑定 keyword：把 v-model="TODO_A" 里的 TODO_A 换成 keyword -->
            <input class="search" type="text" placeholder="输入关键词搜索" v-model="TODO_A" />
        </div>
        <ul class="goods">
            <!-- TODO_B 在这里用 v-for 渲染筛选后的列表：
                 li 上写 class="good"、v-for="item in filterGoods()"、:key="item.id"，
                 里面用插值显示 item.name 和 item.cat -->
            <!-- TODO_B_END -->
        </ul>
        <p class="empty" v-if="filterGoods().length === 0">没有找到商品</p>
    </div>
    <p class="tip">通关要点：v-model 把输入框和 keyword 双向连起来；列表用 v-for 遍历 filterGoods() 的返回值，关键词一变，筛选结果就跟着变。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const keyword = ref('');
        const goods = ref([
            { id: 1, name: '苹果', cat: '水果' },
            { id: 2, name: '香蕉', cat: '水果' },
            { id: 3, name: '数学练习册', cat: '图书' },
            { id: 4, name: '中性笔', cat: '文具' }
        ]);
        function filterGoods() {
            const kw = keyword.value.trim();
            const out = [];
            for (let i = 0; i < goods.value.length; i++) {
                const item = goods.value[i];
                if (kw === '' || item.name.indexOf(kw) !== -1) {
                    out.push(item);
                }
            }
            return out;
        }
        return { keyword, goods, filterGoods };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 v-model 把搜索框和 keyword 连起来，再用 v-for 渲染 filterGoods() 的筛选结果',
        points: [
            'TODO_A：搜索框写 v-model="keyword"',
            'TODO_B：列表写 <li class="good" v-for="item in filterGoods()" :key="item.id">，里面显示商品名和分类',
            '初始显示 4 件商品；输入「苹果」只剩匹配项；清空后恢复 4 件',
            '输入不存在的关键词时列表为空，并显示「没有找到商品」'
        ],
        hints: {
            1: "两处：① 搜索框要和 keyword 双向绑定，把 TODO_A 换成 keyword（input 上用 v-model）；② 列表要按筛选结果循环，li 上写 v-for=\"item in filterGoods()\" 和 :key=\"item.id\"，class 用 good，里面显示 item.name 和 item.cat。注意 filterGoods 后面有括号。",
            2: "搜索框：<input class=\"search\" v-model=\"keyword\" placeholder=\"输入关键词搜索\" />\n列表：<li class=\"good\" v-for=\"item in filterGoods()\" :key=\"item.id\">...</li>",
            3: "完整写法：\n<input class=\"search\" type=\"text\" placeholder=\"输入关键词搜索\" v-model=\"keyword\" />\n\n<ul class=\"goods\">\n    <li class=\"good\" v-for=\"item in filterGoods()\" :key=\"item.id\">\n        <span class=\"gname\">{{ item.name }}</span>\n        <span class=\"cat\">{{ item.cat }}</span>\n    </li>\n</ul>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const input = doc.querySelector('.search') || doc.querySelector('input');
            const rows = function () { return doc.querySelectorAll('.good'); };
            const rowTexts = function () {
                const list = rows();
                const out = [];
                for (let i = 0; i < list.length; i++) {
                    out.push(String(list[i].textContent || '').replace(/\s+/g, ' ').trim());
                }
                return out;
            };
            const pageText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ');
            };
            const typeIn = async function (v) {
                if (!input) return;
                input.focus();
                input.value = v;
                input.dispatchEvent(new Event('input', { bubbles: true }));
                await tick();
            };

            const r0 = rowTexts();
            checks.push({
                name: '初始显示 4 件商品',
                ok: r0.length === 4,
                detail: r0.length === 4 ? '初始 4 件商品都在' : '初始应该显示 4 件商品（现在 ' + r0.length + ' 件）：TODO_B 的 li 要写 class="good" 和 v-for="item in filterGoods()" :key="item.id"'
            });

            await typeIn('苹果');
            const r1 = rowTexts();
            const j1 = r1.join(' | ');
            const ok1 = r1.length === 1 && j1.indexOf('苹果') !== -1 && j1.indexOf('香蕉') === -1;
            checks.push({
                name: '输入「苹果」后只剩匹配的商品',
                ok: ok1,
                detail: ok1 ? '输入关键词后筛选生效：只剩苹果' : '输入「苹果」后应该只剩 1 件「苹果」（现在读到：' + (r1.join(' / ') || '空') + '）：TODO_A 写成 v-model="keyword"，TODO_B 的 v-for 要遍历 filterGoods()'
            });

            await typeIn('');
            const r2 = rowTexts();
            checks.push({
                name: '清空关键词后恢复 4 件商品',
                ok: r2.length === 4,
                detail: r2.length === 4 ? '清空后列表恢复完整' : '清空搜索框后应该恢复 4 件商品（现在 ' + r2.length + ' 件）：检查 TODO_A 的 v-model 是否绑定了 keyword，清空时 keyword 也要跟着变空'
            });

            await typeIn('西瓜');
            const r3 = rowTexts();
            const ok3 = r3.length === 0 && pageText().indexOf('没有找到商品') !== -1;
            checks.push({
                name: '输入不存在的关键词显示空结果提示',
                ok: ok3,
                detail: ok3 ? '没有匹配时列表为空并显示「没有找到商品」' : '输入「西瓜」后应该没有商品且显示「没有找到商品」（现在读到：' + (r3.join(' / ') || '空') + '，提示' + (pageText().indexOf('没有找到商品') !== -1 ? '可见' : '不可见') + '）：检查关键词条件是否真的在读 keyword，以及空提示的 v-if 是否保留'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '关键词 + 分类一起筛选',
        kind: 'basic',
        file: 'p2-3-2.html',
        prop: 'v-model 组合筛选',
        holeTip: '搜索框 v-model="keyword"（TODO_A）、下拉框 v-model="category"（TODO_B）、filterGoods 里用 && 写关键词和分类两个条件（TODO_C）',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 关键词 + 分类一起筛选</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; }
    #app { max-width: 420px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 12px; }
    .card { background: #fff; border: 1px solid #DFEDE8; border-radius: 12px; padding: 14px 16px; box-shadow: 0 6px 18px rgba(62,143,131,.08); }
    .bar { display: flex; gap: 8px; margin-bottom: 10px; }
    .search { flex: 1; min-width: 0; padding: 8px 10px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12.5px; background: #fff; outline: none; }
    .cate { padding: 8px 8px; border: 1px solid #CFE3DD; border-radius: 8px; font: inherit; font-size: 12.5px; background: #fff; outline: none; }
    .goods { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    .good { background: #FBFEFD; border: 1px solid #DFEDE8; border-radius: 9px; padding: 9px 12px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .gname { flex: 1; font-weight: 700; }
    .cat { font-size: 11px; color: #93A8A3; background: #F1F6F4; border-radius: 999px; padding: 1px 8px; }
    .price { color: #E8574F; font-weight: 700; font-size: 12.5px; }
    .empty { text-align: center; font-size: 12px; color: #93A8A3; padding: 10px 0 2px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 10px; }
</style>
</head>
<body>
<div id="app">
    <h1>淘学集市 · 搜索与分类筛选</h1>
    <div class="card">
        <div class="bar">
            <!-- TODO_A 给搜索框双向绑定 keyword：把 v-model="TODO_A" 里的 TODO_A 换成 keyword -->
            <input class="search" type="text" placeholder="输入关键词搜索" v-model="TODO_A" />
            <!-- TODO_B 给下拉框双向绑定 category：把 v-model="TODO_B" 里的 TODO_B 换成 category -->
            <select class="cate" v-model="TODO_B">
                <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
            </select>
        </div>
        <ul class="goods">
            <li class="good" v-for="item in filterGoods()" :key="item.id">
                <span class="gname">{{ item.name }}</span>
                <span class="cat">{{ item.cat }}</span>
                <span class="price">¥{{ item.price }}</span>
            </li>
        </ul>
        <p class="empty" v-if="filterGoods().length === 0">没有找到商品</p>
    </div>
    <p class="tip">通关要点：两个条件要同时满足（&&）——关键词为空或商品名包含关键词，并且分类为「全部」或等于商品分类；输入框和下拉框都用 v-model 连到数据。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        const keyword = ref('');
        const category = ref('全部');
        const categories = ref(['全部', '水果', '图书', '文具']);
        const goods = ref([
            { id: 1, name: '红富士苹果', cat: '水果', price: 8.8 },
            { id: 2, name: '烟台苹果礼盒', cat: '水果', price: 39 },
            { id: 3, name: '香蕉', cat: '水果', price: 5.5 },
            { id: 4, name: '数学练习册', cat: '图书', price: 26 },
            { id: 5, name: 'Vue 入门图书', cat: '图书', price: 45 },
            { id: 6, name: '中性笔套装', cat: '文具', price: 9 }
        ]);
        function filterGoods() {
            const kw = keyword.value.trim();
            const out = [];
            for (let i = 0; i < goods.value.length; i++) {
                const item = goods.value[i];
                // TODO_C 在这里补组合条件：关键词为空或商品名包含关键词（indexOf），
                // 并且分类为「全部」或等于 item.cat，两个条件都满足才 out.push(item)
                // TODO_C_END
            }
            return out;
        }
        return { keyword, category, categories, goods, filterGoods };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 v-model 绑定关键词和分类，在 filterGoods 里用 && 组合两个条件，实现搜索与分类联合筛选',
        points: [
            'TODO_A：搜索框写 v-model="keyword"',
            'TODO_B：下拉框写 v-model="category"',
            'TODO_C：在 filterGoods 里补组合条件：关键词（为空或 indexOf 匹配）&& 分类（为「全部」或等于 item.cat），满足才 out.push(item)',
            '选「水果」只剩水果；再输入「苹果」进一步收窄；切回「全部」搜「笔」只剩中性笔套装；输入不存在的词显示空提示'
        ],
        hints: {
            1: "三处：① 搜索框用 v-model 绑定 keyword；② 下拉框用 v-model 绑定 category（option 的 v-for 已经写好了）；③ 在 filterGoods 的 TODO_C 处补组合条件：关键词为空或者商品名包含关键词（item.name.indexOf(kw) !== -1），并且分类为「全部」或者等于 item.cat，两个条件用 && 连起来，满足就 out.push(item)。",
            2: "搜索框：v-model=\"keyword\"\n下拉框：v-model=\"category\"\n\nTODO_C 里：\nconst okKey = kw === '' || item.name.indexOf(kw) !== -1;\nconst okCat = category.value === '全部' || item.cat === category.value;\nif (okKey && okCat) {\n    out.push(item);\n}",
            3: "完整写法：\n\n搜索框：<input class=\"search\" type=\"text\" placeholder=\"输入关键词搜索\" v-model=\"keyword\" />\n下拉框：<select class=\"cate\" v-model=\"category\">...</select>\n\nTODO_C 处：\nconst okKey = kw === '' || item.name.indexOf(kw) !== -1;\nconst okCat = category.value === '全部' || item.cat === category.value;\nif (okKey && okCat) {\n    out.push(item);\n}"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const input = doc.querySelector('.search') || doc.querySelector('input');
            const select = doc.querySelector('.cate') || doc.querySelector('select');
            const rows = function () { return doc.querySelectorAll('.good'); };
            const rowTexts = function () {
                const list = rows();
                const out = [];
                for (let i = 0; i < list.length; i++) {
                    out.push(String(list[i].textContent || '').replace(/\s+/g, ' ').trim());
                }
                return out;
            };
            const pageText = function () {
                return String(doc.body ? doc.body.textContent : '').replace(/\s+/g, ' ');
            };
            const setKeyword = async function (v) {
                if (!input) return;
                input.focus();
                input.value = v;
                input.dispatchEvent(new Event('input', { bubbles: true }));
                await tick();
            };
            const setCategory = async function (v) {
                if (!select) return;
                select.value = v;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                await tick();
            };

            const r0 = rowTexts();
            checks.push({
                name: '初始（全部 + 空关键词）显示 6 件商品',
                ok: r0.length === 6,
                detail: r0.length === 6 ? '初始 6 件商品都在' : '初始应该显示 6 件商品（现在 ' + r0.length + ' 件）：检查 TODO_C 的组合条件有没有写，关键词为空、分类为「全部」时应该返回全部商品'
            });

            await setCategory('水果');
            const r1 = rowTexts();
            const j1 = r1.join(' | ');
            const ok1 = r1.length === 3 && j1.indexOf('红富士苹果') !== -1 && j1.indexOf('烟台苹果礼盒') !== -1 && j1.indexOf('香蕉') !== -1 && j1.indexOf('数学练习册') === -1 && j1.indexOf('中性笔套装') === -1;
            checks.push({
                name: '分类选「水果」后只剩 3 件水果',
                ok: ok1,
                detail: ok1 ? '分类筛选生效：只剩 3 件水果' : '选「水果」后应该只剩 3 件水果（现在读到：' + (r1.join(' / ') || '空') + '）：TODO_B 写成 v-model="category"，TODO_C 要判断 category.value 为「全部」或等于 item.cat'
            });

            await setKeyword('苹果');
            const r2 = rowTexts();
            const j2 = r2.join(' | ');
            const ok2 = r2.length === 2 && j2.indexOf('红富士苹果') !== -1 && j2.indexOf('烟台苹果礼盒') !== -1 && j2.indexOf('香蕉') === -1;
            checks.push({
                name: '再输入「苹果」收窄为 2 件',
                ok: ok2,
                detail: ok2 ? '关键词和分类同时生效：只剩 2 件苹果' : '在「水果」下输入「苹果」应该只剩 2 件苹果（现在读到：' + (r2.join(' / ') || '空') + '）：TODO_A 写成 v-model="keyword"，TODO_C 里关键词和分类两个条件用 && 同时判断'
            });

            await setCategory('全部');
            await setKeyword('笔');
            const r3 = rowTexts();
            const ok3 = r3.length === 1 && r3[0].indexOf('中性笔套装') !== -1;
            checks.push({
                name: '切回「全部」并搜「笔」后只剩「中性笔套装」',
                ok: ok3,
                detail: ok3 ? '分类「全部」不再限制分类，关键词生效' : '分类切回「全部」、关键词输入「笔」后应该只剩「中性笔套装」（现在读到：' + (r3.join(' / ') || '空') + '）：检查 TODO_C 里分类为「全部」时是否放行，以及关键词 indexOf 判断'
            });

            await setKeyword('西瓜');
            const r4 = rowTexts();
            const ok4 = r4.length === 0 && pageText().indexOf('没有找到商品') !== -1;
            checks.push({
                name: '输入不存在的关键词显示空结果提示',
                ok: ok4,
                detail: ok4 ? '没有匹配时列表为空并显示「没有找到商品」' : '输入「西瓜」后应该没有商品且显示「没有找到商品」（现在读到：' + (r4.join(' / ') || '空') + '，提示' + (pageText().indexOf('没有找到商品') !== -1 ? '可见' : '不可见') + '）：检查关键词条件是否真的在读 keyword，且空提示的 v-if 没被删掉'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p5-1：用 Node 搭建活动报名数据接口 ==================== */
const P5_1_LEVELS = [
    {
        no: 1,
        title: 'Node 模块导出活动数据',
        kind: 'basic',
        file: 'p5-1-1.html',
        prop: 'Node 模块导出与 require',
        holeTip: 'TODO_A：在 data/activities 里写 module.exports = { getActivities }; TODO_B：在 server.js 里把整个 \'TODO_B\'（连同引号）替换成 require(\'./data/activities\')',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · Node 模块导出活动数据</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .term { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; font-family: Consolas, Monaco, monospace; font-size: 12px; color: #2F6F65; white-space: pre-wrap; word-break: break-all; line-height: 1.65; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · Node 模块导出活动数据</h1>
    <p class="task">任务说明：「拾光校园」活动报名平台要把活动数据拆成 Node 模块。请把 data/activities 里的 getActivities 通过 module.exports 导出，再在 server.js 里用 require 引入它。终端能成功启动并输出 3 条活动，就算通关。</p>

    <div class="panel">
        <h3>模拟 Node 终端</h3>
        <pre class="term" id="term">{{ termText }}</pre>
    </div>

    <p class="tip">通关要点：Node 里一个文件就是一个模块。要给别人用的函数或数据，用 module.exports 导出；别的文件用 require('./data/activities') 引入后再调用。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

// ===== 模拟 data/activities.js =====
const activityList = [
    { id: 1001, name: '迎新志愿活动', date: '2026-09-05', place: '体育馆' },
    { id: 1002, name: '校园读书分享会', date: '2026-09-12', place: '图书馆' },
    { id: 1003, name: '环保公益跑', date: '2026-09-20', place: '操场' }
];

const getActivities = function () {
    return activityList;
};

// ===== 模拟 Node 的模块环境 =====
const module = { exports: {} };
const exports = module.exports;
const requireLog = [];
const require = function (path) {
    requireLog.push(String(path || ''));
    if (String(path || '').indexOf('activities') !== -1) {
        return { getActivities: getActivities };
    }
    return {};
};

// TODO_A 导出活动数据接口：在这里写 module.exports = { getActivities };
// TODO_A_END

// ② 把下面整个 'TODO_B'（连同两边的引号）替换成 require('./data/activities')
const activities = 'TODO_B';

function buildTerminal() {
    const exp = module.exports || {};
    let list = null;
    if (typeof exp.getActivities === 'function') {
        list = exp.getActivities();
    } else if (exp.activities) {
        list = exp.activities;
    }
    const exported = Array.isArray(list);
    const loaded = requireLog.some(function (p) {
        return p.indexOf('activities') !== -1;
    });
    const lines = ['$ node server.js'];
    if (!exported) {
        lines.push('[server] 启动失败：data/activities 还没有导出活动数据');
        lines.push('[server] 在 data/activities.js 里写：module.exports = { getActivities };');
    }
    if (!loaded) {
        lines.push('[server] 启动失败：server.js 还没有引入数据模块');
        lines.push("[server] 在 server.js 里写：const activities = require('./data/activities');");
    }
    if (exported && loaded) {
        lines.push('[server] 活动数据模块加载成功');
        lines.push('[server] 已载入活动数：' + list.length);
        lines.push('[server] 服务已启动：http://localhost:3000');
        lines.push('');
        lines.push('$ curl http://localhost:3000/api/activities');
        lines.push('GET /api/activities -> 200 OK');
        lines.push(JSON.stringify(list));
    }
    return lines.join('\\n');
}

createApp({
    setup: function () {
        const termText = buildTerminal();
        return { termText };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 module.exports 导出活动数据接口，并在 server.js 里用 require 引入，让模拟终端能启动并输出 3 条活动',
        points: [
            'TODO_A：在 data/activities 模块里写 module.exports = { getActivities }; 把取活动的方法导出',
            "TODO_B：在 server.js 里把整个 'TODO_B'（连同引号）替换成 require('./data/activities')，把数据模块引入进来",
            '终端显示「已载入活动数：3」，说明导出和引入都成功了',
            'GET /api/activities 输出的 JSON 里能看到「迎新志愿活动」等 3 个活动'
        ],
        hints: {
            1: "Node 的模块默认是封闭的，文件里定义的东西别人看不到。想让别的文件拿到 getActivities，就要在 data/activities 模块里写 module.exports = { getActivities }；server.js 里再用 require('./data/activities') 把这个模块拿回来。两处都补上，终端才能启动。",
            2: "TODO_A 处写：\nmodule.exports = { getActivities };\n\nTODO_B 处把整个 'TODO_B'（连同两边的引号）替换成：\nrequire('./data/activities')\n替换后这一行是 const activities = require('./data/activities');",
            3: "完整写法：\n\n// TODO_A 处\nmodule.exports = { getActivities };\n\n// TODO_B 处\nconst activities = require('./data/activities');\n\n注意：require 的路径要写 './data/activities'，前面的点和斜杠不能少。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const termEl = doc.querySelector('.term');
            const term = termEl ? String(termEl.textContent || '') : '';
            const okCount = term.indexOf('已载入活动数：3') !== -1;
            checks.push({
                name: '终端显示已载入活动数 3',
                ok: okCount,
                detail: okCount ? '活动数据模块导出并引入成功，共载入 3 条活动' : '终端没有显示「已载入活动数：3」：TODO_A 要写 module.exports = { getActivities };；第 2 处把整个 \'TODO_B\'（连同引号）替换成 require(\'./data/activities\')'
            });

            let list = null;
            const termLines = term.split('\n');
            for (let i = termLines.length - 1; i >= 0; i--) {
                const line = termLines[i].trim();
                if (line.charAt(0) === '[' && line.charAt(line.length - 1) === ']') {
                    try { list = JSON.parse(line); } catch (e) { list = null; }
                    break;
                }
            }
            const names = Array.isArray(list) ? list.map(function (item) { return String(item && item.name); }) : [];
            const okJson = Array.isArray(list) && list.length === 3 &&
                names.indexOf('迎新志愿活动') !== -1 && names.indexOf('校园读书分享会') !== -1 && names.indexOf('环保公益跑') !== -1;
            checks.push({
                name: 'GET /api/activities 输出 3 条活动的 JSON',
                ok: okJson,
                detail: okJson ? '接口返回的 JSON 是 3 条活动，活动名齐全' : '终端没有输出 3 条活动的 JSON（现在解析到：' + (Array.isArray(list) ? list.length + ' 条' : '没有数组') + '）：检查数据模块是否用 module.exports 导出成功、server.js 是否 require 了数据模块'
            });

            const okFields = Array.isArray(list) && list.length > 0 && list.every(function (item) {
                return item && item.id !== undefined && item.name !== undefined && item.date !== undefined;
            });
            checks.push({
                name: '返回的每条活动都带 id、name、date 字段',
                ok: okFields,
                detail: okFields ? '活动字段完整' : '返回的活动数据不完整：getActivities 要把 data/activities 里的活动数组返回出去，不要在导出时丢掉字段'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '用 fs 读取活动 JSON 并提供接口',
        kind: 'basic',
        file: 'p5-1-2.html',
        prop: 'fs.readFileSync、JSON.parse 与响应头',
        holeTip: "TODO_A：const raw = fs.readFileSync('./data/activities.json', 'utf8')；TODO_B：把占位替换成 JSON.parse(raw)；TODO_C：把 Content-Type 的值换成 application/json",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 用 fs 读取活动 JSON 并提供接口</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 580px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .term { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; font-family: Consolas, Monaco, monospace; font-size: 12px; color: #2F6F65; white-space: pre-wrap; word-break: break-all; line-height: 1.65; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 用 fs 读取活动 JSON 并提供接口</h1>
    <p class="task">任务说明：活动数据现在放在 data/activities.json 文件里。请用 fs.readFileSync 读出来、用 JSON.parse 解析成数组，并在接口响应头里带上 Content-Type: application/json。终端会模拟启动服务并输出 GET /api/activities 的响应。</p>

    <div class="panel">
        <h3>模拟 Node 终端 · GET /api/activities</h3>
        <pre class="term" id="term">{{ termText }}</pre>
    </div>

    <p class="tip">通关要点：fs.readFileSync(路径, 编码) 把文件读成字符串；JSON.parse 把字符串解析成数组；HTTP 返回 JSON 时，响应头要设置 Content-Type: application/json。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

// ===== 模拟 data/activities.json 文件内容 =====
const activityJson = [
    { id: 1001, name: '迎新志愿活动', date: '2026-09-05', place: '体育馆' },
    { id: 1002, name: '校园读书分享会', date: '2026-09-12', place: '图书馆' },
    { id: 1003, name: '环保公益跑', date: '2026-09-20', place: '操场' }
];

const fsLog = [];
const fs = {
    readFileSync: function (path, encoding) {
        fsLog.push({ path: String(path || ''), encoding: String(encoding || '') });
        if (String(path || '').indexOf('activities.json') !== -1) {
            return JSON.stringify(activityJson);
        }
        return '[]';
    }
};

createApp({
    setup: function () {
        const headers = {
            // ③ 把下面这个响应头的值换成 application/json（保留引号）
            'Content-Type': 'TODO_C'
        };

        const load = { raw: '', list: null, error: '' };
        try {
            // TODO_A 读取活动 JSON 文件：在这里写 const raw = fs.readFileSync('./data/activities.json', 'utf8');
            // TODO_A_END
            // ② 把下面引号里的占位连同两边的引号一起替换成 JSON.parse(raw)
            const list = 'TODO_B';
            load.raw = typeof raw !== 'undefined' ? raw : '';
            load.list = list;
        } catch (e) {
            load.error = String(e && e.message ? e.message : e);
        }

        const listOk = Array.isArray(load.list) && load.list.length === 3;
        const readOk = fsLog.some(function (log) {
            return log.path.indexOf('activities.json') !== -1 && log.encoding === 'utf8';
        });
        const headerOk = headers['Content-Type'] === 'application/json';
        const lines = ['$ node server.js'];
        if (!readOk) {
            lines.push('[fs] 还没有读取 data/activities.json');
            lines.push("[fs] TODO_A：const raw = fs.readFileSync('./data/activities.json', 'utf8');");
        } else {
            lines.push('[fs] readFileSync ./data/activities.json，编码 utf8');
        }
        if (load.error) {
            lines.push('[server] 解析失败：' + load.error);
        } else if (!listOk) {
            lines.push('[server] 解析结果不是 3 条活动数组：检查是否用 JSON.parse(raw) 解析出数组');
        } else {
            lines.push('[server] JSON.parse 解析出 ' + load.list.length + ' 条活动');
        }
        if (!headerOk) {
            lines.push('[server] 响应头 Content-Type 还没有设置成 application/json');
        }
        lines.push('[server] 监听 http://localhost:3000');
        lines.push('');
        lines.push('$ GET /api/activities');
        lines.push('HTTP/1.1 ' + (listOk ? '200 OK' : '500 Internal Server Error'));
        lines.push('Content-Type: ' + (headers['Content-Type'] || '(未设置)'));
        lines.push(listOk ? JSON.stringify(load.list) : '{"message":"活动数据读取失败"}');
        const termText = lines.join('\\n');
        return { termText };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 fs.readFileSync 读取 data/activities.json、用 JSON.parse 解析成数组，并返回带正确 Content-Type 的 200 JSON 响应',
        points: [
            "TODO_A：用 fs.readFileSync('./data/activities.json', 'utf8') 读取文件内容到 raw",
            'TODO_B：把占位替换成 JSON.parse(raw)，把 JSON 字符串解析成活动数组',
            "TODO_C：把响应头 Content-Type 的值换成 application/json（保留引号）",
            '终端显示解析出 3 条活动、响应头为 application/json，并且接口返回 200 OK 与活动 JSON'
        ],
        hints: {
            1: "这一关分三步：① 读文件：fs.readFileSync('./data/activities.json', 'utf8')，第二个参数不写 utf8 会拿到二进制；② 解析：JSON.parse(raw) 把字符串变成数组；③ 接口返回 JSON 前，响应头里要有 Content-Type: application/json。",
            2: "TODO_A 处写：\nconst raw = fs.readFileSync('./data/activities.json', 'utf8');\n\nTODO_B 处：把整个 'TODO_B'（包括两边的引号）替换成 JSON.parse(raw)；替换后是 const list = JSON.parse(raw);\n\nTODO_C 处：把 'TODO_C' 换成 'application/json'（保留引号）。",
            3: "完整写法：\n\nconst raw = fs.readFileSync('./data/activities.json', 'utf8');\nconst list = JSON.parse(raw);\n\nconst headers = {\n    'Content-Type': 'application/json'\n};"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const termEl = doc.querySelector('.term');
            const term = termEl ? String(termEl.textContent || '') : '';

            const okRead = term.indexOf('readFileSync ./data/activities.json，编码 utf8') !== -1 && term.indexOf('JSON.parse 解析出 3 条活动') !== -1;
            checks.push({
                name: '用 fs.readFileSync 读取 data/activities.json 并解析出 3 条活动',
                ok: okRead,
                detail: okRead ? '文件读取与 JSON 解析都成功，共 3 条活动' : '终端没有同时出现「readFileSync ./data/activities.json，编码 utf8」和「JSON.parse 解析出 3 条活动」：TODO_A 写 const raw = fs.readFileSync(\'./data/activities.json\', \'utf8\');，再把整个 \'TODO_B\'（连同引号）替换成 JSON.parse(raw)'
            });

            const okHeader = term.indexOf('Content-Type: application/json') !== -1;
            checks.push({
                name: '响应头 Content-Type 为 application/json',
                ok: okHeader,
                detail: okHeader ? '响应头设置正确' : '终端里的 Content-Type 不对：在 headers 对象里把 \'TODO_C\' 替换成 \'application/json\'（保留引号）'
            });

            const okStatus = term.indexOf('HTTP/1.1 200 OK') !== -1;
            checks.push({
                name: '接口返回 200 OK',
                ok: okStatus,
                detail: okStatus ? '解析成功，接口返回 200' : '接口没有返回 200 OK：先确认 JSON.parse(raw) 能解析出 3 条活动数组，然后再设置响应头'
            });

            let list = null;
            const termLines = term.split('\n');
            for (let i = termLines.length - 1; i >= 0; i--) {
                const line = termLines[i].trim();
                if (line.charAt(0) === '[' && line.charAt(line.length - 1) === ']') {
                    try { list = JSON.parse(line); } catch (e) { list = null; }
                    break;
                }
            }
            const okJson = Array.isArray(list) && list.length === 3 &&
                list.some(function (item) { return item && item.name === '迎新志愿活动'; }) &&
                list.some(function (item) { return item && item.name === '环保公益跑'; });
            checks.push({
                name: '响应体 JSON 包含 3 条活动（迎新志愿活动等）',
                ok: okJson,
                detail: okJson ? '响应体是解析后的活动数组，活动名正确' : '响应体不是 3 条活动的 JSON（现在读到 ' + (Array.isArray(list) ? list.length + ' 条' : '非数组') + '）：检查 TODO_B 是否真的用 JSON.parse(raw) 解析出数组，而不是把 raw 原样返回'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p5-2：用 Vue CLI 创建活动报名页面 ==================== */
const P5_2_LEVELS = [
    {
        no: 1,
        title: '补全 Vue CLI 工程脚本并启动',
        kind: 'basic',
        file: 'p5-2-1.html',
        prop: 'package.json scripts 与 npm 命令',
        holeTip: 'TODO_A：把 scripts.serve 引号里的占位替换成 vue-cli-service serve；TODO_B：把 scripts.build 引号里的占位替换成 vue-cli-service build',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 补全 Vue CLI 工程脚本</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 580px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .term { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; font-family: Consolas, Monaco, monospace; font-size: 12px; color: #2F6F65; white-space: pre-wrap; word-break: break-all; line-height: 1.65; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin: 8px 8px 0 0; }
    .btn.ghost { background: #EAF5F3; color: #2F6F65; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 补全 Vue CLI 工程脚本</h1>
    <p class="task">任务说明：「拾光校园」活动报名工程是用 Vue CLI 创建的，但 package.json 的 scripts 里还缺 serve 和 build 两条命令。请把引号里的占位补成正确的命令，然后点击按钮模拟运行 npm run serve 和 npm run build。</p>

    <div class="panel">
        <h3>模拟终端</h3>
        <pre class="term" id="term">{{ termText }}</pre>
        <button class="btn" id="run-serve" @click="runServe">运行 npm run serve</button>
        <button class="btn ghost" id="run-build" @click="runBuild">运行 npm run build</button>
    </div>

    <p class="tip">通关要点：Vue CLI 工程靠 package.json 的 scripts 提供命令。npm run serve 启动本地开发服务（默认 http://localhost:8080），npm run build 把项目打包到 dist 目录。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        // ===== 模拟 package.json =====
        const packageJson = {
            name: 'shiguang-signup',
            version: '0.1.0',
            scripts: {
                // 把下面两个引号里的占位分别替换成 vue-cli-service serve 和 vue-cli-service build（保留引号）
                "serve": "TODO_A",
                "build": "TODO_B"
            }
        };

        const termText = ref('$ # 等待运行：先补全 package.json 的 scripts，再点下面的按钮');
        const serveRan = ref(false);
        const buildRan = ref(false);

        const scriptOf = function (name) {
            const value = packageJson.scripts && packageJson.scripts[name];
            return value === undefined || value === null ? '' : String(value).trim();
        };
        const isPlaceholder = function (value) {
            return !value || value.indexOf('TODO') !== -1;
        };

        const runServe = function () {
            const lines = ['$ npm run serve'];
            const value = scriptOf('serve');
            if (isPlaceholder(value)) {
                lines.push('npm ERR! Missing script: "serve"');
                lines.push('npm ERR! 请在 scripts 里补上 "serve": "vue-cli-service serve"');
            } else if (value !== 'vue-cli-service serve') {
                lines.push('npm ERR! scripts.serve 写错了：当前是 "' + value + '"，应为 "vue-cli-service serve"');
            } else {
                lines.push(' INFO  Starting development server...');
                lines.push(' DONE  Compiled successfully in 2141ms');
                lines.push('');
                lines.push('  App running at:');
                lines.push('  - Local:   http://localhost:8080/');
                lines.push('  - Network: http://192.168.1.8:8080/');
            }
            termText.value = lines.join('\\n');
            serveRan.value = true;
        };

        const runBuild = function () {
            const lines = ['$ npm run build'];
            const value = scriptOf('build');
            if (isPlaceholder(value)) {
                lines.push('npm ERR! Missing script: "build"');
                lines.push('npm ERR! 请在 scripts 里补上 "build": "vue-cli-service build"');
            } else if (value !== 'vue-cli-service build') {
                lines.push('npm ERR! scripts.build 写错了：当前是 "' + value + '"，应为 "vue-cli-service build"');
            } else {
                lines.push(' DONE  Build complete. The dist directory is ready to be deployed.');
                lines.push('  dist/index.html');
                lines.push('  dist/js/app.6f3a1c.js');
                lines.push('  dist/css/app.2b9d4e.css');
            }
            termText.value = lines.join('\\n');
            buildRan.value = true;
        };

        return { termText, runServe, runBuild, serveRan, buildRan };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 package.json 里补全 serve、build 两条脚本命令，让模拟的 npm run serve 能启动 8080 端口，npm run build 能产出 dist',
        points: [
            'TODO_A：把 scripts 里 "serve" 的值换成 vue-cli-service serve（保留引号）',
            'TODO_B：把 scripts 里 "build" 的值换成 vue-cli-service build（保留引号）',
            '点「运行 npm run serve」后终端出现 Local: http://localhost:8080',
            '点「运行 npm run build」后终端出现 Build complete 与 dist 目录文件'
        ],
        hints: {
            1: "package.json 的 scripts 就像项目的命令菜单：npm run 后面跟的名字，会去执行 scripts 里对应的命令。Vue CLI 工程的启动命令是 vue-cli-service serve，构建命令是 vue-cli-service build。把两个占位分别换掉即可。",
            2: "scripts 里写成：\n\"serve\": \"vue-cli-service serve\",\n\"build\": \"vue-cli-service build\"\n\n注意是把引号里的 TODO_A / TODO_B 替换掉，两边的引号和每行末尾的逗号要保留。",
            3: "完整写法：\n\n\"scripts\": {\n    \"serve\": \"vue-cli-service serve\",\n    \"build\": \"vue-cli-service build\"\n}\n\n补完后点「运行 npm run serve」，终端应出现 http://localhost:8080；点「运行 npm run build」，终端应出现 Build complete 和 dist 目录。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const term = function () {
                const el = doc.querySelector('.term');
                return el ? String(el.textContent || '') : '';
            };
            const btnServe = doc.querySelector('#run-serve');
            const btnBuild = doc.querySelector('#run-build');

            if (btnServe) btnServe.click();
            await tick();
            const t1 = term();
            const okServe = t1.indexOf('http://localhost:8080') !== -1 && t1.indexOf('App running at') !== -1;
            let serveDetail = '点「运行 npm run serve」后终端没有出现 Local: http://localhost:8080';
            if (t1.indexOf('Missing script: "serve"') !== -1) serveDetail = '终端提示 Missing script: "serve"：把 scripts 里 "serve" 引号里的占位替换成 vue-cli-service serve（保留引号）';
            else if (t1.indexOf('scripts.serve 写错了') !== -1) serveDetail = 'scripts.serve 的值不对：应严格写成 vue-cli-service serve（注意中间是一个空格，不要写成 vue serve）';
            checks.push({
                name: '运行 npm run serve 后终端显示 Local: http://localhost:8080',
                ok: okServe,
                detail: okServe ? 'npm run serve 启动成功，本地地址是 http://localhost:8080' : serveDetail
            });

            if (btnBuild) btnBuild.click();
            await tick();
            const t2 = term();
            const okBuild = t2.indexOf('Build complete') !== -1 && t2.indexOf('dist/index.html') !== -1 && t2.indexOf('dist/js/') !== -1;
            let buildDetail = '点「运行 npm run build」后终端没有出现 Build complete 和 dist 目录';
            if (t2.indexOf('Missing script: "build"') !== -1) buildDetail = '终端提示 Missing script: "build"：把 scripts 里 "build" 引号里的占位替换成 vue-cli-service build（保留引号）';
            else if (t2.indexOf('scripts.build 写错了') !== -1) buildDetail = 'scripts.build 的值不对：应严格写成 vue-cli-service build';
            checks.push({
                name: '运行 npm run build 后终端显示 Build complete 与 dist 文件',
                ok: okBuild,
                detail: okBuild ? 'npm run build 构建完成，终端列出了 dist 目录里的文件' : buildDetail
            });

            const okFlags = win.__test__ && win.__test__.serveRan && win.__test__.serveRan.value === true &&
                win.__test__.buildRan && win.__test__.buildRan.value === true;
            checks.push({
                name: '两个 npm 脚本都实际运行过',
                ok: !!okFlags,
                detail: okFlags ? 'serve 和 build 都已运行' : '按钮运行状态没有记录成功：检查 runServe / runBuild 是否正常执行（按钮是否被点击）'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '单文件组件与入口挂载',
        kind: 'basic',
        file: 'p5-2-2.html',
        prop: 'main.js 入口与 App.vue 模板',
        holeTip: "TODO_A：在 main.js 引入 App from './App.vue'；TODO_B：写 createApp(App).mount('#app')；TODO_C：在 App.vue 模板里把占位换成插值 {{ eventName }}",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 单文件组件与入口挂载</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .pending { font-size: 12.5px; color: #93A8A3; background: #F7FCFA; border: 1px dashed #DFEDE8; border-radius: 8px; padding: 12px; }
    .signup-card { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 10px; padding: 14px 16px; }
    .signup-card .event-name { font-size: 16px; color: #2F6F65; margin-bottom: 6px; }
    .signup-card .desc { font-size: 12.5px; color: #7C918C; }
    .signup-card .count { font-size: 12.5px; color: #3E8F83; margin: 8px 0; }
    .signup-card .sign-btn { padding: 8px 16px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .signup-card .signed { font-size: 12.5px; color: #2F8F6F; font-weight: 700; margin-top: 8px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 单文件组件与入口挂载</h1>
    <p class="task">任务说明：Vue CLI 工程的入口是 main.js，根组件是 App.vue。请补全 main.js 的引入与挂载语句，并在 App.vue 的 template 里用插值把活动名显示出来。右侧预览会按你写的代码渲染活动报名卡片。</p>

    <div class="panel">
        <h3>App.vue 渲染预览</h3>
        <div v-if="mounted" id="sfc-preview"></div>
        <p v-else class="pending">main.js 还没有把 App.vue 挂载到 #app，预览暂时出不来。</p>
    </div>

    <p class="tip">通关要点：单文件组件（.vue）由 template / script / style 三部分组成；main.js 用 import App from './App.vue' 引入根组件，再用 createApp(App).mount('#app') 挂到页面容器上；模板里用 {{ 数据名 }} 把 setup 返回的数据显示出来。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

// ===== 模拟 main.js 入口文件 =====
const mainJsCode = \`
import { createApp } from 'vue'
TODO_A
TODO_B
\`;

// ===== 模拟 App.vue 的 template 部分 =====
const appVueTpl = \`
<template>
    <div class="signup-card">
        <h2 class="event-name">TODO_C</h2>
        <p class="desc">拾光校园 · 活动报名</p>
        <p class="count">已报名 {{ signCount }} 人</p>
        <button class="sign-btn" @click="signUp">立即报名</button>
        <p class="signed" v-if="signed">已报名成功</p>
    </div>
</template>
\`;

// 模拟构建器执行 main.js：检查是否引入 App.vue 并挂载到 #app
const mainSim = (function () {
    const code = mainJsCode;
    const hasImport = code.indexOf("import App from './App.vue'") !== -1 || code.indexOf('import App from "./App.vue"') !== -1;
    const hasMount = code.indexOf("createApp(App).mount('#app')") !== -1 || code.indexOf('createApp(App).mount("#app")') !== -1;
    return { hasImport: hasImport, hasMount: hasMount };
})();

const templateCode = appVueTpl.split('<template>').join('').split('</template>').join('');

const app = createApp({
    setup: function () {
        const mounted = mainSim.hasImport && mainSim.hasMount;
        return { mounted };
    }
});
app.mount('#app');

if (mainSim.hasImport && mainSim.hasMount) {
    const previewApp = createApp({
        template: templateCode,
        setup: function () {
            const eventName = ref('拾光校园 · 迎新志愿活动');
            const signCount = ref(128);
            const signed = ref(false);
            const signUp = function () {
                if (signed.value) return;
                signed.value = true;
                signCount.value = signCount.value + 1;
            };
            return { eventName, signCount, signed, signUp };
        }
    });
    previewApp.mount('#sfc-preview');
}
<\/script>
</body>
</html>`,
        goal: '补全 main.js 的引入与挂载，并在 App.vue 的模板里用插值显示活动名，让预览渲染出活动报名卡片并能点击报名',
        points: [
            "TODO_A：把 main.js 里的 TODO_A 那一行替换成 import App from './App.vue'",
            "TODO_B：把 main.js 里的 TODO_B 那一行替换成 createApp(App).mount('#app')",
            'TODO_C：把 App.vue 模板 h2 里的占位替换成 {{ eventName }}',
            '预览卡片显示活动名「拾光校园 · 迎新志愿活动」，点「立即报名」后出现「已报名成功」'
        ],
        hints: {
            1: "main.js 是入口：先 import 根组件 App.vue，再 createApp(App) 创建应用并 mount('#app') 挂到页面容器上。App.vue 的模板里，h2 现在写的是占位文字，要换成双大括号插值，把 setup 里提供的 eventName 显示出来。",
            2: "main.js 两行：\nimport App from './App.vue'\ncreateApp(App).mount('#app')\n\nApp.vue 模板里 h2 写成：\n<h2 class=\"event-name\">{{ eventName }}</h2>",
            3: "完整写法：\n\n// main.js\nimport { createApp } from 'vue'\nimport App from './App.vue'\ncreateApp(App).mount('#app')\n\n// App.vue template\n<h2 class=\"event-name\">{{ eventName }}</h2>\n\n注意：TODO_C 只替换占位文字本身，保留外面的 <h2> 标签与双大括号。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const card = doc.querySelector('.signup-card');
            checks.push({
                name: 'main.js 引入 App.vue 并挂载，页面渲染出活动报名卡片',
                ok: !!card,
                detail: card ? '入口挂载成功，App.vue 的模板已经渲染出来' : "预览区没有出现报名卡片：TODO_A 在 main.js 里写 import App from './App.vue'；TODO_B 写 createApp(App).mount('#app')（注意引号和大小写）"
            });

            const nameEl = doc.querySelector('.signup-card .event-name');
            const nameText = nameEl ? String(nameEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const okName = nameText.indexOf('拾光校园 · 迎新志愿活动') !== -1;
            checks.push({
                name: '卡片显示活动名「拾光校园 · 迎新志愿活动」',
                ok: okName,
                detail: okName ? '模板插值生效，活动名正确' : (nameText.indexOf('TODO_C') !== -1 ? '活动名位置还显示着占位文字：在 App.vue 的 <h2 class="event-name"> 里把 TODO_C 替换成 {{ eventName }}' : '活动名没有显示出来（现在读到：' + (nameText || '空') + '）：检查 TODO_C 是否替换成了插值 {{ eventName }}，不要写死文字')
            });

            if (!card) return { checks: checks };

            const btn = doc.querySelector('.signup-card .sign-btn');
            if (btn) btn.click();
            await tick();
            const signedEl = doc.querySelector('.signup-card .signed');
            const signedText = signedEl ? String(signedEl.textContent || '') : '';
            const okSigned = signedText.indexOf('已报名成功') !== -1;
            checks.push({
                name: '点击「立即报名」后提示「已报名成功」',
                ok: okSigned,
                detail: okSigned ? '点击事件生效，页面提示已报名成功' : '点「立即报名」后没有出现「已报名成功」：检查模板里的 @click="signUp" 是否被改坏，按钮和提示都要在 App.vue 的模板里'
            });

            const countEl = doc.querySelector('.signup-card .count');
            const countText = countEl ? String(countEl.textContent || '') : '';
            const okCount = countText.indexOf('129') !== -1;
            checks.push({
                name: '报名成功后人数从 128 变成 129',
                ok: okCount,
                detail: okCount ? '报名人数随数据更新为 129' : '报名后人数没有变成 129（现在读到：' + (countText || '空') + '）：检查模板里是否保留了 {{ signCount }} 插值，没有被改动'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p5-3：用 Vite 迁移并构建活动报名工程 ==================== */
const P5_3_LEVELS = [
    {
        no: 1,
        title: 'Vite 配置与脚本',
        kind: 'basic',
        file: 'p5-3-1.html',
        prop: 'vite 脚本与 vite.config.js 插件',
        holeTip: 'TODO_A：scripts.dev 的值改为 vite；TODO_B：scripts.build 的值改为 vite build；TODO_C：把 plugins 的占位（连同引号）替换成 [vue()]',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · Vite 配置与脚本</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 580px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .term { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; font-family: Consolas, Monaco, monospace; font-size: 12px; color: #2F6F65; white-space: pre-wrap; word-break: break-all; line-height: 1.65; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin: 8px 8px 0 0; }
    .btn.ghost { background: #EAF5F3; color: #2F6F65; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · Vite 配置与脚本</h1>
    <p class="task">任务说明：活动报名工程要从 Vue CLI 迁移到 Vite。请把 package.json 的 dev / build 脚本换成 Vite 的命令，并在 vite.config.js 里配上 Vue 插件。点按钮模拟运行 npm run dev 与 npm run build。</p>

    <div class="panel">
        <h3>模拟终端</h3>
        <pre class="term" id="term">{{ termText }}</pre>
        <button class="btn" id="run-dev" @click="runDev">运行 npm run dev</button>
        <button class="btn ghost" id="run-build" @click="runBuild">运行 npm run build</button>
    </div>

    <p class="tip">通关要点：Vite 工程的 dev 脚本是 vite（监听 5173 端口），build 脚本是 vite build（产物输出到 dist）；要让 Vite 认识 .vue 单文件组件，必须在 vite.config.js 的 plugins 里调用 vue() 插件。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

// 浏览器里模拟 Vite 的 vue 插件工厂函数
const vue = function () {
    return { name: 'vite:vue' };
};

createApp({
    setup: function () {
        // ===== 模拟 package.json =====
        const packageJson = {
            name: 'shiguang-signup-vite',
            version: '0.1.0',
            scripts: {
                // 把下面两个引号里的占位分别替换成 vite 和 vite build（保留引号）
                "dev": "TODO_A",
                "build": "TODO_B"
            }
        };

        // ===== 模拟 vite.config.js =====
        const viteConfig = {
            // ③ 把下面引号里的占位（连同两边的引号）替换成 [vue()]
            plugins: 'TODO_C'
        };

        const termText = ref('$ # 等待运行：先补全 dev / build 脚本和 vite 的 vue 插件，再点下面的按钮');
        const devRan = ref(false);
        const buildRan = ref(false);

        const scriptOf = function (name) {
            const value = packageJson.scripts && packageJson.scripts[name];
            return value === undefined || value === null ? '' : String(value).trim();
        };
        const isPlaceholder = function (value) {
            return !value || value.indexOf('TODO') !== -1;
        };
        const pluginOk = Array.isArray(viteConfig.plugins) && viteConfig.plugins.some(function (plugin) {
            return plugin && String(plugin.name || '').indexOf('vite:vue') === 0;
        });

        const runDev = function () {
            const lines = ['$ npm run dev'];
            const value = scriptOf('dev');
            if (isPlaceholder(value)) {
                lines.push('npm ERR! Missing script: "dev"');
                lines.push('npm ERR! 请在 scripts 里补上 "dev": "vite"');
            } else if (value !== 'vite') {
                lines.push('npm ERR! scripts.dev 写错了：当前是 "' + value + '"，Vite 工程应为 "vite"');
            }
            if (!pluginOk) {
                lines.push('[vite] 没有找到 Vue 插件：请在 vite.config.js 的 plugins 里写 plugins: [vue()]');
            }
            if (value === 'vite' && pluginOk) {
                lines.push('  VITE v5.4.0  ready in 312 ms');
                lines.push('');
                lines.push('  ➜  Local:   http://localhost:5173/');
                lines.push('  ➜  Network: use --host to expose');
            } else if (value === 'vite' || pluginOk) {
                lines.push('[vite] 启动失败：请先把 dev 脚本和 vue 插件都补全');
            }
            termText.value = lines.join('\\n');
            devRan.value = true;
        };

        const runBuild = function () {
            const lines = ['$ npm run build'];
            const value = scriptOf('build');
            if (isPlaceholder(value)) {
                lines.push('npm ERR! Missing script: "build"');
                lines.push('npm ERR! 请在 scripts 里补上 "build": "vite build"');
            } else if (value !== 'vite build') {
                lines.push('npm ERR! scripts.build 写错了：当前是 "' + value + '"，应为 "vite build"');
            }
            if (!pluginOk) {
                lines.push('[vite] 构建失败：缺少 Vue 插件，vite.config.js 里要写 plugins: [vue()]');
            }
            if (value === 'vite build' && pluginOk) {
                lines.push('vite v5.4.0 building for production...');
                lines.push('✓ 32 modules transformed.');
                lines.push('dist/index.html                  0.46 kB │ gzip:  0.30 kB');
                lines.push('dist/assets/index-9f3a2c1d.js   98.21 kB │ gzip: 38.51 kB');
                lines.push('dist/assets/index-3b7e9c2a.css   1.24 kB │ gzip:  0.65 kB');
                lines.push('✓ built in 1.02s');
            }
            termText.value = lines.join('\\n');
            buildRan.value = true;
        };

        return { termText, runDev, runBuild, devRan, buildRan };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '把 package.json 的 dev / build 脚本改成 Vite 命令，并在 vite.config.js 里配置 vue() 插件，让开发服务与构建产物都正常输出',
        points: [
            'TODO_A：scripts.dev 的值换成 vite（保留引号）',
            'TODO_B：scripts.build 的值换成 vite build（保留引号）',
            'TODO_C：vite.config.js 里把 plugins 的占位替换成 [vue()]',
            '点「运行 npm run dev」终端出现 VITE ready 与 http://localhost:5173；点「运行 npm run build」终端列出 dist/index.html 和 dist/assets/index-xxx.js'
        ],
        hints: {
            1: "Vite 的 package.json 脚本比 Vue CLI 简短：dev 直接运行 vite，build 运行 vite build。另外 Vite 默认只认 .js/.ts，要编译 .vue 文件得在 vite.config.js 的 plugins 数组里调用 vue() 插件。",
            2: "scripts 写成：\n\"dev\": \"vite\",\n\"build\": \"vite build\"\n\nvite.config.js 写成：\nexport default defineConfig({\n    plugins: [vue()]\n})",
            3: "完整写法：\n\n// package.json\n\"scripts\": {\n    \"dev\": \"vite\",\n    \"build\": \"vite build\"\n}\n\n// vite.config.js\nconst viteConfig = {\n    plugins: [vue()]\n};\n\n注意 ③ 处要把包括引号在内的 'TODO_C' 整个替换成 [vue()]。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const term = function () {
                const el = doc.querySelector('.term');
                return el ? String(el.textContent || '') : '';
            };
            const btnDev = doc.querySelector('#run-dev');
            const btnBuild = doc.querySelector('#run-build');

            if (btnDev) btnDev.click();
            await tick();
            const t1 = term();
            const okDev = t1.indexOf('VITE') !== -1 && t1.indexOf('ready') !== -1 && t1.indexOf('http://localhost:5173') !== -1;
            let devDetail = '点「运行 npm run dev」后终端没有出现 VITE ready 与 http://localhost:5173';
            if (t1.indexOf('Missing script: "dev"') !== -1) devDetail = '终端提示 Missing script: "dev"：把 scripts 里 "dev" 引号里的占位替换成 vite（保留引号）';
            else if (t1.indexOf('scripts.dev 写错了') !== -1) devDetail = 'scripts.dev 的值不对：Vite 工程应严格写成 vite，不要写 vue-cli-service serve';
            else if (t1.indexOf('没有找到 Vue 插件') !== -1) devDetail = '终端提示没有找到 Vue 插件：在 vite.config.js 里把 plugins 的占位替换成 [vue()]，这样 Vite 才能编译 .vue 文件';
            checks.push({
                name: '运行 npm run dev 后终端显示 VITE ready 与 http://localhost:5173',
                ok: okDev,
                detail: okDev ? 'Vite 开发服务启动成功，本地地址 http://localhost:5173' : devDetail
            });

            if (btnBuild) btnBuild.click();
            await tick();
            const t2 = term();
            const okBuild = t2.indexOf('dist/index.html') !== -1 && t2.indexOf('dist/assets/index-') !== -1 && t2.indexOf('.js') !== -1 && t2.indexOf('built in') !== -1;
            let buildDetail = '点「运行 npm run build」后终端没有列出 dist/index.html 与 dist/assets/index-xxx.js';
            if (t2.indexOf('Missing script: "build"') !== -1) buildDetail = '终端提示 Missing script: "build"：把 scripts 里 "build" 引号里的占位替换成 vite build（保留引号）';
            else if (t2.indexOf('scripts.build 写错了') !== -1) buildDetail = 'scripts.build 的值不对：应严格写成 vite build';
            else if (t2.indexOf('缺少 Vue 插件') !== -1) buildDetail = "构建被拦下了：vite.config.js 的 plugins 要写成 [vue()]（把 'TODO_C' 连同引号整个替换掉）";
            checks.push({
                name: '运行 npm run build 后终端输出 dist/index.html 与 dist/assets/index-xxx.js',
                ok: okBuild,
                detail: okBuild ? 'Vite 构建成功，产物输出到 dist 目录' : buildDetail
            });

            const okFlags = win.__test__ && win.__test__.devRan && win.__test__.devRan.value === true &&
                win.__test__.buildRan && win.__test__.buildRan.value === true;
            checks.push({
                name: 'dev 与 build 两个命令都实际运行过',
                ok: !!okFlags,
                detail: okFlags ? 'dev 和 build 都已运行' : '运行状态没有记录成功：检查 runDev / runBuild 是否正常执行（按钮是否被点击）'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '用环境变量显示站点标题',
        kind: 'basic',
        file: 'p5-3-2.html',
        prop: '.env 与 import.meta.env',
        holeTip: "TODO_A：在 .env 的占位行写 VITE_APP_TITLE=拾光校园；TODO_B：把引号里的占位替换成 import.meta.env.VITE_APP_TITLE（保留引号）",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 用环境变量显示站点标题</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 580px; margin: 0 auto; }
    h1.page-title { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .site-header { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 14px 16px; text-align: center; }
    .site-title { font-size: 18px; color: #3E8F83; font-weight: 700; }
    .env-note { font-size: 12px; color: #93A8A3; margin-top: 8px; }
    .term { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; font-family: Consolas, Monaco, monospace; font-size: 12px; color: #2F6F65; white-space: pre-wrap; word-break: break-all; line-height: 1.65; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 8px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1 class="page-title">第 2 关 · 用环境变量显示站点标题</h1>
    <p class="task">任务说明：给 Vite 工程加一个 .env 文件，写进 VITE_APP_TITLE=拾光校园，然后在代码里用 import.meta.env.VITE_APP_TITLE 读取这个标题。页面顶部标题会自动显示你读到的值。</p>

    <div class="panel">
        <h3>页面顶部标题预览</h3>
        <header class="site-header">
            <div class="site-title" id="site-title">{{ pageTitle }}</div>
        </header>
        <p class="env-note" id="env-note">{{ envNote }}</p>
    </div>

    <div class="panel">
        <h3>模拟构建终端</h3>
        <pre class="term" id="term">{{ termText }}</pre>
        <button class="btn" id="run-build" @click="runBuild">运行 npm run build</button>
    </div>

    <p class="tip">通关要点：Vite 只把 .env 里以 VITE_ 开头的变量暴露给浏览器端代码，读取方式是 import.meta.env.VITE_APP_TITLE；浏览器端没有 process.env，不能像 Node 那样读环境变量。</p>
</div>

<script src="../vue.global.js"><\/script>
<script>
const { createApp, ref } = Vue;

createApp({
    setup: function () {
        // ===== 模拟 .env 文件 =====
        const envText = \`
VITE_API_BASE=http://localhost:3000
# 把下面这一行占位替换成：VITE_APP_TITLE=拾光校园
TODO_A
\`;

        const parseEnv = function (text) {
            const map = {};
            String(text || '').split('\\n').forEach(function (line) {
                const s = line.trim();
                if (!s || s.charAt(0) === '#') return;
                const i = s.indexOf('=');
                if (i > 0) map[s.slice(0, i).trim()] = s.slice(i + 1).trim();
            });
            return map;
        };
        const envMap = parseEnv(envText);

        // ② 把下面引号里的占位替换成 import.meta.env.VITE_APP_TITLE（保留引号）
        const titleExpr = 'TODO_B';

        const evalTitle = function () {
            const expr = String(titleExpr || '').trim();
            const usedProcess = expr.indexOf('process.env') !== -1;
            const usedImportMeta = expr.indexOf('import.meta.env') !== -1;
            if (!expr || expr.indexOf('TODO') !== -1) {
                return { ok: false, text: '（标题待配置）', note: '还没有读取环境变量：把表达式占位替换成 import.meta.env.VITE_APP_TITLE', usedProcess: usedProcess, usedImportMeta: usedImportMeta };
            }
            if (usedProcess) {
                return { ok: false, text: '（标题待配置）', note: 'Vite 浏览器端读不到 process.env，要用 import.meta.env.VITE_APP_TITLE', usedProcess: true, usedImportMeta: false };
            }
            if (expr.indexOf('import.meta.env') === -1) {
                return { ok: false, text: '（标题待配置）', note: '读取方式不对：要在表达式里用 import.meta.env.VITE_APP_TITLE', usedProcess: false, usedImportMeta: false };
            }
            try {
                const replaced = expr.split('import.meta.env').join('__env');
                const fn = new Function('__env', 'return (' + replaced + ');');
                const value = fn(envMap);
                if (value === undefined || value === null || value === '') {
                    return { ok: false, text: '（标题待配置）', note: '环境变量里还没有 VITE_APP_TITLE：检查 .env 里是否写了 VITE_APP_TITLE=拾光校园', usedProcess: false, usedImportMeta: true };
                }
                return { ok: true, text: String(value), note: '已从 import.meta.env 读取到标题：' + String(value), usedProcess: false, usedImportMeta: true };
            } catch (e) {
                return { ok: false, text: '（标题待配置）', note: '读取环境变量的表达式有误：' + String(e && e.message ? e.message : e), usedProcess: false, usedImportMeta: usedImportMeta };
            }
        };

        const titleResult = evalTitle();
        const pageTitle = ref(titleResult.text);
        const envNote = ref(titleResult.note);
        const titleOk = ref(titleResult.ok);
        const usedProcess = ref(titleResult.usedProcess);
        const usedImportMeta = ref(titleResult.usedImportMeta);
        const envNameOk = ref(envMap.VITE_APP_TITLE === '拾光校园');
        const termText = ref('$ # 点击下面的按钮模拟执行 npm run build');

        const runBuild = function () {
            const lines = ['$ npm run build', 'vite v5.4.0 building for production...', '✓ 32 modules transformed.'];
            lines.push('dist/index.html                  0.46 kB │ gzip:  0.30 kB');
            lines.push('dist/assets/index-9f3a2c1d.js   98.21 kB │ gzip: 38.51 kB');
            lines.push('✓ built in 1.02s');
            if (envMap.VITE_APP_TITLE) {
                lines.push('[env] 注入 VITE_APP_TITLE = ' + envMap.VITE_APP_TITLE);
            } else {
                lines.push('[env] 没有找到 VITE_APP_TITLE，构建产物里的标题会是 undefined');
            }
            termText.value = lines.join('\\n');
        };

        return { pageTitle, envNote, termText, runBuild, titleOk, usedProcess, usedImportMeta, envNameOk };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 .env 里写 VITE_APP_TITLE=拾光校园，并用 import.meta.env.VITE_APP_TITLE 读取，让页面顶部标题显示「拾光校园」',
        points: [
            'TODO_A：在 .env 的占位行写 VITE_APP_TITLE=拾光校园',
            'TODO_B：把引号里的占位替换成 import.meta.env.VITE_APP_TITLE（保留引号，不要用 process.env）',
            '页面顶部标题显示「拾光校园」',
            '运行 npm run build 时终端会注入 VITE_APP_TITLE = 拾光校园'
        ],
        hints: {
            1: "Vite 从 .env 文件里读环境变量：只有以 VITE_ 开头的变量才会注入到浏览器端代码里。代码里用 import.meta.env.VITE_APP_TITLE 读取。注意浏览器端没有 process.env，别写成 process.env.VITE_APP_TITLE。",
            2: "TODO_A 处：把 TODO_A 这一整行替换成\nVITE_APP_TITLE=拾光校园\n\nTODO_B 处：把引号里的 TODO_B 替换成\nimport.meta.env.VITE_APP_TITLE\n替换后是 const titleExpr = 'import.meta.env.VITE_APP_TITLE';",
            3: "完整写法：\n\n// .env\nVITE_API_BASE=http://localhost:3000\nVITE_APP_TITLE=拾光校园\n\n// 代码里读取\nconst titleExpr = 'import.meta.env.VITE_APP_TITLE';\n\n注意 ② 处保留两边的单引号，只替换引号里面的文字。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const titleEl = doc.querySelector('#site-title');
            const titleText = titleEl ? String(titleEl.textContent || '').trim() : '';
            const okTitle = titleText === '拾光校园';
            let titleDetail = '页面顶部标题没有显示「拾光校园」（现在读到：' + (titleText || '空') + '）';
            if (titleText.indexOf('TODO_B') !== -1) titleDetail = "顶部标题还是占位：把 titleExpr 引号里的占位替换成 import.meta.env.VITE_APP_TITLE（保留引号）";
            else if (titleText.indexOf('__env') !== -1 || titleText.indexOf('import.meta') !== -1) titleDetail = "标题显示成了表达式字符串：把整个 'TODO_B'（连同两边的引号）替换成 import.meta.env.VITE_APP_TITLE，不要保留多余引号";
            else if (titleText.indexOf('待配置') !== -1) titleDetail = '顶部标题还是待配置状态：检查 .env 里是否写了 VITE_APP_TITLE=拾光校园，并且代码用 import.meta.env.VITE_APP_TITLE 读取';
            checks.push({
                name: '页面顶部标题显示「拾光校园」',
                ok: okTitle,
                detail: okTitle ? '环境变量读取成功，顶部标题显示拾光校园' : titleDetail
            });

            const envOk = t.envNameOk && t.envNameOk.value === true;
            checks.push({
                name: '.env 里写了 VITE_APP_TITLE=拾光校园',
                ok: envOk,
                detail: envOk ? '环境变量配置正确' : '没有解析到 VITE_APP_TITLE=拾光校园：在 .env 的占位行写 VITE_APP_TITLE=拾光校园（等号两边不要加空格和引号）'
            });

            const processUsed = t.usedProcess && t.usedProcess.value === true;
            const importUsed = t.usedImportMeta && t.usedImportMeta.value === true;
            const okMeta = !processUsed && importUsed;
            let metaDetail = '读取方式不对：代码里要用 import.meta.env.VITE_APP_TITLE 读取环境变量';
            if (processUsed) metaDetail = '用了 process.env 读取环境变量：Vite 浏览器端没有 process.env，要改成 import.meta.env.VITE_APP_TITLE';
            else if (!importUsed) metaDetail = '表达式里没有出现 import.meta.env：把引号里的占位替换成 import.meta.env.VITE_APP_TITLE（保留引号）';
            checks.push({
                name: '用 import.meta.env 读取，没有使用 process.env',
                ok: okMeta,
                detail: okMeta ? '读取方式符合 Vite 规范' : metaDetail
            });

            const btn = doc.querySelector('#run-build');
            if (btn) btn.click();
            await tick();
            const termEl = doc.querySelector('.term');
            const term = termEl ? String(termEl.textContent || '') : '';
            const okBuild = term.indexOf('注入 VITE_APP_TITLE = 拾光校园') !== -1;
            checks.push({
                name: '构建时注入 VITE_APP_TITLE = 拾光校园',
                ok: okBuild,
                detail: okBuild ? '构建终端显示注入的标题环境变量' : '点「运行 npm run build」后终端没有显示「注入 VITE_APP_TITLE = 拾光校园」：先确认 .env 里写了 VITE_APP_TITLE=拾光校园'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p6-1：用路由跳转实现首页到菜单 ==================== */
const P6_1_LEVELS = [
    {
        no: 1,
        title: '创建路由并挂载',
        kind: 'basic',
        file: 'p6-1-1.html',
        prop: 'createRouter 与 app.use(router)',
        holeTip: "TODO_A：在 routes 里补 { path: '/', component: Home } 和 { path: '/menu', component: Menu }；TODO_B：在 mount 之前补 app.use(router);",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 创建路由并挂载</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 90px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 6px; }
    .page p { font-size: 12.5px; color: #5C716C; }
    .dishes { margin: 8px 0 0 18px; font-size: 12.5px; color: #5C716C; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 创建路由并挂载</h1>
    <p class="task">任务说明：智慧食堂点餐系统有首页 Home 和菜单页 Menu 两个视图。请先在 routes 里配置 / 和 /menu 两条路由，再把路由器通过 app.use(router) 装到应用上，让页面按当前路径渲染对应内容。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：createRouter 创建路由器，routes 数组里的每一项说明「哪个 path 显示哪个 component」；app.use(router) 安装路由器后，&lt;router-view&gt; 才会按当前地址渲染组件，router.currentRoute.value.path 是当前路径。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = { template: '<div class="page home"><h2>智慧食堂</h2><p>欢迎来到智慧食堂，扫码点餐更快捷</p></div>' };
const Menu = { template: '<div class="page menu"><h2>今日菜单</h2><ul class="dishes"><li>宫保鸡丁盖饭</li><li>扬州炒饭</li><li>柠檬茶</li><li>炸鸡块</li></ul></div>' };

const routes = [
    // TODO_A 在这里配置两条路由：{ path: '/', component: Home } 和 { path: '/menu', component: Menu }
    // TODO_A_END
];

const router = createRouter({
    history: createMemoryHistory(),
    routes: routes
});

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path;
        });
        return { router, currentPath };
    }
});

// TODO_B 在这里把路由器装到应用上：app.use(router);
// TODO_B_END

app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 routes 里配置首页与菜单两条路由，并用 app.use(router) 安装路由器，让 RouterView 能按路径显示对应页面',
        points: [
            "TODO_A：在 routes 里写 { path: '/', component: Home } 和 { path: '/menu', component: Menu }",
            'TODO_B：在 app.mount 之前写 app.use(router); 安装路由器',
            "初始路径为 /，页面通过 RouterView 显示首页内容「欢迎来到智慧食堂」",
            "router.push('/menu') 后页面切换为菜单页「今日菜单」"
        ],
        hints: {
            1: "这一关要连起三样东西：路由表（routes）、路由器（router）、应用（app）。routes 里每一项写 path 和 component 的对应关系；createRouter 已经写好了；最后要让 app 用上 router，RouterView 才知道该显示谁。",
            2: "routes 数组里补：\n{ path: '/', component: Home },\n{ path: '/menu', component: Menu }\n\n在 mount 前补：\napp.use(router);",
            3: "完整写法：\n\nconst routes = [\n    { path: '/', component: Home },\n    { path: '/menu', component: Menu }\n];\n\nconst app = createApp({ ... });\napp.use(router);\napp.mount('#app');\n\n注意：每个路由对象后面用逗号分隔，路径字符串要带引号。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 和 createApp 的 setup 是否被改坏' });
                return { checks: checks };
            }
            await tick();
            await tick();

            const paths = router.getRoutes().map(function (r) { return r.path; });
            const okRoutes = paths.indexOf('/') !== -1 && paths.indexOf('/menu') !== -1;
            checks.push({
                name: '路由表配置了 / 和 /menu',
                ok: okRoutes,
                detail: okRoutes ? '两条路由都已配置' : '路由表现在只有 [' + paths.join(', ') + ']：TODO_A 要写 { path: \'/\', component: Home } 和 { path: \'/menu\', component: Menu }'
            });

            const stageEl = doc.querySelector('.stage');
            const stageText = stageEl ? String(stageEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const okHome = !!doc.querySelector('.stage .home') && stageText.indexOf('欢迎来到智慧食堂') !== -1;
            checks.push({
                name: '初始显示首页内容',
                ok: okHome,
                detail: okHome ? 'RouterView 已把首页渲染出来' : (okRoutes ? '路由表有了，但页面没有显示首页：TODO_B 要写 app.use(router); 把路由器装到应用上，RouterView 才会生效' : '首页没有显示：先补 TODO_A 的路由配置，再检查 TODO_B 的 app.use(router);')
            });

            const path0 = router.currentRoute.value.path;
            checks.push({
                name: '初始路由路径是 /',
                ok: path0 === '/',
                detail: path0 === '/' ? '当前路由路径为 /' : '初始路径不是 /（现在读到：' + path0 + '）：检查 / 路由的 path 是否正确写成字符串 \'/\''
            });

            try { await router.push('/menu'); } catch (e) { }
            await tick();
            await tick();
            const menuEl = doc.querySelector('.stage .menu');
            const menuText = menuEl ? String(menuEl.textContent || '') : '';
            const okMenu = !!menuEl && menuText.indexOf('今日菜单') !== -1 && !doc.querySelector('.stage .home');
            checks.push({
                name: '跳转到 /menu 后显示菜单页',
                ok: okMenu,
                detail: okMenu ? '路由切换生效，菜单页显示「今日菜单」' : 'router.push(\'/menu\') 后页面没有切到菜单页：检查 /menu 路由的 component 是否写成 Menu，以及 app.use(router) 是否执行'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '用 RouterLink 和 RouterView 切换页面',
        kind: 'basic',
        file: 'p6-1-2.html',
        prop: 'router-link 与 router-view',
        holeTip: 'TODO_A：在首页模板里把占位换成 <router-link to="/menu">去点餐</router-link>；TODO_B：在页面舞台里把占位换成 <router-view></router-view>',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 用 RouterLink 和 RouterView 切换页面</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .nav { display: flex; gap: 10px; margin-bottom: 10px; font-size: 13px; }
    .nav a { color: #3E8F83; text-decoration: none; padding: 4px 10px; border-radius: 6px; background: #EAF5F3; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 100px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 6px; }
    .page p { font-size: 12.5px; color: #5C716C; }
    .page a { display: inline-block; margin-top: 10px; padding: 7px 14px; background: #3E8F83; color: #fff; border-radius: 8px; font-size: 12.5px; font-weight: 700; text-decoration: none; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 用 RouterLink 和 RouterView 切换页面</h1>
    <p class="task">任务说明：路由和路由器已经配好了。请给首页加一个跳转链接「去点餐」，并在页面舞台里放上路由出口，点击「去点餐」后菜单页要出现、首页要消失。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <nav class="nav">
            <router-link to="/">首页</router-link>
            <router-link to="/menu">菜单</router-link>
        </nav>
        <div class="stage">TODO_B</div>
    </div>

    <p class="tip">通关要点：&lt;router-link to="/menu"&gt; 会渲染成可点击的链接并让路由器切换地址；&lt;router-view&gt; 是路由出口，当前地址匹配到哪个组件，它就把哪个组件渲染在这里。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>欢迎来到智慧食堂，扫码点餐更快捷</p>TODO_A</div>'
};
const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><p>宫保鸡丁盖饭、扬州炒饭、柠檬茶、炸鸡块</p></div>'
};

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/menu', component: Menu }
    ]
});

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path;
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '在首页用 router-link 做跳转入口、在舞台里放 router-view 路由出口，实现首页与菜单页的真实切换',
        points: [
            'TODO_A：在首页模板里把 TODO_A 替换成 <router-link to="/menu">去点餐</router-link>',
            'TODO_B：在页面舞台里把 TODO_B 替换成 <router-view></router-view>',
            '初始显示首页内容与「去点餐」链接',
            '点击「去点餐」后路径变 /menu，菜单页显示「今日菜单」，首页隐藏'
        ],
        hints: {
            1: "首页模板里的 TODO_A 是文字占位，要换成 router-link 标签：to 属性写目标路径 /menu，标签中间写链接文字「去点餐」。页面舞台里的 TODO_B 换成 router-view 标签，它就是路由出口。",
            2: "首页模板里写：\n<router-link to=\"/menu\">去点餐</router-link>\n\n舞台里写：\n<router-view></router-view>",
            3: "完整写法：\n\n<!-- 首页组件模板 -->\n<div class=\"page home\">\n    <h2>智慧食堂</h2>\n    <p>欢迎来到智慧食堂，扫码点餐更快捷</p>\n    <router-link to=\"/menu\">去点餐</router-link>\n</div>\n\n<!-- 页面舞台 -->\n<div class=\"stage\">\n    <router-view></router-view>\n</div>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            await tick();
            await tick();

            const homeEl = doc.querySelector('.stage .home');
            const homeText = homeEl ? String(homeEl.textContent || '') : '';
            const okHome = !!homeEl && homeText.indexOf('欢迎来到智慧食堂') !== -1;
            checks.push({
                name: '路由出口渲染出首页',
                ok: okHome,
                detail: okHome ? 'RouterView 已经把首页渲染在舞台里' : '舞台里没有出现首页内容：TODO_B 要把舞台里的占位整个替换成 <router-view></router-view>（标签要闭合）'
            });

            let goLink = null;
            const clickables = doc.querySelectorAll('.home a, .home button');
            for (let i = 0; i < clickables.length; i++) {
                if (String(clickables[i].textContent || '').indexOf('去点餐') !== -1) goLink = clickables[i];
            }
            checks.push({
                name: '首页出现「去点餐」链接',
                ok: !!goLink,
                detail: goLink ? '首页已经渲染出可点击的「去点餐」入口' : '首页没有找到文字为「去点餐」的链接：TODO_A 要替换成 <router-link to="/menu">去点餐</router-link>'
            });

            if (goLink) goLink.click();
            await tick();
            await tick();
            const path1 = router.currentRoute.value.path;
            const menuEl = doc.querySelector('.stage .menu');
            const menuText = menuEl ? String(menuEl.textContent || '') : '';
            const okGo = path1 === '/menu' && !!menuEl && menuText.indexOf('今日菜单') !== -1 && !doc.querySelector('.stage .home');
            checks.push({
                name: '点击「去点餐」后进入菜单页，首页隐藏',
                ok: okGo,
                detail: okGo ? '点击 router-link 后路径变为 /menu，舞台切换成菜单页' : '点击「去点餐」后没有切到菜单页（当前路径：' + path1 + '）：检查 router-link 的 to 是否写成 "/menu"，以及 RouterView 是否放好了'
            });

            let homeLink = null;
            const navLinks = doc.querySelectorAll('.nav a');
            for (let i = 0; i < navLinks.length; i++) {
                if (String(navLinks[i].textContent || '').indexOf('首页') !== -1) homeLink = navLinks[i];
            }
            if (homeLink) homeLink.click();
            await tick();
            await tick();
            const okBack = router.currentRoute.value.path === '/' && !!doc.querySelector('.stage .home') && !doc.querySelector('.stage .menu');
            checks.push({
                name: '点击顶部「首页」链接能回到首页',
                ok: okBack,
                detail: okBack ? '再次切换回首页，RouterView 正常切换组件' : '点击顶部「首页」后没有回到首页（当前路径：' + router.currentRoute.value.path + '）：确认 RouterView 能按路由切换，别把首页写死在舞台上'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p6-2：用动态路由按桌号进入菜单 ==================== */
const P6_2_LEVELS = [
    {
        no: 1,
        title: '动态路由参数',
        kind: 'basic',
        file: 'p6-2-1.html',
        prop: '动态路由 /menu/:tableNo 与 useRoute',
        holeTip: "TODO_A：配置动态路由 { path: '/menu/:tableNo', component: Menu }；TODO_B：在 Menu 的 setup 里写 const route = VueRouter.useRoute(); return { route };",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 动态路由参数</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 100px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 6px; }
    .page p { font-size: 12.5px; color: #5C716C; margin: 4px 0; }
    .table-no { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 动态路由参数</h1>
    <p class="task">任务说明：食堂每张桌子都有一个二维码，扫不同桌号都进入同一个菜单页，只是地址不同（如 /menu/8、/menu/12）。请把菜单路由改成动态路由 /menu/:tableNo，并在菜单组件里用 useRoute 读取 route.params.tableNo 显示桌号。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：动态路由在 path 里用 :参数名 占位，例如 /menu/:tableNo；组件里用 const route = useRoute() 拿到当前路由，再用 route.params.tableNo 取到地址里的桌号。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>欢迎来到智慧食堂，请扫描桌上的二维码点餐</p></div>'
};

const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><p class="table-no">当前桌号：{{ route.params.tableNo }} 号桌</p><p>今日推荐：宫保鸡丁盖饭、扬州炒饭、柠檬茶、炸鸡块</p></div>',
    setup: function () {
        // TODO_B 在这里读取当前路由并交给模板：const route = VueRouter.useRoute(); return { route };
        // TODO_B_END
    }
};

const routes = [
    { path: '/', component: Home },
    // TODO_A 在这里配置动态路由：{ path: '/menu/:tableNo', component: Menu }
    // TODO_A_END
];

const router = createRouter({
    history: createMemoryHistory(),
    routes: routes
});

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path;
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '配置 /menu/:tableNo 动态路由，并在菜单组件里通过 useRoute 读取参数显示对应桌号',
        points: [
            "TODO_A：在 routes 里配置 { path: '/menu/:tableNo', component: Menu }",
            'TODO_B：在 Menu 的 setup 里写 const route = VueRouter.useRoute(); 并 return { route };',
            "访问 /menu/8 时页面显示「8 号桌」",
            "再访问 /menu/12 时同一组件显示「12 号桌」，不需要新建组件"
        ],
        hints: {
            1: "桌号是地址的一部分，所以路由 path 要写成 /menu/:tableNo，冒号后面的名字就是参数名。菜单组件里要通过 useRoute() 拿到当前路由对象，再用 route.params.tableNo 取参数。别忘了把 route 从 setup 里 return 出去，模板才能用。",
            2: "routes 里补：\n{ path: '/menu/:tableNo', component: Menu }\n\nMenu 的 setup 里写：\nconst route = VueRouter.useRoute();\nreturn { route };",
            3: "完整写法：\n\n// routes\n{ path: '/menu/:tableNo', component: Menu }\n\n// Menu setup\nsetup: function () {\n    const route = VueRouter.useRoute();\n    return { route };\n}\n\n// 模板\n<p class=\"table-no\">当前桌号：{{ route.params.tableNo }} 号桌</p>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            await tick();

            const paths = router.getRoutes().map(function (r) { return r.path; });
            const okRoute = paths.indexOf('/menu/:tableNo') !== -1;
            checks.push({
                name: '路由配置包含动态段 /menu/:tableNo',
                ok: okRoute,
                detail: okRoute ? '动态路由已配置，参数名是 tableNo' : '路由表里没有 /menu/:tableNo（现在有：' + paths.join(', ') + '）：TODO_A 要写 { path: \'/menu/:tableNo\', component: Menu }'
            });

            try { await router.push('/menu/8'); } catch (e) { }
            await tick();
            await tick();
            const el8 = doc.querySelector('.stage .menu .table-no');
            const text8 = el8 ? String(el8.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const ok8 = !!el8 && /8\s*号桌/.test(text8) && router.currentRoute.value.path === '/menu/8';
            let detail8 = '访问 /menu/8 后菜单页没有显示「8 号桌」（现在读到：' + (text8 || '空') + '）';
            if (!okRoute) detail8 = '先补 TODO_A 的动态路由，否则 /menu/8 匹配不到菜单组件';
            else if (doc.querySelector('.stage .menu') && text8.indexOf('8') === -1) detail8 = '菜单组件渲染了但没读到桌号：TODO_B 要写 const route = VueRouter.useRoute(); 并 return { route };，模板里用 route.params.tableNo 显示';
            checks.push({
                name: '访问 /menu/8 显示「8 号桌」',
                ok: ok8,
                detail: ok8 ? '动态参数 tableNo 读到 8，页面显示 8 号桌' : detail8
            });

            try { await router.push('/menu/12'); } catch (e) { }
            await tick();
            await tick();
            const el12 = doc.querySelector('.stage .menu .table-no');
            const text12 = el12 ? String(el12.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const ok12 = !!el12 && /12\s*号桌/.test(text12) && router.currentRoute.value.path === '/menu/12';
            checks.push({
                name: '访问 /menu/12 显示「12 号桌」',
                ok: ok12,
                detail: ok12 ? '同一个菜单组件按地址参数显示 12 号桌' : '访问 /menu/12 后没有显示「12 号桌」（现在读到：' + (text12 || '空') + '）：检查模板里是否真的用了 route.params.tableNo，而不是写死 8'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '编程式导航传参',
        kind: 'basic',
        file: 'p6-2-2.html',
        prop: 'router.push({ name, params })',
        holeTip: "TODO_A：在 goMenu 里写 router.push({ name: 'menu', params: { tableNo: tableNo } });",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 编程式导航传参</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 110px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 6px; }
    .page p { font-size: 12.5px; color: #5C716C; margin: 4px 0; }
    .scan-btn { margin: 8px 8px 0 0; padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .table-no { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 编程式导航传参</h1>
    <p class="task">任务说明：扫码页不在这一关，首页直接给两个桌号按钮。点击按钮时不写 router-link，而是用 router.push 做编程式导航，并且用命名路由 name: 'menu' 配合 params 把桌号传过去。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：编程式导航用 router.push(...)；要传动态参数可以写对象：{ name: '路由名', params: { 参数名: 值 } }。对应路由配置里必须有 name 和动态段，例如 { path: '/menu/:tableNo', name: 'menu', component: Menu }。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>请选择你的桌号，点击后由路由器带你去菜单页</p><button class="scan-btn" @click="goMenu(8)">8 号桌扫码点餐</button><button class="scan-btn" @click="goMenu(15)">15 号桌扫码点餐</button></div>',
    setup: function () {
        const router = VueRouter.useRouter();
        const goMenu = function (tableNo) {
            // TODO_A 在这里用编程式导航带桌号跳到菜单页：router.push({ name: 'menu', params: { tableNo: tableNo } });
            // TODO_A_END
        };
        return { goMenu };
    }
};

const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><p class="table-no">当前桌号：{{ route.params.tableNo }} 号桌</p><p>今日推荐：宫保鸡丁盖饭、扬州炒饭、柠檬茶、炸鸡块</p></div>',
    setup: function () {
        const route = VueRouter.useRoute();
        return { route };
    }
};

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/menu/:tableNo', name: 'menu', component: Menu }
    ]
});

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path;
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '在首页按钮的点击处理里用 router.push 命名路由加 params 把桌号传给菜单页，不同按钮进入不同桌号的菜单',
        points: [
            "TODO_A：在 goMenu 里写 router.push({ name: 'menu', params: { tableNo: tableNo } });",
            '点击「8 号桌扫码点餐」后路径变为 /menu/8，页面显示「8 号桌」',
            '返回首页后点「15 号桌扫码点餐」，路径变为 /menu/15，页面显示「15 号桌」',
            '用命名路由 name + params 传参，而不是在函数里写死某一个桌号'
        ],
        hints: {
            1: "按钮的 @click 已经绑定了 goMenu(8) 和 goMenu(15)，参数 tableNo 会传进 goMenu。你只需要在里面调用 router.push，传一个对象：name 写路由名 'menu'，params 里写 tableNo: tableNo。",
            2: "goMenu 里写：\nrouter.push({ name: 'menu', params: { tableNo: tableNo } });",
            3: "完整写法：\n\nconst goMenu = function (tableNo) {\n    router.push({\n        name: 'menu',\n        params: { tableNo: tableNo }\n    });\n};\n\n注意：params 里的属性名要和路由 path 里的 :tableNo 对应；值要用传进来的 tableNo，不要写死。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            await tick();
            await tick();

            const findBtn = function (text) {
                const list = doc.querySelectorAll('.stage button, .stage a');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').indexOf(text) !== -1) return list[i];
                }
                return null;
            };
            const btn8 = findBtn('8 号桌');
            checks.push({
                name: '首页显示 8 号桌与 15 号桌两个点餐按钮',
                ok: !!btn8 && !!findBtn('15 号桌'),
                detail: (btn8 && findBtn('15 号桌')) ? '首页两个桌号按钮都在' : '首页没有渲染出桌号按钮：检查 Home 模板是否被改坏，是否保留 @click="goMenu(8)" 和 @click="goMenu(15)"'
            });

            if (btn8) btn8.click();
            await tick();
            await tick();
            const path8 = router.currentRoute.value.path;
            const el8 = doc.querySelector('.stage .menu .table-no');
            const text8 = el8 ? String(el8.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const ok8 = path8 === '/menu/8' && !!el8 && /8\s*号桌/.test(text8);
            checks.push({
                name: '点「8 号桌扫码点餐」后进入 /menu/8 并显示 8 号桌',
                ok: ok8,
                detail: ok8 ? '编程式导航传参成功，菜单页显示 8 号桌' : '点「8 号桌扫码点餐」后没有进入 /menu/8（当前路径：' + path8 + '，桌号显示：' + (text8 || '空') + '）：TODO_A 要写 router.push({ name: \'menu\', params: { tableNo: tableNo } });'
            });

            try { await router.push('/'); } catch (e) { }
            await tick();
            await tick();
            const btn15 = findBtn('15 号桌');
            if (btn15) btn15.click();
            await tick();
            await tick();
            const path15 = router.currentRoute.value.path;
            const el15 = doc.querySelector('.stage .menu .table-no');
            const text15 = el15 ? String(el15.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const ok15 = path15 === '/menu/15' && !!el15 && /15\s*号桌/.test(text15);
            checks.push({
                name: '点「15 号桌扫码点餐」后进入 /menu/15 并显示 15 号桌',
                ok: ok15,
                detail: ok15 ? '同一个 goMenu 按传入的桌号跳转，15 号桌显示正确' : '点「15 号桌扫码点餐」后没有进入 /menu/15（当前路径：' + path15 + '，桌号显示：' + (text15 || '空') + '）：检查 goMenu 里 params.tableNo 是不是写成了固定值 8，应该用参数 tableNo'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p6-3：用 query 参数切换菜品分类 ==================== */
const P6_3_LEVELS = [
    {
        no: 1,
        title: '读写 query 参数',
        kind: 'basic',
        file: 'p6-3-1.html',
        prop: 'router.push({ query }) 与 route.query',
        holeTip: "TODO_A：在 goCategory 里写 router.push({ path: '/menu', query: { category: item } });；TODO_B：把 current 的占位（连同引号）替换成 computed(function () { return route.query.category || '全部'; })",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 读写 query 参数</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 120px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 8px; }
    .page p { font-size: 12.5px; color: #5C716C; margin: 4px 0; }
    .cats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
    .cat-btn { padding: 6px 12px; border: none; border-radius: 999px; background: #EAF5F3; color: #2F6F65; font: inherit; font-size: 12px; cursor: pointer; }
    .cat-btn.on { background: #3E8F83; color: #fff; font-weight: 700; }
    .current { color: #3E8F83; font-weight: 700; }
    .dishes { margin: 6px 0 0 18px; font-size: 12.5px; color: #5C716C; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 读写 query 参数</h1>
    <p class="task">任务说明：菜单页要记住用户选的菜品分类，刷新后也能恢复。请把分类写进地址栏的 query 参数（如 /menu?category=主食），并在菜单页读取 route.query.category 显示当前分类；没有传参数时默认显示「全部」。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：写 query 用 router.push({ path: '/menu', query: { category: item } })；读 query 用 route.query.category。query 参数会出现在地址 ? 后面，刷新页面不会丢。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>欢迎来到智慧食堂</p></div>'
};

const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><div class="cats"><button v-for="c in categories" :key="c" class="cat-btn" :class="{ on: current === c }" @click="goCategory(c)">{{ c }}</button></div><p class="current">当前分类：{{ current }}</p><ul class="dishes"><li>宫保鸡丁盖饭</li><li>扬州炒饭</li><li>柠檬茶</li><li>炸鸡块</li></ul></div>',
    setup: function () {
        const route = VueRouter.useRoute();
        const router = VueRouter.useRouter();
        const categories = ['全部', '主食', '饮品', '小吃'];
        const goCategory = function (item) {
            // TODO_A 在这里切换分类并写进地址栏 query：router.push({ path: '/menu', query: { category: item } });
            // TODO_A_END
        };
        // ② 把下面引号里的占位（连同两边的引号）替换成 computed(function () { return route.query.category || '全部'; })
        const current = 'TODO_B';
        return { categories, goCategory, current };
    }
};

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/menu', component: Menu }
    ]
});

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path + (router.currentRoute.value.fullPath.indexOf('?') !== -1 ? '?' + router.currentRoute.value.fullPath.split('?')[1] : '');
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '点击分类按钮时用 router.push 把 category 写进 query，并在菜单页通过 route.query.category 计算当前分类（默认「全部」）',
        points: [
            "TODO_A：在 goCategory 里写 router.push({ path: '/menu', query: { category: item } });",
            "TODO_B：把 current 的占位（连同引号）替换成 computed(function () { return route.query.category || '全部'; })",
            '默认进入 /menu 时显示「当前分类：全部」',
            '点击「主食」后地址 query 变成 category=主食，页面显示当前分类：主食，按钮高亮'
        ],
        hints: {
            1: "分类按钮点击时调用 goCategory(item)，item 是当前分类名。你要做两件事：① 用 router.push 把分类写进 query，地址变成 /menu?category=主食；② 用 computed 读取 route.query.category，没有值就返回 '全部'，模板里的「当前分类」和按钮高亮都跟着它走。",
            2: "goCategory 里写：\nrouter.push({ path: '/menu', query: { category: item } });\n\ncurrent 写成：\nconst current = computed(function () {\n    return route.query.category || '全部';\n});",
            3: "完整写法：\n\nconst goCategory = function (item) {\n    router.push({ path: '/menu', query: { category: item } });\n};\n\nconst current = computed(function () {\n    return route.query.category || '全部';\n});\n\n注意：current 必须是 computed，route.query 变了它才会自动更新；写成普通变量点了按钮页面不会变。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            try { await router.push('/menu'); } catch (e) { }
            await tick();
            await tick();

            const currentText = function () {
                const el = doc.querySelector('.stage .current');
                return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '';
            };
            const catBtn = function (text) {
                const list = doc.querySelectorAll('.stage .cat-btn');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').trim() === text) return list[i];
                }
                return null;
            };

            const t0 = currentText();
            const okDefault = t0.indexOf('当前分类：全部') !== -1;
            checks.push({
                name: '未传 query 时当前分类默认显示「全部」',
                ok: okDefault,
                detail: okDefault ? '默认分类是全部' : '进入 /menu 后没有显示「当前分类：全部」（现在读到：' + (t0 || '空') + '）：第 2 处把 current 的占位替换成 computed(function () { return route.query.category || \'全部\'; })'
            });

            const btnStaple = catBtn('主食');
            if (btnStaple) btnStaple.click();
            await tick();
            await tick();
            const route1 = router.currentRoute.value;
            const okQuery = route1.path === '/menu' && String(route1.query.category || '') === '主食';
            checks.push({
                name: '点击「主食」后路由 query 的 category 变为 主食',
                ok: okQuery,
                detail: okQuery ? 'query 写入成功：/menu?category=主食' : '点击「主食」后地址栏没有出现 category=主食（当前路径：' + route1.fullPath + '）：TODO_A 要写 router.push({ path: \'/menu\', query: { category: item } });'
            });

            const t1 = currentText();
            const btnOn = doc.querySelector('.stage .cat-btn.on');
            const onText = btnOn ? String(btnOn.textContent || '').trim() : '';
            const okShown = t1.indexOf('当前分类：主食') !== -1 && onText === '主食';
            let showDetail = '页面没有跟着 query 显示「当前分类：主食」（现在读到：' + (t1 || '空') + '，高亮按钮：' + (onText || '无') + '）';
            if (t1.indexOf('TODO_B') !== -1) showDetail = '当前分类还显示着占位文字：第 2 处要把 current 的占位（连同引号）替换成 computed(function () { return route.query.category || \'全部\'; })';
            else if (t1.indexOf('全部') !== -1) showDetail = 'query 已经变成主食，但页面还显示全部：current 写成普通变量不会跟着路由变，要用 computed 读取 route.query.category';
            checks.push({
                name: '页面当前分类显示「主食」且「主食」按钮高亮',
                ok: okShown,
                detail: okShown ? 'route.query 驱动页面显示与按钮高亮' : showDetail
            });

            const btnDrink = catBtn('饮品');
            if (btnDrink) btnDrink.click();
            await tick();
            await tick();
            const okDrink = String(router.currentRoute.value.query.category || '') === '饮品' && currentText().indexOf('当前分类：饮品') !== -1;
            checks.push({
                name: '再点击「饮品」后 query 与页面同步变为 饮品',
                ok: okDrink,
                detail: okDrink ? '切换分类时 query 和页面显示同步更新' : '点击「饮品」后 query 或页面显示没同步（当前 query：' + String(router.currentRoute.value.query.category || '空') + '，页面：' + (currentText() || '空') + '）：检查按钮是否都绑定了 @click="goCategory(c)"，current 是否是基于 route.query 的 computed'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '用 query 驱动菜品筛选',
        kind: 'basic',
        file: 'p6-3-2.html',
        prop: 'query 驱动 computed 筛选列表',
        holeTip: 'TODO_A：在 filterDishes 里按 current 筛选（全部返回所有，否则用 for 循环挑 dish.category === current.value）；TODO_B：把列表 v-for 里的占位替换成 filterDishes()',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 用 query 驱动菜品筛选</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 140px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 8px; }
    .page p { font-size: 12.5px; color: #5C716C; margin: 4px 0; }
    .cats { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
    .cat-btn { padding: 6px 12px; border: none; border-radius: 999px; background: #EAF5F3; color: #2F6F65; font: inherit; font-size: 12px; cursor: pointer; }
    .cat-btn.on { background: #3E8F83; color: #fff; font-weight: 700; }
    .current { color: #3E8F83; font-weight: 700; }
    .dish-list { list-style: none; margin-top: 6px; }
    .dish { font-size: 12.5px; padding: 7px 10px; border: 1px solid #DFEDE8; border-radius: 8px; background: #fff; margin-bottom: 6px; }
    .empty { font-size: 12px; color: #93A8A3; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 用 query 驱动菜品筛选</h1>
    <p class="task">任务说明：上一关已经把分类写进了地址栏 query 并显示出来。这一关让分类真正驱动菜品列表：选「主食」只显示 2 道主食，选「饮品」只显示 1 道饮品，选「全部」恢复 4 道；直接改地址栏 query 也要能自动筛选。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：current 是根据 route.query.category 算出来的 computed；filterDishes 再根据 current 过滤 dishes。模板里用 v-for="item in filterDishes()" 遍历筛选结果，query 一变，列表自动更新。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>欢迎来到智慧食堂</p></div>'
};

const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><div class="cats"><button v-for="c in categories" :key="c" class="cat-btn" :class="{ on: current === c }" @click="goCategory(c)">{{ c }}</button></div><p class="current">当前分类：{{ current }}</p><ul class="dish-list"><li class="dish" v-for="item in TODO_B" :key="item.id">{{ item.name }}（{{ item.category }}）</li></ul><p class="empty" v-if="filterDishes().length === 0">当前分类暂无菜品</p></div>',
    setup: function () {
        const route = VueRouter.useRoute();
        const router = VueRouter.useRouter();
        const categories = ['全部', '主食', '饮品', '小吃'];
        const dishes = ref([
            { id: 1, name: '宫保鸡丁盖饭', category: '主食' },
            { id: 2, name: '扬州炒饭', category: '主食' },
            { id: 3, name: '柠檬茶', category: '饮品' },
            { id: 4, name: '炸鸡块', category: '小吃' }
        ]);
        const current = computed(function () {
            return route.query.category || '全部';
        });
        const goCategory = function (item) {
            router.push({ path: '/menu', query: { category: item } });
        };
        const filterDishes = function () {
            // TODO_A 在这里按当前分类筛选：current.value 为「全部」返回全部菜品；否则用 for 循环挑出 dish.category === current.value 的菜品并 return
            // TODO_A_END
            return dishes.value;
        };
        return { categories, dishes, current, goCategory, filterDishes };
    }
};

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/menu', component: Menu }
    ]
});

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path + (router.currentRoute.value.fullPath.indexOf('?') !== -1 ? '?' + router.currentRoute.value.fullPath.split('?')[1] : '');
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 filterDishes 里按 current 分类筛选菜品，并让模板用 v-for 遍历筛选结果，使 query 参数变化能自动驱动列表',
        points: [
            'TODO_A：在 filterDishes 里判断 current.value 是否为「全部」；不是就用 for 循环挑出 dish.category === current.value 的菜品返回',
            'TODO_B：把列表 v-for="item in TODO_B" 里的占位替换成 filterDishes()',
            '选「主食」只剩 2 道主食，选「饮品」只剩 1 道，选「全部」恢复 4 道',
            "直接 router.push('/menu?category=饮品') 也能自动筛选，刷新保留状态"
        ],
        hints: {
            1: "filterDishes 是列表的数据来源：如果 current.value 是「全部」就把 dishes.value 原样返回；否则准备一个空数组，用 for 循环遍历 dishes.value，把 dish.category === current.value 的菜 push 进结果数组，最后 return 结果。注意在 setup 的 JS 里读 computed 要写 current.value。模板里 v-for 要遍历 filterDishes() 的返回值。",
            2: "filterDishes 里写：\nif (current.value === '全部') {\n    return dishes.value;\n}\nconst result = [];\nfor (let i = 0; i < dishes.value.length; i++) {\n    if (dishes.value[i].category === current.value) {\n        result.push(dishes.value[i]);\n    }\n}\nreturn result;\n\n模板列表写：\n<li class=\"dish\" v-for=\"item in filterDishes()\" :key=\"item.id\">",
            3: "完整写法：\n\nconst filterDishes = function () {\n    if (current.value === '全部') {\n        return dishes.value;\n    }\n    const result = [];\n    for (let i = 0; i < dishes.value.length; i++) {\n        if (dishes.value[i].category === current.value) {\n            result.push(dishes.value[i]);\n        }\n    }\n    return result;\n};\n\n<li class=\"dish\" v-for=\"item in filterDishes()\" :key=\"item.id\">{{ item.name }}（{{ item.category }}）</li>"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            try { await router.push('/menu'); } catch (e) { }
            await tick();
            await tick();

            const dishTexts = function () {
                const list = doc.querySelectorAll('.stage .dish');
                const out = [];
                for (let i = 0; i < list.length; i++) out.push(String(list[i].textContent || '').replace(/\s+/g, ' ').trim());
                return out;
            };
            const catBtn = function (text) {
                const list = doc.querySelectorAll('.stage .cat-btn');
                for (let i = 0; i < list.length; i++) {
                    if (String(list[i].textContent || '').trim() === text) return list[i];
                }
                return null;
            };

            const d0 = dishTexts();
            const okAll = d0.length === 4 && d0.join(' ').indexOf('宫保鸡丁盖饭') !== -1 && d0.join(' ').indexOf('柠檬茶') !== -1;
            let allDetail = '选「全部」时应该显示 4 道菜（现在显示 ' + d0.length + ' 道）';
            if (d0.length === 0) allDetail = '菜品列表是空的：TODO_B 要把 v-for 里的占位替换成 filterDishes()，并且 TODO_A 在「全部」时返回所有菜品';
            else if (d0.length !== 4) allDetail = '「全部」时应该显示 4 道菜（现在显示 ' + d0.length + ' 道）：TODO_A 里 current.value 为「全部」时要 return dishes.value';
            checks.push({
                name: '当前分类为「全部」时显示 4 道菜',
                ok: okAll,
                detail: okAll ? '全部菜品都显示出来了' : allDetail
            });

            const btnStaple = catBtn('主食');
            if (btnStaple) btnStaple.click();
            await tick();
            await tick();
            const d1 = dishTexts();
            const j1 = d1.join(' ');
            const okStaple = d1.length === 2 && j1.indexOf('宫保鸡丁盖饭') !== -1 && j1.indexOf('扬州炒饭') !== -1 && j1.indexOf('柠檬茶') === -1 && j1.indexOf('炸鸡块') === -1;
            checks.push({
                name: '选「主食」后只剩 2 道主食',
                ok: okStaple,
                detail: okStaple ? '筛选生效：只剩宫保鸡丁盖饭和扬州炒饭' : '选「主食」后应只剩 2 道主食（现在读到：' + (d1.join(' / ') || '空') + '）：TODO_A 里判断 dish.category === current.value，等于主食的才放进结果数组'
            });

            const btnDrink = catBtn('饮品');
            if (btnDrink) btnDrink.click();
            await tick();
            await tick();
            const d2 = dishTexts();
            const okDrink = d2.length === 1 && d2[0].indexOf('柠檬茶') !== -1;
            checks.push({
                name: '选「饮品」后只剩 1 道饮品',
                ok: okDrink,
                detail: okDrink ? '只剩柠檬茶' : '选「饮品」后应只剩 1 道柠檬茶（现在读到：' + (d2.join(' / ') || '空') + '）：检查过滤条件是不是写成了固定的分类，应该用 current.value 动态比较'
            });

            const btnAll = catBtn('全部');
            if (btnAll) btnAll.click();
            await tick();
            await tick();
            const d3 = dishTexts();
            const okBack = d3.length === 4;
            checks.push({
                name: '切回「全部」后恢复 4 道菜',
                ok: okBack,
                detail: okBack ? '切回全部后 4 道菜都恢复显示' : '切回「全部」后没有恢复 4 道菜（现在显示 ' + d3.length + ' 道）：TODO_A 里要先判断 current.value === \'全部\' 时直接 return dishes.value'
            });

            try { await router.push('/menu?category=饮品'); } catch (e) { }
            await tick();
            await tick();
            const d4 = dishTexts();
            const okDirect = d4.length === 1 && d4[0].indexOf('柠檬茶') !== -1;
            checks.push({
                name: '直接访问 /menu?category=饮品 也能自动筛选',
                ok: okDirect,
                detail: okDirect ? '地址栏 query 直接驱动列表筛选（刷新也能保留状态）' : '直接 router.push(\'/menu?category=饮品\') 后列表没有自动变成 1 道柠檬茶（现在显示 ' + d4.length + ' 道）：筛选必须依赖 current（由 route.query.category 计算），不要用按钮点击时才改的普通变量'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p6-4：用路由守卫拦截未扫码访问 ==================== */
const P6_4_LEVELS = [
    {
        no: 1,
        title: '全局前置守卫',
        kind: 'basic',
        file: 'p6-4-1.html',
        prop: 'router.beforeEach 全局前置守卫',
        holeTip: 'TODO_A：在 router 创建后写 router.beforeEach(scanGuard); 注册全局前置守卫；TODO_B：在 scanGuard 里判断 to.meta.requiresScan 且 localStorage 没有 lunch_scan 时 next(\'/scan\')',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 全局前置守卫</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 120px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 6px; }
    .page p { font-size: 12.5px; color: #5C716C; margin: 4px 0; }
    .btn { margin-top: 8px; padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .table-no { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 全局前置守卫</h1>
    <p class="task">任务说明：智慧食堂要求先扫码再点餐。菜单路由已经标了 meta.requiresScan = true，现在请注册一个全局前置守卫 scanGuard：每次跳转前检查目标路由是否需要扫码、localStorage 里有没有 lunch_scan 标记，没有就拦回 /scan，有就放行。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：router.beforeEach(function (to, from, next) { ... }) 会在每次导航前执行；to 是即将进入的目标路由（to.meta 能读路由元信息），调用 next() 放行，调用 next('/scan') 会改道去扫码页。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>{{ homeTip }}</p><button class="btn open-scan" @click="openScan">打开扫码页</button></div>',
    setup: function () {
        const router = VueRouter.useRouter();
        const homeTip = '请先扫描桌上的二维码，再进入菜单点餐';
        const openScan = function () {
            router.push('/scan');
        };
        return { homeTip, openScan };
    }
};

const Scan = {
    template: '<div class="page scan"><h2>扫码点餐</h2><p>请扫描桌上的二维码完成扫码</p><button class="btn scan-btn" @click="markScan(8)">8 号桌确认扫码</button></div>',
    setup: function () {
        const router = VueRouter.useRouter();
        const markScan = function (tableNo) {
            localStorage.setItem('lunch_scan', tableNo);
            router.push('/menu/' + tableNo);
        };
        return { markScan };
    }
};

const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><p class="table-no">当前桌号：{{ tableText }}</p><p>宫保鸡丁盖饭、扬州炒饭、柠檬茶、炸鸡块</p></div>',
    setup: function () {
        const route = VueRouter.useRoute();
        const tableText = computed(function () {
            if (route.params.tableNo) return route.params.tableNo + ' 号桌';
            const saved = localStorage.getItem('lunch_scan');
            if (!saved) return '未扫码';
            return saved;
        });
        return { tableText };
    }
};

function scanGuard(to, from, next) {
    // TODO_B 在这里判断：目标路由需要扫码（to.meta.requiresScan）且 localStorage 里没有 lunch_scan 时，next('/scan') 拦回去；否则放行
    // TODO_B_END
    next();
}

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/scan', component: Scan },
        { path: '/menu/:tableNo?', component: Menu, meta: { requiresScan: true } }
    ]
});

// TODO_A 在这里注册全局前置守卫：router.beforeEach(scanGuard);
// TODO_A_END

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path;
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '注册全局前置守卫 scanGuard：需要扫码的页面在 localStorage 没有 lunch_scan 时拦回 /scan，有扫码标记时正常放行',
        points: [
            'TODO_A：在 router 创建之后写 router.beforeEach(scanGuard);',
            "TODO_B：在 scanGuard 里判断 if (to.meta.requiresScan && !localStorage.getItem('lunch_scan')) { next('/scan'); return; }，最后 next() 放行",
            '清掉 localStorage 后访问 /menu 会被拦回 /scan',
            "localStorage 写入扫码标记 '8号桌' 后访问 /menu 能进入菜单并显示桌号"
        ],
        hints: {
            1: "全局前置守卫是一个函数 (to, from, next)：to 是要去的路由，next 用来决定放不放行。菜单路由上已经写了 meta: { requiresScan: true }，所以守卫里读 to.meta.requiresScan 就能知道这页要不要扫码；扫码标记存在 localStorage 的 lunch_scan 里。最后要用 router.beforeEach(scanGuard) 把守卫注册给路由器。",
            2: "scanGuard 里写：\nif (to.meta.requiresScan && !localStorage.getItem('lunch_scan')) {\n    next('/scan');\n    return;\n}\n\nrouter 创建后写：\nrouter.beforeEach(scanGuard);",
            3: "完整写法：\n\nfunction scanGuard(to, from, next) {\n    if (to.meta.requiresScan && !localStorage.getItem('lunch_scan')) {\n        next('/scan');\n        return;\n    }\n    next();\n}\n\nconst router = createRouter({ ... });\nrouter.beforeEach(scanGuard);\n\n注意：拦下后要 return，不要再执行后面的 next()；放行也要调用 next()，否则导航会一直停着。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            const ls = win.localStorage;
            try { ls.removeItem('lunch_scan'); } catch (e) { }
            await tick();
            await tick();

            const openBtn = doc.querySelector('.open-scan');
            if (openBtn) openBtn.click();
            await tick();
            await tick();
            const okOpen = router.currentRoute.value.path === '/scan' && !!doc.querySelector('.stage .scan');
            checks.push({
                name: '点击「打开扫码页」按钮能进入 /scan',
                ok: okOpen,
                detail: okOpen ? '首页按钮成功跳到扫码页 /scan' : '点「打开扫码页」后没有进入 /scan（当前路径：' + router.currentRoute.value.path + '）：检查 Home 里的 openScan 与 /scan 路由是否被改坏'
            });

            try { ls.removeItem('lunch_scan'); } catch (e) { }
            try { await router.push('/menu'); } catch (e) { }
            await tick();
            await tick();
            const pathAfterBlock = router.currentRoute.value.path;
            const okBlock = pathAfterBlock === '/scan' && !doc.querySelector('.stage .menu');
            let blockDetail = '未扫码访问 /menu 没有被拦回 /scan（当前路径：' + pathAfterBlock + '）';
            if (pathAfterBlock === '/menu') blockDetail = '守卫没有拦截：先确认 TODO_A 写了 router.beforeEach(scanGuard);；如果已注册，检查 TODO_B 里的判断：to.meta.requiresScan && !localStorage.getItem(\'lunch_scan\') 时一定要 next(\'/scan\') 并 return';
            else if (pathAfterBlock === '/menu/undefined') blockDetail = '路径变成了 /menu/undefined：守卫里 next 的跳转目标要写字符串 \'/scan\'';
            checks.push({
                name: '未扫码访问 /menu 被守卫拦回 /scan',
                ok: okBlock,
                detail: okBlock ? '守卫在跳转前拦下了未扫码的请求' : blockDetail
            });

            try { ls.setItem('lunch_scan', '8号桌'); } catch (e) { }
            try { await router.push('/menu'); } catch (e) { }
            await tick();
            await tick();
            const pathAfterScan = router.currentRoute.value.path;
            const menuEl = doc.querySelector('.stage .menu');
            const tableEl = doc.querySelector('.stage .table-no');
            const tableText = tableEl ? String(tableEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const okPass = pathAfterScan === '/menu' && !!menuEl && /8\s*号桌/.test(tableText);
            let passDetail = '写入扫码标记后访问 /menu 仍然进不去（当前路径：' + pathAfterScan + '，桌号：' + (tableText || '空') + '）';
            if (pathAfterScan === '/scan') passDetail = '有扫码标记了还是被拦回 /scan：检查 TODO_B 的判断是不是写成只要 requiresScan 就拦，应该同时判断 !localStorage.getItem(\'lunch_scan\') 才拦';
            else if (pathAfterScan === '/menu' && !menuEl) passDetail = '进入了 /menu 但没有渲染菜单页：检查 /menu/:tableNo? 路由的 component 是否是 Menu';
            checks.push({
                name: '写入扫码标记后访问 /menu 能进入并显示桌号',
                ok: okPass,
                detail: okPass ? '有扫码标记时守卫放行，菜单页显示 localStorage 里的桌号' : passDetail
            });

            try { ls.removeItem('lunch_scan'); } catch (e) { }
            try { await router.push('/'); } catch (e) { }
            await tick();
            await tick();
            const okHome = router.currentRoute.value.path === '/' && !!doc.querySelector('.stage .home');
            checks.push({
                name: '不需要扫码的首页不会被拦截',
                ok: okHome,
                detail: okHome ? '首页没有 meta.requiresScan，守卫直接放行' : '清掉扫码标记后访问首页也被拦了（当前路径：' + router.currentRoute.value.path + '）：TODO_B 要先判断 to.meta.requiresScan，只有标记了需要扫码的路由才检查'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: 'meta 与扫码页回跳',
        kind: 'basic',
        file: 'p6-4-2.html',
        prop: '路由 meta 与扫码后回跳',
        holeTip: "TODO_A：给菜单路由加上 meta: { requiresScan: true }（把 'TODO_A': {} 整个替换掉）；TODO_B：在 confirmScan 里写 localStorage.setItem('lunch_scan', tableNo); router.push('/menu/' + tableNo);",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · meta 与扫码页回跳</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .route-path { font-size: 12px; color: #3E8F83; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-family: Consolas, Monaco, monospace; }
    .stage { background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 12px 14px; min-height: 120px; }
    .page h2 { font-size: 15px; color: #2F6F65; margin-bottom: 6px; }
    .page p { font-size: 12.5px; color: #5C716C; margin: 4px 0; }
    .btn { margin-top: 8px; padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .table-no { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · meta 与扫码页回跳</h1>
    <p class="task">任务说明：守卫已经写好了，但菜单路由还没标记「需要扫码」，扫码页的确认按钮也还没写回跳逻辑。请给菜单路由加上 meta.requiresScan，并让「8 号桌确认扫码」按钮记录桌号后跳到 /menu/8。</p>

    <div class="panel">
        <h3>应用视图</h3>
        <p class="route-path">当前路径：{{ currentPath }}</p>
        <div class="stage"><router-view></router-view></div>
    </div>

    <p class="tip">通关要点：路由的 meta 是给路由附加自定义信息的地方，如 meta: { requiresScan: true }；全局守卫读 to.meta.requiresScan 就能统一判断。扫码页确认时把桌号写进 localStorage，再用 router.push('/menu/' + tableNo) 跳到对应桌号。</p>
</div>

<script src="/vue-router.global.js"><\/script>
<script>
if (typeof VueRouter === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/vue-router.global.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, computed } = Vue;
const { createRouter, createMemoryHistory } = VueRouter;

const Home = {
    template: '<div class="page home"><h2>智慧食堂</h2><p>{{ homeTip }}</p><button class="btn open-scan" @click="openScan">打开扫码页</button></div>',
    setup: function () {
        const router = VueRouter.useRouter();
        const homeTip = '请先扫描桌上的二维码，再进入菜单点餐';
        const openScan = function () {
            router.push('/scan');
        };
        return { homeTip, openScan };
    }
};

const Scan = {
    template: '<div class="page scan"><h2>扫码点餐</h2><p>点击确认后记录桌号并进入菜单</p><button class="btn scan-btn" @click="confirmScan(8)">8 号桌确认扫码</button></div>',
    setup: function () {
        const router = VueRouter.useRouter();
        const confirmScan = function (tableNo) {
            // TODO_B 在这里记录扫码桌号并跳到对应桌号的菜单页：
            // localStorage.setItem('lunch_scan', tableNo);
            // router.push('/menu/' + tableNo);
            // TODO_B_END
        };
        return { confirmScan };
    }
};

const Menu = {
    template: '<div class="page menu"><h2>今日菜单</h2><p class="table-no">当前桌号：{{ tableText }}</p><p>宫保鸡丁盖饭、扬州炒饭、柠檬茶、炸鸡块</p></div>',
    setup: function () {
        const route = VueRouter.useRoute();
        const tableText = computed(function () {
            if (route.params.tableNo) return route.params.tableNo + ' 号桌';
            const saved = localStorage.getItem('lunch_scan');
            if (!saved) return '未扫码';
            return saved;
        });
        return { tableText };
    }
};

function scanGuard(to, from, next) {
    if (to.meta.requiresScan && !localStorage.getItem('lunch_scan')) {
        next('/scan');
        return;
    }
    next();
}

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/scan', component: Scan },
        // ① 把下面这个占位属性整个替换成 meta: { requiresScan: true }
        { path: '/menu/:tableNo?', component: Menu, 'TODO_A': {} }
    ]
});
router.beforeEach(scanGuard);

const app = createApp({
    setup: function () {
        const currentPath = computed(function () {
            return router.currentRoute.value.path;
        });
        return { router, currentPath };
    }
});
app.use(router);
app.mount('#app');
<\/script>
</body>
</html>`,
        goal: '给菜单路由加上 meta.requiresScan，并让扫码页确认按钮写入 localStorage 后跳到对应桌号的菜单页',
        points: [
            "TODO_A：把菜单路由里的 'TODO_A': {} 整个替换成 meta: { requiresScan: true }",
            "TODO_B：在 confirmScan 里写 localStorage.setItem('lunch_scan', tableNo); 和 router.push('/menu/' + tableNo);",
            '未扫码直接访问 /menu/8 会被守卫拦回 /scan',
            '点「8 号桌确认扫码」后 localStorage 有标记、跳到 /menu/8、页面显示 8 号桌'
        ],
        hints: {
            1: "守卫里读的是 to.meta.requiresScan，所以要在菜单路由对象上挂 meta: { requiresScan: true }。扫码确认函数 confirmScan(tableNo) 收到桌号后要做两件事：先把桌号存进 localStorage 的 lunch_scan，再用 router.push('/menu/' + tableNo) 跳到菜单页。",
            2: "路由对象写成：\n{ path: '/menu/:tableNo?', component: Menu, meta: { requiresScan: true } }\n\nconfirmScan 里写：\nlocalStorage.setItem('lunch_scan', tableNo);\nrouter.push('/menu/' + tableNo);",
            3: "完整写法：\n\n{ path: '/menu/:tableNo?', component: Menu, meta: { requiresScan: true } }\n\nconst confirmScan = function (tableNo) {\n    localStorage.setItem('lunch_scan', tableNo);\n    router.push('/menu/' + tableNo);\n};\n\n注意：① 处要把 'TODO_A': {} 整个属性替换成 meta: { requiresScan: true }，不要留下占位属性。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const router = t.router;
            if (!router) {
                checks.push({ name: '路由器已创建', ok: false, detail: '页面没有拿到 router：检查 createRouter 是否被改坏' });
                return { checks: checks };
            }
            const ls = win.localStorage;

            const menuRoute = router.getRoutes().find(function (r) {
                return String(r.path || '').indexOf('/menu') === 0;
            });
            const okMeta = !!menuRoute && !!menuRoute.meta && menuRoute.meta.requiresScan === true;
            checks.push({
                name: '菜单路由带上了 meta.requiresScan = true',
                ok: okMeta,
                detail: okMeta ? '路由元信息配置正确，守卫能识别需要扫码的页面' : "菜单路由没有 meta.requiresScan：TODO_A 要把路由里的 'TODO_A': {} 整个替换成 meta: { requiresScan: true }"
            });

            try { ls.removeItem('lunch_scan'); } catch (e) { }
            try { await router.push('/menu/8'); } catch (e) { }
            await tick();
            await tick();
            const pathBlocked = router.currentRoute.value.path;
            const okBlock = pathBlocked === '/scan' && !doc.querySelector('.stage .menu');
            checks.push({
                name: '未扫码直接访问 /menu/8 被守卫拦回 /scan',
                ok: okBlock,
                detail: okBlock ? '没有扫码标记时，菜单页被守卫拦下并跳到扫码页' : '未扫码访问 /menu/8 没有被拦回 /scan（当前路径：' + pathBlocked + '）：先确认 TODO_A 给菜单路由加了 meta: { requiresScan: true }，守卫才能识别到这是需要扫码的页面'
            });

            if (router.currentRoute.value.path !== '/scan') {
                try { await router.push('/scan'); } catch (e) { }
                await tick();
                await tick();
            }
            const scanBtn = doc.querySelector('.stage .scan-btn');
            if (scanBtn) scanBtn.click();
            await tick();
            await tick();
            const pathAfterClick = router.currentRoute.value.path;
            let saved = '';
            try { saved = String(ls.getItem('lunch_scan') || ''); } catch (e) { saved = ''; }
            const okJump = saved.indexOf('8') !== -1 && pathAfterClick === '/menu/8';
            let jumpDetail = '点「8 号桌确认扫码」后没有写入扫码标记或没有跳到 /menu/8（标记：' + (saved || '空') + '，当前路径：' + pathAfterClick + '）';
            if (scanBtn && saved === '' && pathAfterClick === '/scan') jumpDetail = '点击确认扫码没有任何反应：TODO_B 在 confirmScan 里写 localStorage.setItem(\'lunch_scan\', tableNo); 和 router.push(\'/menu/\' + tableNo);';
            else if (saved === '' && pathAfterClick === '/menu/8') jumpDetail = '路径已经跳到 /menu/8，但没有写入 localStorage 标记：TODO_B 要先用 localStorage.setItem(\'lunch_scan\', tableNo) 记录扫码状态';
            else if (saved !== '' && pathAfterClick !== '/menu/8') jumpDetail = '扫码标记写入了，但没有跳到 /menu/8（当前路径：' + pathAfterClick + '）：TODO_B 要用 router.push(\'/menu/\' + tableNo) 跳转';
            checks.push({
                name: '点击「8 号桌确认扫码」后记录标记并跳到 /menu/8',
                ok: okJump,
                detail: okJump ? '扫码标记已写入 localStorage，并跳转到 8 号桌菜单' : jumpDetail
            });

            const menuEl = doc.querySelector('.stage .menu');
            const tableEl = doc.querySelector('.stage .table-no');
            const tableText = tableEl ? String(tableEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const okShow = !!menuEl && /8\s*号桌/.test(tableText);
            checks.push({
                name: '菜单页显示「8 号桌」',
                ok: okShow,
                detail: okShow ? '菜单页通过动态参数显示 8 号桌' : '菜单页没有显示「8 号桌」（现在读到：' + (tableText || '空') + '）：检查是否跳到了 /menu/8，菜单组件是否从 route.params.tableNo 读取桌号'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p7-1：用 axios 拉取菜单并渲染 ==================== */
const P7_1_LEVELS = [
    {
        no: 1,
        title: 'axios.get 拉取菜单并渲染',
        kind: 'basic',
        file: 'p7-1-1.html',
        prop: 'axios.get 与响应数据渲染',
        holeTip: "TODO_A：在 loadMenu 里写 const res = await axios.get('/api/menu');；TODO_B：把占位行替换成 dishes.value = res.data.dishes;",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 用 axios 拉取菜单并渲染</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 8px; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .loading { font-size: 12px; color: #3E8F83; }
    .error { font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 6px; padding: 6px 10px; margin: 6px 0; }
    .empty { font-size: 12px; color: #93A8A3; }
    .dish-list { list-style: none; margin: 8px 0; }
    .dish { display: flex; justify-content: space-between; font-size: 13px; padding: 7px 10px; border: 1px solid #DFEDE8; border-radius: 8px; background: #F7FCFA; margin-bottom: 6px; }
    .dish-price { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 用 axios 拉取菜单并渲染</h1>
    <p class="task">任务说明：点餐页的菜单数据要从接口 /api/menu 获取。请用 axios.get 发起请求，把响应里的 res.data.dishes 交给 dishes，页面就会渲染出 4 道菜。本页内置了离线模拟接口，不需要真实后端。</p>

    <div class="panel">
        <h3>点餐菜单</h3>
        <p class="loading" v-if="loading">加载中...</p>
        <p class="error" v-if="error">{{ error }}</p>
        <ul class="dish-list">
            <li class="dish" v-for="item in dishes" :key="item.id">
                <span class="dish-name">{{ item.name }}</span>
                <span class="dish-price">¥{{ item.price }}</span>
            </li>
        </ul>
        <p class="empty" v-if="!loading && !error && dishes.length === 0">还没有加载菜单</p>
        <button class="btn" id="load-menu" :disabled="loading" @click="loadMenu">加载菜单</button>
    </div>

    <p class="tip">通关要点：axios.get(url) 返回的 Promise 结果是一个 response 对象，接口返回的数据在 res.data 里；把 res.data.dishes 放进响应式数组，v-for 就会把菜品渲染出来。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref } = Vue;

// ===== 模拟后端接口（离线 adapter） =====
const menuDishes = [
    { id: 1, name: '宫保鸡丁', price: 22 },
    { id: 2, name: '番茄炒蛋', price: 16 },
    { id: 3, name: '扬州炒饭', price: 14 },
    { id: 4, name: '柠檬茶', price: 6 }
];
const mockState = { mode: 'ok', menuCalls: 0, lastUrl: '' };

const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    mockState.lastUrl = url;
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (mockState.mode === 'fail') {
                const err = new Error('Request failed with status code 500');
                err.config = config;
                err.response = { data: { message: '服务器开小差了' }, status: 500, statusText: 'Internal Server Error', headers: {}, config: config };
                reject(err);
                return;
            }
            if (url.indexOf('/menu') !== -1) {
                mockState.menuCalls = mockState.menuCalls + 1;
                resolve({ data: { dishes: menuDishes }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
                return;
            }
            const err404 = new Error('Request failed with status code 404');
            err404.config = config;
            err404.response = { data: { message: '接口不存在' }, status: 404, statusText: 'Not Found', headers: {}, config: config };
            reject(err404);
        }, 30);
    });
};
axios.defaults.adapter = mockAdapter;

createApp({
    setup: function () {
        const dishes = ref([]);
        const loading = ref(false);
        const error = ref('');

        const loadMenu = async function () {
            loading.value = true;
            error.value = '';
            try {
                // TODO_A 用 axios 请求菜单接口：const res = await axios.get('/api/menu');
                // TODO_A_END
                // ② 把下面这一行整个替换成 dishes.value = res.data.dishes;
                TODO_B
            } catch (e) {
                error.value = '菜单加载失败，请稍后重试';
            } finally {
                loading.value = false;
            }
        };

        return { dishes, loading, error, loadMenu, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '点击「加载菜单」时用 axios.get 请求 /api/menu，把 res.data.dishes 赋给 dishes，页面渲染出 4 道菜',
        points: [
            "TODO_A：在 loadMenu 的 try 里写 const res = await axios.get('/api/menu');",
            'TODO_B：把占位行替换成 dishes.value = res.data.dishes;',
            '点击「加载菜单」后页面渲染出 4 道菜，包含「宫保鸡丁」',
            '加载结束后 loading 恢复为 false，按钮恢复可点击'
        ],
        hints: {
            1: "axios.get('/api/menu') 返回 Promise，用 await 等它拿到 response。接口的数据包在 res.data 里，菜品列表是 res.data.dishes；把这个数组赋给 dishes.value，模板的 v-for 就会渲染。",
            2: "try 里写：\nconst res = await axios.get('/api/menu');\ndishes.value = res.data.dishes;",
            3: "完整写法：\n\nconst res = await axios.get('/api/menu');\ndishes.value = res.data.dishes;\n\n注意：要写 res.data.dishes，不要写成 res.dishes；dishes 是 ref，赋值要写 dishes.value = ...。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const btn = doc.querySelector('#load-menu');
            checks.push({
                name: '页面有「加载菜单」按钮',
                ok: !!btn,
                detail: btn ? '按钮正常渲染' : '页面没有找到「加载菜单」按钮：检查模板是否被改坏'
            });
            if (btn) btn.click();
            await tick();
            await tick();
            await tick();

            const names = [];
            const items = doc.querySelectorAll('.dish .dish-name');
            for (let i = 0; i < items.length; i++) names.push(String(items[i].textContent || '').trim());
            const t = win.__test__ || {};
            const loading = t.loading && typeof t.loading === 'object' ? t.loading.value : t.loading;
            const mock = t.mockState || {};

            const okCount = names.length === 4;
            checks.push({
                name: '点击「加载菜单」后渲染出 4 道菜',
                ok: okCount,
                detail: okCount ? '菜单渲染出 4 道菜' : '页面显示 ' + names.length + ' 道菜（应为 4）：检查 TODO_A 是否用 await axios.get(\'/api/menu\') 拿到 res，TODO_B 是否写 dishes.value = res.data.dishes'
            });

            const okName = names.indexOf('宫保鸡丁') !== -1 && names.indexOf('番茄炒蛋') !== -1 && names.indexOf('柠檬茶') !== -1;
            checks.push({
                name: '菜品包含「宫保鸡丁」等接口返回的数据',
                ok: okName,
                detail: okName ? '渲染的菜品来自接口数据' : '菜品列表里没有「宫保鸡丁」（现在读到：' + (names.join('、') || '空') + '）：确认 TODO_B 取的是 res.data.dishes，而不是自己写死的数据'
            });

            const okLoading = loading === false && !doc.querySelector('.loading');
            checks.push({
                name: '加载结束后 loading 恢复为 false',
                ok: okLoading,
                detail: okLoading ? '请求完成后 loading 已恢复，加载提示消失' : '加载完成后 loading 没有恢复为 false：检查 finally 里的 loading.value = false; 是否保留，以及 loadMenu 是否正常结束'
            });

            const okReq = mock.menuCalls === 1 && String(mock.lastUrl || '').indexOf('/api/menu') !== -1;
            checks.push({
                name: '确实发起了 GET /api/menu 请求',
                ok: okReq,
                detail: okReq ? '请求地址正确：/api/menu' : '没有发出 /api/menu 请求（记录到 ' + mock.menuCalls + ' 次）：TODO_A 要写 const res = await axios.get(\'/api/menu\');'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '挂载后自动加载与错误提示',
        kind: 'basic',
        file: 'p7-1-2.html',
        prop: 'onMounted 加载与 catch 错误提示',
        holeTip: "TODO_A：在 onMounted 的回调里调用 loadMenu()；TODO_B：把 catch 里 error.value 的占位替换成 '菜单加载失败，请稍后重试'",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 挂载后自动加载与错误提示</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin: 8px 8px 0 0; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .btn.warn { background: #E8574F; }
    .loading { font-size: 12px; color: #3E8F83; }
    .error { font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 6px; padding: 6px 10px; margin: 6px 0; }
    .empty { font-size: 12px; color: #93A8A3; }
    .dish-list { list-style: none; margin: 8px 0; }
    .dish { display: flex; justify-content: space-between; font-size: 13px; padding: 7px 10px; border: 1px solid #DFEDE8; border-radius: 8px; background: #F7FCFA; margin-bottom: 6px; }
    .dish-price { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 挂载后自动加载与错误提示</h1>
    <p class="task">任务说明：点餐页一打开就应该自动加载菜单，而不是等用户点按钮。请在 onMounted 里调用 loadMenu()；另外接口出错时要在 catch 里给出友好提示「菜单加载失败，请稍后重试」。点「模拟接口出错」可以测试失败情况。</p>

    <div class="panel">
        <h3>点餐菜单</h3>
        <p class="loading" v-if="loading">加载中...</p>
        <p class="error" v-if="error">{{ error }}</p>
        <ul class="dish-list">
            <li class="dish" v-for="item in dishes" :key="item.id">
                <span class="dish-name">{{ item.name }}</span>
                <span class="dish-price">¥{{ item.price }}</span>
            </li>
        </ul>
        <p class="empty" v-if="!loading && !error && dishes.length === 0">还没有加载菜单</p>
        <button class="btn" id="load-menu" :disabled="loading" @click="loadMenu">重新加载</button>
        <button class="btn warn" id="mock-error" :disabled="loading" @click="simulateError">模拟接口出错</button>
    </div>

    <p class="tip">通关要点：onMounted 是组件挂载完成后自动执行的钩子，适合做「页面一出来就请求数据」；请求可能失败，要用 try / catch 接住错误，在 catch 里把友好提示写进 error，最后在 finally 里关掉 loading。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref, onMounted } = Vue;

// ===== 模拟后端接口（可切换成功/失败） =====
const menuDishes = [
    { id: 1, name: '宫保鸡丁', price: 22 },
    { id: 2, name: '番茄炒蛋', price: 16 },
    { id: 3, name: '扬州炒饭', price: 14 },
    { id: 4, name: '柠檬茶', price: 6 }
];
const mockState = { mode: 'ok', menuCalls: 0 };

const mockAdapter = function (config) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (mockState.mode === 'fail') {
                const err = new Error('Request failed with status code 500');
                err.config = config;
                err.response = { data: { message: '服务器开小差了' }, status: 500, statusText: 'Internal Server Error', headers: {}, config: config };
                reject(err);
                return;
            }
            mockState.menuCalls = mockState.menuCalls + 1;
            resolve({ data: { dishes: menuDishes }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
        }, 30);
    });
};
axios.defaults.adapter = mockAdapter;

createApp({
    setup: function () {
        const dishes = ref([]);
        const loading = ref(false);
        const error = ref('');

        const loadMenu = async function () {
            loading.value = true;
            error.value = '';
            try {
                const res = await axios.get('/api/menu');
                dishes.value = res.data.dishes;
            } catch (e) {
                // ② 把下面引号里的占位替换成：菜单加载失败，请稍后重试
                error.value = 'TODO_B';
            } finally {
                loading.value = false;
            }
        };

        const simulateError = function () {
            mockState.mode = 'fail';
            loadMenu();
        };

        onMounted(function () {
            // TODO_A 在这里调用 loadMenu()，让页面挂载后自动加载菜单
            // TODO_A_END
        });

        return { dishes, loading, error, loadMenu, simulateError, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '在 onMounted 里自动调用 loadMenu()，并完善 catch 的错误提示，使页面挂载即显示 4 道菜、接口失败时给出友好提示',
        points: [
            'TODO_A：在 onMounted 的回调里写 loadMenu();',
            "TODO_B：把 catch 里 error.value 的占位替换成 '菜单加载失败，请稍后重试'",
            '页面加载完成后自动显示 4 道菜（不需要点按钮）',
            '点「模拟接口出错」后显示「菜单加载失败，请稍后重试」，且 loading 恢复为 false'
        ],
        hints: {
            1: "页面一打开就要加载数据，应该把 loadMenu() 放进 onMounted 的回调里，挂载完成后 Vue 会自动执行它。失败提示写在 catch 里：把 error.value 的占位换成「菜单加载失败，请稍后重试」。finally 已经帮你把 loading 关掉了。",
            2: "onMounted 写成：\nonMounted(function () {\n    loadMenu();\n});\n\ncatch 里写成：\nerror.value = '菜单加载失败，请稍后重试';",
            3: "完整写法：\n\nonMounted(function () {\n    loadMenu();\n});\n\nconst loadMenu = async function () {\n    loading.value = true;\n    error.value = '';\n    try {\n        const res = await axios.get('/api/menu');\n        dishes.value = res.data.dishes;\n    } catch (e) {\n        error.value = '菜单加载失败，请稍后重试';\n    } finally {\n        loading.value = false;\n    }\n};"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            await tick();
            await tick();
            const t = win.__test__ || {};
            const namesOf = function () {
                const out = [];
                const items = doc.querySelectorAll('.dish .dish-name');
                for (let i = 0; i < items.length; i++) out.push(String(items[i].textContent || '').trim());
                return out;
            };

            const n0 = namesOf();
            const okAuto = n0.length === 4 && n0.indexOf('宫保鸡丁') !== -1;
            checks.push({
                name: '页面挂载后自动显示 4 道菜',
                ok: okAuto,
                detail: okAuto ? 'onMounted 自动调用 loadMenu()，首屏就加载出 4 道菜' : '页面打开后没有自动显示 4 道菜（现在显示 ' + n0.length + ' 道）：TODO_A 要在 onMounted(function () { ... }) 里调用 loadMenu();'
            });

            const loadingBefore = t.loading && typeof t.loading === 'object' ? t.loading.value : t.loading;
            const okIdle = loadingBefore === false && !doc.querySelector('.loading');
            checks.push({
                name: '自动加载完成后 loading 为 false',
                ok: okIdle,
                detail: okIdle ? '首屏加载结束，loading 已关闭' : '自动加载结束后 loading 还是 true 或加载提示还在：检查 loadMenu 的 finally 是否保留 loading.value = false;'
            });

            const errBtn = doc.querySelector('#mock-error');
            if (errBtn) errBtn.click();
            await tick();
            await tick();
            await tick();
            const errEl = doc.querySelector('.error');
            const errText = errEl ? String(errEl.textContent || '').trim() : '';
            const okErr = errText.indexOf('菜单加载失败，请稍后重试') !== -1;
            let errDetail = '点「模拟接口出错」后没有显示「菜单加载失败，请稍后重试」（现在读到：' + (errText || '空') + '）';
            if (errText.indexOf('TODO_B') !== -1) errDetail = '错误提示还是占位文字：TODO_B 处把 error.value 引号里的占位替换成 菜单加载失败，请稍后重试（保留引号）';
            else if (errText === '') errDetail = '点「模拟接口出错」后页面没有任何错误提示：检查 TODO_A 是否已经让 loadMenu 正常工作，以及 catch 里是否给 error.value 赋值';
            checks.push({
                name: '接口出错时显示「菜单加载失败，请稍后重试」',
                ok: okErr,
                detail: okErr ? 'catch 里的友好提示生效' : errDetail
            });

            const loadingAfter = t.loading && typeof t.loading === 'object' ? t.loading.value : t.loading;
            const okAfter = loadingAfter === false && !doc.querySelector('.loading');
            checks.push({
                name: '请求失败后 loading 也恢复为 false',
                ok: okAfter,
                detail: okAfter ? '失败后 loading 已关闭' : '请求失败后 loading 仍为 true 或加载提示还在：检查 loadMenu 的 finally 是否执行 loading.value = false;'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p7-2：用 axios 拦截器统一请求与错误提示 ==================== */
const P7_2_LEVELS = [
    {
        no: 1,
        title: 'axios.create 与请求拦截器',
        kind: 'basic',
        file: 'p7-2-1.html',
        prop: 'axios.create 与请求拦截器',
        holeTip: "TODO_A：在 createService 里写 const service = axios.create({ baseURL: '/api', timeout: 5000 });；TODO_B：给 service 加请求拦截器，在 config.headers 上加 Authorization = 'Bearer lunch-token' 并 return config",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · axios.create 与请求拦截器</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 8px; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .result { font-size: 13px; color: #3E8F83; font-weight: 700; margin: 8px 0 4px; }
    .auth { font-size: 12px; color: #5C716C; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 8px 10px; font-family: Consolas, Monaco, monospace; word-break: break-all; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · axios.create 与请求拦截器</h1>
    <p class="task">任务说明：点餐系统的接口都需要带上登录令牌 Authorization。与其每个请求手写，不如创建一个 axios 实例 service，再用请求拦截器统一在 config.headers 上补上 Authorization: Bearer lunch-token。点「发送请求」看模拟接口的校验结果。</p>

    <div class="panel">
        <h3>请求结果</h3>
        <p class="result" id="result">{{ resultText }}</p>
        <p class="auth">模拟接口收到的请求头 Authorization：<span id="auth-value">{{ authText }}</span></p>
        <button class="btn" id="send-btn" :disabled="loading" @click="sendRequest">发送请求</button>
    </div>

    <p class="tip">通关要点：axios.create({ baseURL, timeout }) 创建一个带公共配置的实例；service.interceptors.request.use(function (config) { ... }) 会在每个请求发出前执行，你可以往 config.headers 上补请求头，但一定要 return config，否则请求发不出去。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref } = Vue;

// ===== 模拟后端接口：读取请求头里的 Authorization 并校验 =====
const mockState = { calls: 0, lastAuth: '' };
const readAuth = function (config) {
    const headers = (config && config.headers) || {};
    let auth = '';
    if (typeof headers.get === 'function') {
        auth = headers.get('Authorization') || headers.get('authorization') || '';
    } else {
        auth = headers.Authorization || headers.authorization || '';
    }
    return auth ? String(auth) : '';
};
const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    const auth = readAuth(config);
    mockState.calls = mockState.calls + 1;
    mockState.lastAuth = auth;
    const ok = auth.indexOf('Bearer lunch-token') !== -1;
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve({
                data: { ok: ok, receivedAuth: auth, message: ok ? 'token 校验通过' : '缺少或错误的 Authorization 请求头', path: url },
                status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {}
            });
        }, 30);
    });
};
axios.defaults.adapter = mockAdapter;

function createService() {
    // TODO_A 在这里创建 axios 实例：const service = axios.create({ baseURL: '/api', timeout: 5000 });
    // TODO_A_END
    // TODO_B 在这里给 service 加请求拦截器：在 config.headers.Authorization 上写 'Bearer lunch-token'，最后 return config
    // TODO_B_END
    return service;
}

createApp({
    setup: function () {
        let service = null;
        let initError = '';
        try {
            service = createService();
        } catch (e) {
            initError = String(e && e.message ? e.message : e);
        }
        const resultText = ref('还没有发送请求');
        const authText = ref('（空）');
        const loading = ref(false);

        const sendRequest = async function () {
            resultText.value = '';
            authText.value = '';
            if (!service) {
                resultText.value = 'axios 实例还没有创建成功：' + (initError || '请检查前面两处挖空是否补全');
                return;
            }
            loading.value = true;
            try {
                const res = await service.get('/menu');
                authText.value = res.data.receivedAuth || '（空）';
                if (res.data.ok) {
                    resultText.value = 'token 校验通过：已带上 token';
                } else {
                    resultText.value = 'token 校验失败：' + res.data.message;
                }
            } catch (e) {
                resultText.value = '请求失败：' + String(e && e.message ? e.message : e);
            } finally {
                loading.value = false;
            }
        };

        return { resultText, authText, loading, sendRequest, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 axios.create 创建带 baseURL 和 timeout 的实例，并通过请求拦截器统一给每个请求加上 Authorization 请求头',
        points: [
            "TODO_A：在 createService 里写 const service = axios.create({ baseURL: '/api', timeout: 5000 });",
            "TODO_B：用 service.interceptors.request.use(function (config) { ... }) 在 config.headers.Authorization 上写 'Bearer lunch-token'，并 return config",
            '点「发送请求」后页面显示 token 校验通过、已带上 token',
            '模拟接口收到的请求头 Authorization 含 Bearer lunch-token'
        ],
        hints: {
            1: "先用 axios.create 创建一个带公共配置的实例 service（baseURL 为 /api，timeout 为 5000）。然后调用 service.interceptors.request.use(...) 注册请求拦截器：拦截器收到 config，把 Authorization 加到 config.headers 上，值写 'Bearer lunch-token'，最后必须 return config。",
            2: "createService 里写：\nconst service = axios.create({ baseURL: '/api', timeout: 5000 });\nservice.interceptors.request.use(function (config) {\n    config.headers.Authorization = 'Bearer lunch-token';\n    return config;\n});",
            3: "完整写法：\n\nfunction createService() {\n    const service = axios.create({\n        baseURL: '/api',\n        timeout: 5000\n    });\n    service.interceptors.request.use(function (config) {\n        config.headers.Authorization = 'Bearer lunch-token';\n        return config;\n    });\n    return service;\n}\n\n注意：请求拦截器里 return config 不能少，也不要写成箭头函数以外漏 return 的写法。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const btn = doc.querySelector('#send-btn');
            if (btn) btn.click();
            await tick();
            await tick();
            await tick();

            const t = win.__test__ || {};
            const resultEl = doc.querySelector('#result');
            const resultText = resultEl ? String(resultEl.textContent || '').trim() : '';
            const okResult = resultText.indexOf('token 校验通过') !== -1 && resultText.indexOf('已带上 token') !== -1;
            let resultDetail = '点击「发送请求」后页面没有显示 token 校验通过（现在读到：' + (resultText || '空') + '）';
            if (resultText.indexOf('实例还没有创建成功') !== -1) resultDetail = 'axios 实例没有创建成功（' + resultText + '）：TODO_A 要写 const service = axios.create({ baseURL: \'/api\', timeout: 5000 });，TODO_B 要给 service 正确注册请求拦截器';
            else if (resultText.indexOf('token 校验失败') !== -1) resultDetail = '请求发出了但没有带 token：TODO_B 的请求拦截器里写 config.headers.Authorization = \'Bearer lunch-token\'; 并 return config';
            checks.push({
                name: '发送请求后页面显示 token 校验通过、已带上 token',
                ok: okResult,
                detail: okResult ? '请求拦截器生效，模拟接口校验通过' : resultDetail
            });

            const authEl = doc.querySelector('#auth-value');
            const authText = authEl ? String(authEl.textContent || '').trim() : '';
            const mock = t.mockState || {};
            const okAuth = authText.indexOf('Bearer lunch-token') !== -1 && String(mock.lastAuth || '').indexOf('Bearer lunch-token') !== -1;
            checks.push({
                name: '请求头 Authorization 含 Bearer lunch-token',
                ok: okAuth,
                detail: okAuth ? '模拟接口收到的 Authorization 是 Bearer lunch-token' : '模拟接口没有收到正确的 Authorization（页面显示：' + (authText || '空') + '，接口收到：' + (mock.lastAuth || '空') + '）：TODO_B 要写 config.headers.Authorization = \'Bearer lunch-token\'; 并且 return config'
            });

            const okInstance = mock.calls >= 1 && !!t.mockState;
            checks.push({
                name: '请求通过 axios 实例发出',
                ok: okInstance,
                detail: okInstance ? '请求经 service 实例发出，共 ' + mock.calls + ' 次' : '没有记录到 axios 请求：先确认 TODO_A 用 axios.create 创建了 service，按钮是否真的触发了 sendRequest'
            });

            const loading = t.loading && typeof t.loading === 'object' ? t.loading.value : t.loading;
            checks.push({
                name: '请求结束后 loading 恢复为 false',
                ok: loading === false,
                detail: loading === false ? 'loading 已恢复' : '请求结束后 loading 仍为 true：检查 sendRequest 的 finally 是否保留 loading.value = false;'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '响应拦截器统一错误提示',
        kind: 'basic',
        file: 'p7-2-2.html',
        prop: '响应拦截器与统一错误处理',
        holeTip: "TODO_A：在 response 成功回调里写 return response.data;；TODO_B：在错误回调里按 error.response.status 判断 401 / 500，用 Promise.reject(new Error(...)) 抛出统一中文提示",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 响应拦截器统一错误提示</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin: 8px 8px 0 0; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .btn.ghost { background: #EAF5F3; color: #2F6F65; }
    .btn.warn { background: #E8574F; }
    .result { font-size: 13px; color: #3E8F83; font-weight: 700; margin: 8px 0 4px; min-height: 20px; }
    .error { font-size: 12.5px; color: #E8574F; background: #FDEDEB; border-radius: 8px; padding: 8px 10px; margin: 6px 0; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 响应拦截器统一错误提示</h1>
    <p class="task">任务说明：每个请求都要写一遍 res.data 和错误提示太麻烦。请在响应拦截器里统一处理：成功时直接返回 response.data，业务代码拿到的就是接口数据；失败时按状态码给出统一中文提示（401 登录已过期、500 服务器开小差），并继续 Promise.reject 把错误抛出去。</p>

    <div class="panel">
        <h3>接口测试</h3>
        <p class="result" id="result">{{ resultText }}</p>
        <p class="error" v-if="errorText" id="error">{{ errorText }}</p>
        <button class="btn" id="send-ok" :disabled="loading" @click="sendOk">发送成功请求</button>
        <button class="btn ghost" id="send-401" :disabled="loading" @click="send401">模拟 401 未登录</button>
        <button class="btn warn" id="send-500" :disabled="loading" @click="send500">模拟 500 服务异常</button>
    </div>

    <p class="tip">通关要点：service.interceptors.response.use(成功回调, 失败回调)；成功回调里 return response.data 相当于帮业务代码先拆掉一层外壳；失败回调里用 error.response.status 判断状态码，统一换成友好提示后再 return Promise.reject(...) 继续把错误抛出，业务代码的 catch 就能拿到提示。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref } = Vue;

// ===== 模拟后端接口：/ok 成功，/401 未登录，/500 服务器异常 =====
const mockState = { calls: [] };
const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    mockState.calls.push(url);
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (url.indexOf('/ok') !== -1) {
                resolve({ data: { code: 0, message: '菜单数据请求成功', list: ['宫保鸡丁', '番茄炒蛋'] }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
                return;
            }
            if (url.indexOf('/401') !== -1) {
                const err = new Error('Request failed with status code 401');
                err.config = config;
                err.response = { data: { message: '未登录' }, status: 401, statusText: 'Unauthorized', headers: {}, config: config };
                reject(err);
                return;
            }
            if (url.indexOf('/500') !== -1) {
                const err = new Error('Request failed with status code 500');
                err.config = config;
                err.response = { data: { message: '服务器异常' }, status: 500, statusText: 'Internal Server Error', headers: {}, config: config };
                reject(err);
                return;
            }
            const err404 = new Error('Request failed with status code 404');
            err404.config = config;
            err404.response = { data: {}, status: 404, statusText: 'Not Found', headers: {}, config: config };
            reject(err404);
        }, 30);
    });
};
axios.defaults.adapter = mockAdapter;

createApp({
    setup: function () {
        const resultText = ref('');
        const errorText = ref('');
        const loading = ref(false);

        const service = axios.create({ baseURL: '/api', timeout: 5000 });

        service.interceptors.response.use(
            function (response) {
                // TODO_A 在这里直接返回接口数据：return response.data;
                // TODO_A_END
                return response;
            },
            function (error) {
                // TODO_B 在这里按 error.response.status 返回统一提示：
                // 401 -> '登录已过期，请重新登录'，500 -> '服务器开小差了，请稍后再试'，并用 return Promise.reject(...) 抛出
                // TODO_B_END
                return Promise.reject(error);
            }
        );

        const send = async function (url) {
            loading.value = true;
            errorText.value = '';
            resultText.value = '';
            try {
                const res = await service.get(url);
                if (res && res.message) {
                    resultText.value = '接口返回：' + res.message + '（菜品：' + (res.list ? res.list.join('、') : '无') + '）';
                } else if (res && res.data && res.data.message) {
                    resultText.value = '拿到的是整个 response 外壳，还没有取 response.data';
                } else {
                    resultText.value = '返回的数据格式不对：' + JSON.stringify(res);
                }
            } catch (e) {
                errorText.value = String(e && e.message ? e.message : e);
            } finally {
                loading.value = false;
            }
        };

        const sendOk = function () { send('/ok'); };
        const send401 = function () { send('/401'); };
        const send500 = function () { send('/500'); };

        return { resultText, errorText, loading, sendOk, send401, send500, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '在响应拦截器里统一处理：成功回调返回 response.data，失败回调按状态码把 401 / 500 转成统一中文提示并继续抛出',
        points: [
            'TODO_A：在响应成功回调里写 return response.data;',
            "TODO_B：在错误回调里按 error.response.status 判断：401 用 Promise.reject(new Error('登录已过期，请重新登录'))，500 用 Promise.reject(new Error('服务器开小差了，请稍后再试'))，其它错误 return Promise.reject(error)",
            '点「发送成功请求」后页面显示接口返回的「菜单数据请求成功」，不是整个 response 外壳',
            '点「模拟 401」「模拟 500」分别显示对应的统一中文提示，且请求结束后 loading 为 false'
        ],
        hints: {
            1: "响应拦截器的成功回调收到 response，如果不处理，业务代码拿到的就是整个 response 对象。写 return response.data 就能把外壳拆掉。失败回调收到 error，HTTP 状态码在 error.response.status 里：判断 401 和 500，分别 return Promise.reject(new Error('中文提示'))；其它情况保留原来的错误继续 Promise.reject(error)。",
            2: "成功回调里写：\nreturn response.data;\n\n失败回调里写：\nif (error.response && error.response.status === 401) {\n    return Promise.reject(new Error('登录已过期，请重新登录'));\n}\nif (error.response && error.response.status === 500) {\n    return Promise.reject(new Error('服务器开小差了，请稍后再试'));\n}\nreturn Promise.reject(error);",
            3: "完整写法：\n\nservice.interceptors.response.use(\n    function (response) {\n        return response.data;\n    },\n    function (error) {\n        if (error.response && error.response.status === 401) {\n            return Promise.reject(new Error('登录已过期，请重新登录'));\n        }\n        if (error.response && error.response.status === 500) {\n            return Promise.reject(new Error('服务器开小差了，请稍后再试'));\n        }\n        return Promise.reject(error);\n    }\n);"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const resultText = function () {
                const el = doc.querySelector('#result');
                return el ? String(el.textContent || '').trim() : '';
            };
            const errorText = function () {
                const el = doc.querySelector('#error');
                return el ? String(el.textContent || '').trim() : '';
            };

            const btnOk = doc.querySelector('#send-ok');
            if (btnOk) btnOk.click();
            await tick();
            await tick();
            await tick();
            const r0 = resultText();
            const okData = r0.indexOf('菜单数据请求成功') !== -1 && r0.indexOf('宫保鸡丁') !== -1;
            checks.push({
                name: '成功请求返回的是 response.data（不含 response 外壳）',
                ok: okData,
                detail: okData ? '响应拦截器已拆掉外壳，业务代码直接拿到接口数据' : '发送成功请求后没有显示「菜单数据请求成功」（现在读到：' + (r0 || '空') + '）：TODO_A 的成功回调要写 return response.data;，这样 res 才是接口数据本身'
            });

            const btn401 = doc.querySelector('#send-401');
            if (btn401) btn401.click();
            await tick();
            await tick();
            await tick();
            const e401 = errorText();
            const ok401 = e401.indexOf('登录已过期，请重新登录') !== -1;
            checks.push({
                name: '401 统一提示「登录已过期，请重新登录」',
                ok: ok401,
                detail: ok401 ? '401 被错误拦截器统一转换成了中文提示' : '点「模拟 401 未登录」后没有显示「登录已过期，请重新登录」（现在读到：' + (e401 || '空') + '）：TODO_B 里判断 error.response && error.response.status === 401 时 return Promise.reject(new Error(\'登录已过期，请重新登录\'))'
            });

            const btn500 = doc.querySelector('#send-500');
            if (btn500) btn500.click();
            await tick();
            await tick();
            await tick();
            const e500 = errorText();
            const ok500 = e500.indexOf('服务器开小差了，请稍后再试') !== -1;
            checks.push({
                name: '500 统一提示「服务器开小差了，请稍后再试」',
                ok: ok500,
                detail: ok500 ? '500 被错误拦截器统一转换成了中文提示' : '点「模拟 500 服务异常」后没有显示「服务器开小差了，请稍后再试」（现在读到：' + (e500 || '空') + '）：TODO_B 里判断 error.response && error.response.status === 500 时 return Promise.reject(new Error(\'服务器开小差了，请稍后再试\'))'
            });

            const t = win.__test__ || {};
            const loading = t.loading && typeof t.loading === 'object' ? t.loading.value : t.loading;
            const mock = t.mockState || {};
            const okTail = loading === false && Array.isArray(mock.calls) && mock.calls.length === 3;
            checks.push({
                name: '三个请求都经拦截器发出，结束后 loading 为 false',
                ok: okTail,
                detail: okTail ? '请求记录完整（/api/ok、/api/401、/api/500），loading 正常恢复' : '请求记录或 loading 状态不对（请求次数：' + (Array.isArray(mock.calls) ? mock.calls.length : 0) + '，loading：' + loading + '）：检查 send 函数的 finally 与三个按钮的点击处理是否保留'
            });

            return { checks: checks };
        }
    }
];

/* ==================== p7-3：用 axios 提交订单并轮询状态 ==================== */
const P7_3_LEVELS = [
    {
        no: 1,
        title: '提交订单与防重复提交',
        kind: 'basic',
        file: 'p7-3-1.html',
        prop: 'axios.post 提交订单',
        holeTip: "TODO_A：在 submitOrder 里写 const res = await axios.post('/api/orders', { tableNo: 8, dishId: currentId });；TODO_B：把占位行替换成 orderId.value = res.data.orderId;",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 提交订单与防重复提交</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .dish-info { font-size: 13px; color: #5C716C; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; margin-bottom: 8px; }
    .dish-info b { color: #2F6F65; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 8px; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .tip-inline { font-size: 12px; color: #93A8A3; margin-top: 8px; }
    .result-card { margin-top: 10px; background: #F7FCFA; border: 1px solid #DFEDE8; border-radius: 8px; padding: 10px 12px; font-size: 13px; color: #2F6F65; }
    .order-id { color: #3E8F83; font-weight: 700; font-size: 14px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 提交订单与防重复提交</h1>
    <p class="task">任务说明：用户选好菜品后点击「提交订单」，要用 axios.post 把桌号 8 和菜品 ID 发给 /api/orders，并把接口返回的订单号显示出来。提交过程中按钮本来就是禁用的，你只要把请求和取订单号两处补全。</p>

    <div class="panel">
        <h3>确认订单</h3>
        <div class="dish-info">
            当前菜品：<b>{{ currentDish.name }}</b>（ID：{{ currentDish.id }}） · 桌号：<b>8 号桌</b>
        </div>
        <button class="btn" id="submit-order" :disabled="submitting" @click="submitOrder">{{ submitting ? '提交中...' : '提交订单' }}</button>
        <p class="tip-inline" v-if="tip">{{ tip }}</p>
        <div class="result-card" v-if="orderId">
            <p>订单号：<span class="order-id" id="order-id">{{ orderId }}</span></p>
            <p>订单状态：制作中</p>
        </div>
    </div>

    <p class="tip">通关要点：axios.post(url, 请求体) 用来提交数据，请求体会被转成 JSON 发给后端；接口返回的新订单在 res.data.orderId 里。提交类按钮要防重复点击，本页已经用 submitting 控制禁用，提交结束后在 finally 里恢复。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref } = Vue;

// ===== 模拟下单接口 =====
const mockState = { orderCalls: 0, lastPayload: null };
const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    const method = String(config && config.method ? config.method : '').toLowerCase();
    let payload = config && config.data;
    if (typeof payload === 'string') {
        try { payload = JSON.parse(payload); } catch (e) { payload = null; }
    }
    if (url.indexOf('/orders') !== -1 && method === 'post') {
        mockState.orderCalls = mockState.orderCalls + 1;
        mockState.lastPayload = payload || {};
        return new Promise(function (resolve) {
            setTimeout(function () {
                resolve({
                    data: { orderId: 'OD2026001', status: '制作中', tableNo: payload && payload.tableNo ? payload.tableNo : null },
                    status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {}
                });
            }, 80);
        });
    }
    const err404 = new Error('Request failed with status code 404');
    err404.config = config;
    err404.response = { data: { message: '接口不存在' }, status: 404, statusText: 'Not Found', headers: {}, config: config };
    return Promise.reject(err404);
};
axios.defaults.adapter = mockAdapter;

createApp({
    setup: function () {
        const currentId = 1;
        const currentDish = { id: 1, name: '宫保鸡丁', price: 22 };
        const submitting = ref(false);
        const orderId = ref('');
        const tip = ref('');

        const submitOrder = async function () {
            if (submitting.value) return;
            submitting.value = true;
            tip.value = '';
            try {
                // TODO_A 用 axios.post 提交订单：const res = await axios.post('/api/orders', { tableNo: 8, dishId: currentId });
                // TODO_A_END
                // ② 把下面这一行整个替换成 orderId.value = res.data.orderId;
                TODO_B
                tip.value = '订单提交成功';
            } catch (e) {
                tip.value = '订单提交失败，请重试';
            } finally {
                submitting.value = false;
            }
        };

        return { currentId, currentDish, submitting, orderId, tip, submitOrder, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '用 axios.post 把桌号 8 和菜品 ID 提交到 /api/orders，并把返回的订单号 OD2026001 显示在页面上，同时提交期间按钮保持禁用',
        points: [
            "TODO_A：在 submitOrder 的 try 里写 const res = await axios.post('/api/orders', { tableNo: 8, dishId: currentId });",
            'TODO_B：把占位行替换成 orderId.value = res.data.orderId;',
            '点击「提交订单」后页面显示订单号 OD2026001',
            '提交期间按钮禁用、重复点击只发出一次请求，完成后按钮恢复「提交订单」'
        ],
        hints: {
            1: "提交订单是 POST 请求：axios.post('/api/orders', 请求体)。请求体里要带 tableNo: 8 和 dishId: currentId，请求体中的 currentId 是页面提供的菜品 ID 数字，直接写 currentId 就行。拿到 res 后，订单号在 res.data.orderId，把它赋给 orderId.value，页面就会显示出来。",
            2: "try 里写：\nconst res = await axios.post('/api/orders', { tableNo: 8, dishId: currentId });\norderId.value = res.data.orderId;",
            3: "完整写法：\n\nconst res = await axios.post('/api/orders', {\n    tableNo: 8,\n    dishId: currentId\n});\norderId.value = res.data.orderId;\n\n注意：axios.post 的第二个参数是请求体对象；订单号要从 res.data.orderId 取。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const btn = doc.querySelector('#submit-order');
            if (!btn) {
                checks.push({ name: '页面有「提交订单」按钮', ok: false, detail: '页面没有找到提交订单按钮：检查模板是否被改坏' });
                return { checks: checks };
            }
            btn.click();
            btn.click();
            await tick();
            const disabledDuring = btn.disabled === true;
            await tick();
            await tick();
            await tick();

            const t = win.__test__ || {};
            const mock = t.mockState || {};
            const orderEl = doc.querySelector('#order-id');
            const orderText = orderEl ? String(orderEl.textContent || '').trim() : '';
            const cardEl = doc.querySelector('.result-card');
            const cardText = cardEl ? String(cardEl.textContent || '') : '';

            const okCalls = mock.orderCalls === 1;
            const okDisable = disabledDuring && okCalls;
            checks.push({
                name: '提交期间按钮禁用，重复点击只发出 1 次请求',
                ok: okDisable,
                detail: okDisable ? '提交中按钮处于禁用状态，两次点击只发出 1 次订单请求' : '防重复提交没有生效（提交中按钮禁用：' + (disabledDuring ? '是' : '否') + '，发出请求次数：' + (mock.orderCalls || 0) + '）：检查 TODO_A 是否真的用 await axios.post 发出了请求（请求没发出去会立刻进入 catch，按钮马上恢复）'
            });

            const payload = mock.lastPayload || {};
            const okPayload = Number(payload.tableNo) === 8 && Number(payload.dishId) === 1;
            checks.push({
                name: '订单请求体包含 tableNo: 8 与 dishId: 1',
                ok: okPayload,
                detail: okPayload ? '请求体正确：桌号 8、菜品 ID 1' : '请求体不对（现在收到：' + JSON.stringify(payload) + '）：TODO_A 要写 axios.post(\'/api/orders\', { tableNo: 8, dishId: currentId })'
            });

            const okOrder = orderText === 'OD2026001' && cardText.indexOf('OD2026001') !== -1;
            checks.push({
                name: '提交成功后页面显示订单号 OD2026001',
                ok: okOrder,
                detail: okOrder ? '订单号已显示在页面上' : '页面没有显示订单号 OD2026001（现在订单号位置：' + (orderText || '空') + '）：TODO_B 要把占位行替换成 orderId.value = res.data.orderId;'
            });

            const okRecover = btn.disabled === false && String(btn.textContent || '').indexOf('提交订单') !== -1;
            checks.push({
                name: '提交结束后按钮恢复可点击',
                ok: okRecover,
                detail: okRecover ? '提交完成后按钮恢复「提交订单」可点击状态' : '提交结束后按钮没有恢复（disabled=' + btn.disabled + '，文案=' + String(btn.textContent || '').trim() + '）：检查 submitOrder 的 finally 是否保留 submitting.value = false;'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '轮询订单状态并清理定时器',
        kind: 'basic',
        file: 'p7-3-2.html',
        prop: 'setInterval 轮询与 onUnmounted 清理',
        holeTip: 'TODO_A：在 startPolling 里写 timer = setInterval(checkStatus, 200)；TODO_B：把 clearInterval 引号里的占位替换成 timer（出餐后停止轮询）；TODO_C：在 onUnmounted 里把占位替换成 timer 清理定时器',
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 轮询订单状态并清理定时器</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .order-no { font-size: 13px; color: #5C716C; }
    .status { font-size: 14px; color: #3E8F83; font-weight: 700; margin: 8px 0; }
    .poll-count { font-size: 12px; color: #93A8A3; }
    .poll-hint { font-size: 12px; color: #3E8F83; margin-top: 4px; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 8px; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 轮询订单状态并清理定时器</h1>
    <p class="task">任务说明：订单提交后要定时查询制作状态：第 1 次「制作中」、第 2 次「制作中」、第 3 次「已出餐」。请用 setInterval 每 200ms 查询一次（真实项目一般是 1000ms，这里为了好观察改成 200ms）；状态变成「已出餐」时要停止轮询；组件卸载时也要清掉定时器。</p>

    <div class="panel">
        <h3>订单状态</h3>
        <p class="order-no">订单号：{{ orderId }}</p>
        <p class="status">订单状态：<span id="order-status">{{ status }}</span></p>
        <p class="poll-count">已查询 {{ queryCount }} 次</p>
        <p class="poll-hint" v-if="polling">轮询中，每 200ms 查询一次订单状态...</p>
        <button class="btn" id="start-polling" @click="startPolling">开始轮询</button>
    </div>

    <p class="tip">通关要点：setInterval(函数, 毫秒) 会按间隔反复执行，返回值是定时器 id，要存到 timer 变量里；状态达到终点或组件卸载时用 clearInterval(timer) 停掉并置空，否则定时器会在后台一直跑，造成内存泄漏。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref, onUnmounted } = Vue;

// ===== 模拟订单状态接口：依次返回 制作中、制作中、已出餐 =====
const mockState = { pollCalls: 0, cursor: 0, sequence: ['制作中', '制作中', '已出餐'] };
const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    if (url.indexOf('/status') !== -1) {
        mockState.pollCalls = mockState.pollCalls + 1;
        const idx = mockState.cursor < mockState.sequence.length ? mockState.cursor : mockState.sequence.length - 1;
        const currentStatus = mockState.sequence[idx];
        mockState.cursor = mockState.cursor + 1;
        return new Promise(function (resolve) {
            setTimeout(function () {
                resolve({ data: { orderId: 'OD2026001', status: currentStatus }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
            }, 30);
        });
    }
    const err404 = new Error('Request failed with status code 404');
    err404.config = config;
    err404.response = { data: { message: '接口不存在' }, status: 404, statusText: 'Not Found', headers: {}, config: config };
    return Promise.reject(err404);
};
axios.defaults.adapter = mockAdapter;

const app = createApp({
    setup: function () {
        const orderId = ref('OD2026001');
        const status = ref('未开始');
        const polling = ref(false);
        const queryCount = ref(0);
        let timer = null;

        const checkStatus = async function () {
            try {
                const res = await axios.get('/api/orders/' + orderId.value + '/status');
                queryCount.value = queryCount.value + 1;
                status.value = res.data.status;
                if (status.value === '已出餐') {
                    // ② 把下面整个 'TODO_B'（连同两边的引号）替换成 timer（出餐后停止轮询）
                    clearInterval('TODO_B');
                    timer = null;
                }
            } catch (e) {
                status.value = '查询失败';
            }
        };

        const startPolling = function () {
            if (timer) return;
            polling.value = true;
            status.value = '制作中';
            // TODO_A 启动定时轮询：timer = setInterval(checkStatus, 200);
            // TODO_A_END
        };

        onUnmounted(function () {
            // ③ 把下面整个 'TODO_C'（连同两边的引号）替换成 timer（组件卸载时清理定时器）
            clearInterval('TODO_C');
        });

        const getTimer = function () {
            return timer;
        };

        return { orderId, status, polling, queryCount, startPolling, getTimer, mockState: mockState };
    }
});
app.mount('#app');
window.__app__ = app;
<\/script>
</body>
</html>`,
        goal: '点击「开始轮询」后每 200ms 查询订单状态直到「已出餐」并停止轮询，组件卸载时清理定时器不留残留',
        points: [
            'TODO_A：在 startPolling 里写 timer = setInterval(checkStatus, 200);',
            "TODO_B：在状态为「已出餐」时把 clearInterval 里的占位替换成 timer，停止轮询",
            'TODO_C：在 onUnmounted 里把 clearInterval 里的占位替换成 timer，组件卸载时清理定时器',
            '点「开始轮询」后状态依次变为制作中、已出餐；出餐后不再发请求；卸载组件后也没有残留定时器'
        ],
        hints: {
            1: "轮询用 setInterval(checkStatus, 200) 启动，它返回的定时器 id 要存进 timer 变量，方便之后 clearInterval(timer) 停止。查询状态成功后，如果 status.value 是「已出餐」，就 clearInterval(timer) 并马上把 timer 置为 null（页面已经写了置空）。另外组件卸载时 onUnmounted 里也要 clearInterval(timer)。",
            2: "startPolling 里写：\ntimer = setInterval(checkStatus, 200);\n\n已出餐分支里把 clearInterval 的引号占位换成 timer；onUnmounted 里同样把引号占位换成 timer。",
            3: "完整写法：\n\nconst startPolling = function () {\n    if (timer) return;\n    polling.value = true;\n    status.value = '制作中';\n    timer = setInterval(checkStatus, 200);\n};\n\n// 已出餐时\nclearInterval(timer);\ntimer = null;\n\n// onUnmounted\nonUnmounted(function () {\n    clearInterval(timer);\n});\n\n注意：② ③ 两处要把整个 'TODO_B' / 'TODO_C'（连同两边的引号）替换成 timer，不要保留引号，否则会把字符串当成定时器 id，停不掉真正的定时器。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const t = win.__test__ || {};
            const mock = t.mockState;
            const btn = doc.querySelector('#start-polling');
            const statusEl = function () {
                return doc.querySelector('#order-status');
            };
            if (!btn || !mock) {
                checks.push({ name: '页面与轮询状态正常', ok: false, detail: '页面缺少开始轮询按钮或模拟接口状态：检查模板与脚本是否被改坏' });
                return { checks: checks };
            }
            const wait = function (ms) {
                return new Promise(function (resolve) { setTimeout(resolve, ms); });
            };
            const waitFor = async function (fn, timeout) {
                const start = Date.now();
                while (Date.now() - start < timeout) {
                    if (fn()) return true;
                    await wait(40);
                }
                return fn();
            };

            btn.click();
            await tick();
            const status0 = statusEl() ? String(statusEl().textContent || '').trim() : '';
            checks.push({
                name: '点击「开始轮询」后进入制作中状态',
                ok: status0.indexOf('制作中') !== -1,
                detail: status0.indexOf('制作中') !== -1 ? '开始轮询后订单状态显示制作中' : '点击「开始轮询」后状态没有变成制作中（现在读到：' + (status0 || '空') + '）：检查 startPolling 里的 status.value = \'制作中\'; 是否保留，以及 TODO_A 是否启动了定时器'
            });

            const reached = await waitFor(function () {
                const el = statusEl();
                return !!el && String(el.textContent || '').indexOf('已出餐') !== -1 && mock.pollCalls >= 3;
            }, 2400);
            const statusFinal = statusEl() ? String(statusEl().textContent || '').trim() : '';
            checks.push({
                name: '轮询若干次后状态变为「已出餐」',
                ok: reached,
                detail: reached ? '第 ' + mock.pollCalls + ' 次查询后状态变为已出餐' : '轮询 2.4 秒后状态仍没有变成「已出餐」（当前状态：' + (statusFinal || '空') + '，已查询 ' + mock.pollCalls + ' 次）：TODO_A 要写 timer = setInterval(checkStatus, 200);，这样 checkStatus 才会定时执行'
            });

            const timerAfter = t.getTimer ? t.getTimer() : 'no-getter';
            const callsAtDone = mock.pollCalls;
            await wait(500);
            const stable = mock.pollCalls === callsAtDone;
            const okStop = timerAfter === null && stable;
            let stopDetail = '出餐后轮询没有停止（timer：' + (timerAfter === null ? 'null' : timerAfter) + '，又发出了 ' + (mock.pollCalls - callsAtDone) + ' 次请求）';
            if (timerAfter !== null && stable) stopDetail = '出餐后 timer 还没置为 null：② 处要把 clearInterval 引号里的占位替换成 timer，并将定时器清掉';
            checks.push({
                name: '出餐后停止轮询，不再发请求',
                ok: okStop,
                detail: okStop ? '出餐后 clearInterval 生效，继续等 0.5 秒也没有新请求' : stopDetail
            });

            mock.sequence = ['制作中'];
            mock.cursor = 0;
            const callsBeforeRestart = mock.pollCalls;
            btn.click();
            await wait(360);
            const activeCalls = mock.pollCalls - callsBeforeRestart;
            const timerBeforeUnmount = t.getTimer ? t.getTimer() : null;
            checks.push({
                name: '重新开始轮询后定时器确实在运行',
                ok: activeCalls >= 1 && timerBeforeUnmount !== null,
                detail: (activeCalls >= 1 && timerBeforeUnmount !== null) ? '定时器正在按 200ms 间隔查询订单状态' : '重新点「开始轮询」后没有持续查询（间隔内请求数：' + activeCalls + '，timer：' + (timerBeforeUnmount === null ? 'null' : timerBeforeUnmount) + '）：确认 TODO_A 的 timer = setInterval(checkStatus, 200); 写对了，且出餐后 timer 已经置空可以重新启动'
            });

            let unmountError = '';
            try {
                if (win.__app__ && typeof win.__app__.unmount === 'function') win.__app__.unmount();
            } catch (e) {
                unmountError = String(e && e.message ? e.message : e);
            }
            const callsAtUnmount = mock.pollCalls;
            await wait(560);
            const afterUnmount = mock.pollCalls;
            const cleanOk = !unmountError && timerBeforeUnmount !== null && afterUnmount === callsAtUnmount;
            let cleanDetail = '组件卸载后定时器还在跑（卸载后又发出了 ' + (afterUnmount - callsAtUnmount) + ' 次请求）：TODO_C 要在 onUnmounted 里把引号里的占位替换成 timer，写 clearInterval(timer);';
            if (unmountError) cleanDetail = '组件卸载时报错：' + unmountError;
            else if (timerBeforeUnmount === null) cleanDetail = '卸载前定时器没有在运行，无法验证 onUnmounted 的清理：先确认重新开始轮询时 TODO_A 能正常创建定时器';
            checks.push({
                name: '组件卸载后定时器被清理，无残留请求',
                ok: cleanOk,
                detail: cleanOk ? 'onUnmounted 清理了定时器，卸载后再等 0.56 秒也没有新请求' : cleanDetail
            });

            try {
                const left = t.getTimer ? t.getTimer() : null;
                if (left !== null && left !== undefined) win.clearInterval(left);
            } catch (e) { }

            return { checks: checks };
        }
    }
];

/* ==================== p7-4：用 axios 并发请求菜单与桌台信息 ==================== */
const P7_4_LEVELS = [
    {
        no: 1,
        title: '并发发起菜单与桌台请求',
        kind: 'basic',
        file: 'p7-4-1.html',
        prop: 'Promise.all 并发请求与结果赋值',
        holeTip: "TODO_A：在 loadPage 里写 const [menuRes, tableRes] = await Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]);；TODO_B：把占位行替换成 dishes.value = menuRes.data.dishes; 和 tableInfo.value = tableRes.data;",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 1 关 · 并发发起菜单与桌台请求</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-top: 8px; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .loading { font-size: 12px; color: #3E8F83; }
    .error { font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 6px; padding: 6px 10px; margin: 6px 0; }
    .empty { font-size: 12px; color: #93A8A3; }
    .table-line { font-size: 12.5px; color: #2F6F65; background: #EAF7F3; border: 1px solid #BFE3D9; border-radius: 8px; padding: 6px 10px; margin-bottom: 8px; }
    .table-line b { color: #3E8F83; }
    .dish-list { list-style: none; margin: 8px 0; }
    .dish { display: flex; justify-content: space-between; font-size: 13px; padding: 7px 10px; border: 1px solid #DFEDE8; border-radius: 8px; background: #F7FCFA; margin-bottom: 6px; }
    .dish-price { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 1 关 · 并发发起菜单与桌台请求</h1>
    <p class="task">任务说明：点餐页同时需要菜单和桌台信息。点「加载点餐页」后，用 Promise.all 同时发出 GET /api/menu 和 GET /api/table/8 两个请求，再把菜单数组赋给 dishes、把桌台数据赋给 tableInfo，页面就会把 4 道菜和「8 号桌 · 二楼大厅」一起渲染出来。本页内置了离线模拟接口，不需要真实后端。</p>

    <div class="panel">
        <h3>点餐页</h3>
        <p class="loading" v-if="loading">加载中...</p>
        <p class="error" v-if="error">{{ error }}</p>
        <div v-if="!loading && !error">
            <p class="table-line" id="table-line" v-if="tableInfo">桌台：<b>{{ tableInfo.tableNo }} 号桌 · {{ tableInfo.hall }}</b>（{{ tableInfo.seats }} 人桌）</p>
            <ul class="dish-list">
                <li class="dish" v-for="item in dishes" :key="item.id">
                    <span class="dish-name">{{ item.name }}</span>
                    <span class="dish-price">¥{{ item.price }}</span>
                </li>
            </ul>
            <p class="empty" v-if="dishes.length === 0 && !tableInfo">还没有加载点餐页</p>
        </div>
        <button class="btn" id="load-page" :disabled="loading" @click="loadPage">加载点餐页</button>
    </div>

    <p class="tip">通关要点：两个接口互不依赖时，用 Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]) 同时发出请求，再用 const [menuRes, tableRes] = await ... 按顺序接住两个响应；每个响应的数据还在各自的 res.data 里，菜单是 menuRes.data.dishes，桌台是 tableRes.data。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref } = Vue;

// ===== 模拟后端接口（离线 adapter） =====
const menuDishes = [
    { id: 1, name: '宫保鸡丁', price: 22 },
    { id: 2, name: '番茄炒蛋', price: 16 },
    { id: 3, name: '扬州炒饭', price: 14 },
    { id: 4, name: '柠檬茶', price: 6 }
];
const tableData = { tableNo: 8, hall: '二楼大厅', seats: 4 };
const mockState = { requestLog: [], menuCalls: 0, tableCalls: 0 };

const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    const entry = { url: url, method: String(config && config.method ? config.method : 'get').toLowerCase(), start: Date.now(), end: 0 };
    mockState.requestLog.push(entry);
    return new Promise(function (resolve, reject) {
        const delay = url.indexOf('/table') !== -1 ? 90 : 120;
        setTimeout(function () {
            entry.end = Date.now();
            if (url.indexOf('/menu') !== -1) {
                mockState.menuCalls = mockState.menuCalls + 1;
                resolve({ data: { dishes: menuDishes }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
                return;
            }
            if (url.indexOf('/api/table/8') !== -1) {
                mockState.tableCalls = mockState.tableCalls + 1;
                resolve({ data: tableData, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
                return;
            }
            const err404 = new Error('Request failed with status code 404');
            err404.config = config;
            err404.response = { data: { message: '接口不存在' }, status: 404, statusText: 'Not Found', headers: {}, config: config };
            reject(err404);
        }, delay);
    });
};
axios.defaults.adapter = mockAdapter;

createApp({
    setup: function () {
        const dishes = ref([]);
        const tableInfo = ref(null);
        const loading = ref(false);
        const error = ref('');

        const loadPage = async function () {
            loading.value = true;
            error.value = '';
            try {
                // TODO_A 用 Promise.all 并发请求菜单与桌台，写成一行：
                // const [menuRes, tableRes] = await Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]);
                // TODO_A_END
                // ② 把下面这一行整个替换成两行赋值：
                // dishes.value = menuRes.data.dishes;
                // tableInfo.value = tableRes.data;
                TODO_B
            } catch (e) {
                error.value = '桌台信息加载失败，请稍后重试';
            } finally {
                loading.value = false;
            }
        };

        return { dishes, tableInfo, loading, error, loadPage, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '点「加载点餐页」时用 Promise.all 同时发出 GET /api/menu 与 GET /api/table/8，把 menuRes.data.dishes 赋给 dishes、tableRes.data 赋给 tableInfo，页面渲染 4 道菜与「8 号桌 · 二楼大厅」',
        points: [
            "TODO_A：在 loadPage 里写 const [menuRes, tableRes] = await Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]);",
            'TODO_B：把占位行替换成 dishes.value = menuRes.data.dishes; 和 tableInfo.value = tableRes.data;',
            '两个请求都实际发出，而且是并发（不是串行）',
            '页面渲染 4 道菜（含宫保鸡丁）与「8 号桌 · 二楼大厅」，加载结束后 loading 恢复为 false'
        ],
        hints: {
            1: "两个互不依赖的接口不用一个 await 完再发下一个：Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]) 会同时发出两个请求，await 它的结果按顺序解构给 menuRes、tableRes。拿到响应后，菜单数组在 menuRes.data.dishes，桌台对象在 tableRes.data（template 里用 tableInfo.tableNo 和 tableInfo.hall）。",
            2: "try 里写：\nconst [menuRes, tableRes] = await Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]);\n dishes.value = menuRes.data.dishes;\n tableInfo.value = tableRes.data;",
            3: "完整写法：\n\nconst [menuRes, tableRes] = await Promise.all([\n    axios.get('/api/menu'),\n    axios.get('/api/table/8')\n]);\ndishes.value = menuRes.data.dishes;\ntableInfo.value = tableRes.data;\n\n注意：两个 axios.get 要一起放进 Promise.all 的数组里同时发出，不要写成两个 await 串行；菜单是 menuRes.data.dishes，桌台是 tableRes.data。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const wait = function (ms) {
                return new Promise(function (resolve) { setTimeout(resolve, ms); });
            };
            const t = win.__test__ || {};
            const mock = t.mockState || {};
            const loadingVal = function () {
                const l = t.loading;
                return l && typeof l === 'object' ? l.value : l;
            };
            const dishesOf = function () {
                const out = [];
                const items = doc.querySelectorAll('.dish .dish-name');
                for (let i = 0; i < items.length; i++) out.push(String(items[i].textContent || '').trim());
                return out;
            };

            const btn = doc.querySelector('#load-page');
            if (!btn) {
                checks.push({ name: '页面有「加载点餐页」按钮', ok: false, detail: '页面没有找到加载点餐页按钮：检查模板是否被改坏' });
                return { checks: checks };
            }
            checks.push({ name: '页面有「加载点餐页」按钮', ok: true, detail: '按钮正常渲染' });

            btn.click();
            await tick();
            await wait(260);

            const log = Array.isArray(mock.requestLog) ? mock.requestLog : [];
            const menuReq = log.filter(function (x) { return String(x.url || '').indexOf('/api/menu') !== -1; })[0];
            const tableReq = log.filter(function (x) { return String(x.url || '').indexOf('/api/table/8') !== -1; })[0];
            const both = !!menuReq && !!tableReq;
            checks.push({
                name: '同时发出 GET /api/menu 与 GET /api/table/8 两个请求',
                ok: both,
                detail: both
                    ? '两个请求都实际发出：' + menuReq.method.toUpperCase() + ' ' + menuReq.url + '、' + tableReq.method.toUpperCase() + ' ' + tableReq.url
                    : '只记录到 ' + log.length + ' 个请求（' + (log.map(function (x) { return x.url; }).join('、') || '无') + '）：TODO_A 要写 const [menuRes, tableRes] = await Promise.all([axios.get(\'/api/menu\'), axios.get(\'/api/table/8\')]);'
            });

            const overlap = both && Number(menuReq.start) < Number(tableReq.end) && Number(tableReq.start) < Number(menuReq.end);
            let concDetail = '请求没有发全，无法验证是否并发：先按 TODO_A 用 Promise.all 把两个请求都发出去';
            if (both && overlap) concDetail = '两个请求的起止时间重叠，是并发发出的（菜单 ' + menuReq.start + '→' + menuReq.end + '，桌台 ' + tableReq.start + '→' + tableReq.end + '）';
            else if (both && !overlap) concDetail = '两个请求是串行的（后一个在前一个结束后才开始）：不要一个 await 完再发下一个，要把两个 axios.get 一起放进 Promise.all([...]) 并发发出';
            checks.push({
                name: '两个请求并发发出，而不是串行等待',
                ok: !!overlap,
                detail: concDetail
            });

            const names = dishesOf();
            const okDishes = names.length === 4 && names.indexOf('宫保鸡丁') !== -1;
            checks.push({
                name: '页面渲染出 4 道菜（含宫保鸡丁）',
                ok: okDishes,
                detail: okDishes
                    ? '菜单渲染出 4 道菜：' + names.join('、')
                    : '页面显示 ' + names.length + ' 道菜（含宫保鸡丁：' + (names.indexOf('宫保鸡丁') !== -1 ? '是' : '否') + '）：TODO_B 要写 dishes.value = menuRes.data.dishes;'
            });

            const tableEl = doc.querySelector('#table-line');
            const tableText = tableEl ? String(tableEl.textContent || '').trim() : '';
            const okTable = tableText.indexOf('8 号桌') !== -1 && tableText.indexOf('二楼大厅') !== -1;
            checks.push({
                name: '页面显示「8 号桌 · 二楼大厅」',
                ok: okTable,
                detail: okTable
                    ? '桌台信息已渲染：' + tableText
                    : '页面没有显示「8 号桌 · 二楼大厅」（现在读到：' + (tableText || '空') + '）：TODO_B 要写 tableInfo.value = tableRes.data;（桌号在 tableRes.data.tableNo，大厅在 tableRes.data.hall）'
            });

            const idle = loadingVal() === false && !doc.querySelector('.loading') && btn.disabled === false;
            checks.push({
                name: '加载结束后 loading 恢复为 false，按钮恢复可点击',
                ok: idle,
                detail: idle ? '请求结束后 loading 已关闭，按钮恢复可点击' : '加载结束后 loading 或按钮状态没有恢复（loading：' + loadingVal() + '）：检查 loadPage 的 finally 是否保留 loading.value = false;'
            });

            return { checks: checks };
        }
    },
    {
        no: 2,
        title: '统一 loading 与错误处理',
        kind: 'basic',
        file: 'p7-4-2.html',
        prop: 'try / catch / finally 统一处理并发请求',
        holeTip: "TODO_A：把并发请求与渲染放进 try，并补 catch (err) { error.value = '桌台信息加载失败，请稍后重试'; }；TODO_B：在 try/catch 后面补 finally { loading.value = false; }",
        codeTemplate: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>第 2 关 · 统一 loading 与错误处理</title>
<style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Microsoft YaHei", "PingFang SC", sans-serif; background: #F7FCFA; color: #3F4A4A; padding: 16px; line-height: 1.7; }
    #app { max-width: 560px; margin: 0 auto; }
    h1 { font-size: 17px; color: #2F6F65; text-align: center; margin-bottom: 10px; }
    .task { font-size: 12.5px; background: #fff; border: 1px solid #DFEDE8; border-left: 4px solid #3E8F83; border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
    .panel { background: #fff; border: 1px solid #DFEDE8; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px; }
    .panel h3 { font-size: 12.5px; color: #3E8F83; letter-spacing: 1px; margin-bottom: 8px; font-weight: 700; }
    .btn { padding: 8px 14px; border: none; border-radius: 8px; background: #3E8F83; color: #fff; font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin: 8px 8px 0 0; }
    .btn:disabled { opacity: .55; cursor: not-allowed; }
    .btn.ghost { background: #EAF5F3; color: #2F6F65; }
    .btn.warn { background: #E8574F; }
    .loading { font-size: 12px; color: #3E8F83; }
    .error { font-size: 12px; color: #E8574F; background: #FDEDEB; border-radius: 6px; padding: 6px 10px; margin: 6px 0; }
    .empty { font-size: 12px; color: #93A8A3; }
    .table-line { font-size: 12.5px; color: #2F6F65; background: #EAF7F3; border: 1px solid #BFE3D9; border-radius: 8px; padding: 6px 10px; margin-bottom: 8px; }
    .table-line b { color: #3E8F83; }
    .dish-list { list-style: none; margin: 8px 0; }
    .dish { display: flex; justify-content: space-between; font-size: 13px; padding: 7px 10px; border: 1px solid #DFEDE8; border-radius: 8px; background: #F7FCFA; margin-bottom: 6px; }
    .dish-price { color: #3E8F83; font-weight: 700; }
    .tip { font-size: 12px; color: #93A8A3; line-height: 1.7; margin-top: 8px; }
</style>
</head>
<body>
<div id="app">
    <h1>第 2 关 · 统一 loading 与错误处理</h1>
    <p class="task">任务说明：点餐页一打开就自动并发请求菜单与桌台。请把「并发请求 + 渲染」写进 try 里，并补上 catch（桌台接口失败时提示「桌台信息加载失败，请稍后重试」）和 finally（关闭 loading）。点「模拟桌台接口失败」验证失败提示，点「重新加载」验证还能恢复。</p>

    <div class="panel">
        <h3>点餐页</h3>
        <p class="loading" v-if="loading">加载中...</p>
        <p class="error" id="load-error" v-if="error">{{ error }}</p>
        <div v-if="!error">
            <p class="table-line" id="table-line" v-if="tableInfo">桌台：<b>{{ tableInfo.tableNo }} 号桌 · {{ tableInfo.hall }}</b>（{{ tableInfo.seats }} 人桌）</p>
            <ul class="dish-list">
                <li class="dish" v-for="item in dishes" :key="item.id">
                    <span class="dish-name">{{ item.name }}</span>
                    <span class="dish-price">¥{{ item.price }}</span>
                </li>
            </ul>
            <p class="empty" v-if="!loading && dishes.length === 0 && !tableInfo">还没有加载点餐页</p>
        </div>
        <button class="btn warn" id="fail-table" :disabled="loading" @click="simulateFail">模拟桌台接口失败</button>
        <button class="btn" id="reload" :disabled="loading" @click="reload">重新加载</button>
    </div>

    <p class="tip">通关要点：async 函数里用 try 包住「可能失败的请求 + 渲染」，失败时进 catch 给 error 赋统一提示「桌台信息加载失败，请稍后重试」；loading 的关闭写在 finally 里，这样成功失败都会执行 loading.value = false。</p>
</div>

<script src="/axios.min.js"><\/script>
<script>
if (typeof axios === 'undefined') {
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/axios.min.js', false);
        xhr.send(null);
        if (xhr.status === 200 || xhr.status === 0) window.eval(xhr.responseText);
    } catch (e) { }
}
const { createApp, ref, onMounted } = Vue;

// ===== 模拟后端接口（可切换桌台接口失败） =====
const menuDishes = [
    { id: 1, name: '宫保鸡丁', price: 22 },
    { id: 2, name: '番茄炒蛋', price: 16 },
    { id: 3, name: '扬州炒饭', price: 14 },
    { id: 4, name: '柠檬茶', price: 6 }
];
const tableData = { tableNo: 8, hall: '二楼大厅', seats: 4 };
const mockState = { failTable: false, menuCalls: 0, tableCalls: 0, requestLog: [] };

const mockAdapter = function (config) {
    const url = String(config && config.url ? config.url : '');
    const entry = { url: url, start: Date.now(), end: 0 };
    mockState.requestLog.push(entry);
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            entry.end = Date.now();
            if (url.indexOf('/menu') !== -1) {
                mockState.menuCalls = mockState.menuCalls + 1;
                resolve({ data: { dishes: menuDishes }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
                return;
            }
            if (url.indexOf('/api/table/8') !== -1) {
                mockState.tableCalls = mockState.tableCalls + 1;
                if (mockState.failTable) {
                    const err = new Error('Request failed with status code 500');
                    err.config = config;
                    err.response = { data: { message: '桌台服务异常' }, status: 500, statusText: 'Internal Server Error', headers: {}, config: config };
                    reject(err);
                    return;
                }
                resolve({ data: tableData, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config: config, request: {} });
                return;
            }
            const err404 = new Error('Request failed with status code 404');
            err404.config = config;
            err404.response = { data: { message: '接口不存在' }, status: 404, statusText: 'Not Found', headers: {}, config: config };
            reject(err404);
        }, 60);
    });
};
axios.defaults.adapter = mockAdapter;

createApp({
    setup: function () {
        const dishes = ref([]);
        const tableInfo = ref(null);
        const loading = ref(false);
        const error = ref('');

        const loadPage = async function () {
            loading.value = true;
            error.value = '';
            // TODO_A 在这里写 try / catch：把并发请求和渲染放进 try，catch (err) 里写 error.value = '桌台信息加载失败，请稍后重试';
            // TODO_A_END
            // TODO_B 在 try/catch 后面补 finally，关闭 loading：finally { loading.value = false }
            // TODO_B_END
        };

        const simulateFail = function () {
            mockState.failTable = true;
            loadPage();
        };

        const reload = function () {
            mockState.failTable = false;
            loadPage();
        };

        onMounted(function () {
            loadPage();
        });

        return { dishes, tableInfo, loading, error, simulateFail, reload, mockState: mockState };
    }
}).mount('#app');
<\/script>
</body>
</html>`,
        goal: '页面挂载后自动并发加载菜单与桌台；用 try/catch 统一提示「桌台信息加载失败，请稍后重试」，用 finally 关闭 loading，点「模拟桌台接口失败」能看到提示、点「重新加载」能恢复',
        points: [
            "TODO_A：把并发请求与渲染写进 try，并补 catch (err) { error.value = '桌台信息加载失败，请稍后重试'; }",
            'TODO_B：在 try/catch 后面补 finally { loading.value = false; }',
            '页面挂载后自动显示 4 道菜与「8 号桌 · 二楼大厅」，loading 为 false',
            '点「模拟桌台接口失败」后显示「桌台信息加载失败，请稍后重试」且 loading 为 false；点「重新加载」后恢复显示菜品和桌台'
        ],
        hints: {
            1: "async 函数里把可能失败的代码放进 try：并发请求用 const [menuRes, tableRes] = await Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]);，渲染写 dishes.value = menuRes.data.dishes; 和 tableInfo.value = tableRes.data;。请求失败会跳到 catch (err)，在里面把提示写进 error.value；无论成功失败都要关 loading，所以要在 try/catch 后面接 finally { loading.value = false; }。",
            2: "loadPage 里写：\ntry {\n    const [menuRes, tableRes] = await Promise.all([axios.get('/api/menu'), axios.get('/api/table/8')]);\n    dishes.value = menuRes.data.dishes;\n    tableInfo.value = tableRes.data;\n} catch (err) {\n    error.value = '桌台信息加载失败，请稍后重试';\n} finally {\n    loading.value = false;\n}",
            3: "完整写法：\n\nconst loadPage = async function () {\n    loading.value = true;\n    error.value = '';\n    try {\n        const [menuRes, tableRes] = await Promise.all([\n            axios.get('/api/menu'),\n            axios.get('/api/table/8')\n        ]);\n        dishes.value = menuRes.data.dishes;\n        tableInfo.value = tableRes.data;\n    } catch (err) {\n        error.value = '桌台信息加载失败，请稍后重试';\n    } finally {\n        loading.value = false;\n    }\n};\n\n注意：finally 紧跟在 try/catch 后面写，不要写成单独的 finally 块；catch 里的提示文案要与要求完全一致。"
        },
        check: async function (win, doc, tick) {
            const checks = [];
            const wait = function (ms) {
                return new Promise(function (resolve) { setTimeout(resolve, ms); });
            };
            const t = win.__test__ || {};
            const mock = t.mockState || {};
            const loadingVal = function () {
                const l = t.loading;
                return l && typeof l === 'object' ? l.value : l;
            };
            const dishesOf = function () {
                const out = [];
                const items = doc.querySelectorAll('.dish .dish-name');
                for (let i = 0; i < items.length; i++) out.push(String(items[i].textContent || '').trim());
                return out;
            };
            const errorOf = function () {
                const el = doc.querySelector('#load-error');
                return el ? String(el.textContent || '').trim() : '';
            };
            const tableOf = function () {
                const el = doc.querySelector('#table-line');
                return el ? String(el.textContent || '').trim() : '';
            };

            await wait(220);
            const names0 = dishesOf();
            const table0 = tableOf();
            const err0 = errorOf();
            const log0 = Array.isArray(mock.requestLog) ? mock.requestLog : [];
            const okInitial = names0.length === 4 && names0.indexOf('宫保鸡丁') !== -1 && table0.indexOf('8 号桌') !== -1 && table0.indexOf('二楼大厅') !== -1 && err0 === '';
            let initDetail = '页面挂载后自动显示 4 道菜和「8 号桌 · 二楼大厅」';
            if (!okInitial) {
                if (log0.length === 0) initDetail = '页面挂载后没有发出任何请求（当前 loading：' + loadingVal() + '）：TODO_A 要把并发请求和渲染写进 try 里：const [menuRes, tableRes] = await Promise.all([axios.get(\'/api/menu\'), axios.get(\'/api/table/8\')]); dishes.value = menuRes.data.dishes; tableInfo.value = tableRes.data;';
                else if (err0) initDetail = '初始加载显示了错误提示「' + err0 + '」：检查 TODO_A 里 try 中的请求与渲染代码是否写对';
                else if (names0.length !== 4) initDetail = '初始加载只渲染出 ' + names0.length + ' 道菜：检查 TODO_A 里的 dishes.value = menuRes.data.dishes;';
                else initDetail = '初始加载没有渲染出桌台「8 号桌 · 二楼大厅」（现在读到：' + (table0 || '空') + '）：检查 TODO_A 里的 tableInfo.value = tableRes.data;';
            }
            checks.push({ name: '页面挂载后自动加载出 4 道菜与「8 号桌 · 二楼大厅」', ok: okInitial, detail: initDetail });

            const idle0 = loadingVal() === false && !doc.querySelector('.loading');
            checks.push({
                name: '初始加载完成后 loading 为 false',
                ok: idle0,
                detail: idle0 ? '首屏加载结束，loading 已关闭' : '初始加载结束后 loading 还是 true 或加载提示还在：TODO_B 要在 try/catch 后面补 finally { loading.value = false; }'
            });

            const failBtn = doc.querySelector('#fail-table');
            if (!failBtn) {
                checks.push({ name: '页面有「模拟桌台接口失败」按钮', ok: false, detail: '页面没有找到模拟桌台接口失败按钮：检查模板是否被改坏' });
                return { checks: checks };
            }
            failBtn.click();
            await wait(220);
            const errF = errorOf();
            const okErr = errF.indexOf('桌台信息加载失败，请稍后重试') !== -1;
            let errDetail = '桌台接口失败时没有显示「桌台信息加载失败，请稍后重试」（现在读到：' + (errF || '空') + '）';
            if (okErr) errDetail = 'catch 里的统一错误提示生效';
            else if (errF === '' && loadingVal() === true) errDetail = '点「模拟桌台接口失败」后没有错误提示、loading 仍是 true：TODO_A 还没把「try { 并发请求与渲染 } catch (err) { error.value = \'桌台信息加载失败，请稍后重试\'; }」写好';
            else if (errF === '') errDetail = '点「模拟桌台接口失败」后页面没有任何错误提示：TODO_A 的 catch (err) 里要写 error.value = \'桌台信息加载失败，请稍后重试\';';
            else errDetail = '失败提示文案不对（现在读到：' + errF + '）：TODO_A 的 catch (err) 里要写 error.value = \'桌台信息加载失败，请稍后重试\';';
            checks.push({ name: '桌台接口失败时显示「桌台信息加载失败，请稍后重试」', ok: okErr, detail: errDetail });

            const idleF = loadingVal() === false && !doc.querySelector('.loading');
            checks.push({
                name: '请求失败后 loading 恢复为 false',
                ok: idleF,
                detail: idleF ? '失败后 loading 已关闭，加载提示消失' : '请求失败后 loading 仍为 true 或加载提示还在：TODO_B 要在 try/catch 后面补 finally { loading.value = false; }'
            });

            const reloadBtn = doc.querySelector('#reload');
            if (reloadBtn) reloadBtn.click();
            await wait(220);
            const namesR = dishesOf();
            const tableR = tableOf();
            const errR = errorOf();
            const idleR = loadingVal() === false && !doc.querySelector('.loading');
            const okRecover = namesR.length === 4 && tableR.indexOf('8 号桌') !== -1 && errR === '' && idleR;
            let recDetail = '点「重新加载」后恢复显示 4 道菜与桌台，错误提示消失';
            if (!okRecover) {
                if (loadingVal() === true) recDetail = '点「重新加载」后 loading 仍是 true（加载中按钮处于禁用状态，可能点不动）：先补 TODO_B 的 finally { loading.value = false; }';
                else if (errR) recDetail = '点「重新加载」后仍显示错误提示「' + errR + '」：确认 reload 里把 failTable 复位成 false 并重新调用 loadPage';
                else recDetail = '点「重新加载」后没有恢复出 4 道菜与桌台（现在 ' + namesR.length + ' 道菜，桌台：' + (tableR || '空') + '）：检查 reload 是否重新调用 loadPage 并渲染数据';
            }
            checks.push({ name: '点「重新加载」后恢复显示菜品与桌台', ok: okRecover, detail: recDetail });

            return { checks: checks };
        }
    }
];

window.LEVELS_BY_SECTION = {
    'p1-1': P1_1_LEVELS,
    'p1-2': P1_2_LEVELS,
    'p1-3': P1_3_LEVELS,
    'p2-1': P2_1_LEVELS,
    'p2-2': P2_2_LEVELS,
    'p2-3': P2_3_LEVELS,
    'p3-1': P3_1_LEVELS,
    'p3-2': P3_2_LEVELS,
    'p3-3': P3_3_LEVELS,
    'p4-1': P4_1_LEVELS,
    'p4-2': P4_2_LEVELS,
    'p4-3': P4_3_LEVELS,
    'p4-4': P4_4_LEVELS,
    'p4-5': P4_5_LEVELS,
    'p4-6': P4_6_LEVELS,
    'p5-1': P5_1_LEVELS,
    'p5-2': P5_2_LEVELS,
    'p5-3': P5_3_LEVELS,
    'p6-1': P6_1_LEVELS,
    'p6-2': P6_2_LEVELS,
    'p6-3': P6_3_LEVELS,
    'p6-4': P6_4_LEVELS,
    'p7-1': P7_1_LEVELS,
    'p7-2': P7_2_LEVELS,
    'p7-3': P7_3_LEVELS,
    'p7-4': P7_4_LEVELS
};

/* 向后兼容：默认指向 p3-1 */
window.LEVELS = window.LEVELS_BY_SECTION['p3-1'];

/* ==================== 关卡开场白与鼓励语（按 section 分，避免串台） ==================== */
window.LEVEL_TALK = {
    'p1-1': [
        '第 1 关：把首页上写死的「在售 0 件」「0 个分类」「欢迎来到淘学集市」换成插值表达式。模板里直接写 setup return 出来的数据名，不用写 .value，数组个数用 .length。',
        '第 2 关：双大括号里还能写表达式：状态标签用三元表达式按 onSale 判断「热卖中」还是「补货中」，分类文案用字符串拼接。点「售出 80 件」看看状态会不会自己变。'
    ],
    'p1-2': [
        '第 1 关：首页轮播的图片地址、说明文字、跳转链接都要跟着当前轮播走。用冒号简写（v-bind）把 src、alt、href 绑到 slides[current] 上，点「下一张」验证一下。',
        '第 2 关：指示点用 :class 对象语法按 current === i 加 active 类；库存标签用 :style 对象语法配三元表达式，有货显示绿色 #2f8f6f，售罄显示红色 #e8574f。'
    ],
    'p1-3': [
        '第 1 关：分类按钮点了没反应，是因为还没绑定点击事件。用 @click 写一句赋值，把当前分类名 item 赋给 current，按钮高亮和「当前分类」就会一起切换。',
        '第 2 关：这次要自己写带参数的 select(item) 函数：在 setup 里更新 current 和 jumpTip，再在按钮上写 @click="select(item)" 把分类名传进去。'
    ],
    'p2-1': [
        '第 1 关：把一条条手写的商品换成 v-for 循环：li 上写 class="good" 和 v-for="item in goods" :key="item.id"，里面用插值显示商品名和价格。',
        '第 2 关：序号要拿下标：v-for 写成 (item, index) in goods，:key 继续用 item.id，序号写 index + 1。上架新商品后看看列表会不会自动多出第 4 项。'
    ],
    'p2-2': [
        '第 1 关：按 item.stock 二选一：库存大于 0 显示「在售」，否则显示「已售罄」。v-if 和 v-else 要写在紧挨着的兄弟标签上，点切换按钮看状态会不会跟着变。',
        '第 2 关：库存充足 / 仅剩少量 / 已售罄三种状态按顺序用 v-if、v-else-if、v-else 判断；「补货中」提示要用 v-show——元素还在页面里，只是被藏起来。'
    ],
    'p2-3': [
        '第 1 关：搜索框用 v-model 和 keyword 双向绑定，列表用 v-for 遍历 filterGoods() 的返回值；输入「苹果」看看是不是只剩匹配项，清空后能不能恢复。',
        '第 2 关：关键词和分类一起筛选：搜索框绑 keyword、下拉框绑 category，在 filterGoods 的 TODO_C 里用 && 同时判断两个条件，缺一个都筛不对。'
    ],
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
        '第 1 关：把弹窗外壳抽成 base-modal 组件，外壳里用 <slot> 留一个默认插槽；父组件把提示文字和按钮写在 base-modal 标签中间，就会出现在弹窗里；没写内容的弹窗显示默认文字。',
        '第 2 关：给弹窗里的空位起名字：标题栏用 name="header"、底部按钮区用 name="footer"；父组件用 <template #header>、<template #footer> 把内容送到对应的位置。',
        '第 3 关：这一关是难点。任务数据在子组件里，子组件用 <slot name="actions" :item="item"> 把当前任务传出来；父组件用 #actions="{ item }" 接住，再按 item.status 决定显示「继续学习」按钮还是「已完成」标签。'
    ],
    'p5-1': [
        '第 1 关：Node 里一个文件就是一个模块。要把活动数据给别的文件用，得用 module.exports 导出 getActivities；server.js 里再用 require 把它引进来。补好后运行模拟终端，看看能不能载入 3 条活动。',
        '第 2 关：这次数据在 data/activities.json 文件里：用 fs.readFileSync 读成字符串，用 JSON.parse 解析成数组，最后别忘了给接口响应头设置 Content-Type: application/json。'
    ],
    'p5-2': [
        '第 1 关：Vue CLI 工程的命令都写在 package.json 的 scripts 里：serve 对应 vue-cli-service serve，build 对应 vue-cli-service build。补完点两个按钮，看看终端有没有出现 8080 地址和 dist 构建结果。',
        '第 2 关：main.js 负责引入 App.vue 并挂载到 #app，App.vue 的 template 负责用插值显示数据。把两处代码和模板插值补上，预览里就会渲染报名卡片。'
    ],
    'p5-3': [
        '第 1 关：迁移到 Vite 后，dev 脚本是 vite、build 脚本是 vite build，另外 vite.config.js 里必须配上 plugins: [vue()]，否则 .vue 文件编译不了。点按钮模拟运行看看。',
        '第 2 关：Vite 用 .env 管理环境变量，只有 VITE_ 开头的变量会暴露给浏览器端，读取方式是 import.meta.env.VITE_APP_TITLE。别写成 process.env，浏览器端读不到。'
    ],
    'p6-1': [
        '第 1 关：先配路由表：/ 对应 Home，/menu 对应 Menu；再写 app.use(router) 把路由器装到应用上。这样 <router-view> 才能按当前地址渲染首页或菜单页。',
        '第 2 关：首页模板里加一个 <router-link to="/menu">去点餐</router-link>，舞台里放上 <router-view></router-view> 路由出口。点「去点餐」看看路径和页面会不会一起切换。'
    ],
    'p6-2': [
        '第 1 关：不同桌号共用一个菜单页，路由 path 要写成 /menu/:tableNo，冒号后面就是参数名。菜单组件里用 VueRouter.useRoute() 拿到当前路由，显示 route.params.tableNo，记得把它 return 给模板。',
        '第 2 关：按钮点击时用编程式导航传参：router.push({ name: \'menu\', params: { tableNo: tableNo } })。8 号桌和 15 号桌都要能跳对。'
    ],
    'p6-3': [
        '第 1 关：分类写进地址栏的 query：router.push({ path: \'/menu\', query: { category: item } })；菜单页用 computed 读 route.query.category，没有参数时默认「全部」。',
        '第 2 关：让 query 真正驱动列表：filterDishes 按 current.value 过滤 dishes，模板用 v-for="item in filterDishes()"。选主食剩 2 道、饮品剩 1 道，直接改地址栏也能自动筛选。'
    ],
    'p6-4': [
        '第 1 关：用 router.beforeEach(scanGuard) 注册全局前置守卫：to.meta.requiresScan 为真且 localStorage 里没有 lunch_scan 时，next(\'/scan\') 拦回扫码页；否则 next() 放行。',
        '第 2 关：给菜单路由加上 meta: { requiresScan: true }，守卫才能识别它；扫码页确认时把桌号写进 localStorage，再用 router.push(\'/menu/\' + tableNo) 跳到对应桌号的菜单页。'
    ],
    'p7-1': [
        '第 1 关：axios.get(\'/api/menu\') 拿到的 res 是一个 response 对象，菜品在 res.data.dishes 里；把它赋给 dishes.value，点「加载菜单」后页面就会渲染出 4 道菜。',
        '第 2 关：把 loadMenu() 放进 onMounted 里让页面挂载后自动加载；再在 catch 里给 error.value 写上「菜单加载失败，请稍后重试」，点「模拟接口出错」验证失败提示。'
    ],
    'p7-2': [
        '第 1 关：用 axios.create 创建带 baseURL 和 timeout 的实例 service，再给它的请求拦截器在 config.headers.Authorization 上补 \'Bearer lunch-token\'，记得 return config。',
        '第 2 关：响应拦截器里统一处理：成功回调 return response.data 拆掉外壳；失败回调按 error.response.status 把 401、500 换成统一的中文提示，并继续 Promise.reject 抛出。'
    ],
    'p7-3': [
        '第 1 关：提交订单用 axios.post(\'/api/orders\', { tableNo: 8, dishId: currentId })，再把 res.data.orderId 存到 orderId.value 显示出来。提交过程中按钮本来就是禁用的，可以顺手验证防重复提交。',
        '第 2 关：用 timer = setInterval(checkStatus, 200) 启动轮询；状态变成「已出餐」时 clearInterval(timer) 停止；别忘了在 onUnmounted 里也清理定时器，否则组件卸载了它还在后台跑。'
    ],
    'p7-4': [
        '第 1 关：两个接口互不依赖，用 const [menuRes, tableRes] = await Promise.all([axios.get(\'/api/menu\'), axios.get(\'/api/table/8\')]) 同时发出去；再把 dishes.value = menuRes.data.dishes、tableInfo.value = tableRes.data 赋好，点「加载点餐页」看 4 道菜和「8 号桌 · 二楼大厅」一起出来。',
        '第 2 关：页面挂载就自动加载，把并发请求和渲染写进 try，catch 里给 error.value 写「桌台信息加载失败，请稍后重试」，finally 里关 loading；点「模拟桌台接口失败」验证错误提示，点「重新加载」确认能恢复。'
    ]
};
