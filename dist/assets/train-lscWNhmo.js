import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css             */import"./runner-CqN5FUWv.js";import"./track-QNYwSziz.js";import"./stage-nav-BiYNS7Br.js";const En=[{no:1,title:"查出选中的快递类型",prop:"typeLabel",file:"level1.html",targetSrc:"/previews/module1.html",codeTemplate:`<!DOCTYPE html>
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
    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"根据选中的快递类型代号，查出对应的中文名称",points:["单选题 v-model 绑定的是 value（代号），不是显示文字","计算属性负责把代号翻译成面单上的中文"],codePre:`const expressType = ref("standard");
const expressTypes = ref([
    { value: "standard", label: "标准快递", tip: "3-4 天" },
    { value: "urgent", label: "加急快递", tip: "1-2 天" },
    { value: "nextday", label: "次日达", tip: "次日送达" }
]);

// ① 计算属性创建处：根据 expressType 从 expressTypes 里查出对应的 label`,codePost:`

return { expressType, expressTypes, typeLabel };`,tplPre:'<span class="result" data-check="typeLabel">{{ ',tplPost:" }}</span>",hints:{1:"先想一想：选中的只是一个代号（standard / urgent / nextday），你要拿着这个代号去 expressTypes 列表里挨个比对，找到那一项之后，把它的 label 返回出去。一个都没找到就返回空字符串。",2:`const typeLabel = computed(function () {
    for (let i in expressTypes.value) {
        if (____________) {
            return expressTypes.value[i].label;
        }
    }
    return "";
});

模板里写：typeLabel（只写名字，不加 {{ }}）`,3:`const typeLabel = computed(function () {
    for (let i in expressTypes.value) {
        if (expressTypes.value[i].value === expressType.value) {
            return expressTypes.value[i].label;
        }
    }
    return "";
});

模板里写：typeLabel`},bAnswer:"typeLabel",react:function(o){o.expressType.value="urgent"},cases:[{name:"选标准快递",set:function(o){o.expressType.value="standard"},expect:"标准快递"},{name:"选加急快递",set:function(o){o.expressType.value="urgent"},expect:"加急快递"},{name:"选次日达",set:function(o){o.expressType.value="nextday"},expect:"次日达"},{name:"代号不存在时为空",set:function(o){o.expressType.value="unknown"},expect:""}]},{no:2,title:"拼接目的地地址",prop:"destAddress",file:"level2.html",targetSrc:"/previews/module2.html",codeTemplate:`<!DOCTYPE html>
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
    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"把省份和详细地址拼成面单上的目的地",points:["省份没选、只填了地址时，也要能显示地址",'什么都没填时才显示"未填写"'],codePre:`const province = ref("");
const address = ref("");
const provinces = ref(["广东省", "浙江省", "江苏省", "四川省", "北京市", "上海市"]);

// ① 计算属性创建处：拼接省份和详细地址`,codePost:`

return { province, address, provinces, destAddress };`,tplPre:'<span class="result" data-check="destAddress">{{ ',tplPost:" }}</span>",hints:{1:'分两步想：① 有没有详细地址？有地址时，省份有值就"省份 + 空格 + 地址"，省份为空就只显示地址。② 没有地址时，省份有值就显示省份，两个都空就显示"未填写"。',2:`const destAddress = computed(function () {
    if (address.value) {
        return ____________;
    }
    return ____________;
});

模板里写：destAddress`,3:`const destAddress = computed(function () {
    if (address.value) {
        return province.value ? province.value + " " + address.value : address.value;
    }
    return province.value || "未填写";
});

模板里写：destAddress`},bAnswer:"destAddress",react:function(o){o.address.value="测试路 1 号"},cases:[{name:"省份 + 地址",set:function(o){o.province.value="广东省",o.address.value="天河路1号"},expect:"广东省 天河路1号"},{name:"省份为空，只填地址",set:function(o){o.province.value="",o.address.value="天河路1号"},expect:"天河路1号"},{name:"地址为空，只选省份",set:function(o){o.province.value="浙江省",o.address.value=""},expect:"浙江省"},{name:"都为空",set:function(o){o.province.value="",o.address.value=""},expect:"未填写"}]},{no:3,title:"计算运费",prop:"postage",file:"level3.html",targetSrc:"/previews/module3.html",codeTemplate:`<!DOCTYPE html>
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
    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"按快递类型和重量算出运费",points:["运费同时依赖快递类型和重量两个数据","不超过 1kg 只收首重；超出部分不足 1kg 按 1kg 算"],codePre:`const expressType = ref("standard");
const expressTypes = ref([
    { value: "standard", label: "标准快递", first: 8, next: 2 },
    { value: "urgent", label: "加急快递", first: 12, next: 4 },
    { value: "nextday", label: "次日达", first: 15, next: 5 }
]);
const weight = ref(1);

// ① 计算属性创建处：先找类型，再按重量算钱`,codePost:`

return { expressType, expressTypes, weight, postage };`,tplPre:"¥{{ ",tplPost:" }}",hints:{1:'两步：① 先找出当前选中的快递类型对象（里面有首重 first 和续重 next）；② 再看重量：小于等于 0 返回 0；不超过 1kg 返回首重；超过 1kg 就是"首重 + 超出部分向上取整 × 续重"。',2:`const postage = computed(function () {
    let type = expressTypes.value[0];
    for (let i in expressTypes.value) {
        if (____________) { type = expressTypes.value[i]; }
    }
    const w = Number(weight.value);
    if (w <= 0) { return 0; }
    if (w <= 1) { return ____________; }
    return type.first + Math.ceil(w - 1) * type.next;
});

模板里写：postage`,3:`const postage = computed(function () {
    let type = expressTypes.value[0];
    for (let i in expressTypes.value) {
        if (expressTypes.value[i].value === expressType.value) {
            type = expressTypes.value[i];
        }
    }
    const w = Number(weight.value);
    if (w <= 0) {
        return 0;
    }
    if (w <= 1) {
        return type.first;
    }
    return type.first + Math.ceil(w - 1) * type.next;
});

模板里写：postage`},bAnswer:"postage",react:function(o){o.weight.value=5},cases:[{name:"重量 0",set:function(o){o.expressType.value="standard",o.weight.value=0},expect:"0"},{name:"重量 0.8（只收首重）",set:function(o){o.expressType.value="standard",o.weight.value=.8},expect:"8"},{name:"重量刚好 1kg",set:function(o){o.expressType.value="standard",o.weight.value=1},expect:"8"},{name:"标快 3.5kg = 8 + 3×2",set:function(o){o.expressType.value="standard",o.weight.value=3.5},expect:"14"},{name:"加急 3.5kg = 12 + 3×4",set:function(o){o.expressType.value="urgent",o.weight.value=3.5},expect:"24"}]},{no:4,title:"生成计费说明",prop:"postageDetail",file:"level4.html",targetSrc:"/previews/module4.html",codeTemplate:`<!DOCTYPE html>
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
    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"用一句话说明这笔运费是怎么算出来的",points:["计算属性也能返回一段文字","意思说对就行：空格、标点随意，换个说法也算对，只要快递类型、金额、份数这些数字都对"],codePre:`const expressType = ref("standard");
const expressTypes = ref([
    { value: "standard", label: "标准快递", first: 8, next: 2 },
    { value: "urgent", label: "加急快递", first: 12, next: 4 },
    { value: "nextday", label: "次日达", first: 15, next: 5 }
]);
const weight = ref(1);

// ① 计算属性创建处：返回一句计费说明`,codePost:`

return { expressType, expressTypes, weight, postageDetail };`,tplPre:"{{ ",tplPost:" }}",hints:{1:'还是先找类型、再判断重量，只不过这次返回的是文字。三种情况：① 重量为 0："重量未填写，运费暂按 0 元估算"；② 不超过 1kg：类型名 + "：首重 X 元（W kg 未超 1 kg）"；③ 超过 1kg：类型名 + "：首重 X 元 + 续重 Y 元/kg × N kg"，N 是向上取整后的续重份数。',2:`const postageDetail = computed(function () {
    let type = expressTypes.value[0];
    for (let i in expressTypes.value) {
        if (expressTypes.value[i].value === expressType.value) { type = expressTypes.value[i]; }
    }
    const w = Number(weight.value);
    if (w <= 0) {
        return "重量未填写，运费暂按 0 元估算";
    }
    if (w <= 1) {
        return ____________;
    }
    return ____________;
});

模板里写：postageDetail`,3:`const postageDetail = computed(function () {
    let type = expressTypes.value[0];
    for (let i in expressTypes.value) {
        if (expressTypes.value[i].value === expressType.value) {
            type = expressTypes.value[i];
        }
    }
    const w = Number(weight.value);
    if (w <= 0) {
        return "重量未填写，运费暂按 0 元估算";
    }
    if (w <= 1) {
        return type.label + "：首重 " + type.first + " 元（" + w + " kg 未超 1 kg）";
    }
    return type.label + "：首重 " + type.first + " 元 + 续重 " + type.next + " 元/kg × " + Math.ceil(w - 1) + " kg";
});

模板里写：postageDetail`},bAnswer:"postageDetail",react:function(o){o.weight.value=4},cases:[{name:"重量 0 的说明",set:function(o){o.expressType.value="standard",o.weight.value=0},expect:"重量未填写，运费暂按 0 元估算",numbers:[0],words:["重量","运费"]},{name:"标快 0.8kg 的说明",set:function(o){o.expressType.value="standard",o.weight.value=.8},expect:"标准快递：首重 8 元（0.8 kg 未超 1 kg）",numbers:[8,.8,1],words:["标准快递","首重"]},{name:"标快 3.5kg 的说明",set:function(o){o.expressType.value="standard",o.weight.value=3.5},expect:"标准快递：首重 8 元 + 续重 2 元/kg × 3 kg",numbers:[8,2,3],words:["标准快递","首重","续重"]},{name:"加急 2kg 的说明",set:function(o){o.expressType.value="urgent",o.weight.value=2},expect:"加急快递：首重 12 元 + 续重 4 元/kg × 1 kg",numbers:[12,4,1],words:["加急快递","首重","续重"]}]},{no:5,title:"累加增值服务费",prop:"serviceFee",file:"level5.html",targetSrc:"/previews/module5.html",codeTemplate:`<!DOCTYPE html>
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
    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"把勾选的增值服务价格累加起来",points:["计算属性可以依赖数组","服务名和价格写在同一个对象里，查价时不用维护两份数据"],codePre:`const extraServices = ref([]);
const serviceOptions = ref([
    { name: "签收回执", price: 3 },
    { name: "包装服务", price: 5 },
    { name: "代收货款", price: 8 },
    { name: "定时配送", price: 4 }
]);

// ① 计算属性创建处：勾选服务逐个查价后累加`,codePost:`

return { extraServices, serviceOptions, serviceFee };`,tplPre:"¥{{ ",tplPost:" }}",hints:{1:"勾选的结果是一个服务名数组。外层循环遍历选中的服务名，内层循环去 serviceOptions 里找同名的那一项，找到就把 price 累加到总和里。",2:`const serviceFee = computed(function () {
    let sum = 0;
    for (let i in extraServices.value) {
        const name = extraServices.value[i];
        for (let j in serviceOptions.value) {
            if (____________) {
                sum = sum + ____________;
            }
        }
    }
    return sum;
});

模板里写：serviceFee`,3:`const serviceFee = computed(function () {
    let sum = 0;
    for (let i in extraServices.value) {
        const name = extraServices.value[i];
        for (let j in serviceOptions.value) {
            if (serviceOptions.value[j].name === name) {
                sum = sum + serviceOptions.value[j].price;
            }
        }
    }
    return sum;
});

模板里写：serviceFee`},bAnswer:"serviceFee",react:function(o){o.extraServices.value=["包装服务"]},cases:[{name:"一个都不勾",set:function(o){o.extraServices.value=[]},expect:"0"},{name:"只勾签收回执",set:function(o){o.extraServices.value=["签收回执"]},expect:"3"},{name:"勾签收回执 + 代收货款",set:function(o){o.extraServices.value=["签收回执","代收货款"]},expect:"11"},{name:"全部勾选",set:function(o){o.extraServices.value=["签收回执","包装服务","代收货款","定时配送"]},expect:"20"}]},{no:6,title:"总费用链式派生",prop:"totalFee",file:"level6.html",targetSrc:"/previews/module6.html",codeTemplate:`<!DOCTYPE html>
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
    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"用已有的 postage 和 serviceFee 算出总费用",points:["totalFee 依赖另外两个计算属性","上游计算属性一变，下游自动重算，不用侦听器"],requireRefs:["postage.value","serviceFee.value"],codePre:`const expressType = ref("standard");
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

// ① 计算属性创建处：总费用 = 运费 + 服务费`,codePost:`

return { expressType, expressTypes, extraServices, serviceOptions, postage, serviceFee, totalFee };`,tplPre:"¥{{ ",tplPost:" }}",hints:{1:"这一关不用重新算运费和服务费，直接把上面两个计算属性的结果加起来。注意：在 script 里读取计算属性的值，要写 .value。",2:`const totalFee = computed(function () {
    return ____________ + ____________;
});

模板里写：totalFee`,3:`const totalFee = computed(function () {
    return postage.value + serviceFee.value;
});

模板里写：totalFee`},bAnswer:"totalFee",react:function(o){o.expressType.value="nextday"},cases:[{name:"标准快递，不要服务",set:function(o){o.expressType.value="standard",o.extraServices.value=[]},expect:"8"},{name:"标准快递 + 签收回执",set:function(o){o.expressType.value="standard",o.extraServices.value=["签收回执"]},expect:"11"},{name:"加急 + 签收回执 + 代收货款",set:function(o){o.expressType.value="urgent",o.extraServices.value=["签收回执","代收货款"]},expect:"23"},{name:"次日达 + 包装服务 + 定时配送",set:function(o){o.expressType.value="nextday",o.extraServices.value=["包装服务","定时配送"]},expect:"24"}]}],Fn=[{no:1,title:"挂载时自动带出上次寄件人",prop:"senderName",file:"level3-1.html",targetSrc:"/previews/p3-3-module1.html",codeTemplate:`<!DOCTYPE html>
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
<script src="../vue.global.js"><\/script>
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
<\/script>
</body>
</html>`,goal:'页面挂载后，把"上次寄件人"的信息自动填入表单',points:["onMounted 在页面渲染完成后自动执行一次","把 lastSender 的三项赋给 sender，模板会自动更新"],codePre:`const sender = ref({name:"", phone:"", address:""});
const lastSender = {name:"张明", phone:"138 0013 8000", address:"广东省 深圳市 南山区 科技园 1 号"};

// TODO ① 引入 onMounted：从 Vue 解构里把它加进来
// TODO ② 在 setup 里写 onMounted(function () { ... })，把 lastSender 的三项赋给 sender`,codePost:`

return { sender };`,tplPre:"{{ ",tplPost:" }}",hints:{1:'页面刚打开时，sender 是空的。onMounted 是"页面挂载完成后自动执行一次"的钩子。你要在这个钩子里把 lastSender 的三个字段逐个赋给 sender。',2:`const { createApp, ref, onMounted } = Vue;

// ... 数据声明 ...

onMounted(function () {
    sender.value.name = lastSender.name;
    sender.value.phone = lastSender.phone;
    sender.value.address = lastSender.address;
});`,3:`完整代码：
onMounted(function () {
    sender.value.name = lastSender.name;
    sender.value.phone = lastSender.phone;
    sender.value.address = lastSender.address;
});

模板里：{{ sender.name }}`},bAnswer:"sender.name",react:function(o){o.sender.value.name="李四"},cases:[{name:"挂载后自动带出收件人信息",set:function(o){},expect:"李四 · 138 0013 8000"}],checkMounted:!0,waitAfterReact:30},{no:2,title:"数据改了就记一次重绘",prop:"updateCount",file:"level3-2.html",targetSrc:"/previews/p3-3-module2.html",codeTemplate:`<!DOCTYPE html>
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
<script src="../vue.global.js"><\/script>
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
<\/script>
</body>
</html>`,goal:"每改一次件数，onUpdated 触发一次，计数器 +1",points:["onUpdated 在数据改变、页面重新渲染后自动执行","计数器要放在 ref 里，++ 后页面会显示新值",'在 onUpdated 里改响应式计数器会再次触发更新，要先判断"件数是否变化"避免死循环'],codePre:`const packageCount = ref(1);
const updateCount = ref(0);

// TODO ① 引入 onUpdated：从 Vue 解构里把它加进来
// TODO ② 在 setup 里写 onUpdated，只有件数变了才让计数器 +1`,codePost:`

return { packageCount, updateCount };`,tplPre:"",tplPost:"",hints:{1:"packageCount 一变，页面就会重新渲染一次，onUpdated 随即触发。但 updateCount 本身也是响应式数据：直接写 updateCount.value++ 会再次触发更新，Vue 发现递归更新超过 100 次就会停下——你会看到计数器直接跳到 100。所以先用一个普通变量记住上次的件数，只有件数真的变了才 +1。",2:`let lastCount = packageCount.value;

onUpdated(function () {
    if (packageCount.value === lastCount) return;
    lastCount = packageCount.value;
    updateCount.value = updateCount.value + 1;
});`,3:`完整代码：
let lastCount = packageCount.value;

onUpdated(function () {
    if (packageCount.value === lastCount) return;
    lastCount = packageCount.value;
    updateCount.value++;
});`},bAnswer:"updateCount",react:function(o){o.packageCount.value=3},cases:[{name:"改件数后计数器加 1",set:function(o){},expect:"1"}],checkUpdated:!0,waitAfterReact:30},{no:3,title:"挂载时启动时钟 + 写清理钩子",prop:"clockTick",file:"level3-3.html",targetSrc:"/previews/p3-3-module3.html",codeTemplate:`<!DOCTYPE html>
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
<script src="../vue.global.js"><\/script>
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
<\/script>
</body>
</html>`,goal:"onMounted 里启动定时器让时钟每秒跳一次；onUnmounted 里清掉定时器防止内存泄漏",points:["onMounted 里启动 setInterval，onUnmounted 里 clearInterval","定时器变量要声明在 setup 顶层，两个钩子都能访问","内存泄漏：组件没了但定时器还在后台跑"],codePre:`let clockTimer = null;
const clockTick = ref(0);

// TODO ① 从 Vue 解构里同时引入 onMounted 和 onUnmounted
// TODO ② onMounted 里启动 setInterval，每秒让 clockTick +1
// TODO ③ onUnmounted 里 clearInterval 清掉定时器`,codePost:`

return { clockTick };`,tplPre:"",tplPost:"",hints:{1:"setInterval 会每隔一段时间执行一次回调。clockTick 是个 ref，每次 +1 页面就自动刷新。注意清理：组件卸载时定时器不会自动停，必须用 clearInterval 手动清。",2:`const { createApp, ref, onMounted, onUnmounted } = Vue;

let clockTimer = null;
onMounted(function () {
    clockTimer = setInterval(function () {
        clockTick.value++;
    }, 1000);
});
onUnmounted(function () {
    if (clockTimer) clearInterval(clockTimer);
});`,3:`完整代码：
onMounted(function () {
    clockTimer = setInterval(function () {
        clockTick.value++;
    }, 1000);
});
onUnmounted(function () {
    if (clockTimer) clearInterval(clockTimer);
});`},bAnswer:"clockTick",react:function(o){o.clockTick.value=0},cases:[{name:"时钟在走（至少跳 1 次）",set:function(o){},expect:"至少 1",min:1}],checkMounted:!0,checkUnmounted:!0,waitAfterReact:1600}],Sn=[{no:1,title:"定义运单卡组件",kind:"component",file:"p4-1-1.html",targetSrc:"/previews/p4-1-module1.html",prop:"waybillCard",holeTip:"setup 里的状态数据（TODO_A）、组件对象里的模板引用 id（TODO_C）、模板里的数据渲染（TODO_B）、把组件全局注册成标签（TODO_E）、根模板里的组件标签（TODO_D）",needC:!0,needD:!0,needE:!0,codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用模板外置的写法定义一个运单卡组件：填好模板引用、把卡片数据接上、把组件注册成标签，再在页面里写上标签，点按钮能把状态改成「已签收」",points:["TODO_A：setup 里造 status（初始「待揽收」）和 sign 函数，最后 return 出去","TODO_C：组件对象的 template 填 '#waybill-card-tpl'，照抄上面 template 标签的 id","TODO_B：模板里写 {{ status }}，页面才会显示这份数据","TODO_E：把组件注册成标签：app.component('waybill-card', WaybillCard);","TODO_D：在根模板 .cards 里写一行 <waybill-card></waybill-card>","按钮不用改：v-if 已经写好，签收后自动消失"],hints:{1:`这一关结构和模板已经全部写好了，你要填五处，顺序就是它诞生的顺序：① 在 setup 里造这份数据——const status = ref("待揽收")，写 sign 函数把 status 改成"已签收"，最后 return 出 status 和 sign；② 组件对象里 template: '#TODO_C'，把 TODO_C 换成上面那个 <template> 标签的 id（看它 id="..." 写的是什么）；③ 模板里状态那一行现在是 {{ TODO_B }} 占位，换成 setup 里 return 出来的数据名（status）；④ 在 TODO_E 处把组件登记成标签——app.component('waybill-card', WaybillCard)；⑤ 根模板的 .cards 里写一行 <waybill-card></waybill-card>，把组件摆到页面上。注册就是"把模具发下去"，不注册，页面上写的标签没人认领，不会显示。`,2:`setup 里写：
const status = ref("待揽收");
function sign() {
    ____________
}
return { status: status, sign: sign };

template: '#waybill-card-tpl'

模板那一行改成：<div class="status">{{ status }}</div>

注册：
app.component('waybill-card', WaybillCard);

根模板里写：<waybill-card></waybill-card>`,3:`完整写法：

setup：
const status = ref("待揽收");
function sign() {
    status.value = "已签收";
}
return { status: status, sign: sign };

template: '#waybill-card-tpl'

模板：
<div class="status">{{ status }}</div>

注册：
const app = createApp({});
app.component('waybill-card', WaybillCard);
app.mount("#app");

根模板：<waybill-card></waybill-card>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(h){if(!h)return"";const v=h.querySelector(".status"),w=v?v.textContent:h.textContent;return w.indexOf("已签收")!==-1?"已签收":w.indexOf("待揽收")!==-1?"待揽收":""},i=r().length;t.push({name:"渲染出 1 张运单卡",ok:i===1,detail:i===1?"卡片已出现":i===0?"一张卡都没有：先检查 TODO_E 的注册语句写没写，再看标签写没写":"现在有 "+i+" 张，卡片最外层 class 要用 waybill-card"});const c=s(r()[0]);t.push({name:"状态初始是「待揽收」",ok:c==="待揽收",detail:c?"读到「"+c+"」":"没读到状态文字，检查 .status 那一行"});const d=r()[0],m=d?d.querySelector(".sign-btn")||d.querySelector("button"):null;m&&m.click(),await y();const u=s(r()[0]);let b;u?b="点完读到「"+u+"」":m?b="点完没读到状态文字":b="卡片里没有按钮：按钮上的 v-if 依赖 status，先把模板里的数据名和 setup 补好",t.push({name:"点「确认签收」后变成「已签收」",ok:u==="已签收",detail:b});const g=!!(r()[0]&&r()[0].querySelector(".sign-btn"));return t.push({name:"签收后按钮消失",ok:!g,detail:g?"状态变了但按钮还在，检查模板里按钮那行的 v-if":"按钮已隐藏，签收只能做一次"}),{checks:t}}},{no:2,title:"运单卡组件复用",kind:"component",file:"p4-1-2.html",targetSrc:"/previews/p4-1-module2.html",prop:"waybillCard",holeTip:"根模板里的三个组件标签（TODO_A）",needB:!0,blockKey:"A",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"注册和模板都已经写好，这一关只做一件事：在页面上把 waybill-card 标签写三次，得到三张各管各状态的运单卡",points:["组件已经注册好了：app.component('waybill-card', WaybillCard)，标签名就是 waybill-card",'模板也外置好了：组件对象的 template 指向 <template id="waybill-card-tpl">',"TODO_A：在根模板 .cards 里写三行 <waybill-card></waybill-card>","标签写几个就出现几张卡，每张卡各管各的 status：点第 1 张，另外两张不受影响"],hints:{1:"这一关组件对象、模板、注册都写好了，只剩一个空：在 HTML 的 TODO_A 处把 <waybill-card></waybill-card> 写三遍。组件只登记了一次，标签写几个就复用它几次，每张卡各自拥有一份 status。",2:`模板里写三行：
<waybill-card></waybill-card>
<waybill-card></waybill-card>
<waybill-card></waybill-card>`,3:`完整写法：
<div class="cards">
    <waybill-card></waybill-card>
    <waybill-card></waybill-card>
    <waybill-card></waybill-card>
</div>

注意：注册语句 app.component('waybill-card', WaybillCard) 已经写好了，不用再写一遍。`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(g){if(!g)return"";const h=g.querySelector(".status"),v=h?h.textContent:g.textContent;return v.indexOf("已签收")!==-1?"已签收":v.indexOf("待揽收")!==-1?"待揽收":""},i=r().length;t.push({name:"渲染出 3 张运单卡",ok:i===3,detail:i===3?"三张卡都出现了":"现在有 "+i+" 张，检查 .cards 里的标签写了几行"});const c=[0,1,2].map(function(g){return s(r()[g])});t.push({name:"三张卡初始都是「待揽收」",ok:c.length===3&&c[0]==="待揽收"&&c[1]==="待揽收"&&c[2]==="待揽收",detail:c.join("、")||"没读到状态"});const d=r()[0],m=d?d.querySelector(".sign-btn")||d.querySelector("button"):null;m&&m.click(),await y();const u=[0,1,2].map(function(g){return s(r()[g])});t.push({name:"点第 1 张，只有它变成「已签收」",ok:u[0]==="已签收"&&u[1]==="待揽收"&&u[2]==="待揽收",detail:u.join("、")||"没读到状态"});const b=[0,1,2].map(function(g){const h=r()[g];return!!(h&&h.querySelector(".sign-btn"))});return t.push({name:"只有第 1 张的签收按钮消失",ok:b[0]===!1&&b[1]===!0&&b[2]===!0,detail:b[0]===!1&&b[1]===!0&&b[2]===!0?"第 1 张按钮没了，另两张还在":"三张按钮状态是 "+b.map(function(g){return g?"在":"没了"}).join("、")+"，检查模板里按钮那行的 v-if"}),{checks:t}}},{no:3,title:"组件的注册范围",kind:"component",file:"p4-1-3.html",targetSrc:"/previews/p4-1-module3.html",prop:"waybillList",holeTip:"列表组件的局部注册与模板（TODO_A）、把列表组件注册成标签（TODO_B）、根模板里使用列表标签（TODO_C）",needE:!0,needD:!0,regKey:"B",tagKey:"C",regTip:"在 TODO_B 处把列表组件注册成 waybill-list 标签：app.component('waybill-list', WaybillList);",tagTip:"在根模板「运单列表」下面写一行 <waybill-list></waybill-list>，把列表组件摆到页面上",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"写三处：列表组件本体、把列表组件注册成 waybill-list 标签、在根模板里用一次标签；代码里标着「✗ 错误示范」的 waybill-card 不要照它写",points:['TODO_A：列表组件里用 components 局部注册 waybill-card，模板用 class="waybill-list" 包住两张卡',"TODO_B：把列表组件注册成标签：app.component('waybill-list', WaybillList);","TODO_C：在根模板「运单列表」下面写一行 <waybill-list></waybill-list>，列表才会出现","代码里标着「✗ 错误示范」的那段 <waybill-card> 别照写：根组件没登记 waybill-card，写在这里也渲染不出来"],hints:{1:"这一关要写三处：① TODO_A 列表组件本体——用 components 局部注册 waybill-card，模板用 .waybill-list 包住两张卡；② TODO_B 把列表组件注册成 waybill-list，页面上的 <waybill-list> 才认得出它；③ TODO_C 在根模板「运单列表」下面写一行 <waybill-list></waybill-list>。代码里标着「✗ 错误示范」的那段 <waybill-card> 是反面例子：它写在根组件里，而根组件没登记 waybill-card，所以渲染不出来，也别把 waybill-card 注册给整个应用。",2:`列表组件（TODO_A）：
const WaybillList = {
    components: { 'waybill-card': WaybillCard },
    template: \`
        <div class="waybill-list">
            <waybill-card></waybill-card>
            <waybill-card></waybill-card>
        </div>
    \`
};

注册这一行（TODO_B）：
app.component('waybill-list', WaybillList);

根模板里写（TODO_C）：
<waybill-list></waybill-list>`,3:`完整写法：
// TODO_A：列表组件
const WaybillList = {
    components: { 'waybill-card': WaybillCard },
    template: \`
        <div class="waybill-list">
            <waybill-card></waybill-card>
            <waybill-card></waybill-card>
        </div>
    \`
};

// TODO_B：把列表组件注册成标签
const app = createApp({});
app.component('waybill-list', WaybillList);
app.mount("#app");

<!-- TODO_C：根模板里用一次列表标签 -->
<waybill-list></waybill-list>`},check:async function(o,l,y){const t=[],r=l.querySelectorAll(".waybill-list .waybill-card").length;t.push({name:"列表里渲染出 2 张运单卡",ok:r===2,detail:r===2?"两张卡都在列表里":"现在有 "+r+" 张，先看列表组件有没有注册成 waybill-list，再检查局部注册和两个标签"});const s=l.querySelectorAll(".stray .waybill-card").length;return t.push({name:"根组件里那一行标签没有渲染出卡片",ok:s===0,detail:s?"渲染出了 "+s+" 张——说明你把 waybill-card 登记给了整个应用，这一关要的是只登记给列表组件":"没有渲染，符合预期：范围之外用不了"}),{checks:t}}}],zn=[{no:1,title:"重量超限就提醒",prop:"overTip",file:"p3-2-1.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"重量超过 10kg 时，面单上出现超重提示；不超过就清空",points:["watch 的第一个参数写 weight 本身，不是 weight.value","回调里改 overTip.value，面单上的提示才会跟着变"],codePre:`const weight = ref(3);
const overTip = ref("");

// ① 侦听器写在这里：盯住 weight，超过 10 就改提示`,codePost:`

return { weight, overTip };`,tplPre:'<span class="result" data-check="overTip">{{ ',tplPost:" }}</span>",hints:{1:'分两步：① 用 watch 盯住 weight；② 在回调里判断新值有没有超过 10，超了就把 overTip.value 写成"超重，需拆分包裹"，没超就写成空字符串。注意 watch 的第一个参数要写 weight 本身。',2:`watch(______, function (n) {
    if (______) {
        overTip.value = "超重，需拆分包裹";
    } else {
        overTip.value = "";
    }
});

模板里写：overTip`,3:`watch(weight, function (n) {
    if (n > 10) {
        overTip.value = "超重，需拆分包裹";
    } else {
        overTip.value = "";
    }
});

模板里写：overTip`},bAnswer:"overTip",skipReact:!0,react:function(o){o.weight.value=12},cases:[{name:"重量 0",set:function(o){o.weight.value=0},expect:""},{name:"重量 8（正常范围内）",set:function(o){o.weight.value=8},expect:""},{name:"重量正好 10（还没超）",set:function(o){o.weight.value=10},expect:""},{name:"重量 10.5（刚超一点）",set:function(o){o.weight.value=10.5},expect:"超重，需拆分包裹"},{name:"重量 12",set:function(o){o.weight.value=12},expect:"超重，需拆分包裹"},{name:"改回 6（提示要清空）",set:function(o){o.weight.value=6},expect:""}]},{no:2,title:"重量没变就不重复提交",prop:"submitCount",file:"p3-2-2.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"重量真的发生变化时提交次数 +1；传同一个值不算变化，不增加",points:["watch 只在值真的变了才触发，重复赋同一个值不会触发",'所以不需要自己写"值有没有变"的判断'],codePre:`const weight = ref(12);
const submitCount = ref(0);

// ① 侦听器写在这里：值变了就把次数加一`,codePost:`

return { weight, submitCount };`,tplPre:'<span class="result" data-check="submitCount">{{ ',tplPost:" }}</span>",hints:{1:'这关不用判断重量大小，只要"值变了就记一次"。用 watch 盯 weight，回调里把 submitCount.value 加一。注意：Vue 的 watch 本身就会跳过"同一个值"，你不用自己写 if。',2:`watch(______, function () {
    submitCount.______;
});

模板里写：submitCount`,3:`watch(weight, function () {
    submitCount.value++;
});

模板里写：submitCount`},bAnswer:"submitCount",skipReact:!0,checkFirstPaint:{name:"页面打开时还没提交过（初始值不算一次）",expect:"0"},react:function(o){o.weight.value=8},cases:[{name:"改成 8（提交一次）",set:function(o){o.weight.value=8},expect:"1"},{name:"又填 8（值没变，不重复提交）",set:function(o){o.weight.value=8},expect:"1"},{name:"改成 15（再提交一次）",set:function(o){o.weight.value=15},expect:"2"},{name:"又填 15（值没变，还是不提交）",set:function(o){o.weight.value=15},expect:"2"}]},{no:3,title:"表单里改了某一项也要响应",prop:"completeTip",file:"p3-2-3.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"姓名和电话都填了才提示完整，改对象里的某一项也要重新判断",points:["改对象内部属性时，ref 本身没有换，默认的 watch 看不到","加 { deep: true } 才能侦听到对象内部的变化"],codePre:`const sender = ref({ name: "", phone: "" });
const completeTip = ref("");

// ① 侦听器写在这里：盯住整个 sender 对象，包括里面的属性`,codePost:`

return { sender, completeTip };`,tplPre:'<span class="result" data-check="completeTip">{{ ',tplPost:" }}</span>",hints:{1:'寄件人是个对象，客户改的是 sender.value.name 这种"对象里面的属性"。默认的 watch 只盯对象本身换没换，看不到内部改动，所以要加一个配置让它往里面看。',2:`watch(______, function () {
    if (sender.value.name && sender.value.phone) {
        completeTip.value = "寄件人信息已完整";
    } else {
        completeTip.value = "";
    }
}, ______);

模板里写：completeTip`,3:`watch(sender, function () {
    if (sender.value.name && sender.value.phone) {
        completeTip.value = "寄件人信息已完整";
    } else {
        completeTip.value = "";
    }
}, { deep: true });

模板里写：completeTip`},bAnswer:"completeTip",skipReact:!0,react:function(o){o.sender.value.phone="13800138000"},cases:[{name:"只填姓名（还不完整）",set:function(o){o.sender.value.name="张三"},expect:""},{name:"再填电话（完整了）",set:function(o){o.sender.value.phone="13800138000"},expect:"寄件人信息已完整"},{name:"把电话清空（又不完整）",set:function(o){o.sender.value.phone=""},expect:""},{name:"整体换成一个完整的对象",set:function(o){o.sender.value={name:"李四",phone:"13900139000"}},expect:"寄件人信息已完整"}]},{no:4,title:"页面一打开就校验一次",prop:"overTip",file:"p3-2-4.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:"页面带着 12kg 打开时，超重提示在首屏就该出现，不用等客户改动",points:["watch 默认只在值变化时触发，首屏不会执行","{ immediate: true } 让它在建立侦听的那一刻先跑一次"],codePre:`const weight = ref(12);
const overTip = ref("");

// ① 侦听器写在这里：打开页面就先判断一次`,codePost:`

return { weight, overTip };`,tplPre:'<span class="result" data-check="overTip">{{ ',tplPost:" }}</span>",hints:{1:'想一想：页面刚打开，weight 就是 12，从来没"变"过，watch 会触发吗？不会。有个配置可以让它在建立的那一刻先执行一次，把首屏的情况也算进去。',2:`watch(weight, function (n) {
    if (n > 10) {
        overTip.value = "超重，需拆分包裹";
    } else {
        overTip.value = "";
    }
}, ______);

模板里写：overTip`,3:`watch(weight, function (n) {
    if (n > 10) {
        overTip.value = "超重，需拆分包裹";
    } else {
        overTip.value = "";
    }
}, { immediate: true });

模板里写：overTip`},bAnswer:"overTip",skipReact:!0,checkFirstPaint:{name:"页面一打开就提示超重（客户没改过）",expect:"超重，需拆分包裹"},react:function(o){o.weight.value=6},cases:[{name:"改成 6（不超重了）",set:function(o){o.weight.value=6},expect:""},{name:"改成 12（又超重）",set:function(o){o.weight.value=12},expect:"超重，需拆分包裹"}]},{no:5,title:"记下每一次重量调整",prop:"lastChange",file:"p3-2-5.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

    <script src="../vue.global.js"><\/script>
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
    <\/script>
</body>
</html>`,goal:'每改一次重量，面单上记下"改之前 → 改之后"，例如 12kg → 8kg',points:["watch 回调的两个参数顺序是 (新值, 旧值)，别写反",'写"改之前 → 改之后"，就是把旧值放前面、新值放后面'],codePre:`const weight = ref(12);
const lastChange = ref("");

// ① 侦听器写在这里：拿到新旧值，拼成"旧 → 新"`,codePost:`

return { weight, lastChange };`,tplPre:'<span class="result" data-check="lastChange">{{ ',tplPost:" }}</span>",hints:{1:'watch 的回调能拿到两个参数：这次的值和上一次的值。要写"改之前 → 改之后"，就是"上一次 → 这一次"。注意顺序，很多人在这一步写反，结果正好反过来。',2:`watch(weight, function (______, ______) {
    lastChange.value = ______ + "kg → " + ______ + "kg";
});

模板里写：lastChange`,3:`watch(weight, function (n, o) {
    lastChange.value = o + "kg → " + n + "kg";
});

模板里写：lastChange`},bAnswer:"lastChange",skipReact:!0,react:function(o){o.weight.value=5},cases:[{name:"12 改成 8",set:function(o){o.weight.value=8},expect:"12kg → 8kg"},{name:"8 改成 5",set:function(o){o.weight.value=5},expect:"8kg → 5kg"},{name:"5 改成 15",set:function(o){o.weight.value=15},expect:"5kg → 15kg"}]}],Bn=[{no:1,title:"加一个「费用明细」选项卡",kind:"component",file:"p4-2-1.html",targetSrc:"/previews/p4-2-module1.html",prop:"currentComp",holeTip:"切换变量 current、组件名换算 currentComp、把「费用明细」加进 tabs（TODO_A）；切换占位（TODO_B）；注册费用明细组件（TODO_E）",needE:!0,regTip:"在 TODO_E 处写 app.component('fee-detail', FeeDetail);",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"在已有的运单详情页上新增「费用明细」选项卡：写好切换逻辑、把新标签加进 tabs、注册组件，并保证三个标签都能正常切换",points:["TODO_A：写 current（初值 info）、currentComp（按 key 找到组件名），把费用明细加进 tabs（写进数组字面量或 push 都行），最后 return 出去",'TODO_B：面板里写 <component :is="currentComp"></component>',"TODO_E：注册费用明细组件 app.component('fee-detail', FeeDetail);","三个标签都要能切；同一时间面板里只显示一块内容"],hints:{1:`这一关只加一个标签，但要把切换逻辑补全。顺序：① setup 里写 current（初值 info）；② 写 currentComp，用 for 循环在 tabs 里找 key 等于 current 的那一项，返回它的 comp；③ 把「费用明细」加进 tabs：直接写进数组字面量，或者 tabs.push({ key: 'fee', label: '费用明细', comp: 'fee-detail' })；④ return { current, tabs, currentComp }；⑤ 面板里写 <component :is="currentComp"></component>；⑥ 注册：app.component('fee-detail', FeeDetail)。`,2:`setup 里写：
const current = ref('info');
const currentComp = computed(function () {
    for (let i = 0; i < tabs.length; i++) {
        if (tabs[i].key === current.value) {
            return tabs[i].comp;
        }
    }
    return 'waybill-info';
});
tabs.push({ key: 'fee', label: '费用明细', comp: 'fee-detail' });
return { current, tabs, currentComp };

面板：<component :is="currentComp"></component>

注册：app.component('fee-detail', FeeDetail);`,3:`完整写法：

setup 末尾：
const current = ref('info');
const currentComp = computed(function () {
    for (let i = 0; i < tabs.length; i++) {
        if (tabs[i].key === current.value) {
            return tabs[i].comp;
        }
    }
    return 'waybill-info';
});
tabs.push({ key: 'fee', label: '费用明细', comp: 'fee-detail' });
return { current, tabs, currentComp };

面板：
<component :is="currentComp"></component>

注册：
app.component('fee-detail', FeeDetail);`},check:async function(o,l,y){const t=[],r=l.querySelectorAll(".tabs button"),s=function(u){return!!l.querySelector(".panel ."+u)},i=function(){return["info","track","fee"].filter(s).length},c=function(u){for(let b=0;b<r.length;b++)if((r[b].textContent||"").indexOf(u)!==-1)return r[b];return null};t.push({name:"标签栏渲染出 3 个按钮",ok:r.length===3,detail:r.length===3?"三个标签都在":"现在有 "+r.length+" 个按钮：检查 tabs 里有没有加费用明细"}),t.push({name:"初始只显示「基本信息」",ok:s("info")&&!s("track")&&!s("fee"),detail:s("info")?"初始面板正确":"初始没有显示基本信息：检查 current 初值是不是 info，以及面板里有没有写 <component :is>"});const d=c("费用明细");d&&d.click(),await y(),t.push({name:"点「费用明细」能切到费用面板",ok:!s("info")&&s("fee"),detail:s("fee")?"已切到费用明细":"点了没切过去：检查 currentComp 是否找到 fee-detail，以及 fee-detail 有没有注册"});const m=c("物流轨迹");return m&&m.click(),await y(),t.push({name:"点「物流轨迹」能切回轨迹",ok:!s("fee")&&s("track"),detail:s("track")?"已切回物流轨迹":"点了没切回：检查 current 是否跟着按钮改变"}),t.push({name:"同一时间只显示一块面板",ok:i()===1,detail:i()===1?"面板互斥正常":"现在同时显示了 "+i()+" 块：切换应该用 <component :is>，不要用 v-if 把多块都放进去"}),{checks:t}}},{no:2,title:"再加一个「电子回单」选项卡",kind:"component",file:"p4-2-2.html",targetSrc:"/previews/p4-2-module2.html",prop:"currentComp",holeTip:"往 tabs 里加「电子回单」（TODO_A）；注册电子回单组件（TODO_E）",needE:!0,regTip:"在 TODO_E 处写 app.component('e-receipt', EReceipt);",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"再加一个「电子回单」选项卡：只改数组和注册两处，验证「加标签只加一项」",points:["TODO_A：把「电子回单」加进 tabs（写进数组字面量或 push 都行），key 用 receipt，comp 用 e-receipt","TODO_E：app.component('e-receipt', EReceipt);","四个标签都能切；同一时间只显示一块面板","切换占位那一行不用改"],hints:{1:"这一关不写切换逻辑，它已经在骨架里。只做两件事：① 把电子回单加进 tabs（key 用 receipt，comp 用 e-receipt；直接写进数组字面量或 push 都可以）；② 注册 e-receipt。加完刷新预览，标签栏会自动多出一个按钮。",2:`setup 里写：
tabs.push({ key: 'receipt', label: '电子回单', comp: 'e-receipt' });

注册：
app.component('e-receipt', EReceipt);`,3:`完整写法：

tabs.push({ key: 'receipt', label: '电子回单', comp: 'e-receipt' });

app.component('e-receipt', EReceipt);`},check:async function(o,l,y){const t=[],r=l.querySelectorAll(".tabs button"),s=function(b){return!!l.querySelector(".panel ."+b)},i=function(){return["info","track","fee","receipt"].filter(s).length},c=function(b){for(let g=0;g<r.length;g++)if((r[g].textContent||"").indexOf(b)!==-1)return r[g];return null};t.push({name:"标签栏渲染出 4 个按钮",ok:r.length===4,detail:r.length===4?"四个标签都在":"现在有 "+r.length+" 个按钮：检查 tabs 里有没有加电子回单"}),t.push({name:"初始只显示「基本信息」",ok:s("info")&&i()===1,detail:s("info")?"初始面板正确":"初始没有显示基本信息"});const d=c("电子回单");d&&d.click(),await y(),t.push({name:"点「电子回单」能切到回单面板",ok:!s("info")&&s("receipt"),detail:s("receipt")?"已切到电子回单":"点了没切过去：检查 tabs 里 receipt 的 comp 是不是 e-receipt，以及有没有注册"});const m=c("费用明细");m&&m.click(),await y(),t.push({name:"点「费用明细」能切回去",ok:!s("receipt")&&s("fee"),detail:s("fee")?"已切到费用明细":"点了没切过去：检查原有标签是否被破坏"});const u=c("物流轨迹");return u&&u.click(),await y(),t.push({name:"原来的「物流轨迹」仍然正常",ok:!s("fee")&&s("track"),detail:s("track")?"原有标签正常":"原有标签被破坏了：检查有没有改动切换逻辑"}),t.push({name:"同一时间只显示一块面板",ok:i()===1,detail:i()===1?"面板互斥正常":"同时显示了 "+i()+" 块"}),{checks:t}}},{no:3,title:"切走再切回，备注还在",kind:"component",file:"p4-2-3.html",targetSrc:"/previews/p4-2-module3.html",prop:"remark",holeTip:"remark 状态（TODO_A）、备注输入框（TODO_B）、keep-alive 包住切换占位（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"给「基本信息」加一个备注输入框，再用 keep-alive 包住切换占位：切到别的标签再切回来，备注还在",points:["TODO_A：在 WaybillInfo 的 setup 里写 const remark = ref(''); return { remark };",'TODO_B：模板末尾写 <input class="remark" v-model="remark" placeholder="添加备注">','TODO_D：面板里写 <keep-alive><component :is="currentComp"></component></keep-alive>',"输入备注 → 切到费用明细 → 切回基本信息，备注不能丢"],hints:{1:"这一关三处：①基本信息组件里要有自己的状态 remark，并在 setup 里 return；②模板里加一个输入框，class 必须是 remark，用 v-model 绑定 remark；③面板里把 <component> 用 <keep-alive> 包起来。keep-alive 的作用是切走时缓存组件，不销毁。",2:`setup：
const remark = ref('');
return { remark };

模板：
<input class="remark" v-model="remark" placeholder="添加备注">

面板：
<keep-alive><component :is="currentComp"></component></keep-alive>`,3:`完整写法：

setup：
const remark = ref('');
return { remark };

模板末尾：
<input class="remark" v-model="remark" placeholder="添加备注">

面板：
<keep-alive><component :is="currentComp"></component></keep-alive>`},check:async function(o,l,y){const t=[],r=l.querySelectorAll(".tabs button"),s=function(m){return!!l.querySelector(".panel ."+m)},i=function(){return["info","track","fee","receipt"].filter(s).length},c=l.querySelector(".panel .remark"),d=function(m){for(let u=0;u<r.length;u++)if((r[u].textContent||"").indexOf(m)!==-1)return r[u];return null};if(t.push({name:"基本信息里有备注输入框",ok:!!c,detail:c?"找到 .remark 输入框":'没找到 .remark：检查 TODO_B 的 input 有没有写 class="remark"'}),t.push({name:"四个标签都还在",ok:r.length===4,detail:r.length===4?"标签完整":"标签数量变少了，检查有没有改动 tabs"}),c){c.value="测试备注",c.dispatchEvent(new Event("input",{bubbles:!0})),await y();const m=d("费用明细");m&&m.click(),await y();const u=d("基本信息");u&&u.click(),await y();const b=l.querySelector(".panel .remark");t.push({name:"切走再切回，备注还在",ok:!!b&&b.value==="测试备注",detail:b&&b.value==="测试备注"?"备注被保留：keep-alive 生效":"备注丢了：面板里是不是没有用 <keep-alive> 包住 <component>"})}return t.push({name:"同一时间只显示一块面板",ok:i()===1,detail:i()===1?"面板互斥正常":"同时显示了 "+i()+" 块"}),{checks:t}}}],Nn=[{no:1,title:"把运单数据传给卡片",kind:"component",file:"p4-3-1.html",targetSrc:"/previews/p4-3-module1.html",prop:"waybill",holeTip:"子组件声明 props（TODO_A）、模板里用 waybill 的字段显示数据（TODO_B）、父组件标签上用 :waybill 传值（TODO_C）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"给运单卡组件声明 props，父组件用 :waybill 传一份数据进去，卡片上显示运单号、收件人和状态",points:["TODO_A：在组件对象里写 props: ['waybill']，声明这张卡要接收一个叫 waybill 的数据","TODO_B：模板里写三行，用 {{ waybill.no }}、{{ waybill.receiver }}、{{ waybill.status }} 取数据",'TODO_C：父组件标签写成 <waybill-card :waybill="waybill"></waybill-card>，冒号不能少','不带冒号的 waybill="waybill" 传的是字符串，不是数据'],hints:{1:'这一关要打通「父给、子收、子显示」三步：① 子组件的 props 数组里写上 waybill；② 模板里用 {{ waybill.no }} 这样从对象上取字段；③ 父组件模板里写 <waybill-card :waybill="waybill"></waybill-card>，冒号表示把变量传下去，不加冒号就只是个字符串。',2:`子组件：
props: ['waybill']

模板：
<div class="no">运单号 {{ waybill.no }}</div>
<div class="name">收件人 {{ waybill.receiver }}</div>
<div class="status">{{ waybill.status }}</div>

父组件模板：
<waybill-card :waybill="waybill"></waybill-card>`,3:`完整写法：

const WaybillCard = {
    template: '#waybill-card-tpl',
    props: ['waybill'],
    setup: function () {
        return {};
    }
};

模板：
<div class="waybill-card">
    <div class="no">运单号 {{ waybill.no }}</div>
    <div class="name">收件人 {{ waybill.receiver }}</div>
    <div class="status">{{ waybill.status }}</div>
</div>

根模板：
<waybill-card :waybill="waybill"></waybill-card>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(u){const b=r()[u];return b?b.textContent:""},i=r().length;t.push({name:"渲染出 1 张运单卡",ok:i===1,detail:i===1?"卡片已出现":i===0?"一张卡都没有：先看 TODO_C 有没有写组件标签，再看 TODO_A 的 props 声明":"现在有 "+i+" 张，卡片外层 class 要用 waybill-card"});const c=s(0);t.push({name:"卡片显示运单号 WX20261201001",ok:c.indexOf("WX20261201001")!==-1,detail:c.indexOf("WX20261201001")!==-1?"运单号已显示":"没读到运单号：模板里用 {{ waybill.no }} 取数据，别把文字写死"}),t.push({name:"卡片显示收件人「张明」",ok:c.indexOf("张明")!==-1,detail:c.indexOf("张明")!==-1?"收件人已显示":"没读到收件人：模板里用 {{ waybill.receiver }} 取数据"}),t.push({name:"卡片显示状态「待揽收」",ok:c.indexOf("待揽收")!==-1,detail:c.indexOf("待揽收")!==-1?"状态已显示":"没读到状态：模板里用 {{ waybill.status }} 取数据"});let d=!1,m="没找到父组件的 waybill 数据";try{const u=o.__test__;u&&u.waybill&&u.waybill.value&&(u.waybill.value.receiver="李娜",await y(),d=s(0).indexOf("李娜")!==-1,m=d?"父组件数据一变，卡片立即跟着更新":"改了父组件的数据，卡片没跟着变：模板里可能把文字写死了，应该绑定 waybill 的字段")}catch(u){m="检查时出错："+(u&&u.message?u.message:u)}return t.push({name:"改父组件数据，卡片跟着更新",ok:d,detail:m}),{checks:t}}},{no:2,title:"用 v-for 渲染运单列表",kind:"component",file:"p4-3-2.html",targetSrc:"/previews/p4-3-module2.html",prop:"waybills",holeTip:"父组件模板里的 v-for 列表渲染（TODO_A）：循环 waybills、写 :key、把每一项用 :waybill 传给卡片",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-for 循环 waybills，把每一条运单分别传给卡片组件，页面渲染出三张内容不同的运单卡",points:['TODO_A：写 <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>',"v-for 负责「每一条都来一次」，item 是当前这一条",":key 用不会重复的字段（这里的运单号 item.no），帮 Vue 认出每一项",':waybill="item" 里的冒号不能少，否则传下去的是字符串 "item"'],hints:{1:'列表渲染只写一行标签：v-for 让标签按数组长度重复，item 是当前这一条，:key 用运单号区分每一项，:waybill="item" 把当前这条交给卡片。三个属性缺一个都会出问题。',2:`<waybill-card
    v-for="item in waybills"
    :key="item.no"
    :waybill="item"
></waybill-card>`,3:`完整写法：
<div class="cards">
    <waybill-card v-for="item in waybills" :key="item.no" :waybill="item"></waybill-card>
</div>

检查三处：v-for 循环的是 waybills；:key 用 item.no；:waybill 传的是 item（不是 waybills）。`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(u){const b=r()[u];return b?b.textContent:""},i=r().length;t.push({name:"渲染出 3 张运单卡",ok:i===3,detail:i===3?"三张卡都出现了":"现在有 "+i+" 张：检查 TODO_A 的 v-for 是否循环 waybills"});const c=s(0),d=s(1),m=s(2);return t.push({name:"第 1 张显示张明的运单",ok:c.indexOf("WX20261201001")!==-1&&c.indexOf("张明")!==-1,detail:c.indexOf("WX20261201001")!==-1&&c.indexOf("张明")!==-1?"第 1 张数据正确":"第 1 张读到："+(c||"空")+"，检查 :waybill 是否传的 item"}),t.push({name:"第 2 张显示李娜的运单",ok:d.indexOf("WX20261201002")!==-1&&d.indexOf("李娜")!==-1,detail:d.indexOf("WX20261201002")!==-1&&d.indexOf("李娜")!==-1?"第 2 张数据正确":"第 2 张读到："+(d||"空")+"，三张卡是不是显示成了同一条数据"}),t.push({name:"第 3 张显示王芳的运单",ok:m.indexOf("WX20261201003")!==-1&&m.indexOf("王芳")!==-1&&m.indexOf("已签收")!==-1,detail:m.indexOf("WX20261201003")!==-1&&m.indexOf("王芳")!==-1&&m.indexOf("已签收")!==-1?"第 3 张数据正确":"第 3 张读到："+(m||"空")+"，检查每条数据是否都传给了自己的卡片"}),{checks:t}}}],Pn=[{no:1,title:"把签收事件发出来",kind:"component",file:"p4-4-1.html",targetSrc:"/previews/p4-4-module1.html",prop:"sign",holeTip:"子组件声明 emits（TODO_A）、点击时 context.emit 发事件（TODO_B）、父组件标签 @sign 监听（TODO_C）、onSign 里改状态并计数（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"子组件被点击时把「有人签收了」报给父组件，父组件收到后把这张运单改成已签收，并让签收计数加一",points:["TODO_A：子组件里写 emits: ['sign']，先登记这个事件名","TODO_B：onSignClick 里写 context.emit('sign')，点击时把事件发出去",'TODO_C：父组件模板写 <waybill-card :waybill="waybill" @sign="onSign"></waybill-card>，@sign 负责监听',"TODO_D：onSign 里写 waybill.value.status = '已签收'，再让 signedCount 加一","不用改：卡片模板和运单数据已经写好了"],hints:{1:`这一关打通「发—接—改」三步：① 子组件 emits 里登记 sign；② 点击函数里 context.emit('sign') 把事件发出去；③ 父组件标签用 @sign="onSign" 监听；④ onSign 里改状态、加计数。四个位置缺一个，点签收都不会有反应。`,2:`子组件：
emits: ['sign']

function onSignClick() {
    context.emit('sign');
}

父组件模板：
<waybill-card :waybill="waybill" @sign="onSign"></waybill-card>

onSign：
waybill.value.status = '已签收';
signedCount.value = signedCount.value + 1;`,3:`完整写法：

const WaybillCard = {
    template: '#waybill-card-tpl',
    props: ['waybill'],
    emits: ['sign'],
    setup(props, context) {
        function onSignClick() {
            context.emit('sign');
        }
        return { onSignClick: onSignClick };
    }
};

父组件模板：
<waybill-card :waybill="waybill" @sign="onSign"></waybill-card>

function onSign() {
    waybill.value.status = '已签收';
    signedCount.value = signedCount.value + 1;
}`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(g){return r()[g]||null},i=function(g){const h=s(g),v=h?h.querySelector(".status"):null;return v?v.textContent:""},c=function(){const g=l.querySelector(".kpi");return g?g.textContent:""},d=function(){const g=c().match(/(\d+)/);return g?Number(g[1]):-1},m=function(g){const h=s(g);return h?h.querySelector(".sign-btn"):null},u=r().length;t.push({name:"渲染出 1 张运单卡",ok:u===1,detail:u===1?"卡片已出现":u===0?"一张卡都没有：先看 TODO_C 有没有写组件标签":"现在有 "+u+" 张，本关只需要一张"}),t.push({name:"初始是待签收、计数 0",ok:u===1&&i(0).indexOf("待签收")!==-1&&d()===0,detail:u===1&&i(0).indexOf("待签收")!==-1&&d()===0?"初始状态正确":"初始应是「待签收」、计数 0；现在状态："+(i(0)||"空")+"，计数："+d()});const b=m(0);return t.push({name:"卡片上有签收按钮",ok:!!b,detail:b?"找到签收按钮":"没找到 .sign-btn：检查卡片模板有没有被改动"}),b&&(b.click(),await y()),t.push({name:"点签收后卡片变「已签收」",ok:i(0).indexOf("已签收")!==-1,detail:i(0).indexOf("已签收")!==-1?"状态已改变":"状态没变：检查 TODO_B 的 emit 和 TODO_D 的改状态"}),t.push({name:"点签收后计数变 1",ok:d()===1,detail:d()===1?"计数已加一":"计数还是 "+d()+"：检查 TODO_D 里 signedCount 有没有加一"}),{checks:t}}},{no:2,title:"告诉父组件是哪一单",kind:"component",file:"p4-4-2.html",targetSrc:"/previews/p4-4-module2.html",prop:"no",holeTip:"子组件声明 emits（TODO_A）、emit 时带上运单号（TODO_B）、父组件 v-for 渲染并 @sign 监听（TODO_C）、onSign(no) 里用 for 循环定位并只改这一单（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"子组件把运单号一起报给父组件，父组件只把被点的那一张改成已签收，另一张保持不动",points:["TODO_A：子组件里写 emits: ['sign']","TODO_B：写 context.emit('sign', props.waybill.no)，把运单号作为第二个参数发出去",'TODO_C：父组件模板用 v-for="item in waybills" 渲染两张卡，每条 :waybill="item"、@sign="onSign"',"TODO_D：onSign(no) 里用 for 循环一条条比 waybills.value[i].no === no，找到 target","找到后只写 target.status = '已签收'，再让 signedCount 加一","不用改：卡片模板已经写好了"],hints:{1:"这一关的关键是「认人」：子组件 emit 时把运单号作为第二个参数带上；父组件的处理函数写成 onSign(no) 接住它，再用 for 循环在 waybills 里一条一条比对，找到 no 相等的那一条才改。只报「有人签收了」，父组件就不知道改哪张。",2:`子组件：
context.emit('sign', props.waybill.no);

父组件模板：
<waybill-card v-for="item in waybills" :key="item.no" :waybill="item" @sign="onSign"></waybill-card>

onSign(no) 里：
let target = null;
for (let i = 0; i < waybills.value.length; i++) {
    if (waybills.value[i].no === no) {
        target = waybills.value[i];
    }
}`,3:`完整写法：

const WaybillCard = {
    template: '#waybill-card-tpl',
    props: ['waybill'],
    emits: ['sign'],
    setup(props, context) {
        function onSignClick() {
            context.emit('sign', props.waybill.no);
        }
        return { onSignClick: onSignClick };
    }
};

父组件模板：
<waybill-card v-for="item in waybills" :key="item.no" :waybill="item" @sign="onSign"></waybill-card>

父组件的 onSign：
function onSign(no) {
    let target = null;
    for (let i = 0; i < waybills.value.length; i++) {
        if (waybills.value[i].no === no) {
            target = waybills.value[i];
        }
    }
    if (target) target.status = '已签收';
    signedCount.value = signedCount.value + 1;
}

注意：只改 target 这一条，不要动整张列表。`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(h){return r()[h]||null},i=function(h){const v=s(h),w=v?v.querySelector(".status"):null;return w?w.textContent:""},c=function(){const h=l.querySelector(".kpi");return h?h.textContent:""},d=function(){const h=c().match(/(\d+)/);return h?Number(h[1]):-1},m=function(h){const v=s(h);return v?v.querySelector(".sign-btn"):null},u=r().length;t.push({name:"渲染出 2 张运单卡",ok:u===2,detail:u===2?"两张卡都出现了":"现在有 "+u+" 张：检查 TODO_C 的 v-for 是否循环 waybills"}),t.push({name:"初始两张都是待签收、计数 0",ok:u===2&&i(0).indexOf("待签收")!==-1&&i(1).indexOf("待签收")!==-1&&d()===0,detail:u===2&&i(0).indexOf("待签收")!==-1&&i(1).indexOf("待签收")!==-1&&d()===0?"初始状态正确":"初始应两张都「待签收」、计数 0；现在："+(i(0)||"空")+" / "+(i(1)||"空")+"，计数 "+d()});const b=m(0),g=m(1);if(t.push({name:"两张卡上都有签收按钮",ok:!!b&&!!g,detail:b&&g?"按钮齐全":"没找到签收按钮：检查卡片模板有没有被改动"}),b&&(b.click(),await y()),t.push({name:"点第 1 张：第 1 张变「已签收」",ok:i(0).indexOf("已签收")!==-1,detail:i(0).indexOf("已签收")!==-1?"第 1 张已签收":"第 1 张没变：检查 emit 有没有带运单号、onSign 有没有改 target 的状态"}),t.push({name:"点第 1 张：第 2 张仍是「待签收」",ok:i(1).indexOf("已签收")===-1&&i(1).indexOf("待签收")!==-1,detail:i(1).indexOf("已签收")===-1&&i(1).indexOf("待签收")!==-1?"没有改错卡":"第 2 张被一起改了：父组件只该改运单号对上的那一条"}),t.push({name:"点第 1 张：计数变 1",ok:d()===1,detail:d()===1?"计数已加一":"计数是 "+d()+"，检查 signedCount 有没有加一"}),g){const h=m(1);h&&h.click(),await y()}return t.push({name:"再点第 2 张：第 2 张变「已签收」、计数变 2",ok:i(1).indexOf("已签收")!==-1&&d()===2,detail:i(1).indexOf("已签收")!==-1&&d()===2?"两张都签收，计数正确":"第 2 张状态："+(i(1)||"空")+"，计数："+d()+"；检查运单号是否传对"}),{checks:t}}},{no:3,title:"补齐业务账",kind:"component",file:"p4-4-3.html",targetSrc:"/previews/p4-4-module3.html",prop:"log",holeTip:"emit 带运单号（TODO_B）、v-for 渲染并 @sign 监听（TODO_C）、onSign 里定位+改状态+计数+记录（TODO_D）、按钮加 v-if 已签收就隐藏（TODO_E）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"签收后除了改状态、加总数，还要留一条带运单号的操作记录；已签收的卡片不再显示签收按钮",points:["TODO_A：子组件里写 emits: ['sign']","TODO_B：context.emit('sign', props.waybill.no)，把运单号一起发出去",'TODO_C：父组件模板用 v-for 渲染两张卡，每条 :waybill="item"、@sign="onSign"',"TODO_D：onSign(no) 里用 for 循环找到 target，改状态、签收总数加一","TODO_D：再写 log.value = '收到 ' + no + ' 要签收'，记录里要带上运单号",`TODO_E：给签收按钮加 v-if="waybill.status !== '已签收'"，已签收就不再显示`,"不用改：卡片结构和运单数据已经写好了"],hints:{1:`这一关在上一关基础上多两件事：① onSign 里除了改状态、加总数，再更新 log，记录里要出现运单号；② 卡片按钮加 v-if="waybill.status !== '已签收'"，签收后按钮自己消失，防止重复点。`,2:`onSign(no) 里：
let target = null;
for (let i = 0; i < waybills.value.length; i++) {
    if (waybills.value[i].no === no) {
        target = waybills.value[i];
    }
}
if (target) target.status = '已签收';
signedCount.value = signedCount.value + 1;
log.value = '收到 ' + no + ' 要签收';

按钮：
<button class="sign-btn" v-if="waybill.status !== '已签收'" @click="onSignClick">签收</button>`,3:`完整写法：

const WaybillCard = {
    template: '#waybill-card-tpl',
    props: ['waybill'],
    emits: ['sign'],
    setup(props, context) {
        function onSignClick() {
            context.emit('sign', props.waybill.no);
        }
        return { onSignClick: onSignClick };
    }
};

父组件模板：
<waybill-card v-for="item in waybills" :key="item.no" :waybill="item" @sign="onSign"></waybill-card>

父组件的 onSign：
function onSign(no) {
    let target = null;
    for (let i = 0; i < waybills.value.length; i++) {
        if (waybills.value[i].no === no) {
            target = waybills.value[i];
        }
    }
    if (target) target.status = '已签收';
    signedCount.value = signedCount.value + 1;
    log.value = '收到 ' + no + ' 要签收';
}

卡片按钮：
<button class="sign-btn" v-if="waybill.status !== '已签收'" @click="onSignClick">签收</button>

三个检查点：log 里要拼进 no；v-if 写的是 !== '已签收'；状态、总数、记录三行都写在父组件里。`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(v){return r()[v]||null},i=function(v){const w=s(v),_=w?w.querySelector(".status"):null;return _?_.textContent:""},c=function(){const v=l.querySelector(".kpi");return v?v.textContent:""},d=function(){const v=c().match(/(\d+)/);return v?Number(v[1]):-1},m=function(){const v=l.querySelector(".log");return v?v.textContent:""},u=function(v){const w=s(v);return w?w.querySelector(".sign-btn"):null},b=r().length;t.push({name:"渲染出 2 张运单卡",ok:b===2,detail:b===2?"两张卡都出现了":"现在有 "+b+" 张：检查 TODO_C 的 v-for"}),t.push({name:"初始计数 0、记录为空",ok:b===2&&d()===0&&m().indexOf("还没有操作")!==-1,detail:b===2&&d()===0&&m().indexOf("还没有操作")!==-1?"初始状态正确":"初始应计数 0、记录显示「还没有操作」；现在计数 "+d()+"，记录："+m()});const g=u(0),h=u(1);if(t.push({name:"两张卡上都有签收按钮",ok:!!g&&!!h,detail:g&&h?"按钮齐全":"没找到签收按钮：检查 TODO_E 的 v-if 是不是写反了"}),g&&(g.click(),await y()),t.push({name:"点第 1 张：状态、计数、记录都对",ok:i(0).indexOf("已签收")!==-1&&i(1).indexOf("待签收")!==-1&&d()===1&&m().indexOf("WX20261201001")!==-1,detail:i(0).indexOf("已签收")!==-1&&i(1).indexOf("待签收")!==-1&&d()===1&&m().indexOf("WX20261201001")!==-1?"状态、计数、记录都正确":"检查：第 1 张状态 "+(i(0)||"空")+"，第 2 张 "+(i(1)||"空")+"，计数 "+d()+"，记录："+m()}),t.push({name:"第 1 张签收后按钮消失",ok:!u(0),detail:u(0)?"按钮还在：TODO_E 的 v-if 写成 waybill.status !== '已签收'":"按钮已隐藏"}),h){const v=u(1);v&&v.click(),await y()}return t.push({name:"再点第 2 张：计数 2、记录更新、按钮消失",ok:i(1).indexOf("已签收")!==-1&&d()===2&&m().indexOf("WX20261201002")!==-1&&!u(1),detail:i(1).indexOf("已签收")!==-1&&d()===2&&m().indexOf("WX20261201002")!==-1&&!u(1)?"两张都签收，账也记得对":"第 2 张状态："+(i(1)||"空")+"，计数："+d()+"，记录："+m()}),{checks:t}}}],Ln=[{no:1,title:"把备注写回寄件单",kind:"component",file:"p4-5-1.html",targetSrc:"/previews/p4-5-module1.html",prop:"remark",holeTip:"子组件声明 update:modelValue 事件（TODO_A）、输入时 emit 回传新值（TODO_B）、父组件 onRemarkUpdate 里更新 remark（TODO_C）、父组件模板用 :model-value + @update:model-value 绑定（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"在备注子组件里输入文字，通过 update:modelValue 事件把新值报给父组件，让面单预览跟着变",points:["TODO_A：子组件里写 emits: ['update:modelValue']，先登记回传事件","TODO_B：onInput 里写 context.emit('update:modelValue', event.target.value)","TODO_C：父组件 onRemarkUpdate(value) 里写 remark.value = value",'TODO_D：父组件模板写 <waybill-remark :model-value="remark" @update:model-value="onRemarkUpdate"></waybill-remark>','不用改：输入框的 :value="modelValue" 和面单预览已经写好了'],hints:{1:"这一关打通「子组件回传 → 父组件接住」：① 子组件 emits 里登记 update:modelValue；② 输入函数里用 context.emit 把 event.target.value 发出去；③ 父组件模板用 :model-value 把 remark 递下去、@update:model-value 监听；④ onRemarkUpdate 里把 remark 改成新值。四处缺一处，面单预览都不会变。",2:`子组件：
emits: ['update:modelValue']

function onInput(event) {
    context.emit('update:modelValue', event.target.value);
}

父组件模板：
<waybill-remark :model-value="remark" @update:model-value="onRemarkUpdate"></waybill-remark>

父组件函数：
function onRemarkUpdate(value) {
    remark.value = value;
}`,3:`完整写法：

const WaybillRemark = {
    template: '#remark-input-tpl',
    props: ['modelValue'],
    emits: ['update:modelValue'],
    setup(props, context) {
        function onInput(event) {
            context.emit('update:modelValue', event.target.value);
        }
        return { onInput: onInput };
    }
};

父组件模板：
<waybill-remark :model-value="remark" @update:model-value="onRemarkUpdate"></waybill-remark>

父组件函数：
function onRemarkUpdate(value) {
    remark.value = value;
}`},check:async function(o,l,y){const t=[],r=l.querySelector(".remark-input"),s=function(){const c=l.querySelector(".remark-text");return c?c.textContent.trim():""},i=function(c){r&&(r.value=c,r.dispatchEvent(new o.Event("input",{bubbles:!0})))};return t.push({name:"渲染出备注输入框",ok:!!r,detail:r?"找到备注输入框":"没找到 .remark-input：先看 TODO_D 有没有把备注组件标签挂到父组件模板里"}),t.push({name:"初始面单备注显示「无」",ok:s()==="无",detail:s()==="无"?"初始状态正确":"初始应显示「无」；现在显示："+(s()||"空")}),i("轻拿轻放"),await y(),t.push({name:"输入「轻拿轻放」后面单预览同步更新",ok:s().indexOf("轻拿轻放")!==-1,detail:s().indexOf("轻拿轻放")!==-1?"面单预览已更新":"预览还是「"+(s()||"空")+"」：检查 TODO_B 的 emit 事件名和 TODO_C 的赋值、TODO_D 的监听名是否都写成 update:modelValue"}),i("放快递柜"),await y(),t.push({name:"改成另一条备注也能同步",ok:s().indexOf("放快递柜")!==-1,detail:s().indexOf("放快递柜")!==-1?"再次输入也正确":"预览是「"+(s()||"空")+"」：检查 onInput 每次有没有把最新输入值发出去"}),{checks:t}}},{no:2,title:"常用备注一键套用",kind:"component",file:"p4-5-2.html",targetSrc:"/previews/p4-5-module2.html",prop:"remark",holeTip:'子组件声明 update:modelValue 事件（TODO_A）、输入时 emit 回传（TODO_B）、父组件模板用 v-model 绑定（TODO_C）、子组件输入框绑上 :value="modelValue" 让父组件改值时输入框跟着变（TODO_D）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"父组件点「常用备注」按钮改 remark 时，备注子组件的输入框也要同步显示新备注；同时输入框打字仍能更新面单预览",points:["TODO_A：子组件里写 emits: ['update:modelValue']","TODO_B：onInput 里写 context.emit('update:modelValue', event.target.value)",'TODO_C：父组件模板直接写 <waybill-remark v-model="remark"></waybill-remark>','TODO_D：子组件输入框加 :value="modelValue"，父组件改 remark 时输入框才会跟着变',"不用改：三个快捷按钮和 applyRemark 函数已经写好了"],hints:{1:'这一关验证「双向」的另一个方向：父组件改 remark 时，子组件输入框得跟着变。① 父组件模板可以直接用 v-model="remark"，它就是 :model-value + @update:model-value 的简写；② 子组件输入框要绑 :value="modelValue"，值从父组件传下来才会刷新到输入框里。',2:`父组件模板：
<waybill-remark v-model="remark"></waybill-remark>

子组件模板：
<input class="remark-input" :value="modelValue" @input="onInput" placeholder="如：放快递柜、轻拿轻放">

子组件 setup：
emits: ['update:modelValue']
function onInput(event) {
    context.emit('update:modelValue', event.target.value);
}`,3:`完整写法：

const WaybillRemark = {
    template: '#remark-input-tpl',
    props: ['modelValue'],
    emits: ['update:modelValue'],
    setup(props, context) {
        function onInput(event) {
            context.emit('update:modelValue', event.target.value);
        }
        return { onInput: onInput };
    }
};

父组件模板：
<waybill-remark v-model="remark"></waybill-remark>

子组件模板里的输入框：
<input class="remark-input" :value="modelValue" @input="onInput" placeholder="如：放快递柜、轻拿轻放">

提示：写成 :model-value="remark" @update:model-value="remark = $event" 也一样能过。`},check:async function(o,l,y){const t=[],r=l.querySelector(".remark-input"),s=function(){const g=l.querySelector(".remark-text");return g?g.textContent.trim():""},i=l.querySelectorAll(".quick-btn"),c=function(g){for(let h=0;h<i.length;h++)if(String(i[h].textContent).indexOf(g)!==-1)return i[h];return null},d=function(g){r&&(r.value=g,r.dispatchEvent(new o.Event("input",{bubbles:!0})))};t.push({name:"渲染出备注输入框和快捷按钮",ok:!!r&&!!c("放快递柜"),detail:r&&c("放快递柜")?"控件齐全":"没找到输入框或快捷按钮：检查 TODO_C 有没有把备注组件挂到父组件模板里"}),t.push({name:"初始面单备注「无」、输入框为空",ok:s()==="无"&&!!r&&r.value==="",detail:s()==="无"&&r&&r.value===""?"初始状态正确":"初始应是面单显示「无」且输入框为空"});const m=c("放快递柜");m&&(m.click(),await y()),t.push({name:"点「放快递柜」：面单和输入框同步显示",ok:s().indexOf("放快递柜")!==-1&&!!r&&r.value==="放快递柜",detail:s().indexOf("放快递柜")!==-1&&r&&r.value==="放快递柜"?"父组件改 remark 后两边都同步了":"预览是「"+(s()||"空")+"」，输入框是「"+(r?r.value:"")+'」：检查 TODO_C 的 v-model 和 TODO_D 的 :value="modelValue"'});const u=c("清空");u&&(u.click(),await y()),t.push({name:"点「清空」：面单回到「无」、输入框清空",ok:s()==="无"&&!!r&&r.value==="",detail:s()==="无"&&r&&r.value===""?"清空同步正确":"预览是「"+(s()||"空")+"」，输入框是「"+(r?r.value:"")+"」：检查输入框的 :value 有没有绑上"}),d("电话联系"),await y(),t.push({name:"在输入框打字仍能同步到面单预览",ok:s().indexOf("电话联系")!==-1,detail:s().indexOf("电话联系")!==-1?"子组件回传父组件正常":"预览还是「"+(s()||"空")+"」：检查 TODO_A / TODO_B 的 emits 与 emit 写法"});const b=c("轻拿轻放");return b&&(b.click(),await y()),t.push({name:"再点「轻拿轻放」：输入框同步成新备注",ok:s().indexOf("轻拿轻放")!==-1&&!!r&&r.value==="轻拿轻放",detail:s().indexOf("轻拿轻放")!==-1&&r&&r.value==="轻拿轻放"?"双向同步都通过":"预览是「"+(s()||"空")+"」，输入框是「"+(r?r.value:"")+"」：父组件改值时子组件输入框没有跟着变"}),{checks:t}}},{no:3,title:"两张运单各自备注",kind:"component",file:"p4-5-3.html",targetSrc:"/previews/p4-5-module3.html",prop:"waybills",holeTip:'子组件声明 update:modelValue 事件（TODO_A）、输入时 emit 回传（TODO_B）、父组件在 v-for 里把 item.remark 双向绑定到备注组件（TODO_C）、子组件输入框绑上 :value="modelValue"（TODO_D）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"两张运单各自带一个备注组件，每张把自己的 item.remark 双向绑定到组件上：改一张只影响这一张，已填备注数同步更新",points:["TODO_A：子组件里写 emits: ['update:modelValue']","TODO_B：onInput 里写 context.emit('update:modelValue', event.target.value)",'TODO_C：在卡片的 TODO_C 处写 <waybill-remark v-model="item.remark"></waybill-remark>','TODO_D：子组件输入框加 :value="modelValue"，第一张运单原本的备注「放快递柜」才会显示进输入框',"不用改：两张运单数据、已填备注计数和卡片外层结构已经写好了"],hints:{1:"这一关把双向绑定放进列表：卡片外层已经用 v-for 渲染好了，你只需在每张卡里放一个备注组件，并把它绑定到这一条数据的 remark 上。注意不是共享同一个 remark，而是各用各的 item.remark。",2:`每张卡里的 TODO_C 写：
<waybill-remark v-model="item.remark"></waybill-remark>

子组件输入框补上：
<input class="remark-input" :value="modelValue" @input="onInput" placeholder="填写这一单的备注">

子组件 emits: ['update:modelValue']，onInput 里 context.emit('update:modelValue', event.target.value)。`,3:`完整写法：

<!-- 卡片里的 TODO_C -->
<waybill-remark v-model="item.remark"></waybill-remark>

<!-- 子组件模板里的输入框 -->
<input class="remark-input" :value="modelValue" @input="onInput" placeholder="填写这一单的备注">

<!-- 子组件对象 -->
emits: ['update:modelValue']
function onInput(event) {
    context.emit('update:modelValue', event.target.value);
}

提示：不用 v-model 简写也可以，写成 :model-value="item.remark" @update:model-value="item.remark = $event" 同样能过。`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".waybill-card")},s=function(){return l.querySelectorAll(".remark-input")},i=function(u){const b=r()[u],g=b?b.querySelector(".show-remark"):null;return g?g.textContent.trim():""},c=function(){const u=l.querySelector(".filled-count"),b=u?String(u.textContent).match(/(\d+)/):null;return b?Number(b[1]):-1},d=function(u,b){const g=s()[u];g&&(g.value=b,g.dispatchEvent(new o.Event("input",{bubbles:!0})))},m=r().length;return t.push({name:"渲染出 2 张运单和 2 个备注输入框",ok:m===2&&s().length===2,detail:m===2&&s().length===2?"两张卡的备注组件都出现了":"现在有 "+m+" 张卡、"+s().length+" 个输入框：检查 TODO_C 有没有给每张卡放备注组件"}),t.push({name:"第一张初始备注「放快递柜」、第二张「无」",ok:m===2&&i(0).indexOf("放快递柜")!==-1&&i(1).indexOf("无")!==-1,detail:m===2&&i(0).indexOf("放快递柜")!==-1&&i(1).indexOf("无")!==-1?"初始数据正确":"第 1 张显示「"+i(0)+"」，第 2 张显示「"+i(1)+"」：检查卡片里的 show-remark 和运单数据有没有被动过"}),t.push({name:"第一张输入框能显示原有备注「放快递柜」",ok:s().length===2&&s()[0].value==="放快递柜"&&s()[1].value==="",detail:s().length===2&&s()[0].value==="放快递柜"&&s()[1].value===""?"输入框与原有备注同步":"第 1 个输入框是「"+(s()[0]?s()[0].value:"")+'」：检查 TODO_D 有没有给输入框加 :value="modelValue"'}),d(1,"轻拿轻放"),await y(),t.push({name:"给第二张填备注：只改第二张",ok:i(1).indexOf("轻拿轻放")!==-1&&i(0).indexOf("放快递柜")!==-1&&c()===2,detail:i(1).indexOf("轻拿轻放")!==-1&&i(0).indexOf("放快递柜")!==-1&&c()===2?"第二张更新、第一张不受影响，计数变 2":"第 1 张「"+i(0)+"」，第 2 张「"+i(1)+"」，已填计数 "+c()+"：检查 v-model 是否绑定到 item.remark"}),d(0,""),await y(),t.push({name:"清空第一张备注：第二张保持不变、计数变 1",ok:i(0).indexOf("无")!==-1&&i(1).indexOf("轻拿轻放")!==-1&&c()===1,detail:i(0).indexOf("无")!==-1&&i(1).indexOf("轻拿轻放")!==-1&&c()===1?"两张运单各自备注互不干扰":"第 1 张「"+i(0)+"」，第 2 张「"+i(1)+"」，已填计数 "+c()}),{checks:t}}}],jn=[{no:1,title:"弹窗里装进不同内容",kind:"component",file:"p4-6-1.html",targetSrc:"/previews/p4-6-module1.html",prop:"slot",holeTip:"弹窗外壳里写默认插槽和默认内容（TODO_A）、父组件往 base-modal 标签中间写确认删除的提示和按钮（TODO_B）、全局注册 base-modal 组件（TODO_C）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"给弹窗外壳留一个默认插槽：父组件往 base-modal 标签中间写的内容会显示在弹窗里；没写内容的弹窗显示默认文字「暂无内容」",points:["TODO_A：子组件模板的 .modal-body 里写 <slot>暂无内容</slot>，给弹窗留出默认插槽和默认内容","TODO_C：注册组件 app.component('base-modal', BaseModal);",'TODO_B：父组件「确认删除」弹窗标签中间写 <p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>，再写 <div class="actions"> 放「取消」「删除」两个按钮',"不用改：弹窗的标题栏、关闭按钮和两个 base-modal 标签已经写好了"],hints:{1:"弹窗外壳组件已经写好了（标题栏和关闭按钮），你只要在内容区留一个默认插槽 <slot>暂无内容</slot>，再把 base-modal 注册好；然后在「确认删除」弹窗标签中间写提示文字和两个按钮，就会显示进弹窗里。",2:`弹窗模板：
<div class="modal-body">
  <slot>暂无内容</slot>
</div>

注册组件：
app.component("base-modal", BaseModal);

父组件：
<base-modal title="确认删除">
  <p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>
  <div class="actions">
    <button class="btn ghost">取消</button>
    <button class="btn danger">删除</button>
  </div>
</base-modal>`,3:`完整写法：

const BaseModal = {
    template: "#modal-tpl",
    props: ["title"]
};
app.component("base-modal", BaseModal);

弹窗模板里：
<div class="modal-body">
  <slot>暂无内容</slot>
</div>

父组件里：
<base-modal title="确认删除">
  <p class="msg">确定要删除这条记录吗？删除后无法恢复。</p>
  <div class="actions">
    <button class="btn ghost">取消</button>
    <button class="btn danger">删除</button>
  </div>
</base-modal>`},check:async function(o,l,y){const t=[],r=l.querySelectorAll(".modal-card");if(t.push({name:"渲染出两个弹窗外壳",ok:r.length===2,detail:r.length===2?"base-modal 组件挂载成功":"现在有 "+r.length+" 个 .modal-card：检查 TODO_C 组件有没有注册"}),r.length>=1){const s=r[0].querySelector(".modal-body"),i=s?String(s.textContent):"",c=s?s.querySelectorAll(".btn"):[];let d=!1,m=!1;for(let u=0;u<c.length;u++)String(c[u].textContent).indexOf("取消")!==-1&&(d=!0),String(c[u].textContent).indexOf("删除")!==-1&&(m=!0);t.push({name:"「确认删除」弹窗显示提示文字",ok:!!s&&i.indexOf("确定要删除")!==-1,detail:s&&i.indexOf("确定要删除")!==-1?"内容成功填进默认插槽":"第一张弹窗内容区现在是「"+i.trim()+"」：检查 TODO_B 有没有把提示段落写进 base-modal 标签中间"}),t.push({name:"「确认删除」弹窗出现「取消」「删除」按钮",ok:d&&m,detail:d&&m?"两个按钮都在插槽里显示出来了":'内容区按钮没找全：检查 TODO_B 里有没有写 <div class="actions"> 和两个 .btn 按钮'})}if(r.length>=2){const s=r[1].querySelector(".modal-body"),i=s?String(s.textContent):"";t.push({name:"「空弹窗」显示默认内容「暂无内容」",ok:i.indexOf("暂无内容")!==-1,detail:i.indexOf("暂无内容")!==-1?"默认插槽默认内容生效":"第二个弹窗现在显示「"+i.trim()+"」：检查 TODO_A 是否写了 <slot>暂无内容</slot>"})}return{checks:t}}},{no:2,title:"标题栏和按钮区各归各位",kind:"component",file:"p4-6-2.html",targetSrc:"/previews/p4-6-module2.html",prop:"slot",holeTip:"弹窗外壳里写具名插槽 header 和 footer（TODO_A、TODO_B）、父组件用 <template #header> 定制标题栏（TODO_C）、用 <template #footer> 放两个操作按钮（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"给弹窗外壳的标题栏和底部按钮区分别留出具名插槽：父组件用 #header 定制标题栏、用 #footer 定制底部按钮区，点击按钮后页面给出反馈",points:['TODO_A：.modal-head 里写 <slot name="header"><span class="default-title">提示</span></slot>','TODO_B：.modal-foot 里写 <slot name="footer">暂无操作</slot>，默认内容「暂无操作」','TODO_C：父组件用 <template #header><span class="title">账号登录</span></template> 定制标题栏','TODO_D：父组件用 <template #footer> 放两个按钮：<button class="btn primary" @click="doLogin">登录</button> 和 <button class="btn ghost" @click="cancel">取消</button>',"不用改：中间提示文字、notice 提示行和 doLogin / cancel 函数已经写好了"],hints:{1:'具名插槽就是给弹窗里的位置起名字：标题栏用 name="header"，底部按钮区用 name="footer"，中间内容仍用默认插槽。父组件用 <template #header>、<template #footer> 把内容送到对应位置；标题栏里关闭按钮要留在插槽外面。',2:`弹窗模板：
<div class="modal-head">
  <slot name="header"><span class="default-title">提示</span></slot>
  <span class="modal-close">×</span>
</div>
<div class="modal-foot"><slot name="footer">暂无操作</slot></div>

父组件：
<base-modal>
  <template #header><span class="title">账号登录</span></template>
  <p class="msg">请输入账号和密码后登录。</p>
  <template #footer>
    <button class="btn primary" @click="doLogin">登录</button>
    <button class="btn ghost" @click="cancel">取消</button>
  </template>
</base-modal>`,3:`完整写法：

弹窗模板：
<div class="modal-head">
  <slot name="header"><span class="default-title">提示</span></slot>
  <span class="modal-close">×</span>
</div>
<div class="modal-body"><slot>暂无内容</slot></div>
<div class="modal-foot"><slot name="footer">暂无操作</slot></div>

父组件：
<base-modal>
  <template #header><span class="title">账号登录</span></template>
  <p class="msg">请输入账号和密码后登录。</p>
  <template #footer>
    <button class="btn primary" @click="doLogin">登录</button>
    <button class="btn ghost" @click="cancel">取消</button>
  </template>
</base-modal>`},check:async function(o,l,y){const t=[],r=l.querySelector(".modal-card"),s=l.querySelector(".modal-head"),i=l.querySelector(".modal-body"),c=l.querySelector(".modal-foot"),d=l.querySelector(".notice"),m=l.querySelectorAll(".modal-foot .btn"),u=function(h){for(let v=0;v<m.length;v++)if(String(m[v].textContent).indexOf(h)!==-1)return m[v];return null};t.push({name:"渲染出弹窗外壳",ok:!!r&&!!s&&!!i&&!!c,detail:r&&s&&i&&c?"外壳结构完整":"没找到 .modal-card 或标题/内容/底部区域：检查组件注册和模板"}),t.push({name:"标题栏显示「账号登录」（覆盖默认标题）",ok:!!s&&String(s.textContent).indexOf("账号登录")!==-1&&String(s.textContent).indexOf("提示")===-1,detail:s&&String(s.textContent).indexOf("账号登录")!==-1&&String(s.textContent).indexOf("提示")===-1?"标题栏具名插槽生效":"标题栏现在是「"+(s?s.textContent.trim():"")+'」：检查 TODO_A 的 name="header" 和 TODO_C 的 #header'}),t.push({name:"中间内容正常显示",ok:!!i&&String(i.textContent).indexOf("请输入账号和密码")!==-1,detail:i&&String(i.textContent).indexOf("请输入账号和密码")!==-1?"默认插槽内容正常":"中间内容不对：不要把原有的提示段落删掉了"}),t.push({name:"底部出现「登录」和「取消」按钮",ok:!!c&&!!u("登录")&&!!u("取消"),detail:c&&u("登录")&&u("取消")?"底部具名插槽生效":'底部按钮没找全：检查 TODO_B 的 name="footer" 和 TODO_D 的 <template #footer>'});const b=u("登录");b&&(b.click(),await y()),t.push({name:"点「登录」给出成功反馈",ok:!!d&&String(d.textContent).indexOf("登录成功")!==-1,detail:d&&String(d.textContent).indexOf("登录成功")!==-1?"按钮点击调用到了 doLogin":"提示行现在是「"+(d?d.textContent.trim():"")+'」：检查「登录」按钮有没有写 @click="doLogin"'});const g=u("取消");return g&&(g.click(),await y()),t.push({name:"点「取消」给出取消反馈",ok:!!d&&String(d.textContent).indexOf("已取消")!==-1,detail:d&&String(d.textContent).indexOf("已取消")!==-1?"按钮点击调用到了 cancel":"提示行现在是「"+(d?d.textContent.trim():"")+'」：检查「取消」按钮有没有写 @click="cancel"'}),{checks:t}}},{no:3,title:"作用域插槽：列表操作区由父组件决定",kind:"component",file:"p4-6-3.html",targetSrc:"/previews/p4-6-module3.html",prop:"slot",holeTip:'任务列表组件里写具名作用域插槽 name="actions" 并用 :item="item" 把当前任务传给父组件（TODO_A）、父组件用 #actions="{ item }" 按 item.status 决定显示「继续学习」按钮还是「已完成」标签（TODO_B）、全局注册 task-list 组件（TODO_C）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"任务列表组件把每一行的 item 通过作用域插槽交给父组件；父组件拿到 item 后按状态决定操作区显示「继续学习」按钮还是「已完成」标签",points:['TODO_A：子组件 .row-actions 里写 <slot name="actions" :item="item">未配置操作</slot>，把当前这一行的任务传出去','TODO_C：全局注册组件 app.component("task-list", TaskList);','TODO_B：父组件写 <template #actions="{ item }">，里面用 v-if / v-else 判断 item.status：进行中显示 <button class="btn primary">继续学习</button>，已完成显示 <span class="done-tag">已完成</span>',"不用改：两条任务数据和子组件里的 v-for 渲染已经写好了"],hints:{1:'作用域插槽：数据在子组件里，但操作区显示成什么样由父组件决定。子组件用 <slot name="actions" :item="item"> 把当前行的任务传出去；父组件用 <template #actions="{ item }"> 接住，再用 v-if / v-else 按 item.status 显示不同内容。',2:`子组件插槽：
<slot name="actions" :item="item">未配置操作</slot>

父组件：
<task-list>
  <template #actions="{ item }">
    <button class="btn primary" v-if="item.status === '进行中'">继续学习</button>
    <span class="done-tag" v-else>已完成</span>
  </template>
</task-list>

注册：
app.component("task-list", TaskList);`,3:`完整写法：

<slot name="actions" :item="item">未配置操作</slot>

<task-list>
  <template #actions="{ item }">
    <button class="btn primary" v-if="item.status === '进行中'">继续学习</button>
    <span class="done-tag" v-else>已完成</span>
  </template>
</task-list>

app.component("task-list", TaskList);
app.mount("#app");`},check:async function(o,l,y){const t=[],r=l.querySelectorAll(".row");if(t.push({name:"渲染出两条任务",ok:r.length===2,detail:r.length===2?"task-list 组件挂载成功":"现在有 "+r.length+" 行：检查 TODO_C 组件有没有注册"}),r.length>=2){const s=r[0].querySelector(".row-main"),i=r[0].querySelector(".row-actions"),c=r[1].querySelector(".row-main"),d=r[1].querySelector(".row-actions"),m=i?String(i.textContent):"",u=d?String(d.textContent):"";t.push({name:"两条任务都显示名称和状态",ok:String(s?s.textContent:"").indexOf("完成 Vue 组件练习")!==-1&&String(s?s.textContent:"").indexOf("进行中")!==-1&&String(c?c.textContent:"").indexOf("整理课堂笔记")!==-1&&String(c?c.textContent:"").indexOf("已完成")!==-1,detail:"任务信息由子组件的 v-for 渲染，不应被改动"}),t.push({name:"第一条（进行中）显示「继续学习」按钮",ok:!!i&&!!i.querySelector(".btn")&&String(i.querySelector(".btn").textContent).indexOf("继续学习")!==-1&&!i.querySelector(".done-tag"),detail:i&&i.querySelector(".btn")&&!i.querySelector(".done-tag")?"按 item.status 正确显示了按钮":"第一行操作区现在是「"+m.trim()+"」：检查 TODO_B 的 v-if 判断和按钮文字"}),t.push({name:"第二条（已完成）显示「已完成」标签且没有按钮",ok:!!d&&!!d.querySelector(".done-tag")&&String(d.querySelector(".done-tag").textContent).indexOf("已完成")!==-1&&!d.querySelector(".btn"),detail:d&&d.querySelector(".done-tag")&&!d.querySelector(".btn")?"按 item.status 正确显示了标签":"第二行操作区现在是「"+u.trim()+'」：检查 TODO_B 里 v-else 的标签和文字，以及 TODO_A 有没有 :item="item"'}),t.push({name:"操作区没有露出默认文字",ok:m.indexOf("未配置操作")===-1&&u.indexOf("未配置操作")===-1,detail:m.indexOf("未配置操作")===-1&&u.indexOf("未配置操作")===-1?"父组件插槽内容生效":"操作区显示「未配置操作」：检查 TODO_B 的模板名是否叫 #actions"})}return{checks:t}}}],In=[{no:1,title:"用插值显示在售数量",kind:"basic",file:"p1-1-1.html",prop:"插值表达式",holeTip:"在售数量写成插值 {{ onSale }}（TODO_A）、分类个数写成 {{ categories.length }}（TODO_B）、欢迎语的店名写成 {{ shopName }}（TODO_C）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"把写死在页面上的在售数量、分类个数和店名改成插值表达式，让页面内容跟着 setup 里的数据走",points:["TODO_A：在售数量改成插值表达式 {{ onSale }}","TODO_B：分类个数改成插值表达式 {{ categories.length }}","TODO_C：欢迎语里的店名改成插值表达式 {{ shopName }}","点「补货一件」后在售数量要从 128 变成 129，说明页面跟着数据变"],hints:{1:"这一关三处都是把写死的文字换成插值：① 在售数量在 setup 里叫 onSale，把 TODO_A 换成双大括号包住 onSale；② 分类个数是 categories 数组的长度，用 categories.length；③ 欢迎语的店名用 shopName。模板里直接写名字，不用写 .value。",2:`在售数量：{{ onSale }}
分类个数：{{ categories.length }}
店名：{{ shopName }}`,3:`完整写法：
在售 <b class="on-sale">{{ onSale }}</b> 件
共 <b class="cat-count">{{ categories.length }}</b> 个分类
欢迎来到 {{ shopName }}`},check:async function(o,l,y){const t=[],r=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ").trim()},s=function(h){const v=l.querySelectorAll("button");for(let w=0;w<v.length;w++)if(String(v[w].textContent||"").indexOf(h)!==-1)return v[w];return null},i=r(),c=/在售\s*128\s*件/.test(i);t.push({name:"在售数量显示 128",ok:c,detail:c?"在售数量已绑定 onSale":"页面上没看到「在售 128 件」：TODO_A 要写成插值表达式 {{ onSale }}，不能写死数字"});const d=/共\s*6\s*个分类/.test(i);t.push({name:"分类数量显示 6",ok:d,detail:d?"分类数量已绑定 categories.length":"页面上没看到「共 6 个分类」：TODO_B 要写成插值表达式 {{ categories.length }}（用 .length 数数组有几项）"});const m=/欢迎来到\s*淘学集市/.test(i);t.push({name:"欢迎语显示店名「淘学集市」",ok:m,detail:m?"店名已绑定 shopName":"页面上没看到「欢迎来到 淘学集市」：TODO_C 要写成插值表达式 {{ shopName }}"});const u=s("补货一件");u&&u.click(),await y();const b=r(),g=/在售\s*129\s*件/.test(b);return t.push({name:"点「补货一件」后在售数量变成 129",ok:g,detail:g?"数据变化后页面自动更新：插值生效":"点了「补货一件」后在售数量没有变成 129：检查 TODO_A 是不是真的绑定了 onSale（写死数字不会跟着变）"}),{checks:t}}},{no:2,title:"用表达式显示状态和文案",kind:"basic",file:"p1-1-2.html",prop:"插值表达式与三元运算",holeTip:"状态标签写成三元表达式 {{ onSale >= 100 ? '热卖中' : '补货中' }}（TODO_A），分类文案写成字符串拼接 {{ '共 ' + categories.length + ' 个分类' }}（TODO_B）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用三元表达式和字符串拼接，让状态标签和分类文案随 onSale、categories 自动变化",points:["TODO_A：状态标签改成三元表达式 {{ onSale >= 100 ? '热卖中' : '补货中' }}","TODO_B：分类文案改成字符串拼接 {{ '共 ' + categories.length + ' 个分类' }}","初始显示「热卖中」和「共 6 个分类」","点「售出 80 件」后数量变 48，状态自动变「补货中」"],hints:{1:"两处都是表达式：① 状态标签用三元表达式判断——onSale 大于等于 100 就显示「热卖中」，否则显示「补货中」，字符串要加引号，整个表达式放在双大括号里；② 分类文案用字符串拼接：'共 ' + categories.length + ' 个分类'，也放在双大括号里。",2:`状态：{{ onSale >= 100 ? '热卖中' : '补货中' }}
分类文案：{{ '共 ' + categories.length + ' 个分类' }}`,3:`完整写法：
<p class="line">状态：<span class="state">{{ onSale >= 100 ? '热卖中' : '补货中' }}</span></p>
<p class="line">{{ '共 ' + categories.length + ' 个分类' }}</p>`},check:async function(o,l,y){const t=[],r=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ").trim()},s=function(h){const v=l.querySelectorAll("button");for(let w=0;w<v.length;w++)if(String(v[w].textContent||"").indexOf(h)!==-1)return v[w];return null},i=r(),c=i.indexOf("热卖中")!==-1&&i.indexOf("补货中")===-1;t.push({name:"初始状态显示「热卖中」",ok:c,detail:c?"onSale=128 时三元表达式给出「热卖中」":"初始（128 件）状态应该显示「热卖中」（现在读到："+(c?"":i.slice(0,60))+"）：TODO_A 写成 {{ onSale >= 100 ? '热卖中' : '补货中' }}"});const d=/共\s*6\s*个分类/.test(i);t.push({name:"初始文案显示「共 6 个分类」",ok:d,detail:d?"字符串拼接结果正确":"初始应该显示「共 6 个分类」：TODO_B 写成 {{ '共 ' + categories.length + ' 个分类' }}"});const m=s("售出 80 件");m&&m.click(),await y();const u=r(),b=/在售\s*48\s*件/.test(u);t.push({name:"点「售出 80 件」后在售数量变成 48",ok:b,detail:b?"数量随 onSale 更新为 48":"点「售出 80 件」后在售数量不是 48：检查页面上是否真的绑定了 onSale，不要写死数字"});const g=u.indexOf("补货中")!==-1&&u.indexOf("热卖中")===-1;return t.push({name:"点「售出 80 件」后状态变成「补货中」",ok:g,detail:g?"onSale=48 时三元表达式给出「补货中」":"售出后 onSale=48，状态应该变成「补货中」：检查 TODO_A 的三元条件是不是 onSale >= 100，且表达式真的引用了 onSale"}),{checks:t}}}],Vn=[{no:1,title:"绑定轮播图与跳转链接",kind:"basic",file:"p1-2-1.html",prop:"v-bind 属性绑定",holeTip:'图片地址 :src="slides[current].img"（TODO_A）、说明文字 :alt="slides[current].alt"（TODO_B）、跳转链接 :href="slides[current].link"（TODO_C）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-bind（冒号简写）把轮播图的图片地址、说明文字、跳转链接绑定到当前轮播数据上",points:['TODO_A：图片地址写成 :src="slides[current].img"','TODO_B：图片说明写成 :alt="slides[current].alt"','TODO_C：链接地址写成 :href="slides[current].link"',"点「下一张」后图片、说明文字、链接都要跟着切到第 2 张"],hints:{1:"这一关是给属性绑定数据：图片地址、说明文字、链接地址都在 slides 数组的当前项 slides[current] 里。把 TODO_A 换成 slides[current].img、TODO_B 换成 slides[current].alt、TODO_C 换成 slides[current].link。注意属性前面的冒号不能丢，属性值里不要加双大括号。",2:`图片：<img class="banner-img" :src="slides[current].img" :alt="slides[current].alt" />
链接：<a class="banner-link" :href="slides[current].link">查看活动 →</a>`,3:`完整写法：
<img class="banner-img" :src="slides[current].img" :alt="slides[current].alt" />
<a class="banner-link" :href="slides[current].link">查看活动 →</a>`},check:async function(o,l,y){const t=[],r=l.querySelector(".banner-img"),s=l.querySelector(".banner-link"),i=r?String(r.getAttribute("src")||""):"",c=r?String(r.getAttribute("alt")||""):"",d=s?String(s.getAttribute("href")||""):"",m=i.indexOf("shop-banner-1")!==-1;t.push({name:"初始图片地址指向第 1 张轮播图（banner-1）",ok:m,detail:m?"src 已绑定 slides[current].img":"初始图片地址不对（读到："+(i||"空")+'）：TODO_A 写成 :src="slides[current].img"，冒号不能漏，属性值不要加双大括号'});const u=c.indexOf("开学季")!==-1&&d.indexOf("#banner-1")!==-1;t.push({name:"初始图片说明和链接绑定正确",ok:u,detail:u?"alt 绑定 slides[current].alt、href 绑定 slides[current].link":"初始 alt / href 不对（读到 alt："+(c||"空")+"，href："+(d||"空")+'）：TODO_B 写成 :alt="slides[current].alt"，TODO_C 写成 :href="slides[current].link"'});const b=function(){const q=l.querySelectorAll("button");for(let F=0;F<q.length;F++)if(String(q[F].textContent||"").indexOf("下一张")!==-1)return q[F];return null}();b&&b.click(),await y();const g=l.querySelector(".banner-img"),h=l.querySelector(".banner-link"),v=g?String(g.getAttribute("src")||""):"",w=g?String(g.getAttribute("alt")||""):"",_=h?String(h.getAttribute("href")||""):"",L=v.indexOf("shop-banner-2")!==-1&&w.indexOf("限时秒杀")!==-1;t.push({name:"点「下一张」后图片地址和说明同步换成第 2 张",ok:L,detail:L?"图片跟着 current 切换":"点「下一张」后图片没有换到第 2 张（读到 src："+(v||"空")+"，alt："+(w||"空")+"）：检查 TODO_A / TODO_B 是否真的跟着 slides[current] 取值"});const V=_.indexOf("#banner-2")!==-1;return t.push({name:"点「下一张」后链接同步换成第 2 张的活动",ok:V,detail:V?"链接跟着 current 切换":"点「下一张」后链接没有变（读到 href："+(_||"空")+'）：TODO_C 写成 :href="slides[current].link"，冒号不能漏'}),{checks:t}}},{no:2,title:"动态 class 与 style",kind:"basic",file:"p1-2-2.html",prop:"动态 class 与 style",holeTip:`指示点 :class="{ active: current === i }"（TODO_A）、库存标签 :style="{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }"（TODO_B）`,codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 :class 对象语法让指示点跟着 current 高亮，用 :style 对象语法让库存标签文字颜色随库存变化",points:['TODO_A：指示点写成 :class="{ active: current === i }"，当前项带 active 类',`TODO_B：库存标签写成 :style="{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }"`,"点第 2 张缩略图后 active 高亮跟着切换","点「售罄」把库存改成 0 后，标签文字颜色从绿色变红色"],hints:{1:"① 指示点用 :class 的对象语法：当前下标 current 和指示点下标 i 相等时加 active 类，写成 { active: current === i }；② 库存标签用 :style 的对象语法：库存大于 0 文字用绿色 #2f8f6f，否则用红色 #e8574f，值写三元表达式。注意两个都是对象 { } 包起来。",2:`指示点：:class="{ active: current === i }"
库存标签：:style="{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }"`,3:`完整写法：
<span class="dot" v-for="(item, i) in thumbs" :key="item.id" :class="{ active: current === i }"></span>

<span class="stock-tag" :style="{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }">{{ item.stock > 0 ? '有货 ' + item.stock + ' 件' : '已售罄' }}</span>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".dot")},s=function(){return l.querySelectorAll(".stock-tag")},i=function(){return l.querySelectorAll(".thumb")},c=function(){return l.querySelectorAll(".soldout-btn")},d=function(B){return B?String(o.getComputedStyle(B).color||"").replace(/\s+/g,""):""},m="rgb(47,143,111)",u="rgb(232,87,79)",b=r(),g=b.length===3&&b[0].classList.contains("active")&&!b[1].classList.contains("active")&&!b[2].classList.contains("active");t.push({name:"初始第 1 个指示点带 active 高亮",ok:g,detail:g?"第 1 个指示点带 active 类（初始 current 为 0）":"指示点共 "+b.length+' 个，初始第 1 个没有带上 active 类：TODO_A 写成 :class="{ active: current === i }"'});const h=s();let v=h.length===3;for(let B=0;B<h.length;B++)d(h[B])!==m&&(v=!1);t.push({name:"库存大于 0 的标签文字为绿色 rgb(47, 143, 111)",ok:v,detail:v?"库存大于 0 的标签颜色正确（#2f8f6f）":"库存大于 0 时文字颜色应为 rgb(47, 143, 111)（#2f8f6f），现在读到 "+(h.length?d(h[0]):"（没找到 .stock-tag）")+`：TODO_B 写成 :style="{ color: item.stock > 0 ? '#2f8f6f' : '#e8574f' }"`});const w=i();w[1]&&w[1].click(),await y();const _=r(),L=_.length===3&&_[1].classList.contains("active")&&!_[0].classList.contains("active");t.push({name:"点第 2 张缩略图后 active 高亮跟着切换",ok:L,detail:L?"active 类跟着 current 切换":"点第 2 张缩略图后第 2 个指示点没有高亮：检查 TODO_A 的条件是不是 current === i（用 i 跟当前下标比）"});const V=c();V[0]&&V[0].click(),await y();const q=s(),F=q.length===3&&d(q[0])===u;return t.push({name:"点「售罄」把库存改成 0 后标签文字变红 rgb(232, 87, 79)",ok:F,detail:F?"库存变成 0 后颜色变红（#e8574f）":"点第一行「售罄」后颜色应为 rgb(232, 87, 79)（#e8574f），现在读到 "+(q.length?d(q[0]):"（没找到 .stock-tag）")+"：TODO_B 的三元条件要判断 item.stock > 0，为假时取 '#e8574f'"}),{checks:t}}}],qn=[{no:1,title:"点击分类切换高亮",kind:"basic",file:"p1-3-1.html",prop:"事件绑定 @click",holeTip:'给分类按钮写 @click="current = item"（TODO_A），点哪个分类就把 current 改成哪个分类',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 @click 给分类按钮绑定点击事件，点击后更新 current，让按钮高亮和「当前分类」同步切换",points:['TODO_A：分类按钮上写 @click="current = item"',"点哪个分类，哪个分类按钮就带 active 高亮","下方「当前分类」跟着显示被点的分类名"],hints:{1:"按钮上已经有 :class 高亮判断了，缺的是「点下去做什么」：点某个分类按钮时，把 current 改成这个按钮的分类名。分类名就是 v-for 里的 item，所以 @click 后面写一句赋值：current = item。",2:'@click="current = item"',3:`完整写法：
<button class="cat-btn" v-for="item in categories" :key="item" :class="{ active: current === item }" @click="current = item">{{ item }}</button>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".cat-btn")},s=function(h){const v=r();for(let w=0;w<v.length;w++)if(String(v[w].textContent||"").trim()===h)return v[w];return null},i=function(){const h=r();for(let v=0;v<h.length;v++)if(h[v].classList.contains("active"))return String(h[v].textContent||"").trim();return""},c=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ")},d=r().length===4&&i()==="推荐"&&/当前分类：\s*推荐/.test(c());t.push({name:"初始高亮「推荐」并显示当前分类为推荐",ok:d,detail:d?"初始状态正确：推荐高亮、当前分类为推荐":"初始应该高亮「推荐」且显示「当前分类：推荐」：检查模板里的高亮类、current 初值有没有被改坏"});const m=s("数码");m&&m.click(),await y();const u=i()==="数码"&&/当前分类：\s*数码/.test(c());t.push({name:"点「数码」后按钮高亮且当前分类变成数码",ok:u,detail:u?"点「数码」后按钮高亮、当前分类都变成数码":'点「数码」后没有切换：TODO_A 写成 @click="current = item"（item 是当前按钮的分类名），不要写死成推荐'});const b=s("运动");b&&b.click(),await y();const g=i()==="运动"&&/当前分类：\s*运动/.test(c());return t.push({name:"点「运动」后按钮高亮且当前分类变成运动",ok:g,detail:g?"点「运动」后按钮高亮、当前分类都变成运动":"点「运动」后没有切换：检查 TODO_A 的赋值是不是把当前按钮的 item 赋给了 current"}),{checks:t}}},{no:2,title:"带参调用处理函数",kind:"basic",file:"p1-3-2.html",prop:"带参事件处理函数",holeTip:'在 setup 里写 function select(item) 更新 current 和 jumpTip（TODO_A），按钮上写 @click="select(item)"（TODO_B）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:'在 setup 里写带参处理函数 select(item)，按钮上用 @click="select(item)" 传参调用，带动高亮和跳转提示一起更新',points:["TODO_A：在 setup 里写 function select(item) { current.value = item; jumpTip.value = '正在前往：' + item + ' 频道'; }",'TODO_B：分类按钮写 @click="select(item)"，把当前分类作为参数传进去',"初始高亮推荐、提示为空；点「图书」后高亮图书且提示「正在前往：图书 频道」","再点「数码」，高亮和提示都跟着变成数码"],hints:{1:"这一关要自己写处理函数再带参调用：① 在 setup 的 TODO_A 处写 function select(item) { ... }，把 current.value 改成 item，再把 jumpTip.value 设成 '正在前往：' + item + ' 频道'；② 按钮上把 TODO_B 换成 select(item)，括号里传 item。函数不用你加进 return，下面已经接好了。",2:`setup 里：
function select(item) {
    current.value = item;
    jumpTip.value = '正在前往：' + item + ' 频道';
}

按钮上：
@click="select(item)"`,3:`完整写法：

setup 的 TODO_A 处：
function select(item) {
    current.value = item;
    jumpTip.value = '正在前往：' + item + ' 频道';
}

按钮上：
<button class="cat-btn" v-for="item in categories" :key="item" :class="{ active: current === item }" @click="select(item)">{{ item }}</button>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".cat-btn")},s=function(w){const _=r();for(let L=0;L<_.length;L++)if(String(_[L].textContent||"").trim()===w)return _[L];return null},i=function(){const w=r();for(let _=0;_<w.length;_++)if(w[_].classList.contains("active"))return String(w[_].textContent||"").trim();return""},c=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ")},d=function(){const w=l.querySelector(".jump-tip");return w?String(w.textContent||"").replace(/\s+/g," ").trim():c().trim()},m=i()==="推荐"&&d().indexOf("正在前往")===-1;t.push({name:"初始高亮「推荐」且跳转提示为空",ok:m,detail:m?"初始状态正确：还没有跳转提示":"初始状态不对：应该高亮「推荐」，且提示区为空（不要预先写死提示文字）"});const u=s("图书");u&&u.click(),await y();const b=i()==="图书"&&/当前分类：\s*图书/.test(c());t.push({name:"点「图书」后按钮高亮且当前分类变成图书",ok:b,detail:b?"高亮与当前分类都切到图书":'点「图书」后高亮没变：TODO_B 写成 @click="select(item)"，TODO_A 的 select 里写 current.value = item'});const g=/正在前往：\s*图书\s*频道/.test(c());t.push({name:"点「图书」后提示显示「正在前往：图书 频道」",ok:g,detail:g?"带参调用生效：提示文字正确":`提示没有出现「正在前往：图书 频道」：TODO_A 里写 jumpTip.value = '正在前往：' + item + ' 频道'，TODO_B 写成 @click="select(item)"`});const h=s("数码");h&&h.click(),await y();const v=i()==="数码"&&/正在前往：\s*数码\s*频道/.test(c())&&c().indexOf("正在前往：图书")===-1;return t.push({name:"再点「数码」提示更新为「正在前往：数码 频道」",ok:v,detail:v?"参数跟着按钮变化：提示更新为数码":'再点「数码」后提示没有更新：检查 TODO_B 的 @click="select(item)" 有没有把 item 传进去，以及 select 里是否用 item 拼接提示'}),{checks:t}}}],Mn=[{no:1,title:"渲染商品列表",kind:"basic",file:"p2-1-1.html",prop:"v-for 列表渲染",holeTip:'用 <li class="good" v-for="item in goods" :key="item.id"> 循环渲染商品（TODO_A），里面用插值显示 {{ item.name }} 和 ¥{{ item.price }}',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-for 把 goods 数组循环渲染成商品列表，每条显示商品名和价格",points:['TODO_A：用 <li class="good" v-for="item in goods" :key="item.id"> 循环渲染商品',"每一项用插值显示商品名 {{ item.name }} 和价格 ¥{{ item.price }}","页面渲染出 3 个商品，名称和价格分别对应 goods 里的数据"],hints:{1:'商品在 goods 数组里，用 v-for 让一个 li 跟着数组重复：li 上写 v-for="item in goods" 和 :key="item.id"，class 用 good；li 里面用插值显示 item.name 和 ¥ 加 item.price。',2:`<li class="good" v-for="item in goods" :key="item.id">
    <span class="good-name">{{ item.name }}</span>
    <span class="good-price">¥{{ item.price }}</span>
</li>`,3:`完整写法：
<ul class="goods">
    <li class="good" v-for="item in goods" :key="item.id">
        <span class="good-name">{{ item.name }}</span>
        <span class="good-price">¥{{ item.price }}</span>
    </li>
</ul>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".good")},s=function(g){return String(g.textContent||"").replace(/\s+/g," ").trim()},i=r();t.push({name:"列表渲染出 3 个商品",ok:i.length===3,detail:i.length===3?"3 个商品行都在":"现在渲染出 "+i.length+' 个 .good 商品行：TODO_A 的 li 要写 class="good" 和 v-for="item in goods" :key="item.id"'});const c=["无线鼠标","机械键盘","蓝牙耳机"],d=[];let m=i.length===3;for(let g=0;g<i.length;g++){const h=s(i[g]);d.push(h),g<c.length&&h.indexOf(c[g])===-1&&(m=!1)}t.push({name:"三个商品名称都显示出来",ok:m,detail:m?"商品名由 item.name 渲染":"商品名称不对（读到："+(d.join(" / ")||"空")+"）：TODO_A 的 li 里用插值显示 item.name"});const u=["59","199","99"];let b=i.length===3;for(let g=0;g<i.length;g++){const h=s(i[g]);g<u.length&&!new RegExp("¥\\s*"+u[g]).test(h)&&(b=!1)}return t.push({name:"三个商品价格都显示出来（¥59 / ¥199 / ¥99）",ok:b,detail:b?"价格由 item.price 渲染":"商品价格不对（读到："+(d.join(" / ")||"空")+"）：TODO_A 的 li 里用 ¥ 加插值显示 item.price"}),{checks:t}}},{no:2,title:"序号、key 与列表更新",kind:"basic",file:"p2-1-2.html",prop:"v-for 序号与 key",holeTip:'v-for 改成 v-for="(item, index) in goods"（TODO_A），序号写 {{ index + 1 }}（TODO_B），上架新商品后列表要自动多一项',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"在 v-for 里拿下标 index 显示序号，保留 :key，上架新商品后列表自动多出一项",points:['TODO_A：把 v-for 写成 v-for="(item, index) in goods"，保留 :key="item.id"',"TODO_B：序号位置写插值 {{ index + 1 }}，第一项显示 1","初始 3 项，序号依次为 1、2、3","点「上架新商品」后自动多出第 4 项，显示「充电宝」且序号为 4"],hints:{1:"这一关要两件事：① 把 v-for 改成能拿下标的写法 (item, index) in goods（index 从 0 开始），:key 保持 item.id；② 序号 span 里用插值写 index + 1，这样第一项显示 1。",2:`li 上：v-for="(item, index) in goods" :key="item.id"
序号：<span class="good-index">{{ index + 1 }}</span>`,3:`完整写法：
<li class="good" v-for="(item, index) in goods" :key="item.id">
    <span class="good-index">{{ index + 1 }}</span>
    <span class="good-name">{{ item.name }}</span>
    <span class="good-price">¥{{ item.price }}</span>
</li>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".good")},s=function(_){const L=_.querySelector(".good-index");if(L)return String(L.textContent||"").trim();const V=String(_.textContent||"").match(/^\s*(\d+)/);return V?V[1]:""},i=function(_){return String(_.textContent||"").replace(/\s+/g," ").trim()},c=r();t.push({name:"初始渲染 3 个商品",ok:c.length===3,detail:c.length===3?"初始 3 个商品都在":"现在渲染出 "+c.length+" 个商品：检查模板里的 v-for 是否还在遍历 goods"});const d=[];for(let _=0;_<c.length;_++)d.push(s(c[_]));const m=c.length===3&&d[0]==="1"&&d[1]==="2"&&d[2]==="3";t.push({name:"每项显示序号 1 / 2 / 3",ok:m,detail:m?"序号从 1 开始依次显示":"序号不对（读到："+(d.join(" / ")||"空")+'）：TODO_A 把 v-for 写成 v-for="(item, index) in goods"，TODO_B 写成插值 index + 1'});const u=function(){const _=l.querySelectorAll("button");for(let L=0;L<_.length;L++)if(String(_[L].textContent||"").indexOf("上架新商品")!==-1)return _[L];return null}();u&&u.click(),await y();const b=r();t.push({name:"点「上架新商品」后列表多出第 4 项",ok:b.length===4,detail:b.length===4?"列表跟着数组更新为 4 项":"点「上架新商品」后商品数量是 "+b.length+"：检查 v-for 是否遍历 goods（写死列表不会更新）"});const g=b[3],h=g?i(g):"",v=g?s(g):"",w=b.length===4&&h.indexOf("充电宝")!==-1&&v==="4";return t.push({name:"第 4 项显示「充电宝」且序号为 4",ok:w,detail:w?"新商品和序号 4 都正确":"第 4 项不对（读到："+(h||"空")+"，序号："+(v||"空")+"）：检查 :key 是否用 item.id，TODO_A 的 v-for 是否写成 (item, index) in goods，TODO_B 是否写 index + 1"}),{checks:t}}}],Yn=[{no:1,title:"在售与已售罄二选一",kind:"basic",file:"p2-2-1.html",prop:"v-if 与 v-else",holeTip:"库存大于 0 显示「在售」，否则显示「已售罄」（TODO_A），用 v-if / v-else 写两块紧挨着的兄弟标签",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-if / v-else 按 item.stock 决定显示「在售」还是「已售罄」，库存切换后状态跟着变",points:['TODO_A：库存大于 0 显示「在售」（v-if="item.stock > 0"），否则显示「已售罄」（v-else）',"两块内容紧挨着写在相邻的兄弟标签上","初始第 1 件显示「在售」，第 2 件显示「已售罄」","点「切换第 1 件库存」后，第 1 件在「在售」和「已售罄」之间切换"],hints:{1:'卡片里要根据 item.stock 二选一显示：库存大于 0 显示「在售」，否则显示「已售罄」。用两个紧挨着的兄弟标签：第一个写 v-if="item.stock > 0"，第二个写 v-else，文字分别是「在售」和「已售罄」。',2:`<span v-if="item.stock > 0" class="state on">在售</span>
<span v-else class="state off">已售罄</span>`,3:`完整写法：
<div class="good-card" v-for="item in goods" :key="item.id">
    <p class="good-name">{{ item.name }}（库存 {{ item.stock }}）</p>
    <span v-if="item.stock > 0" class="state on">在售</span>
    <span v-else class="state off">已售罄</span>
</div>`},check:async function(o,l,y){const t=[],r=function(){return l.querySelectorAll(".good-card")},s=function(w){const _=r();return _[w]?String(_[w].textContent||"").replace(/\s+/g," ").trim():""},i=function(){const w=l.querySelectorAll("button");for(let _=0;_<w.length;_++)if(String(w[_].textContent||"").indexOf("切换")!==-1)return w[_];return null}(),c=s(0),d=r().length===2&&c.indexOf("在售")!==-1&&c.indexOf("已售罄")===-1;t.push({name:"第 1 件（库存 5）显示「在售」",ok:d,detail:d?"第 1 件按库存大于 0 显示「在售」":"第 1 件没有显示「在售」（读到："+(c||"空")+'）：TODO_A 用 v-if="item.stock > 0" 显示「在售」、v-else 显示「已售罄」'});const m=s(1),u=r().length===2&&m.indexOf("已售罄")!==-1&&m.indexOf("在售")===-1;t.push({name:"第 2 件（库存 0）显示「已售罄」",ok:u,detail:u?"第 2 件按库存为 0 显示「已售罄」":"第 2 件没有显示「已售罄」（读到："+(m||"空")+"）：TODO_A 的 v-if 条件要判断 item.stock > 0（注意不是写死数字）"}),i&&i.click(),await y();const b=s(0),g=b.indexOf("已售罄")!==-1&&b.indexOf("在售")===-1;t.push({name:"点「切换第 1 件库存」后第 1 件变成「已售罄」",ok:g,detail:g?"库存变 0 后状态自动切到「已售罄」":"点了切换按钮后第 1 件应显示「已售罄」（读到："+(b||"空")+"）：检查 v-if 条件是否真的在判断 item.stock，而不是写死"}),i&&i.click(),await y();const h=s(0),v=h.indexOf("在售")!==-1&&h.indexOf("已售罄")===-1;return t.push({name:"再点一次切回「在售」",ok:v,detail:v?"库存恢复后重新显示「在售」：v-if / v-else 跟着数据切换":"再点一次切换后第 1 件应恢复「在售」（读到："+(h||"空")+"）：检查 v-if 和 v-else 是否写在同一对紧挨着的兄弟标签上"}),{checks:t}}},{no:2,title:"三态库存提示",kind:"basic",file:"p2-2-2.html",prop:"v-if / v-else-if / v-else 与 v-show",holeTip:"库存充足（TODO_A，v-if）、仅剩少量（TODO_B，v-else-if）、已售罄（TODO_C，v-else），补货中提示用 v-show（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-if / v-else-if / v-else 显示三态库存提示，用 v-show 控制「补货中」的显示与隐藏",points:['TODO_A：库存大于 10 显示「库存充足」：<span v-if="stock > 10" class="state ok">库存充足</span>','TODO_B：库存大于 0 显示「仅剩少量」：<span v-else-if="stock > 0" class="state warn">仅剩少量</span>','TODO_C：其余情况显示「已售罄」：<span v-else class="state bad">已售罄</span>','TODO_D：库存为 0 时用 v-show 显示「补货中」：<p v-show="stock === 0" class="show-tip">补货中</p>'],hints:{1:"三态提示按顺序判断：① 库存大于 10 显示「库存充足」，用 v-if；② 否则库存大于 0 显示「仅剩少量」，用 v-else-if；③ 都不满足显示「已售罄」，用 v-else。三个 span 必须紧挨着写，class 分别是 state ok / state warn / state bad。补货提示要用 v-show（元素还在页面里，只是隐藏），条件是 stock === 0，class 用 show-tip。",2:`<span v-if="stock > 10" class="state ok">库存充足</span>
<span v-else-if="stock > 0" class="state warn">仅剩少量</span>
<span v-else class="state bad">已售罄</span>

<p v-show="stock === 0" class="show-tip">补货中</p>`,3:`完整写法：
<p class="states">
    <span v-if="stock > 10" class="state ok">库存充足</span>
    <span v-else-if="stock > 0" class="state warn">仅剩少量</span>
    <span v-else class="state bad">已售罄</span>
</p>
<p v-show="stock === 0" class="show-tip">补货中</p>`},check:async function(o,l,y){const t=[],r=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ")},s=function(){const B=r(),f=["库存充足","仅剩少量","已售罄"],C=[];for(let k=0;k<f.length;k++)B.indexOf(f[k])!==-1&&C.push(f[k]);return C},i=function(){const B=l.querySelector(".show-tip");if(B)return B;const f=l.querySelectorAll("p, span, div");for(let C=0;C<f.length;C++)if(String(f[C].textContent||"").trim()==="补货中"&&!f[C].children.length)return f[C];return null},c=function(B){if(!B)return!0;const f=o.getComputedStyle(B);return f.display==="none"||f.visibility==="hidden"},d=function(B){const f=l.querySelectorAll("button");for(let C=0;C<f.length;C++)if(String(f[C].textContent||"").trim()===B)return f[C];return null},m=s().join("/");t.push({name:"初始库存 15 显示「库存充足」",ok:m==="库存充足",detail:m==="库存充足"?"初始三态判断正确":"初始 stock 为 15，应该只显示「库存充足」（现在读到："+(m||"空")+'）：TODO_A 写成 <span v-if="stock > 10" class="state ok">库存充足</span>，注意和 TODO_B、TODO_C 紧挨着写'});const u=i(),b=!!u&&c(u);t.push({name:"「补货中」用 v-show 渲染：元素存在但初始隐藏",ok:b,detail:b?"v-show 生效：元素在页面里，但被 display: none 藏起来了":u?"库存在 15 时「补货中」不应该显示：检查 TODO_D 的 v-show 条件是不是 stock === 0":'页面里没找到「补货中」提示元素：TODO_D 要写 <p v-show="stock === 0" class="show-tip">补货中</p>（要用 v-show，元素才会一直在页面里）'});const g=d("-5"),h=d("+5");g&&g.click(),await y();const v=s().join("/");t.push({name:"点一次「-5」（库存 10）显示「仅剩少量」",ok:v==="仅剩少量",detail:v==="仅剩少量"?"边界判断正确：10 不大于 10，显示仅剩少量":"库存减到 10 时应该显示「仅剩少量」（现在读到："+(v||"空")+'）：TODO_B 写成 <span v-else-if="stock > 0" class="state warn">仅剩少量</span>'}),g&&g.click(),await y(),g&&g.click(),await y();const w=s().join("/"),_=i(),L=w==="已售罄"&&!!_&&!c(_);t.push({name:"库存减到 0 显示「已售罄」且「补货中」出现",ok:L,detail:L?"三态与 v-show 一起生效：已售罄 + 补货中可见":"库存为 0 时应该只显示「已售罄」且「补货中」可见（现在读到："+(w||"空")+"，补货中"+(_?c(_)?"仍隐藏":"可见":"元素不存在")+'）：TODO_C 写成 <span v-else class="state bad">已售罄</span>，TODO_D 的 v-show 条件写成 stock === 0'}),h&&h.click(),await y();const V=s().join("/"),q=i(),F=V==="仅剩少量"&&!!q&&c(q);return t.push({name:"点「+5」（库存 5）变回「仅剩少量」且「补货中」隐藏",ok:F,detail:F?"库存回到 5：仅剩少量，补货中重新隐藏":"库存回到 5 时应该显示「仅剩少量」且「补货中」隐藏（现在读到："+(V||"空")+"）：检查 TODO_B 的 v-else-if 和 TODO_D 的 v-show 条件是否跟着 stock 变化"}),{checks:t}}}],Un=[{no:1,title:"关键词搜索",kind:"basic",file:"p2-3-1.html",prop:"v-model 双向绑定",holeTip:'搜索框写 v-model="keyword"（TODO_A），列表写 v-for="item in filterGoods()" :key="item.id"（TODO_B）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-model 把搜索框和 keyword 连起来，再用 v-for 渲染 filterGoods() 的筛选结果",points:['TODO_A：搜索框写 v-model="keyword"','TODO_B：列表写 <li class="good" v-for="item in filterGoods()" :key="item.id">，里面显示商品名和分类',"初始显示 4 件商品；输入「苹果」只剩匹配项；清空后恢复 4 件","输入不存在的关键词时列表为空，并显示「没有找到商品」"],hints:{1:'两处：① 搜索框要和 keyword 双向绑定，把 TODO_A 换成 keyword（input 上用 v-model）；② 列表要按筛选结果循环，li 上写 v-for="item in filterGoods()" 和 :key="item.id"，class 用 good，里面显示 item.name 和 item.cat。注意 filterGoods 后面有括号。',2:`搜索框：<input class="search" v-model="keyword" placeholder="输入关键词搜索" />
列表：<li class="good" v-for="item in filterGoods()" :key="item.id">...</li>`,3:`完整写法：
<input class="search" type="text" placeholder="输入关键词搜索" v-model="keyword" />

<ul class="goods">
    <li class="good" v-for="item in filterGoods()" :key="item.id">
        <span class="gname">{{ item.name }}</span>
        <span class="cat">{{ item.cat }}</span>
    </li>
</ul>`},check:async function(o,l,y){const t=[],r=l.querySelector(".search")||l.querySelector("input"),s=function(){return l.querySelectorAll(".good")},i=function(){const _=s(),L=[];for(let V=0;V<_.length;V++)L.push(String(_[V].textContent||"").replace(/\s+/g," ").trim());return L},c=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ")},d=async function(_){r&&(r.focus(),r.value=_,r.dispatchEvent(new Event("input",{bubbles:!0})),await y())},m=i();t.push({name:"初始显示 4 件商品",ok:m.length===4,detail:m.length===4?"初始 4 件商品都在":"初始应该显示 4 件商品（现在 "+m.length+' 件）：TODO_B 的 li 要写 class="good" 和 v-for="item in filterGoods()" :key="item.id"'}),await d("苹果");const u=i(),b=u.join(" | "),g=u.length===1&&b.indexOf("苹果")!==-1&&b.indexOf("香蕉")===-1;t.push({name:"输入「苹果」后只剩匹配的商品",ok:g,detail:g?"输入关键词后筛选生效：只剩苹果":"输入「苹果」后应该只剩 1 件「苹果」（现在读到："+(u.join(" / ")||"空")+'）：TODO_A 写成 v-model="keyword"，TODO_B 的 v-for 要遍历 filterGoods()'}),await d("");const h=i();t.push({name:"清空关键词后恢复 4 件商品",ok:h.length===4,detail:h.length===4?"清空后列表恢复完整":"清空搜索框后应该恢复 4 件商品（现在 "+h.length+" 件）：检查 TODO_A 的 v-model 是否绑定了 keyword，清空时 keyword 也要跟着变空"}),await d("西瓜");const v=i(),w=v.length===0&&c().indexOf("没有找到商品")!==-1;return t.push({name:"输入不存在的关键词显示空结果提示",ok:w,detail:w?"没有匹配时列表为空并显示「没有找到商品」":"输入「西瓜」后应该没有商品且显示「没有找到商品」（现在读到："+(v.join(" / ")||"空")+"，提示"+(c().indexOf("没有找到商品")!==-1?"可见":"不可见")+"）：检查关键词条件是否真的在读 keyword，以及空提示的 v-if 是否保留"}),{checks:t}}},{no:2,title:"关键词 + 分类一起筛选",kind:"basic",file:"p2-3-2.html",prop:"v-model 组合筛选",holeTip:'搜索框 v-model="keyword"（TODO_A）、下拉框 v-model="category"（TODO_B）、filterGoods 里用 && 写关键词和分类两个条件（TODO_C）',codeTemplate:`<!DOCTYPE html>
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
</html>`,goal:"用 v-model 绑定关键词和分类，在 filterGoods 里用 && 组合两个条件，实现搜索与分类联合筛选",points:['TODO_A：搜索框写 v-model="keyword"','TODO_B：下拉框写 v-model="category"',"TODO_C：在 filterGoods 里补组合条件：关键词（为空或 indexOf 匹配）&& 分类（为「全部」或等于 item.cat），满足才 out.push(item)","选「水果」只剩水果；再输入「苹果」进一步收窄；切回「全部」搜「笔」只剩中性笔套装；输入不存在的词显示空提示"],hints:{1:"三处：① 搜索框用 v-model 绑定 keyword；② 下拉框用 v-model 绑定 category（option 的 v-for 已经写好了）；③ 在 filterGoods 的 TODO_C 处补组合条件：关键词为空或者商品名包含关键词（item.name.indexOf(kw) !== -1），并且分类为「全部」或者等于 item.cat，两个条件用 && 连起来，满足就 out.push(item)。",2:`搜索框：v-model="keyword"
下拉框：v-model="category"

TODO_C 里：
const okKey = kw === '' || item.name.indexOf(kw) !== -1;
const okCat = category.value === '全部' || item.cat === category.value;
if (okKey && okCat) {
    out.push(item);
}`,3:`完整写法：

搜索框：<input class="search" type="text" placeholder="输入关键词搜索" v-model="keyword" />
下拉框：<select class="cate" v-model="category">...</select>

TODO_C 处：
const okKey = kw === '' || item.name.indexOf(kw) !== -1;
const okCat = category.value === '全部' || item.cat === category.value;
if (okKey && okCat) {
    out.push(item);
}`},check:async function(o,l,y){const t=[],r=l.querySelector(".search")||l.querySelector("input"),s=l.querySelector(".cate")||l.querySelector("select"),i=function(){return l.querySelectorAll(".good")},c=function(){const f=i(),C=[];for(let k=0;k<f.length;k++)C.push(String(f[k].textContent||"").replace(/\s+/g," ").trim());return C},d=function(){return String(l.body?l.body.textContent:"").replace(/\s+/g," ")},m=async function(f){r&&(r.focus(),r.value=f,r.dispatchEvent(new Event("input",{bubbles:!0})),await y())},u=async function(f){s&&(s.value=f,s.dispatchEvent(new Event("change",{bubbles:!0})),await y())},b=c();t.push({name:"初始（全部 + 空关键词）显示 6 件商品",ok:b.length===6,detail:b.length===6?"初始 6 件商品都在":"初始应该显示 6 件商品（现在 "+b.length+" 件）：检查 TODO_C 的组合条件有没有写，关键词为空、分类为「全部」时应该返回全部商品"}),await u("水果");const g=c(),h=g.join(" | "),v=g.length===3&&h.indexOf("红富士苹果")!==-1&&h.indexOf("烟台苹果礼盒")!==-1&&h.indexOf("香蕉")!==-1&&h.indexOf("数学练习册")===-1&&h.indexOf("中性笔套装")===-1;t.push({name:"分类选「水果」后只剩 3 件水果",ok:v,detail:v?"分类筛选生效：只剩 3 件水果":"选「水果」后应该只剩 3 件水果（现在读到："+(g.join(" / ")||"空")+'）：TODO_B 写成 v-model="category"，TODO_C 要判断 category.value 为「全部」或等于 item.cat'}),await m("苹果");const w=c(),_=w.join(" | "),L=w.length===2&&_.indexOf("红富士苹果")!==-1&&_.indexOf("烟台苹果礼盒")!==-1&&_.indexOf("香蕉")===-1;t.push({name:"再输入「苹果」收窄为 2 件",ok:L,detail:L?"关键词和分类同时生效：只剩 2 件苹果":"在「水果」下输入「苹果」应该只剩 2 件苹果（现在读到："+(w.join(" / ")||"空")+'）：TODO_A 写成 v-model="keyword"，TODO_C 里关键词和分类两个条件用 && 同时判断'}),await u("全部"),await m("笔");const V=c(),q=V.length===1&&V[0].indexOf("中性笔套装")!==-1;t.push({name:"切回「全部」并搜「笔」后只剩「中性笔套装」",ok:q,detail:q?"分类「全部」不再限制分类，关键词生效":"分类切回「全部」、关键词输入「笔」后应该只剩「中性笔套装」（现在读到："+(V.join(" / ")||"空")+"）：检查 TODO_C 里分类为「全部」时是否放行，以及关键词 indexOf 判断"}),await m("西瓜");const F=c(),B=F.length===0&&d().indexOf("没有找到商品")!==-1;return t.push({name:"输入不存在的关键词显示空结果提示",ok:B,detail:B?"没有匹配时列表为空并显示「没有找到商品」":"输入「西瓜」后应该没有商品且显示「没有找到商品」（现在读到："+(F.join(" / ")||"空")+"，提示"+(d().indexOf("没有找到商品")!==-1?"可见":"不可见")+"）：检查关键词条件是否真的在读 keyword，且空提示的 v-if 没被删掉"}),{checks:t}}}];window.LEVELS_BY_SECTION={"p1-1":In,"p1-2":Vn,"p1-3":qn,"p2-1":Mn,"p2-2":Yn,"p2-3":Un,"p3-1":En,"p3-2":zn,"p3-3":Fn,"p4-1":Sn,"p4-2":Bn,"p4-3":Nn,"p4-4":Pn,"p4-5":Ln,"p4-6":jn};window.LEVELS=window.LEVELS_BY_SECTION["p3-1"];window.LEVEL_TALK={"p1-1":["第 1 关：把首页上写死的「在售 0 件」「0 个分类」「欢迎来到淘学集市」换成插值表达式。模板里直接写 setup return 出来的数据名，不用写 .value，数组个数用 .length。","第 2 关：双大括号里还能写表达式：状态标签用三元表达式按 onSale 判断「热卖中」还是「补货中」，分类文案用字符串拼接。点「售出 80 件」看看状态会不会自己变。"],"p1-2":["第 1 关：首页轮播的图片地址、说明文字、跳转链接都要跟着当前轮播走。用冒号简写（v-bind）把 src、alt、href 绑到 slides[current] 上，点「下一张」验证一下。","第 2 关：指示点用 :class 对象语法按 current === i 加 active 类；库存标签用 :style 对象语法配三元表达式，有货显示绿色 #2f8f6f，售罄显示红色 #e8574f。"],"p1-3":["第 1 关：分类按钮点了没反应，是因为还没绑定点击事件。用 @click 写一句赋值，把当前分类名 item 赋给 current，按钮高亮和「当前分类」就会一起切换。",'第 2 关：这次要自己写带参数的 select(item) 函数：在 setup 里更新 current 和 jumpTip，再在按钮上写 @click="select(item)" 把分类名传进去。'],"p2-1":['第 1 关：把一条条手写的商品换成 v-for 循环：li 上写 class="good" 和 v-for="item in goods" :key="item.id"，里面用插值显示商品名和价格。',"第 2 关：序号要拿下标：v-for 写成 (item, index) in goods，:key 继续用 item.id，序号写 index + 1。上架新商品后看看列表会不会自动多出第 4 项。"],"p2-2":["第 1 关：按 item.stock 二选一：库存大于 0 显示「在售」，否则显示「已售罄」。v-if 和 v-else 要写在紧挨着的兄弟标签上，点切换按钮看状态会不会跟着变。","第 2 关：库存充足 / 仅剩少量 / 已售罄三种状态按顺序用 v-if、v-else-if、v-else 判断；「补货中」提示要用 v-show——元素还在页面里，只是被藏起来。"],"p2-3":["第 1 关：搜索框用 v-model 和 keyword 双向绑定，列表用 v-for 遍历 filterGoods() 的返回值；输入「苹果」看看是不是只剩匹配项，清空后能不能恢复。","第 2 关：关键词和分类一起筛选：搜索框绑 keyword、下拉框绑 category，在 filterGoods 的 TODO_C 里用 && 同时判断两个条件，缺一个都筛不对。"],"p3-1":["第 1 关来了！这关要解决一个很常见的问题：单选框拿到的是代号，面单上却要显示中文。",'第 2 关：把省份和详细地址拼成面单上的目的地。省份没选时，面单上也要显示详细地址；省份和地址都没填，才显示"未填写"。',"第 3 关：算运费。首重 + 续重，重量超一点点也要多算一公斤的钱。","第 4 关：把刚才的运费算账过程，写成一句人能看懂的话。","第 5 关：勾了哪些增值服务，就把它们的价格加在一起。","最后一关：把运费和服务费加起来得到总费用。这一关要用到前面两个计算属性。"],"p3-2":["第 1 关：客户改重量，面单上要跟着出现超重提醒。用 watch 盯住 weight，回调里改 overTip。这里有个最常见的坑：第一个参数写 weight，不是 weight.value——写了 .value 就悄悄失效，页面一动不动。","第 2 关：重量每改一次就要提交一次，但重复填同一个值不该重复提交。Vue 的 watch 自己就会跳过同一个值，所以这关不用写判断，别画蛇添足。","第 3 关：寄件人是一个对象，客户改的是对象里面的属性。默认的 watch 只盯对象本身换没换，看不到里面动了，得加 { deep: true } 才看得进去。",'第 4 关：这一单是从后台带进来的，一打开就是 12kg，客户没动过输入框。可 watch 默认只在"变了"的时候才触发，首屏根本不会跑。加 { immediate: true } 让它建立的那一刻先执行一次。','最后一关：要记下"改之前 → 改之后"。回调的两个参数是新值和旧值，顺序是 (n, o)，写反了记录就变成倒着的——这是这一节最高频的 bug。'],"p3-3":['第 1 关：onMounted 是"页面渲染完成后自动执行"的钩子。你要在里面把"上次寄件人"的信息重新带出来，让用户不用每次重填。','第 2 关：数据一变，页面重新渲染完成，onUpdated 就会触发一次。这关用计数器记录"件数改动了几次"，顺便看清一个坑：计数器自己也是响应式数据，直接在里面 ++ 会无限触发，得先判断件数有没有变。','第 3 关：onMounted 里启动一个 setInterval 让时钟每秒跳一次。注意：组件被卸载时（比如点"离开寄件页"）必须用 clearInterval 清掉，否则即使组件没了定时器还在后台跑，这叫"内存泄漏"。'],"p4-1":["第 1 关：先把「一张运单卡」写成一个组件对象——setup 造一份「待揽收」的状态，template 指向写好的模板，再把它注册成 waybill-card 标签，页面上写一次标签就能看到这张卡。","第 2 关：注册上一关已经练过了，这一关只做一件事——组件登记了一次，标签写几个就复用它几次，三张卡各管各的状态。","第 3 关：这是难点。先把列表组件注册成 waybill-list 标签，让它出现在页面上；再让它把运单卡只登记给自己——列表里两张卡正常，根组件里那一行同样的标签没登记，就显示不出来。谁登记，谁才能用。"],"p4-2":["第 1 关：运单详情页已经有两个标签了。这一关要加第三个「费用明细」，同时把切换逻辑补全：一个变量记住当前选谁，一个占位标签按变量放组件。","第 2 关：这一关不写切换逻辑，只做两件事——往 tabs 里加「电子回单」、注册对应组件。做完你会发现，加一个标签真的只加一项。","第 3 关：给基本信息加一个备注框，再用 keep-alive 包住切换占位。切到别的标签再切回来，备注要还在——这就是缓存组件状态。"],"p4-3":["第 1 关：卡片自己不造数据，数据在父组件。你要做三件事：子组件声明 props 接收 waybill、模板里用 waybill 的字段显示、父组件标签上用 :waybill 把数据递进去。",'第 2 关：一条数据变成三条。用 v-for 让同一行标签按数组长度重复，再用 :key 区分每一项、:waybill="item" 把当前这一条交给卡片。'],"p4-4":["第 1 关：子组件点签收，得先把「有人签收了」这个事件报给父组件。子组件声明 emits、点击时 emit 发出去、父组件用 @sign 接住，收到后改状态、加计数。","第 2 关：这是难点。两张卡，光报「有人签收了」不够——得把运单号一起发出去，父组件用 for 循环按运单号找到那一单再改。判分会点两张卡，改错卡就过不了。","第 3 关：把业务账补齐：签收总数、操作记录都要更新；已经签收的卡按钮要消失，防止重复点。"],"p4-5":["第 1 关：面单上的备注写在子组件的输入框里。用 update:modelValue 事件把新值报给父组件，面单预览才会跟着变。",'第 2 关：点「常用备注」按钮是父组件在改 remark。子组件的输入框要绑上 :value="modelValue" 才能跟着刷新，父组件模板也可以用 v-model="remark" 简写。',"第 3 关：两张运单各有自己的 remark。在 v-for 的每张卡里把 item.remark 双向绑定到备注组件，改一张不能影响另一张。"],"p4-6":["第 1 关：把弹窗外壳抽成 base-modal 组件，外壳里用 <slot> 留一个默认插槽；父组件把提示文字和按钮写在 base-modal 标签中间，就会出现在弹窗里；没写内容的弹窗显示默认文字。",'第 2 关：给弹窗里的空位起名字：标题栏用 name="header"、底部按钮区用 name="footer"；父组件用 <template #header>、<template #footer> 把内容送到对应的位置。','第 3 关：这一关是难点。任务数据在子组件里，子组件用 <slot name="actions" :item="item"> 把当前任务传出来；父组件用 #actions="{ item }" 接住，再按 item.status 决定显示「继续学习」按钮还是「已完成」标签。']};(function(){const{createApp:o,ref:l,reactive:y,computed:t,watch:r,nextTick:s}=Vue,i=location.pathname.endsWith("train.html"),c=new URLSearchParams(location.search).get("section")||"p3-1",d={"p1-1":{name:"插值表达式",biz:"首页在售看板",propLabel:"本关要写的代码",propTip:"（双大括号插值 / 表达式）",todoLabel:"插值代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先把数据放进页面，再练表达式。"},"p1-2":{name:"v-bind 属性绑定",biz:"首页轮播与商品图",propLabel:"本关要写的代码",propTip:"（:src / :alt / :href / :class）",todoLabel:"绑定代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先绑属性，再绑动态 class 与 style。"},"p1-3":{name:"事件绑定",biz:"首页分类跳转",propLabel:"本关要写的代码",propTip:"（@click / select 传参）",todoLabel:"事件代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先会绑点击，再学会传参调用函数。"},"p2-1":{name:"v-for 列表渲染",biz:"商品列表渲染",propLabel:"本关要写的代码",propTip:"（v-for / index / :key）",todoLabel:"列表代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先渲染列表，再补序号与 key。"},"p2-2":{name:"条件渲染",biz:"商品在售状态",propLabel:"本关要写的代码",propTip:"（v-if / v-else-if / v-else / v-show）",todoLabel:"条件代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先二选一，再练三态判断。"},"p2-3":{name:"v-model 双向绑定",biz:"搜索与分类筛选",propLabel:"本关要写的代码",propTip:"（v-model / 组合筛选）",todoLabel:"双向绑定代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先把输入连到数据，再做组合筛选。"},"p3-1":{name:"计算属性",biz:"快递寄件单升级",propLabel:"要写的计算属性",propTip:"（用 computed 创建，script 里取值加 .value）",todoLabel:"计算属性"},"p3-3":{name:"生命周期",biz:"寄件页初始化与营业时钟",propLabel:"模板里要绑定的数据",propTip:"（用 ref 声明，script 里取值加 .value）",todoLabel:"生命周期钩子"},"p4-1":{name:"组件注册",biz:"运单卡片组件封装",propLabel:"本关要写的代码",propTip:"（组件对象 / 注册语句 / 局部注册）",todoLabel:"组件代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：代码有严格的前后逻辑，得按顺序一关一关来。"},"p4-2":{name:"组件切换",biz:"运单详情标签切换",propLabel:"本关要写的代码",propTip:"（切换变量 / 组件名换算 / 切换占位）",todoLabel:"切换代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先让标签切起来，再谈扩展。"},"p4-3":{name:"父向子传值",biz:"运单列表渲染",propLabel:"本关要写的代码",propTip:"（props 声明 / v-bind 传值 / 列表渲染）",todoLabel:"传值代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先把数据传进去，再渲染列表。"},"p4-4":{name:"子向父通信",biz:"签收状态上报",propLabel:"本关要写的代码",propTip:"（emits 声明 / emit 发事件 / @sign 监听 / 父组件记账）",todoLabel:"事件代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先会发事件，再让事件带上运单号，最后补齐业务账。"},"p4-5":{name:"双向通信",biz:"面单备注实时同步",propLabel:"本关要写的代码",propTip:"（modelValue 属性 / update:modelValue 事件 / v-model）",todoLabel:"双向通信代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先打通子→父回传，再补父→子刷新，最后做到列表各自绑定。"},"p4-6":{name:"组件插槽",biz:"弹窗与列表内容定制",propLabel:"本关要写的代码",propTip:'（默认插槽 / 具名插槽 #header #footer / 作用域插槽 #actions="{ item }"）',todoLabel:"插槽代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先学默认插槽让弹窗装内容，再学具名插槽分标题栏和按钮区，最后用作用域插槽把任务数据交给父组件决定操作区。"}},m=d[c]||d["p3-1"];let u=null;try{u=JSON.parse(localStorage.getItem("wb_student")||"null")}catch{u=null}if(i&&!u){location.replace("index.html");return}if(!i&&u){location.replace("course.html");return}const b='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 13h6"/></svg>',g=F=>new Promise(B=>setTimeout(B,F));function h(F){return String(F).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function v(F){const B=["const","let","var","function","return","for","in","of","if","else","new","true","false","null","undefined","typeof","break","continue"],f=[];let C=0;const k=String(F||"");for(;C<k.length;){const X=k[C];if(X==="/"&&k[C+1]==="/"){let A=k.indexOf(`
`,C);A<0&&(A=k.length),f.push('<span class="c">'+h(k.slice(C,A))+"</span>"),C=A;continue}if(X==='"'||X==="'"){let A=C+1;for(;A<k.length&&k[A]!==X;)k[A]==="\\"&&A++,A++;A=Math.min(A+1,k.length),f.push('<span class="s">'+h(k.slice(C,A))+"</span>"),C=A;continue}if(/[A-Za-z_$]/.test(X)){let A=C;for(;A<k.length&&/[A-Za-z0-9_$]/.test(k[A]);)A++;const j=k.slice(C,A);B.indexOf(j)>=0?f.push('<span class="k">'+j+"</span>"):k[A]==="("?f.push('<span class="f">'+h(j)+"</span>"):f.push(h(j)),C=A;continue}f.push(h(X)),C++}return f.join("")}function w(F){const B=["const","let","var","function","return","for","in","of","if","else","new","true","false","null","undefined","typeof","break","continue","while","class","import","export","await","async","this","try","catch","switch","case"],f=String(F||""),C=[];let k=0,X=!1;function A(j,$){$&&C.push(j?'<span class="h-'+j+'">'+h($)+"</span>":h($))}for(;k<f.length;){const j=f[k],$=f[k+1]||"";if(j==="<"&&f.substr(k,4)==="<!--"){let O=f.indexOf("-->",k+4);O=O===-1?f.length:O+3,A("cm",f.slice(k,O)),k=O;continue}if(j==="/"&&$==="/"){let O=f.indexOf(`
`,k);O=O===-1?f.length:O,A("cm",f.slice(k,O)),k=O;continue}if(j==="/"&&$==="*"){let O=f.indexOf("*/",k+2);O=O===-1?f.length:O+2,A("cm",f.slice(k,O)),k=O;continue}if(j==='"'||j==="'"||j==="`"){let O=k+1;for(;O<f.length&&f[O]!==j;){if(f[O]==="\\"){O=O+2;continue}if(j!=="`"&&f[O]===`
`)break;O++}O=Math.min(O+1,f.length),A("st",f.slice(k,O)),k=O;continue}if(j==="{"&&$==="{"){let O=f.indexOf("}}",k+2);O=O===-1?f.length:O+2,A("mu",f.slice(k,O)),k=O;continue}if(j==="<"&&/[A-Za-z\/]/.test($)){const O=$==="/";let Q=k+1;O&&Q++;let P=Q;for(;P<f.length&&/[A-Za-z0-9-]/.test(f[P]);)P++;const I=f.slice(Q,P).toLowerCase();for(C.push('<span class="h-tg">'+h(f.slice(k,P))+"</span>"),k=P,I==="style"&&(X=!O);k<f.length;){const ee=f[k];if(ee==='"'||ee==="'"){let U=k+1;for(;U<f.length&&f[U]!==ee;)U++;U=Math.min(U+1,f.length),A("st",f.slice(k,U)),k=U;continue}if(ee==="/"&&f[k+1]===">"){A(null,"/>"),k=k+2;break}if(ee===">"){A(null,">"),k++;break}if(/[A-Za-z_@:[\]]/.test(ee)){let U=k;for(;U<f.length&&/[A-Za-z0-9_@:.[\]()-]/.test(f[U]);)U++;A("at",f.slice(k,U)),k=U;continue}A(null,ee),k++}continue}if(/[0-9]/.test(j)){let O=k;for(;O<f.length&&/[0-9.]/.test(f[O]);)O++;A("nm",f.slice(k,O)),k=O;continue}if(/[A-Za-z_$]/.test(j)){let O=k;for(;O<f.length&&/[A-Za-z0-9_$-]/.test(f[O]);)O++;const Q=f.slice(k,O);let P=O;for(;P<f.length&&(f[P]===" "||f[P]==="	");)P++;B.indexOf(Q)>=0?A("kw",Q):f[O]==="("?A("fn",Q):X&&f[P]===":"&&f[P+1]!==":"?A("pr",Q):A(null,Q),k=O;continue}A(null,j),k++}return C.join("")}const _=["123456","1234567","12345678","123456789","1234567890","11111111","88888888","00000000","66666666","password","password1","password123","qwerty","qwerty123","abc123","abcd1234","abcdefgh","1q2w3e4r","1qaz2wsx","iloveyou","admin123","welcome","a123456","a12345678","student","teacher"];function L(F,B){const f=String(F||"").trim();if(f.length<8||f.length>20)return"新密码长度需为 8~20 位";if(!/[A-Za-z]/.test(f)||!/[0-9]/.test(f))return"新密码必须同时包含字母和数字";const C=f.toLowerCase(),k=String(B||"").trim().toLowerCase();if(k){const A=k.slice(-6);if(C===k||C.indexOf(k)>-1||A.length>=6&&C.indexOf(A)>-1)return"新密码不能包含学号或学号后六位"}if(_.indexOf(C)>-1)return"新密码太常见，请换一个";if(/(.)\1\1/.test(C))return"新密码不能包含连续重复的字符";const X="0123456789abcdefghijklmnopqrstuvwxyz";for(let A=0;A+4<=C.length;A++){const j=C.slice(A,A+4),$=j.split("").reverse().join("");if(X.indexOf(j)>-1||X.indexOf($)>-1)return"新密码不能包含连续顺序的字符"}return""}async function V(F){try{const B=await fetch(F),f=await B.json();return f&&typeof f=="object"&&(f.status=B.status),f}catch{return{ok:!1,status:0,message:"服务没有响应"}}}async function q(F,B){try{return await(await fetch(F,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(B||{})})).json()}catch{return{ok:!1,message:"服务没有响应"}}}o({setup(){const F=window.LEVELS_BY_SECTION&&window.LEVELS_BY_SECTION[c]||window.LEVELS||[],B=b;i&&(document.title="助训 · "+m.name+"编码闯关");const f=l(null),C=l(""),k=l(""),X=l(""),A=l(""),j=l(!1),$=t(()=>!j.value&&C.value.trim()!==""&&k.value.trim()!==""),O=y({open:!1,studentId:0,oldPwd:"",newPwd:"",confirm:"",err:"",saving:!1}),Q=localStorage.getItem("wb_student");if(Q)try{f.value=JSON.parse(Q)}catch{f.value=null}const P=l({passedCount:0,totalStars:0,unlocked:1,stars:{},passedLevels:{},attempts:{}}),I=l(1),ee={},U={};function Et(e){!e||!U[e]||(ee[e]=(ee[e]||0)+Math.max(0,Date.now()-U[e]),U[e]=0)}function Ft(e){return(ee[e]||0)+(U[e]?Math.max(0,Date.now()-U[e]):0)}function St(e){ee[e]=0,U[e]=Date.now()}const K=t(()=>F[I.value-1]),zt=t(()=>{const e=F[I.value-1];return e&&e.targetSrc?e.targetSrc:""});function Ce(e){return re.value==="free"?!0:e<=P.value.unlocked}function ye(e){return!!(P.value.passedLevels&&P.value.passedLevels[e])||!!P.value.stars[e]}function Bt(e){return ye(e)?"✅":e===I.value?"▶️":Ce(e)?"📘":"🔒"}function Nt(e){const n=P.value.stars[e]||0;return n?"⭐".repeat(n):ye(e)?"0星":""}const Me=t(()=>F.length),nt=t(()=>I.value<Me.value&&ye(I.value)),re=l("challenge"),Ye=l(!1);async function Pt(){if(m.forceChallenge){re.value="challenge";return}const e=await V("/api/train/mode?studentId="+f.value.id+"&sectionId="+c);e.ok&&(re.value=e.mode==="free"?"free":"challenge")}function Lt(){for(let e=1;e<=F.length;e++)if(ye(e)){for(let n=1;n<e;n++)if(!ye(n))return!0}return!1}function jt(e){if(!m.forceChallenge&&re.value!==e){if(e==="challenge"&&Lt()){Ye.value=!0;return}at(e)}}async function at(e){const n=await q("/api/train/mode",{studentId:f.value.id,sectionId:c,mode:e});if(!n.ok){W(n.message||"切换失败，稍后再试");return}re.value=e,Ye.value=!1,e==="free"?W("已切换到自由通关，所有关卡都能挑战，成绩照常记录"):(W("已切回闯关模式，未按顺序通过的关卡暂时上锁，星级保留"),Ce(I.value)||Ne(P.value.unlocked,!0))}function It(e,n,a){let p=1;const x=a||{};for(;p<n&&(x[p]||e[p]);)p++;return p}function ot(e){const n=e&&e.attemptsBySection?e.attemptsBySection[c]:null;if(!n){P.value={unlocked:1,stars:{},passedLevels:{},attempts:{},passedCount:0,totalStars:0,totalLevels:F.length};return}const a=F.length||n.totalLevels||0;P.value={unlocked:It(n.stars||{},a,n.passedLevels||{}),stars:n.stars||{},passedLevels:n.passedLevels||{},attempts:n.attempts||{},passedCount:n.passedCount||0,totalStars:n.totalStars||0,totalLevels:a};const p=n.hintLevels||{};Object.keys(p).forEach(function(x){const D=Number(x);pe[D]=Math.max(pe[D]||0,Number(p[x])||0)}),ke.value=pe[I.value]||0}const te=l(""),ne=l(""),oe=l(""),ie=l(""),se=l(""),H=l("");let me={};const Ee=l(!1),Vt=t(()=>w(H.value));function Fe(e){const n=e&&e.target?e.target:e;if(!n||!n.previousElementSibling)return;const a=n.previousElementSibling,p=n.offsetHeight-n.clientHeight;a.style.paddingBottom=48+p+"px",a.scrollTop=n.scrollTop,a.scrollLeft=n.scrollLeft}const ce="    ";function qt(e){const n=[];return[/\/\/\s*TODO_[A-Z][^\n]*\n[\s\S]*?\/\/\s*TODO_[A-Z]_END/g,/<!--\s*TODO_[A-Z][\s\S]*?-->[\s\S]*?<!--\s*TODO_[A-Z]_END\s*-->/g,/\{\{\s*TODO_[A-Z]\s*\}\}/g].forEach(function(p){let x;for(;(x=p.exec(e))!==null;)n.push([x.index,x.index+x[0].length])}),n}function Mt(e){return/<!DOCTYPE|<html|<head|<style|TODO_[A-Z]_END/i.test(e)}function Ue(e,n,a){if(!(!f.value||!f.value.id))try{fetch("/api/paste/log",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentId:f.value.id,sectionId:c,moduleNo:I.value,allowed:e,reason:a||"",text:String(n||"").slice(0,2e3)})}).catch(function(){})}catch{}}function Yt(e){const n=e.clipboardData||window.clipboardData;if(!n)return;const a=n.getData("text");if(!a)return;const p=e.target,x=p.selectionStart,D=p.selectionEnd,N=a.indexOf(`
`)===-1&&a.indexOf("\r")===-1&&a.trim().length<=30;if(Mt(a)){e.preventDefault(),Ue(!1,a,"whole"),W("不能整块粘贴。只能把答案填进 TODO 挖空处");return}if(!N&&!qt(p.value).some(function(M){return x>=M[0]&&x<=M[1]&&D<=M[1]})){e.preventDefault(),Ue(!1,a,"outside"),W("只能在 TODO 挖空处粘贴，其它代码请保持原样");return}Ue(!0,a,N?"small":"");let S=a.replace(/\r\n?/g,`
`);if(S.indexOf(`
`)!==-1){const E=p.value.lastIndexOf(`
`,x-1)+1,M=(p.value.slice(E,x).match(/^[ \t]*/)||[""])[0];let z=S.split(`
`),Y=null;if(z.forEach(function(R){if(!R.trim())return;const J=(R.match(/^[ \t]*/)||[""])[0];(Y===null||J.length<Y.length)&&(Y=J)}),Y&&(S=z.map(function(R){return R.trim()?R.slice(Y.length):R}).join(`
`)),M){z=S.split(`
`);for(let R=1;R<z.length;R++)z[R].trim()&&(z[R]=M+z[R]);S=z.join(`
`)}}S!==a&&(e.preventDefault(),p.value=p.value.slice(0,x)+S+p.value.slice(D),p.dispatchEvent(new Event("input")),s(function(){const E=x+S.length;p.setSelectionRange(E,E),Fe(p)}))}function Ut(e){if(e.isComposing||e.keyCode===229||e.ctrlKey||e.altKey||e.metaKey)return;const n=e.target,a=n.value,p=n.selectionStart,x=n.selectionEnd,D=a.lastIndexOf(`
`,p-1)+1,T=a.slice(D,p),N=(T.match(/^[ \t]*/)||[""])[0];function S(E,G){e.preventDefault(),n.value=E,n.dispatchEvent(new Event("input")),s(function(){n.setSelectionRange(G,G),Fe(n)})}if(e.key==="Tab"){e.preventDefault();const E=D;let G=x;x>p&&a[x-1]===`
`&&(G=x-1);const M=a.indexOf(`
`,G),z=M===-1?a.length:M,Y=a.slice(E,z).split(`
`);let R=0,J=0;const le=Y.map(function(fe,Ct){if(e.shiftKey){let de=0;for(;de<ce.length&&fe[de]===" ";)de++;return de===0&&fe[0]==="	"&&(de=1),de>0&&(fe=fe.slice(de),Ct===0&&(R-=de),J-=de),fe}return fe===""?fe:(Ct===0&&(R+=ce.length),J+=ce.length,ce+fe)}),An=a.slice(0,E)+le.join(`
`)+a.slice(z);n.value=An,n.dispatchEvent(new Event("input"));const At=Math.max(E,p+R),Cn=Math.max(At,x+J);s(function(){n.setSelectionRange(At,Cn)});return}if(e.key==="Enter"){let E=N;/(?:[{(\[]|=>)\s*$/.test(T)&&(E+=ce);const G=(a.slice(x).match(/^\s*(.)/)||[])[1]||"";G&&")]}".indexOf(G)!==-1&&E.length>=ce.length&&(E=E.slice(0,E.length-ce.length)),S(a.slice(0,p)+`
`+E+a.slice(x),p+1+E.length);return}if(e.key==="}"&&p===x&&T.trim()===""&&N.length>=ce.length){const E=N.slice(0,N.length-ce.length);S(a.slice(0,D)+E+"}"+a.slice(x),D+E.length+1)}}const Wt=6;function We(){return"wb_codes_"+c+"_v"+Wt+"_"+(f.value?f.value.id:"guest")}function Rt(){try{me=JSON.parse(localStorage.getItem(We())||"{}")}catch{me={}}}function Re(e){const n=String(e||"").replace(/\s+/g,"");let a=0;for(let p=0;p<n.length;p++)a=a*31+n.charCodeAt(p)|0;return n.length+":"+a}function Ht(e,n){let a=0,p="";for(let x=n;x<e.length;x++){const D=e[x];if(p){if(D==="\\"){x++;continue}D===p&&(p="");continue}if(D==="/"&&e[x+1]==="/"){const T=e.indexOf(`
`,x);if(T===-1)return-1;x=T;continue}if(D==="/"&&e[x+1]==="*"){const T=e.indexOf("*/",x+2);if(T===-1)return-1;x=T+1;continue}if(D==='"'||D==="'"||D==="`"){p=D;continue}if(D==="(")a++;else if(D===")"&&(a--,a===0))return x}return-1}function He(e){let n="",a="";for(let p=0;p<e.length;p++){const x=e[p];if(a){if(n+=x,x==="\\"){n+=e[p+1]||"",p++;continue}x===a&&(a="");continue}if(x==='"'||x==="'"||x==="`"){a=x,n+=x;continue}if(x==="/"&&e[p+1]==="/"){const D=e.indexOf(`
`,p);if(D===-1)break;n+=`
`,p=D;continue}if(x==="/"&&e[p+1]==="*"){const D=e.indexOf("*/",p+2);if(D===-1)break;p=D+1;continue}n+=x}return n}function it(e){const n=String(e||"").match(/template:\s*'#([^']*)'/);if(!n)return"";const a=n[1].trim();return!a||a.indexOf("TODO")!==-1?"":a}function st(e,n){const a=n||"D",p=new RegExp("<!--\\s*TODO_"+a+"[^\\n]*-->([\\s\\S]*?)<!--\\s*TODO_"+a+"_END\\s*-->"),x=String(e||"").match(p);return x?x[1].trim():""}function lt(e,n){const a=n||"E",p=String(e||""),x=p.match(new RegExp("\\/\\/\\s*TODO_"+a+"[^\\n]*\\n([\\s\\S]*?)\\/\\/\\s*TODO_"+a+"_END"));if(x){const T=x[1];return He(T).trim()?T.trim():""}const D=p.split(`
`).find(function(T){return/\.component\s*\(/.test(T)&&T.trim().indexOf("//")!==0});return D?D.trim():""}function Se(e,n,a){const p=a&&a.regKey||"E",x=a&&a.tagKey||"D",D=a&&a.blockKey||"B";let T="";const N=e.match(/\/\/ TODO_A[^\n]*\n([\s\S]*?)\/\/ TODO_A_END/);if(N){const M=N[1].trim();M&&He(M).trim()&&(T=M)}const S=e.match(new RegExp("<!--\\s*TODO_"+D+"[^\\n]*-->([\\s\\S]*?)<!--\\s*TODO_"+D+"_END\\s*-->"));if(S)return{codeA:T,codeB:S[1].trim(),codeC:it(e),codeD:st(e,x),codeE:lt(e,p)};if(!T&&n){const M=He(e),z=new RegExp("(?:const|let|var)\\s+"+n+"\\s*=\\s*computed(?:\\s*<[^>]*>)?\\s*\\("),Y=M.match(z);if(Y){const R=Y.index+Y[0].length-1,J=Ht(M,R);if(J!==-1){let le=J+1;M[le]===";"&&le++,T=M.slice(Y.index,le).trim()}}}let E="";const G=/\{\{\s*TODO_B\s*\}\}/.test(e);if(G)E="";else if(n){const M=new RegExp('data-check="'+n+'"[^>]*>([^<]*?)\\{\\{([\\s\\S]*?)\\}\\}'),z=e.match(M);if(z){const Y=z[2].trim();Y&&Y.indexOf("TODO")===-1&&(E=Y)}E||new RegExp("\\{\\{\\s*"+n+"\\s*\\}\\}").test(e)&&(E=n)}if(!E&&!G){const M=[],z=/v-for\s*=\s*"\s*(\w+)\s+in\s+/g;let Y;for(;(Y=z.exec(e))!==null;)M.push(Y[1]);const R=e.match(/\{\{\s*(\w+)\s*\}\}/g)||[];for(let J=R.length-1;J>=0;J--){const le=R[J].replace(/[{}]/g,"").trim();if(le.indexOf("TODO")===-1&&/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(le)&&M.indexOf(le)===-1){E=le;break}}}return{codeA:T,codeB:E,codeC:it(e),codeD:st(e,x),codeE:lt(e,p)}}function Gt(){H.value=K.value.codeTemplate||"";const e=Se(H.value,K.value.prop,K.value);te.value=e.codeA,ne.value=e.codeB,oe.value=e.codeC,ie.value=e.codeD,se.value=e.codeE,me[I.value]={tv:Re(K.value.codeTemplate),full:H.value,a:te.value,b:ne.value,c:oe.value,d:ie.value,e:se.value},localStorage.setItem(We(),JSON.stringify(me)),ke.value=pe[I.value]||0,Z.value.forEach(function(n){n.timer&&clearInterval(n.timer)}),Z.value=[],Oe.value="",he.value=!1,xe="",Pe.value=!1,Le.value=null,Ge[I.value]=!0,ct(I.value),q("/api/train/round",{studentId:f.value?f.value.id:0,sectionId:c,moduleNo:I.value}),W("已恢复到关卡原始代码模板；看过的 2/3 级提示仍计入本关星级"),Ke()}const Z=l([]),Oe=l(""),ze=l(null),he=l(!1),Ge={};function ae(){s(function(){ze.value&&(ze.value.scrollTop=ze.value.scrollHeight)})}function Be(e,n){window.track&&window.track.dialogue("train","preset",c);const a=y({role:"coach",type:"text",full:String(e),shown:n?String(e):""});if(Z.value.push(a),n){ae();return}let p=0;a.timer=setInterval(function(){p+=1,a.shown=a.full.slice(0,p),ae(),p>=a.full.length&&clearInterval(a.timer)},22)}function Xt(e,n){Z.value.push({role:"coach",type:"card",title:e,items:n||[]}),ae()}function rt(e,n){Z.value.push({role:"coach",type:"tip",title:e,text:n}),ae()}function ct(e){const n=F[e-1],a=window.LEVEL_TALK&&window.LEVEL_TALK[c]||[];Be(a[e-1]||"第 "+e+" 关："+n.goal+"。");const p=!!m.component,x=["🎯 目标："+n.goal];x.push(p?"🛠 本关要写："+(n.holeTip||"按代码里的 TODO 注释填写"):m.propLabel+"："+(n.bAnswer||n.prop)+m.propTip),x.push(p?"写完后点「提交评价」，小智会真实运行你的代码来批改":c==="p3-3"?"模板绑定处写要显示的数据，比如 sender.name，不用写双大括号":"模板绑定处只写名字，不用写双大括号"),Xt("📋 第 "+e+" 关任务",x),c==="p3-3"&&e===2&&rt("🔥 本关难点提示：lastCount 不能省",`这一关最容易踩的坑：在 onUpdated 里直接给 updateCount 加 1，会把你自己的这次更新再次触发，形成死循环，计数器一下子跳到 100。

破解办法：在 onUpdated 外面用 let 记住「上一次的件数」lastCount。每次进来先判断件数有没有真的变化——没变就直接 return，变了才更新记事本并 +1。

一句话：lastCount 是拿来「对暗号」的记事本，删掉它就会死循环，所以不能省。`),c==="p4-4"&&e===2&&rt("🔥 本关难点提示：emit 的第二个参数",`两张卡摆在页面上，子组件如果只报「有人签收了」，父组件根本不知道改哪一张。

关键写法：子组件发事件时把运单号一起带上——context.emit("sign", props.waybill.no)；父组件的处理函数写成 onSign(no) 接住这个号，再用 for 循环一条一条比对 waybills.value[i].no === no，找到那一条才改它的状态。

判分会真的点第一张、再点第二张：只改被点的那一张、另一张不动，才算过。只改状态不计数也过不了。`)}function Ne(e,n){if(!Ce(e)){W("先通过第 "+(e-1)+" 关，这一关才会解锁");return}const a=I.value;Et(I.value),I.value=e,Le.value=null,U[e]||(U[e]=Date.now()),localStorage.setItem("wb_last_pos",JSON.stringify({section:c,module:"train",level:e})),ke.value=pe[e]||0;const p=me[e],x=(F[e-1].codeTemplate||"").trim(),D=p&&p.full&&p.full.indexOf("<!DOCTYPE")!==-1&&p.tv===Re(x);H.value=(D?p.full:x).replace(/\r\n?/g,`
`);const T=Se(H.value,F[e-1].prop,F[e-1]);te.value=T.codeA,ne.value=T.codeB,oe.value=T.codeC,ie.value=T.codeD,se.value=T.codeE,Ee.value=!1;const N=!n&&a!==e;N&&(Z.value.forEach(function(S){S.timer&&clearInterval(S.timer)}),Z.value=[],Oe.value="",he.value=!1,xe="",Pe.value=!1),n||ae(),(N||!Ge[e])&&(Ge[e]=!0,ct(e)),Ke(),s(function(){ge.value&&(ge.value.scrollTop=0,ge.value.scrollLeft=0,Fe(ge.value))})}const Pe=l(!1),Le=l(null),ke=l(0),pe={},we=l(!1);function Kt(e){we.value||(e.preventDefault(),W("小智的答案默认不可复制"))}function Zt(e){we.value||e.preventDefault()}function Xe(e){return e===1?"思路提示":e===2?"代码框架":"完整参考"}async function pt(e,n){Pe.value=!1,(await q("/api/hint",{studentId:f.value.id,sectionId:c,moduleNo:I.value,level:e,origin:n||"self"})).ok&&(pe[I.value]=Math.max(pe[I.value]||0,e),ke.value=pe[I.value]),Z.value.push({role:"coach",type:"hint",title:e+" 级提示 · "+Xe(e),text:K.value.hints[e]}),Le.value={level:e,name:Xe(e),text:K.value.hints[e]};const p=pe[I.value]||0;p>=2&&W("本轮已用最高 "+p+" 级提示，本关最高 "+(p===2?2:1)+" 星"),ae()}let xe="";async function $t(){const e=Oe.value.trim();if(!e)return;Z.value.push({role:"me",type:"text",shown:e}),Oe.value="";const n=y({role:"coach",type:"text",full:"正在思考…",shown:"正在思考…"});Z.value.push(n),ae();const a=await q("/api/chat",{studentId:f.value.id,sectionId:c,moduleNo:I.value,message:e,codeA:te.value,codeB:ne.value,lastResult:xe,hintLevel:ke.value});window.track&&window.track.dialogue("train",a.source==="llm"?"llm":"rule",c),n.full=String(a.reply||"我这边没听清，你再说一遍？"),n.shown=n.full,ae()}const je=l(null),ge=l(null);let dt=null;function Ke(){clearTimeout(dt),dt=setTimeout(ut,700)}async function ut(){if(!je.value)return;bt();const e=await window.Runner.renderInto(K.value,te.value,ne.value,oe.value,ie.value,se.value,H.value);e.ok||W("代码暂时跑不起来："+e.message)}const be=l([]),ft=l(!1);let mt=null;function gt(e){const n={},a=[];return e.forEach(function(p){const x=p.kind+"|"+p.message;n[x]||(n[x]=1,a.push(p))}),a.sort(function(p,x){return(p.line||9999)-(x.line||9999)}).slice(0,5)}function bt(){be.value=be.value.filter(function(e){return e.kind!=="runtime"})}function Jt(){const e=window.CodeDiag?window.CodeDiag.analyze(H.value||""):[],n=be.value.filter(function(a){return a.kind==="runtime"});be.value=gt(n.concat(e))}function Qt(){clearTimeout(mt),mt=setTimeout(Jt,350)}function en(e){const n=e.data;if(!n||n.__coachDiag!==1)return;const a=(H.value||"").indexOf("<html")!==-1;be.value=gt(be.value.concat([{kind:"runtime",line:a&&Number(n.line)||0,message:String(n.message||"运行出错").slice(0,120)}])),ft.value=!0}window.addEventListener("message",en);function tn(e){const n=ge.value;if(!n||!e)return;const a=(H.value||"").split(`
`);let p=0;for(let x=0;x<e-1&&x<a.length;x++)p+=a[x].length+1;n.focus(),n.setSelectionRange(p,p+(a[e-1]||"").length),n.scrollTop=Math.max(0,(e-3)*21),n.previousElementSibling&&(n.previousElementSibling.scrollTop=n.scrollTop)}const Te=l(!1),Ze=l(!0),$e=l(!1);let Ie=null;function nn(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/TODO_([A-Z])(?![A-Z0-9_])/g,'<span class="todo-mark">TODO_$1</span>')}function ht(e,n){const a=e.lastIndexOf(`
`,n-1)+1,x=e.slice(a,n).match(/^[ \t]*/);return x?x[0]:""}function an(e){const n=[];let a;const p=/\/\/\s*TODO_([A-Z])[^\n]*\n([\s\S]*?)([^\S\n]*\/\/\s*TODO_\1_END)/g;for(;(a=p.exec(e))!==null;){const T=a.index+a[0].indexOf(`
`)+1,N=a[0].lastIndexOf("//"),S=a.index+N,E=a[0].lastIndexOf(`
`)+1;n.push({key:a[1],kind:"js",start:a.index,end:a.index+a[0].length,bodyStart:T,bodyEnd:T+a[2].length,endStart:S,endIndent:a[0].slice(E,N),indent:ht(e,a.index)})}const x=/(<!--\s*TODO_([A-Z])(?:\s*_START)?[\s\S]*?-->)([\s\S]*?)([^\S\n]*<!--\s*TODO_\2_END\s*-->)/g;for(;(a=x.exec(e))!==null;){const T=a.index+a[1].length,N=a[0].lastIndexOf("<!--"),S=a.index+N,E=a[0].lastIndexOf(`
`)+1;n.push({key:a[2],kind:"html",start:a.index,end:a.index+a[0].length,bodyStart:T,bodyEnd:T+a[3].length,endStart:S,endIndent:a[0].slice(E,N),indent:ht(e,a.index)})}const D=/\{\{\s*TODO_([A-Z])\s*\}\}/g;for(;(a=D.exec(e))!==null;){const T=a.index+a[0].indexOf("TODO_"),N=T+("TODO_"+a[1]).length;n.push({key:a[1],kind:"bind",start:a.index,end:a.index+a[0].length,bodyStart:T,bodyEnd:N,endStart:N,endIndent:"",indent:""})}return n.sort(function(T,N){return T.start-N.start})}function on(e,n,a){let p=String(a??"").replace(/\r\n?/g,`
`);const x=/```[a-zA-Z0-9_-]*\s*\n([\s\S]*?)\n?```/.exec(p);if(x&&(p=x[1]),p=p.split(`
`).map(function(z){return z.replace(/\s*\/\/\s*TODO_[A-Z](?:_END)?\s*$/,"").replace(/\s*<!--\s*TODO_[A-Z](?:_END)?\s*-->\s*$/,"")}).filter(function(z){return!/^\s*(\/\/|<!--)\s*TODO_[A-Z][^\n]*$/.test(z)}).join(`
`),p=p.replace(/^\n+|\n+$/g,""),!p.trim())return e;if(n.kind==="bind"){let z=p.trim().replace(/^\{\{\s*/,"").replace(/\s*\}\}$/,"").trim();return z=z.split(`
`)[0].trim(),z=z.replace(/[^\w$.]/g,""),z?e.slice(0,n.bodyStart)+z+e.slice(n.bodyEnd):e}let D=p.split(`
`),T=null;D.forEach(function(z){if(!z.trim())return;const Y=(z.match(/^[ \t]*/)||[""])[0];(T===null||Y.length<T)&&(T=Y.length)}),T&&(D=D.map(function(z){return z.trim()?z.slice(T):""}));const N=n.indent||"",S=D.map(function(z){return z.trim()?N+z:""}).join(`
`),E=n.endStart!=null?n.endStart:n.bodyEnd,G=n.endIndent||"",M=n.kind==="js"?S+`
`+G:`
`+S+`
`+G;return e.slice(0,n.bodyStart)+M+e.slice(E)}function sn(e){const n={},a=/TODO_([A-Z])(?![A-Z_])/g;let p;for(;(p=a.exec(String(e||"")))!==null;)n[p[1]]=1;return Object.keys(n).length}function ln(){if(Te.value)return;if(!f.value||!f.value.id){W("请先登录");return}if(!Ze.value){W("老师暂时关闭了 AI 补全");return}const e=ge.value;if(!e)return;const n=H.value||"",a=an(n);if(!a.length){W("这一关没有待补的挖空");return}const p=e.selectionStart,x=a.filter(function(D){return p>=D.start&&p<=D.end})[0];if(!x){W("先把光标放进 TODO 挖空里，再点 AI 补全");return}Ie={hit:x,code:n,no:I.value,lv:K.value},$e.value=!0}async function rn(){if($e.value=!1,!Ie||Te.value)return;const e=Ie;Ie=null;const n=e.hit;Te.value=!0;try{const a=await q("/api/train/complete",{studentId:f.value.id,sectionId:c,moduleNo:e.no,holeKey:n.key,code:e.code,prop:e.lv.prop||"",hint:[e.lv.holeTip,e.lv.goal].filter(function(x){return!!x}).join("；")});if(!a||!a.ok){W(a&&a.message||"补全失败，稍后再试");return}const p=on(e.code,n,a.code);if(p===e.code){W("AI 这次没给出能用的代码，稍后再试或自己写一下");return}H.value=p,bt(),a.support?W("已补全 TODO_"+n.key+"：本关已用 AI 补全 "+a.support.aiUses+" 次（每次降 1 星），当前最高可得 "+a.support.potentialStars+" 星"):W("已补全 TODO_"+n.key+"，先看懂再改成自己的写法")}catch{W("补全失败，检查一下网络")}finally{Te.value=!1}}const Ve={},Je=l("code"),xt=l(!0),ue=l(!1);function cn(){ue.value=!ue.value,ue.value&&(Je.value="code",xt.value=!0)}function pn(e){Je.value=e,e!=="code"&&ue.value&&(ue.value=!1),e==="preview"&&(Ee.value=!1,ut())}async function dn(){if(he.value)return;window.track&&window.track.action("submit_attempt",c);const e=Se(H.value,K.value.prop,K.value);te.value=e.codeA,ne.value=e.codeB,oe.value=e.codeC,ie.value=e.codeD,se.value=e.codeE,he.value=!0,ae();const n=Date.now(),a=K.value;let p;try{p=await window.Runner.evaluate(a,te.value,ne.value,oe.value,ie.value,se.value,H.value)}catch(S){p={passed:!1,checks:[],cases:[],failReason:"评测出错："+S.message}}const x=1200-(Date.now()-n);x>0&&await g(x);const D=Math.round(Ft(a.no)),T=y({role:"coach",type:"result",title:p.passed?"📮 成绩单 · 第 "+a.no+" 关通过":"📮 成绩单 · 第 "+a.no+" 关还没过",passed:p.passed,stars:null,attemptStars:null,starDetail:"",checks:p.checks||[],cases:p.cases||[],failReason:p.failReason||"",diagnosed:!1,diagnosing:!1});Z.value.push(T),ae();let N;try{N=await Promise.race([q("/api/submit",{studentId:f.value.id,sectionId:c,moduleNo:a.no,passed:p.passed,codeA:te.value,codeB:ne.value,holeTotal:sn(a.codeTemplate),resultDetail:{checks:p.checks,cases:p.cases},failReason:p.failReason||"",dwellMs:D}),new Promise(function(S){setTimeout(function(){S({ok:!1,message:"成绩保存超时，刷新后可在成绩里查看"})},15e3)})])}catch{N={ok:!1,message:"成绩保存失败，请检查网络"}}if(St(a.no),N.ok){T.attemptStars=Number(N.stars)||0,T.starDetail=N.starDetail||"",ot(N.progress);const S=P.value.stars&&P.value.stars[a.no]!=null?Number(P.value.stars[a.no]):T.attemptStars;T.stars=Math.max(T.attemptStars,S)}else N.message&&W(N.message);if(he.value=!1,ae(),p.passed){xe="已通过",Ve[a.no]=0;const S=T.stars===0?"注意：这次是 0 星，0 星只有 50 分，建议点右上角「重新来过」重做一次，把星级刷上去。":"",E=T.attemptStars!=null&&T.stars!=null&&T.attemptStars<T.stars?"本次提交是 "+T.attemptStars+" 星，本关按历史最高 "+T.stars+" 星记录。":"";Be("漂亮！这一关过了，"+(a.no<Me.value?"第 "+(a.no+1)+' 关已经解锁，点"下一关"继续。':c==="p3-3"?"恭喜！生命周期三个钩子你都用明白了，onMounted 做事、onUpdated 记变化、onUnmounted 清尾巴！":c==="p3-2"?"全部通关，侦听器的变化追踪已经掌握了！":"全部通关！「"+m.name+"」这几关你都掌握了。")+(E?`
`+E:"")+(S?`
`+S:""))}else{xe=p.failReason||"未通过",Ve[a.no]=(Ve[a.no]||0)+1;const S=Ve[a.no];let E="";S===1?E="先别急着改代码，回到题目想一想：这一步到底要算什么？":S===2?E="你的框架部分都没问题，重点看你自己填的这两处，是不是漏了某种情况。":(E='要不点一下"提示"，我给你个思路，1 级提示不降星。',S===3&&pt(1,"auto")),Be((p.failReason||"这次还没过。")+`
`+E)}}async function un(e){if(!e||e.diagnosed||e.diagnosing)return;e.diagnosing=!0;let n;try{n=await q("/api/train/diagnose",{studentId:f.value.id,sectionId:c,moduleNo:I.value,failReason:e.failReason||xe,checks:(e.checks||[]).concat(e.cases||[]),code:{a:te.value,b:ne.value,c:oe.value,d:ie.value,e:se.value}})}catch{n={ok:!1,message:"网络不太顺，稍后再试"}}if(e.diagnosing=!1,!n||!n.ok){W(n&&n.message||"小智暂时没空，先按成绩单自己排一遍");return}e.diagnosed=!0,window.track&&window.track.action("train_diagnose",c);const a=y({role:"coach",type:"text",full:String(n.reply||"按失败项一条条对，改完再提交。"),shown:""});Z.value.push(a),a.shown=a.full,ae()}function fn(){nt.value&&Ne(I.value+1)}const mn=l(!1),vt=l(""),gn=l(!1),De=l(""),Qe=l(!1),yt=l(""),Ot=l(""),et=l("");async function kt(){const e=await V("/api/teacher/captcha");e&&e.ok&&(yt.value=e.svg||"",Ot.value=e.token||"",et.value="")}async function bn(){De.value="";const e=String(vt.value||"").trim();if(!e){De.value="请输入教师口令";return}const n={pwd:e};if(Qe.value){const p=String(et.value||"").trim();if(!p){De.value="请输入图片中的验证码";return}n.captchaToken=Ot.value,n.captchaCode=p}const a=await q("/api/teacher/login",n);if(a.ok){try{localStorage.setItem("teacherToken",a.token||""),sessionStorage.removeItem("teacherPwd"),sessionStorage.setItem("teacherToken",a.token||"")}catch{}location.href="/teacher"}else De.value=a.message||"口令不正确",a.captchaRequired&&(Qe.value=!0,await kt())}const _e=l(localStorage.getItem("wb_menu")==="1"),ve=l(localStorage.getItem("wb_chatc")==="1"),Ae=l(Number(localStorage.getItem("wb_chatw")||430));r(_e,function(e){localStorage.setItem("wb_menu",e?"1":"0")}),r(ve,function(e){localStorage.setItem("wb_chatc",e?"1":"0")}),r(Ae,function(e){localStorage.setItem("wb_chatw",String(e))});function hn(){_e.value=!_e.value}let qe=!1,wt=0,Tt=0;function xn(e){ve.value||(qe=!0,wt=e.clientX,Tt=Ae.value,document.body.style.cursor="col-resize",document.body.style.userSelect="none")}function vn(e){if(!qe)return;let n=Tt+(e.clientX-wt);n<360&&(n=360),n>560&&(n=560),Ae.value=n}function yn(){qe&&(qe=!1,document.body.style.cursor="",document.body.style.userSelect="")}function On(){Ae.value=430,ve.value=!1,W("已恢复默认宽度 430px")}document.addEventListener("mousemove",vn),document.addEventListener("mouseup",yn);const Dt=l(""),tt=l(!1);let _t=null;function W(e){Dt.value=e,tt.value=!0,clearTimeout(_t),_t=setTimeout(function(){tt.value=!1},1600)}async function kn(){if(!$.value)return;j.value=!0,A.value="";const e=await q("/api/login",{stu_no:k.value.trim(),pwd:C.value.trim()});if(j.value=!1,!e.ok){A.value=e.message||"登录失败，稍后再试";return}if(f.value=e.student,P.value=e.progress,e.student&&e.student.mustChangePwd){O.open=!0,O.studentId=e.student.id,O.oldPwd=C.value.trim(),O.newPwd="",O.confirm="",O.err="",O.saving=!1;return}localStorage.setItem("wb_student",JSON.stringify(e.student)),location.href="course.html"}async function wn(){if(O.saving)return;O.err="";const e=O.newPwd.trim(),n=L(e,f.value&&f.value.stuNo);if(n){O.err=n;return}if(e!==O.confirm.trim()){O.err="两次输入的新密码不一致";return}if(e===O.oldPwd){O.err="新密码不能与当前密码相同";return}O.saving=!0;const a=await q("/api/student/change-pwd",{studentId:O.studentId,oldPwd:O.oldPwd,newPwd:e});if(O.saving=!1,!a.ok){O.err=a.message||"修改失败，请重试";return}O.open=!1,f.value=a.student,localStorage.setItem("wb_student",JSON.stringify(a.student)),location.href="course.html"}function Tn(){O.open=!1,O.newPwd="",O.confirm="",O.err=""}async function Dn(){const e=await V("/api/progress?studentId="+f.value.id);return e.ok?(ot(e.progress),!0):e.status===401?(f.value=null,localStorage.removeItem("wb_student"),!1):!0}function _n(){localStorage.removeItem("wb_student"),f.value=null,C.value="",k.value="",X.value="",A.value="",Z.value=[]}return r(H,function(e){const n=Se(e||"",K.value.prop,K.value);te.value=n.codeA,ne.value=n.codeB,oe.value=n.codeC,ie.value=n.codeD,se.value=n.codeE,f.value&&(me[I.value]={tv:Re(K.value.codeTemplate),full:e,a:te.value,b:ne.value,c:oe.value,d:ie.value,e:se.value},localStorage.setItem(We(),JSON.stringify(me))),Ee.value=!0,Ke(),Qt()}),r(f,async function(e){if(!e){i&&(location.href="index.html");return}if(await s(),je.value&&window.Runner.bind(je.value),Rt(),!await Dn())return;await Pt(),V("/api/train/settings").then(function(D){D&&D.ok&&(we.value=!!D.answerCopy,Ze.value=D.aiComplete!==!1)}),Z.value=[];const a=P.value.passedCount;let p=P.value.unlocked;try{const D=JSON.parse(localStorage.getItem("wb_last_pos")||"null"),T=D&&D.section===c?Number(D.level):0;T&&(re.value==="free"||T<=P.value.unlocked)&&(p=T)}catch{}const x=Number(new URLSearchParams(location.search).get("level"))||0;x&&(re.value==="free"||x<=P.value.unlocked)&&(p=x),Be("欢迎回来，"+e.name+"！"+(re.value==="free"?"自由通关模式进行中，全部关卡任你挑战。":a?"你已经通关 "+a+" 关，今天从第 "+p+" 关继续。":"这是你的第一关，我们一步步来。"),!0),Ne(p,!0)},{immediate:!0}),window.innerWidth<1180&&(_e.value=!0),window.innerWidth<980&&(ve.value=!0),window.addEventListener("resize",function(){window.innerWidth<980&&(ve.value=!0)}),window.addEventListener("keydown",function(e){e.key==="Escape"&&ue.value&&(ue.value=!1)}),window.addEventListener("focus",function(){!f.value||!f.value.id||V("/api/train/settings").then(function(e){e&&e.ok&&(we.value=!!e.answerCopy,Ze.value=e.aiComplete!==!1)})}),{allLevels:F,totalLevels:Me,coachSvg:B,sectionUi:m,student:f,loginPwd:C,loginNo:k,loginClass:X,loginErr:A,logging:j,canLogin:$,doLogin:kn,switchAccount:_n,forcePwd:O,submitForcePwd:wn,cancelForcePwd:Tn,progress:P,currentNo:I,level:K,targetSrc:zt,isUnlocked:Ce,levelIcon:Bt,starText:Nt,canNext:nt,trainMode:re,setMode:jt,modeConfirmOpen:Ye,applyMode:at,codeA:te,codeB:ne,codeC:oe,codeD:ie,codeE:se,fullCode:H,previewFrame:je,codeFrame:ge,previewDot:Ee,resetCode:Gt,codeHtml:Vt,syncCodeScroll:Fe,codeKeydown:Ut,codePaste:Yt,hlTodo:nn,diagList:be,diagOpen:ft,jumpToLine:tn,aiBusy:Te,aiCompleteOne:ln,aiConfirmOpen:$e,aiConfirmGo:rn,messages:Z,question:Oe,chatBody:ze,thinking:he,ask:$t,hintOpen:Pe,takeHint:pt,hintName:Xe,maxHint:Le,answerCopyAllowed:we,hintCopyGuard:Kt,hintContext:Zt,tab:Je,submit:dn,diagnose:un,nextLevel:fn,switchTab:pn,taskCardOpen:xt,editorMax:ue,toggleEditorMax:cn,teacherOpen:mn,teacherPwd:vt,teacherPwdShow:gn,teacherErr:De,teacherLogin:bn,teacherCaptchaNeeded:Qe,teacherCaptchaSvg:yt,teacherCaptchaCode:et,loadTeacherCaptcha:kt,menuCollapsed:_e,chatCollapsed:ve,chatWidth:Ae,toggleMenu:hn,startDrag:xn,resetChatWidth:On,toastText:Dt,toastShow:tt,hl:v,openLevel:Ne}}}).mount("#app")})();
