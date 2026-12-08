const jt=[{no:1,title:"查出选中的快递类型",prop:"typeLabel",file:"level1.html",targetSrc:"/previews/module1.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：typeLabel`},bAnswer:"typeLabel",react:function(t){t.expressType.value="urgent"},cases:[{name:"选标准快递",set:function(t){t.expressType.value="standard"},expect:"标准快递"},{name:"选加急快递",set:function(t){t.expressType.value="urgent"},expect:"加急快递"},{name:"选次日达",set:function(t){t.expressType.value="nextday"},expect:"次日达"},{name:"代号不存在时为空",set:function(t){t.expressType.value="unknown"},expect:""}]},{no:2,title:"拼接目的地地址",prop:"destAddress",file:"level2.html",targetSrc:"/previews/module2.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：destAddress`},bAnswer:"destAddress",react:function(t){t.address.value="测试路 1 号"},cases:[{name:"省份 + 地址",set:function(t){t.province.value="广东省",t.address.value="天河路1号"},expect:"广东省 天河路1号"},{name:"省份为空，只填地址",set:function(t){t.province.value="",t.address.value="天河路1号"},expect:"天河路1号"},{name:"地址为空，只选省份",set:function(t){t.province.value="浙江省",t.address.value=""},expect:"浙江省"},{name:"都为空",set:function(t){t.province.value="",t.address.value=""},expect:"未填写"}]},{no:3,title:"计算运费",prop:"postage",file:"level3.html",targetSrc:"/previews/module3.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：postage`},bAnswer:"postage",react:function(t){t.weight.value=5},cases:[{name:"重量 0",set:function(t){t.expressType.value="standard",t.weight.value=0},expect:"0"},{name:"重量 0.8（只收首重）",set:function(t){t.expressType.value="standard",t.weight.value=.8},expect:"8"},{name:"重量刚好 1kg",set:function(t){t.expressType.value="standard",t.weight.value=1},expect:"8"},{name:"标快 3.5kg = 8 + 3×2",set:function(t){t.expressType.value="standard",t.weight.value=3.5},expect:"14"},{name:"加急 3.5kg = 12 + 3×4",set:function(t){t.expressType.value="urgent",t.weight.value=3.5},expect:"24"}]},{no:4,title:"生成计费说明",prop:"postageDetail",file:"level4.html",targetSrc:"/previews/module4.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：postageDetail`},bAnswer:"postageDetail",react:function(t){t.weight.value=4},cases:[{name:"重量 0 的说明",set:function(t){t.expressType.value="standard",t.weight.value=0},expect:"重量未填写，运费暂按 0 元估算",numbers:[0],words:["重量","运费"]},{name:"标快 0.8kg 的说明",set:function(t){t.expressType.value="standard",t.weight.value=.8},expect:"标准快递：首重 8 元（0.8 kg 未超 1 kg）",numbers:[8,.8,1],words:["标准快递","首重"]},{name:"标快 3.5kg 的说明",set:function(t){t.expressType.value="standard",t.weight.value=3.5},expect:"标准快递：首重 8 元 + 续重 2 元/kg × 3 kg",numbers:[8,2,3],words:["标准快递","首重","续重"]},{name:"加急 2kg 的说明",set:function(t){t.expressType.value="urgent",t.weight.value=2},expect:"加急快递：首重 12 元 + 续重 4 元/kg × 1 kg",numbers:[12,4,1],words:["加急快递","首重","续重"]}]},{no:5,title:"累加增值服务费",prop:"serviceFee",file:"level5.html",targetSrc:"/previews/module5.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：serviceFee`},bAnswer:"serviceFee",react:function(t){t.extraServices.value=["包装服务"]},cases:[{name:"一个都不勾",set:function(t){t.extraServices.value=[]},expect:"0"},{name:"只勾签收回执",set:function(t){t.extraServices.value=["签收回执"]},expect:"3"},{name:"勾签收回执 + 代收货款",set:function(t){t.extraServices.value=["签收回执","代收货款"]},expect:"11"},{name:"全部勾选",set:function(t){t.extraServices.value=["签收回执","包装服务","代收货款","定时配送"]},expect:"20"}]},{no:6,title:"总费用链式派生",prop:"totalFee",file:"level6.html",targetSrc:"/previews/module6.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：totalFee`},bAnswer:"totalFee",react:function(t){t.expressType.value="nextday"},cases:[{name:"标准快递，不要服务",set:function(t){t.expressType.value="standard",t.extraServices.value=[]},expect:"8"},{name:"标准快递 + 签收回执",set:function(t){t.expressType.value="standard",t.extraServices.value=["签收回执"]},expect:"11"},{name:"加急 + 签收回执 + 代收货款",set:function(t){t.expressType.value="urgent",t.extraServices.value=["签收回执","代收货款"]},expect:"23"},{name:"次日达 + 包装服务 + 定时配送",set:function(t){t.expressType.value="nextday",t.extraServices.value=["包装服务","定时配送"]},expect:"24"}]}],It=[{no:1,title:"挂载时自动带出上次寄件人",prop:"senderName",file:"level3-1.html",targetSrc:"/previews/p3-3-module1.html",codeTemplate:`<!DOCTYPE html>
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

模板里：{{ sender.name }}`},bAnswer:"sender.name",react:function(t){t.sender.value.name="李四"},cases:[{name:"挂载后自动带出收件人信息",set:function(t){},expect:"李四 · 138 0013 8000"}],checkMounted:!0,waitAfterReact:30},{no:2,title:"数据改了就记一次重绘",prop:"updateCount",file:"level3-2.html",targetSrc:"/previews/p3-3-module2.html",codeTemplate:`<!DOCTYPE html>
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
});`},bAnswer:"updateCount",react:function(t){t.packageCount.value=3},cases:[{name:"改件数后计数器加 1",set:function(t){},expect:"1"}],checkUpdated:!0,waitAfterReact:30},{no:3,title:"挂载时启动时钟 + 写清理钩子",prop:"clockTick",file:"level3-3.html",targetSrc:"/previews/p3-3-module3.html",codeTemplate:`<!DOCTYPE html>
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
});`},bAnswer:"clockTick",react:function(t){t.clockTick.value=0},cases:[{name:"时钟在走（至少跳 1 次）",set:function(t){},expect:"至少 1",min:1}],checkMounted:!0,checkUnmounted:!0,waitAfterReact:1600}],Rt=[{no:1,title:"定义运单卡组件",kind:"component",file:"p4-1-1.html",targetSrc:"/previews/p4-1-module1.html",prop:"waybillCard",holeTip:"setup 里的状态数据（TODO_A）、组件对象里的模板引用 id（TODO_C）、模板里的数据渲染（TODO_B）、把组件全局注册成标签（TODO_E）、根模板里的组件标签（TODO_D）",needC:!0,needD:!0,needE:!0,codeTemplate:`<!DOCTYPE html>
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

根模板：<waybill-card></waybill-card>`},check:async function(t,f,W){const v=[],x=function(){return f.querySelectorAll(".waybill-card")},b=function(R){if(!R)return"";const pe=R.querySelector(".status"),xe=pe?pe.textContent:R.textContent;return xe.indexOf("已签收")!==-1?"已签收":xe.indexOf("待揽收")!==-1?"待揽收":""},B=x().length;v.push({name:"渲染出 1 张运单卡",ok:B===1,detail:B===1?"卡片已出现":B===0?"一张卡都没有：先检查 TODO_E 的注册语句写没写，再看标签写没写":"现在有 "+B+" 张，卡片最外层 class 要用 waybill-card"});const h=b(x()[0]);v.push({name:"状态初始是「待揽收」",ok:h==="待揽收",detail:h?"读到「"+h+"」":"没读到状态文字，检查 .status 那一行"});const j=x()[0],y=j?j.querySelector(".sign-btn")||j.querySelector("button"):null;y&&y.click(),await W();const S=b(x()[0]);let z;S?z="点完读到「"+S+"」":y?z="点完没读到状态文字":z="卡片里没有按钮：按钮上的 v-if 依赖 status，先把模板里的数据名和 setup 补好",v.push({name:"点「确认签收」后变成「已签收」",ok:S==="已签收",detail:z});const M=!!(x()[0]&&x()[0].querySelector(".sign-btn"));return v.push({name:"签收后按钮消失",ok:!M,detail:M?"状态变了但按钮还在，检查模板里按钮那行的 v-if":"按钮已隐藏，签收只能做一次"}),{checks:v}}},{no:2,title:"运单卡组件复用",kind:"component",file:"p4-1-2.html",targetSrc:"/previews/p4-1-module2.html",prop:"waybillCard",holeTip:"根模板里的三个组件标签（TODO_A）",needB:!0,blockKey:"A",codeTemplate:`<!DOCTYPE html>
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

注意：注册语句 app.component('waybill-card', WaybillCard) 已经写好了，不用再写一遍。`},check:async function(t,f,W){const v=[],x=function(){return f.querySelectorAll(".waybill-card")},b=function(M){if(!M)return"";const R=M.querySelector(".status"),pe=R?R.textContent:M.textContent;return pe.indexOf("已签收")!==-1?"已签收":pe.indexOf("待揽收")!==-1?"待揽收":""},B=x().length;v.push({name:"渲染出 3 张运单卡",ok:B===3,detail:B===3?"三张卡都出现了":"现在有 "+B+" 张，检查 .cards 里的标签写了几行"});const h=[0,1,2].map(function(M){return b(x()[M])});v.push({name:"三张卡初始都是「待揽收」",ok:h.length===3&&h[0]==="待揽收"&&h[1]==="待揽收"&&h[2]==="待揽收",detail:h.join("、")||"没读到状态"});const j=x()[0],y=j?j.querySelector(".sign-btn")||j.querySelector("button"):null;y&&y.click(),await W();const S=[0,1,2].map(function(M){return b(x()[M])});v.push({name:"点第 1 张，只有它变成「已签收」",ok:S[0]==="已签收"&&S[1]==="待揽收"&&S[2]==="待揽收",detail:S.join("、")||"没读到状态"});const z=[0,1,2].map(function(M){const R=x()[M];return!!(R&&R.querySelector(".sign-btn"))});return v.push({name:"只有第 1 张的签收按钮消失",ok:z[0]===!1&&z[1]===!0&&z[2]===!0,detail:z[0]===!1&&z[1]===!0&&z[2]===!0?"第 1 张按钮没了，另两张还在":"三张按钮状态是 "+z.map(function(M){return M?"在":"没了"}).join("、")+"，检查模板里按钮那行的 v-if"}),{checks:v}}},{no:3,title:"组件的注册范围",kind:"component",file:"p4-1-3.html",targetSrc:"/previews/p4-1-module3.html",prop:"waybillList",holeTip:"列表组件的局部注册与模板（TODO_A）、把列表组件注册成标签（TODO_B）、根模板里使用列表标签（TODO_C）",needE:!0,needD:!0,regKey:"B",tagKey:"C",regTip:"在 TODO_B 处把列表组件注册成 waybill-list 标签：app.component('waybill-list', WaybillList);",tagTip:"在根模板「运单列表」下面写一行 <waybill-list></waybill-list>，把列表组件摆到页面上",codeTemplate:`<!DOCTYPE html>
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
<waybill-list></waybill-list>`},check:async function(t,f,W){const v=[],x=f.querySelectorAll(".waybill-list .waybill-card").length;v.push({name:"列表里渲染出 2 张运单卡",ok:x===2,detail:x===2?"两张卡都在列表里":"现在有 "+x+" 张，先看列表组件有没有注册成 waybill-list，再检查局部注册和两个标签"});const b=f.querySelectorAll(".stray .waybill-card").length;return v.push({name:"根组件里那一行标签没有渲染出卡片",ok:b===0,detail:b?"渲染出了 "+b+" 张——说明你把 waybill-card 登记给了整个应用，这一关要的是只登记给列表组件":"没有渲染，符合预期：范围之外用不了"}),{checks:v}}}],Ut=[{no:1,title:"重量超限就提醒",prop:"overTip",file:"p3-2-1.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：overTip`},bAnswer:"overTip",skipReact:!0,react:function(t){t.weight.value=12},cases:[{name:"重量 0",set:function(t){t.weight.value=0},expect:""},{name:"重量 8（正常范围内）",set:function(t){t.weight.value=8},expect:""},{name:"重量正好 10（还没超）",set:function(t){t.weight.value=10},expect:""},{name:"重量 10.5（刚超一点）",set:function(t){t.weight.value=10.5},expect:"超重，需拆分包裹"},{name:"重量 12",set:function(t){t.weight.value=12},expect:"超重，需拆分包裹"},{name:"改回 6（提示要清空）",set:function(t){t.weight.value=6},expect:""}]},{no:2,title:"重量没变就不重复提交",prop:"submitCount",file:"p3-2-2.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：submitCount`},bAnswer:"submitCount",skipReact:!0,checkFirstPaint:{name:"页面打开时还没提交过（初始值不算一次）",expect:"0"},react:function(t){t.weight.value=8},cases:[{name:"改成 8（提交一次）",set:function(t){t.weight.value=8},expect:"1"},{name:"又填 8（值没变，不重复提交）",set:function(t){t.weight.value=8},expect:"1"},{name:"改成 15（再提交一次）",set:function(t){t.weight.value=15},expect:"2"},{name:"又填 15（值没变，还是不提交）",set:function(t){t.weight.value=15},expect:"2"}]},{no:3,title:"表单里改了某一项也要响应",prop:"completeTip",file:"p3-2-3.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：completeTip`},bAnswer:"completeTip",skipReact:!0,react:function(t){t.sender.value.phone="13800138000"},cases:[{name:"只填姓名（还不完整）",set:function(t){t.sender.value.name="张三"},expect:""},{name:"再填电话（完整了）",set:function(t){t.sender.value.phone="13800138000"},expect:"寄件人信息已完整"},{name:"把电话清空（又不完整）",set:function(t){t.sender.value.phone=""},expect:""},{name:"整体换成一个完整的对象",set:function(t){t.sender.value={name:"李四",phone:"13900139000"}},expect:"寄件人信息已完整"}]},{no:4,title:"页面一打开就校验一次",prop:"overTip",file:"p3-2-4.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：overTip`},bAnswer:"overTip",skipReact:!0,checkFirstPaint:{name:"页面一打开就提示超重（客户没改过）",expect:"超重，需拆分包裹"},react:function(t){t.weight.value=6},cases:[{name:"改成 6（不超重了）",set:function(t){t.weight.value=6},expect:""},{name:"改成 12（又超重）",set:function(t){t.weight.value=12},expect:"超重，需拆分包裹"}]},{no:5,title:"记下每一次重量调整",prop:"lastChange",file:"p3-2-5.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：lastChange`},bAnswer:"lastChange",skipReact:!0,react:function(t){t.weight.value=5},cases:[{name:"12 改成 8",set:function(t){t.weight.value=8},expect:"12kg → 8kg"},{name:"8 改成 5",set:function(t){t.weight.value=5},expect:"8kg → 5kg"},{name:"5 改成 15",set:function(t){t.weight.value=15},expect:"5kg → 15kg"}]}],Vt=[{no:1,title:"加一个「费用明细」选项卡",kind:"component",file:"p4-2-1.html",targetSrc:"/previews/p4-2-module1.html",prop:"currentComp",holeTip:"切换变量 current、组件名换算 currentComp、把「费用明细」加进 tabs（TODO_A）；切换占位（TODO_B）；注册费用明细组件（TODO_E）",needE:!0,regTip:"在 TODO_E 处写 app.component('fee-detail', FeeDetail);",codeTemplate:`<!DOCTYPE html>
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
app.component('fee-detail', FeeDetail);`},check:async function(t,f,W){const v=[],x=f.querySelectorAll(".tabs button"),b=function(S){return!!f.querySelector(".panel ."+S)},B=function(){return["info","track","fee"].filter(b).length},h=function(S){for(let z=0;z<x.length;z++)if((x[z].textContent||"").indexOf(S)!==-1)return x[z];return null};v.push({name:"标签栏渲染出 3 个按钮",ok:x.length===3,detail:x.length===3?"三个标签都在":"现在有 "+x.length+" 个按钮：检查 tabs 里有没有加费用明细"}),v.push({name:"初始只显示「基本信息」",ok:b("info")&&!b("track")&&!b("fee"),detail:b("info")?"初始面板正确":"初始没有显示基本信息：检查 current 初值是不是 info，以及面板里有没有写 <component :is>"});const j=h("费用明细");j&&j.click(),await W(),v.push({name:"点「费用明细」能切到费用面板",ok:!b("info")&&b("fee"),detail:b("fee")?"已切到费用明细":"点了没切过去：检查 currentComp 是否找到 fee-detail，以及 fee-detail 有没有注册"});const y=h("物流轨迹");return y&&y.click(),await W(),v.push({name:"点「物流轨迹」能切回轨迹",ok:!b("fee")&&b("track"),detail:b("track")?"已切回物流轨迹":"点了没切回：检查 current 是否跟着按钮改变"}),v.push({name:"同一时间只显示一块面板",ok:B()===1,detail:B()===1?"面板互斥正常":"现在同时显示了 "+B()+" 块：切换应该用 <component :is>，不要用 v-if 把多块都放进去"}),{checks:v}}},{no:2,title:"再加一个「电子回单」选项卡",kind:"component",file:"p4-2-2.html",targetSrc:"/previews/p4-2-module2.html",prop:"currentComp",holeTip:"往 tabs 里加「电子回单」（TODO_A）；注册电子回单组件（TODO_E）",needE:!0,regTip:"在 TODO_E 处写 app.component('e-receipt', EReceipt);",codeTemplate:`<!DOCTYPE html>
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

app.component('e-receipt', EReceipt);`},check:async function(t,f,W){const v=[],x=f.querySelectorAll(".tabs button"),b=function(z){return!!f.querySelector(".panel ."+z)},B=function(){return["info","track","fee","receipt"].filter(b).length},h=function(z){for(let M=0;M<x.length;M++)if((x[M].textContent||"").indexOf(z)!==-1)return x[M];return null};v.push({name:"标签栏渲染出 4 个按钮",ok:x.length===4,detail:x.length===4?"四个标签都在":"现在有 "+x.length+" 个按钮：检查 tabs 里有没有加电子回单"}),v.push({name:"初始只显示「基本信息」",ok:b("info")&&B()===1,detail:b("info")?"初始面板正确":"初始没有显示基本信息"});const j=h("电子回单");j&&j.click(),await W(),v.push({name:"点「电子回单」能切到回单面板",ok:!b("info")&&b("receipt"),detail:b("receipt")?"已切到电子回单":"点了没切过去：检查 tabs 里 receipt 的 comp 是不是 e-receipt，以及有没有注册"});const y=h("费用明细");y&&y.click(),await W(),v.push({name:"点「费用明细」能切回去",ok:!b("receipt")&&b("fee"),detail:b("fee")?"已切到费用明细":"点了没切过去：检查原有标签是否被破坏"});const S=h("物流轨迹");return S&&S.click(),await W(),v.push({name:"原来的「物流轨迹」仍然正常",ok:!b("fee")&&b("track"),detail:b("track")?"原有标签正常":"原有标签被破坏了：检查有没有改动切换逻辑"}),v.push({name:"同一时间只显示一块面板",ok:B()===1,detail:B()===1?"面板互斥正常":"同时显示了 "+B()+" 块"}),{checks:v}}},{no:3,title:"切走再切回，备注还在",kind:"component",file:"p4-2-3.html",targetSrc:"/previews/p4-2-module3.html",prop:"remark",holeTip:"remark 状态（TODO_A）、备注输入框（TODO_B）、keep-alive 包住切换占位（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
<keep-alive><component :is="currentComp"></component></keep-alive>`},check:async function(t,f,W){const v=[],x=f.querySelectorAll(".tabs button"),b=function(y){return!!f.querySelector(".panel ."+y)},B=function(){return["info","track","fee","receipt"].filter(b).length},h=f.querySelector(".panel .remark"),j=function(y){for(let S=0;S<x.length;S++)if((x[S].textContent||"").indexOf(y)!==-1)return x[S];return null};if(v.push({name:"基本信息里有备注输入框",ok:!!h,detail:h?"找到 .remark 输入框":'没找到 .remark：检查 TODO_B 的 input 有没有写 class="remark"'}),v.push({name:"四个标签都还在",ok:x.length===4,detail:x.length===4?"标签完整":"标签数量变少了，检查有没有改动 tabs"}),h){h.value="测试备注",h.dispatchEvent(new Event("input",{bubbles:!0})),await W();const y=j("费用明细");y&&y.click(),await W();const S=j("基本信息");S&&S.click(),await W();const z=f.querySelector(".panel .remark");v.push({name:"切走再切回，备注还在",ok:!!z&&z.value==="测试备注",detail:z&&z.value==="测试备注"?"备注被保留：keep-alive 生效":"备注丢了：面板里是不是没有用 <keep-alive> 包住 <component>"})}return v.push({name:"同一时间只显示一块面板",ok:B()===1,detail:B()===1?"面板互斥正常":"同时显示了 "+B()+" 块"}),{checks:v}}}];window.LEVELS_BY_SECTION={"p3-1":jt,"p3-2":Ut,"p3-3":It,"p4-1":Rt,"p4-2":Vt};window.LEVELS=window.LEVELS_BY_SECTION["p3-1"];window.LEVEL_TALK={"p3-1":["第 1 关来了！这关要解决一个很常见的问题：单选框拿到的是代号，面单上却要显示中文。",'第 2 关：把省份和详细地址拼成面单上的目的地。省份没选时，面单上也要显示详细地址；省份和地址都没填，才显示"未填写"。',"第 3 关：算运费。首重 + 续重，重量超一点点也要多算一公斤的钱。","第 4 关：把刚才的运费算账过程，写成一句人能看懂的话。","第 5 关：勾了哪些增值服务，就把它们的价格加在一起。","最后一关：把运费和服务费加起来得到总费用。这一关要用到前面两个计算属性。"],"p3-2":["第 1 关：客户改重量，面单上要跟着出现超重提醒。用 watch 盯住 weight，回调里改 overTip。这里有个最常见的坑：第一个参数写 weight，不是 weight.value——写了 .value 就悄悄失效，页面一动不动。","第 2 关：重量每改一次就要提交一次，但重复填同一个值不该重复提交。Vue 的 watch 自己就会跳过同一个值，所以这关不用写判断，别画蛇添足。","第 3 关：寄件人是一个对象，客户改的是对象里面的属性。默认的 watch 只盯对象本身换没换，看不到里面动了，得加 { deep: true } 才看得进去。",'第 4 关：这一单是从后台带进来的，一打开就是 12kg，客户没动过输入框。可 watch 默认只在"变了"的时候才触发，首屏根本不会跑。加 { immediate: true } 让它建立的那一刻先执行一次。','最后一关：要记下"改之前 → 改之后"。回调的两个参数是新值和旧值，顺序是 (n, o)，写反了记录就变成倒着的——这是这一节最高频的 bug。'],"p3-3":['第 1 关：onMounted 是"页面渲染完成后自动执行"的钩子。你要在里面把"上次寄件人"的信息重新带出来，让用户不用每次重填。','第 2 关：数据一变，页面重新渲染完成，onUpdated 就会触发一次。这关用计数器记录"件数改动了几次"，顺便看清一个坑：计数器自己也是响应式数据，直接在里面 ++ 会无限触发，得先判断件数有没有变。','第 3 关：onMounted 里启动一个 setInterval 让时钟每秒跳一次。注意：组件被卸载时（比如点"离开寄件页"）必须用 clearInterval 清掉，否则即使组件没了定时器还在后台跑，这叫"内存泄漏"。'],"p4-1":["第 1 关：先把「一张运单卡」写成一个组件对象——setup 造一份「待揽收」的状态，template 指向写好的模板，再把它注册成 waybill-card 标签，页面上写一次标签就能看到这张卡。","第 2 关：注册上一关已经练过了，这一关只做一件事——组件登记了一次，标签写几个就复用它几次，三张卡各管各的状态。","第 3 关：这是难点。先把列表组件注册成 waybill-list 标签，让它出现在页面上；再让它把运单卡只登记给自己——列表里两张卡正常，根组件里那一行同样的标签没登记，就显示不出来。谁登记，谁才能用。"],"p4-2":["第 1 关：运单详情页已经有两个标签了。这一关要加第三个「费用明细」，同时把切换逻辑补全：一个变量记住当前选谁，一个占位标签按变量放组件。","第 2 关：这一关不写切换逻辑，只做两件事——往 tabs 里加「电子回单」、注册对应组件。做完你会发现，加一个标签真的只加一项。","第 3 关：给基本信息加一个备注框，再用 keep-alive 包住切换占位。切到别的标签再切回来，备注要还在——这就是缓存组件状态。"]};window.Runner=function(){let t=null,f=null;function W(i){t=i}function v(i){return fetch("/levels/"+i,{cache:"no-store"}).then(function(d){if(!d.ok)throw new Error("关卡文件读取失败");return d.text()})}function x(){return f||(f=fetch("/vue.global.js").then(function(i){return i.text()})),f}function b(i,d,k,s,w,o){return i.split("/*__BLANK_A__*/").join(d||"").split("__BLANK_B__").join(k||"").split("__BLANK_C__").join(s||"").split("__BLANK_D__").join(w||"").split("__BLANK_E__").join(o||"")}function B(i){let d=String(i||"");return d=d.replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*vue\.global\.js[^"']*["'][^>]*>\s*<\/script>/gi,""),d=d.replace(/<script(?![^>]*\bsrc\s*=)(?![^>]*\btype\s*=)[^>]*>/gi,'<script type="text/plain" id="boot">'),d}function h(i,d,k,s,w,o,F){return F&&String(F).indexOf("<html")!==-1?Promise.resolve(B(F)):v(i.file).then(function(l){return b(l,d,k,s,w,o)})}function j(i,d,k,s,w,o,F){return Promise.all([h(i,d,k,s,w,o,F),x()]).then(function(l){const _=l[0],J=l[1];return new Promise(function(p){let C=!1;const O=setTimeout(function(){C||(C=!0,p({ok:!1,message:"页面加载超时，检查一下代码有没有死循环"}))},5e3);t.onload=function(){setTimeout(function(){if(!C){C=!0,clearTimeout(O);try{const A=t.contentWindow;if(A.eval(J),A.Vue&&typeof A.Vue.createApp=="function"){const T=A.Vue.createApp;A.Vue.createApp=function(Q){if(Q&&typeof Q.setup=="function"){const re=Q.setup;Q.setup=function(){const G=re.apply(this,arguments);if(G&&typeof G=="object"){const ne={};Object.keys(G).forEach(function(E){ne[E]=G[E]}),A.__test__=ne}return G}}return T.apply(this,arguments)}}const K=t.contentDocument.getElementById("boot");if(!K)throw new Error("页面里没有找到启动脚本");A.eval(K.textContent),p({ok:!0})}catch(A){p({ok:!1,message:A&&A.message?A.message:String(A)})}}},20)},t.removeAttribute("srcdoc"),t.srcdoc=_})})}function y(i){return String(i??"").replace(/¥/g,"").replace(/\u3000/g," ").replace(/\s+/g," ").trim()}function S(i){return y(i).replace(/（/g,"(").replace(/）/g,")").replace(/：/g,":").replace(/，/g,",").replace(/、/g,",").replace(/[×✕✖＊*]/g,"x").replace(/／/g,"/").replace(/＋/g,"+").replace(/\s+/g,"").replace(/[，,、：:；;（）()「」“”‘’？！?!]/g,"")}function z(i,d){const k=y(i),s=y(d);if(k===s||k!==""&&S(k)===S(s))return!0;const w=Number(k),o=Number(s);return k!==""&&s!==""&&isFinite(w)&&isFinite(o)?Math.abs(w-o)<1e-6:!1}function M(i){const d=y(i).match(/[0-9]+(?:\.[0-9]+)?/g);return d?d.map(Number):[]}function R(i,d){if(z(d,i.expect))return{ok:!0,why:""};if(typeof i.min=="number"){const o=M(d);return o.length?o[0]<i.min?{ok:!1,why:"时钟还没走起来（读到 "+o[0]+"，至少要 "+i.min+"）"}:{ok:!0,why:""}:{ok:!1,why:"没读到数字，时钟还没开始走"}}if(!i.numbers||!i.numbers.length)return{ok:!1,why:"说法和期望不一致"};const k=M(d);if(k.length!==i.numbers.length)return{ok:!1,why:"数字个数对不上（你写了 "+k.length+" 个，应为 "+i.numbers.length+" 个）"};for(let o=0;o<k.length;o++)if(Math.abs(k[o]-i.numbers[o])>1e-6)return{ok:!1,why:"第 "+(o+1)+" 个数字应为 "+i.numbers[o]+"，你写的是 "+k[o]};const s=S(d),w=(i.words||[]).filter(function(o){return s.indexOf(S(o))===-1});return w.length?{ok:!1,why:"缺了这些信息："+w.join("、")}:{ok:!0,why:""}}function pe(i,d,k,s,w,o,F){return j(i,d,k,s,w,o,F)}async function xe(i,d,k,s,w,o,F){const l=[],_=[],J=!!(F&&i.codeTemplate&&String(F).replace(/\s+/g,"")!==String(i.codeTemplate).replace(/\s+/g,"")),p=i.regKey||"E",C=i.tagKey||"D",O=i.blockKey||"B",A={A:d,B:k,C:s,D:w,E:o},K=function(c){const q=new RegExp("(?:<!--|//)\\s*TODO_"+c+"\\s*([^\\n]*?)\\s*(?:-->)?\\s*\\n").exec(String(F||""));if(!q||!q[1])return"";const ae=String(q[1]).replace(/-->$/,"").replace(/[：:]\s*$/,"").trim();return ae.length>=4?ae.slice(0,60):""},T={};if(O!=="A"){const c=y(d)!=="",q=K("A");T.A={ok:c,skip:!c&&J,name:"TODO_A 的核心代码还没写",done:"TODO_A 的核心代码已填写",detail:q||"先写这一关最前面的状态 / 切换逻辑，后面的模板和注册都要引用它"}}if(i.needC){const c=y(s)!=="";T.C={ok:c,name:"模板引用 id 还没填（TODO_C）",done:"模板引用 id 已填写",detail:c?"已引用：# "+y(s):"组件对象里的 template 还写着 '#TODO_C'，换成上面 <template> 标签的 id"}}if(i.needB){const c=y(k)!=="";T[O]={ok:c,name:"页面里的组件内容还没写（TODO_"+O+"）",done:"页面里的组件内容已填写",detail:c?"已写："+y(k):"按代码注释把这一块补上"}}if(i.needE){const c=/\.component\s*\(/.test(o||"");T[p]={ok:c,name:"组件还没注册（TODO_"+p+"）",done:"组件已注册",detail:c?"已注册："+y(o):i.regTip||"写一行 app.component(...) 把组件登记成标签"}}if(i.needD){const c=y(w)!=="";T[C]={ok:c,name:"页面里还没写组件标签（TODO_"+C+"）",done:"页面里已写组件标签",detail:c?"已写："+y(w):i.tagTip||"在根模板里写一行组件标签"}}const Q={},re=/TODO_([A-Z])(?![A-Z0-9_])/g;let G;for(;(G=re.exec(String(F||"")))!==null;)Q[G[1]]=1;const ne=function(c){const q=y(A[c])!=="",ae=K(c);return{ok:q,name:"TODO_"+c+" 还没写",done:"TODO_"+c+" 已填写",detail:q?"已填写":ae?"这一处要做的："+ae:"按代码里 TODO_"+c+" 的注释把这一处补上"}},E=[];T.A&&E.push(T.A),i.needC&&T.C&&E.push(T.C),i.needB&&T[O]&&E.push(T[O]),["B","D","C","A","E"].forEach(function(c){Q[c]&&!T[c]&&E.push(ne(c))}),i.needE&&T[p]&&E.push(T[p]),i.needD&&T[C]&&E.push(T[C]);const le=E.filter(function(c){return!c.skip}),ge=le.filter(function(c){return!c.ok})[0],we=le.some(function(c){return c.ok});if(!J&&(le.forEach(function(c){l.push({name:c.ok?c.done:c.name,ok:!!c.ok,detail:c.detail})}),!we))return{passed:!1,checks:l,cases:_,failReason:ge?"本关共 "+le.length+" 处要写，第一步是「"+ge.name+"」："+ge.detail:"代码区还是空的，先把这一关要写的代码补上"};const me=await j(i,d,k,s,w,o,F);if(!me.ok)return l.push({name:"代码能正常运行",ok:!1,detail:me.message}),{passed:!1,checks:l,cases:_,failReason:"代码没能运行起来："+me.message};l.push({name:"代码能正常运行",ok:!0,detail:"页面已成功挂载"});const ue=t.contentWindow,ve=t.contentDocument,be=function(){return new Promise(function(c){setTimeout(c,40)})};let U={checks:[],cases:[]};try{typeof i.check=="function"&&(U=await i.check(ue,ve,be))}catch(c){l.push({name:"检查过程出错",ok:!1,detail:String(c&&c.message?c.message:c)})}(U.checks||[]).forEach(function(c){l.push(c)}),(U.cases||[]).forEach(function(c){_.push(c)});const m=l.filter(function(c){return!c.ok})[0],D=_.filter(function(c){return!c.ok})[0],L=!m&&!D;let V="";return L||(m?V=m.name+(m.detail?"："+m.detail:""):D&&(V="「"+D.name+"」："+(D.detail||""))),{passed:L,checks:l,cases:_,failReason:V}}async function Oe(i,d,k,s,w,o,F){if(i.kind==="component")return xe(i,d,k,s,w,o,F);const l=[],_=[];if(!!!(F&&i.codeTemplate&&String(F).replace(/\s+/g,"")!==String(i.codeTemplate).replace(/\s+/g,""))){const m=y(d)!=="",D=y(k)!=="";if(l.push({name:m?"TODO_A 的核心代码已填写":"TODO_A 的核心代码还没写",ok:m,detail:m?"已填写":"先写这一关的计算属性 / 侦听器 / 生命周期钩子，模板要显示的结果靠它算出来"}),l.push({name:D?"模板绑定处已填写":"模板绑定处还没填（TODO_B）",ok:D,detail:D?"已填写："+y(k):"那里只需要写属性名，比如 "+i.prop}),!m)return{passed:!1,checks:l,cases:_,failReason:"本关共 "+(D?1:2)+" 处要写，第一步是「TODO_A 的核心代码还没写」：先写这一关的核心代码，模板显示什么由它决定"};if(!D)return{passed:!1,checks:l,cases:_,failReason:"模板绑定处（TODO_B）还没填，只需要写属性名，比如 "+i.prop}}const p=await j(i,d,k,s,w,o,F);if(!p.ok)return l.push({name:"代码能正常运行",ok:!1,detail:p.message}),{passed:!1,checks:l,cases:_,failReason:"代码没能运行起来："+p.message};const C=t.contentWindow,O=t.contentDocument,A=C.__test__;if(!A)return l.push({name:"代码能正常运行",ok:!1,detail:"__test__ 未挂载"}),{passed:!1,checks:l,cases:_,failReason:"页面没有正常启动，可能有语法错误，先看控制台第一条红字"};l.push({name:"代码能正常运行",ok:!0,detail:"页面已成功挂载"});const K=!!(i.checkMounted||i.checkUpdated||i.checkUnmounted),T=i.kind==="watch",Q=K||T?"变量":"计算属性";if(A.missing)return l.push({name:"找到名为 "+i.prop+" 的"+Q,ok:!1,detail:"没有找到 "+i.prop+"，检查变量名有没有拼错"}),{passed:!1,checks:l,cases:_,failReason:"没有找到名为 "+i.prop+" 的"+Q+"，检查一下变量名是否写对"};l.push({name:"找到名为 "+i.prop+" 的"+Q,ok:!0,detail:"变量名正确"});const re=function(){const m=O.querySelector('[data-check="'+i.prop+'"]');return m?m.textContent.trim():""},G=function(){return new Promise(function(m){setTimeout(m,30)})};let ne=null;i.checkFirstPaint&&(ne=re());let E=!!i.skipReact;if(!i.skipReact){try{i.cases[0].set(A),await G();const m=re();i.react(A);const D=i.waitAfterReact||30;await new Promise(function(V){setTimeout(V,D)});const L=re();E=m!==L}catch{E=!1}l.push({name:"数据变了，结果会跟着变",ok:E,detail:E?"改动依赖后页面同步更新":"改动数据后结果没变，检查一下钩子有没有写对"})}const le=/onMounted\s*[<(]/.test(d||""),ge=/onUpdated\s*[<(]/.test(d||""),we=/onUnmounted\s*[<(]/.test(d||""),me=/computed\s*[<(]/.test(d||"");if(K){let m=i.checkMounted?"onMounted":"";i.checkUpdated&&(m=(m?m+" + ":"")+"onUpdated"),i.checkUnmounted&&(m=(m?m+" + ":"")+"onUnmounted");const D=!i.checkMounted||le,L=!i.checkUpdated||ge,V=!i.checkUnmounted||we,c=D&&L&&V;l.push({name:"使用生命周期钩子（"+m+"）",ok:c||E,detail:c?"已使用 "+m:E?"没匹配到钩子名，但行为正确":"挖空 A 里没有出现对应钩子"})}else if(T){const m=/watch\s*[<(]/.test(d||"")||/watchEffect\s*[<(]/.test(d||"");l.push({name:"用 watch 创建侦听器",ok:m,detail:m?"已使用 watch(":E?"没匹配到 watch(，但行为正确":"挖空 A 里没有出现 watch("})}else l.push({name:"用 computed 创建计算属性",ok:me||E,detail:me?"已使用 computed(":E?"没匹配到 computed(，但行为符合计算属性":"挖空 A 里没有出现 computed("});if(i.requireRefs&&i.requireRefs.length){const m=(d||"").replace(/\s+/g,""),D=i.requireRefs.filter(function(L){return m.indexOf(L.replace(/\s+/g,""))===-1});l.push({name:"引用了 postage 和 serviceFee",ok:D.length===0||E,detail:D.length===0?"两个计算属性都引用到了":E?"没匹配到关键字，但结果会随依赖变化，建议直接引用 postage.value / serviceFee.value":"缺少："+D.join("、")})}let ue=!0,ve="";if(i.checkFirstPaint){const m=i.checkFirstPaint,D=R(m,ne||"");_.unshift({name:m.name,ok:D.ok,actual:ne||"",expect:m.expect}),D.ok||(ue=!1,ve="「"+m.name+"」：你显示「"+(ne||"（空）")+"」，期望「"+m.expect+"」")}for(let m=0;m<i.cases.length;m++){const D=i.cases[m];let L="";try{D.set(A);const q=i.waitAfterReact||30;await new Promise(function(ae){setTimeout(ae,q)}),L=re()}catch{L="（运行出错）"}const V=R(D,L),c=V.ok;_.push({name:D.name,ok:c,actual:L,expect:D.expect}),!c&&ue&&(ue=!1,ve="「"+D.name+"」：你显示「"+L+"」，期望「"+D.expect+"」"+(V.why?"（"+V.why+"）":""))}const be=E&&ue;let U="";return be||(E?U=ve:K?U="改动数据后结果没变，说明钩子没把数据写到页面上，检查 onMounted / onUpdated 里有没有给模板用的变量赋值":T?U="改动数据后结果没变，说明侦听器没生效。检查 watch 的第一个参数写的是不是 ref 本身（写成 weight.value 就再也盯不上了）":U="改动数据后结果没变，这说明它不是计算属性（普通变量不会跟着数据变化）"),{passed:be,checks:l,cases:_,failReason:U}}return{bind:W,renderInto:pe,evaluate:Oe,same:z,caseMatches:R}}();(function(){const{createApp:t,ref:f,reactive:W,computed:v,watch:x,nextTick:b}=Vue,B=location.pathname.endsWith("train.html"),h=new URLSearchParams(location.search).get("section")||"p3-1",j={"p3-1":{name:"计算属性",biz:"快递寄件单升级",propLabel:"要写的计算属性",propTip:"（用 computed 创建，script 里取值加 .value）",todoLabel:"计算属性"},"p3-3":{name:"生命周期",biz:"寄件页初始化与营业时钟",propLabel:"模板里要绑定的数据",propTip:"（用 ref 声明，script 里取值加 .value）",todoLabel:"生命周期钩子"},"p4-1":{name:"组件注册",biz:"运单卡片组件封装",propLabel:"本关要写的代码",propTip:"（组件对象 / 注册语句 / 局部注册）",todoLabel:"组件代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：代码有严格的前后逻辑，得按顺序一关一关来。"},"p4-2":{name:"组件切换",biz:"运单详情标签切换",propLabel:"本关要写的代码",propTip:"（切换变量 / 组件名换算 / 切换占位）",todoLabel:"切换代码",component:!0,forceChallenge:!0,forceChallengeNote:"必须使用闯关模式：先让标签切起来，再谈扩展。"}},y=j[h]||j["p3-1"];let S=null;try{S=JSON.parse(localStorage.getItem("wb_student")||"null")}catch{S=null}if(B&&!S){location.replace("index.html");return}if(!B&&S){location.replace("course.html");return}const z='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 13h6"/></svg>',M=d=>new Promise(k=>setTimeout(k,d));function R(d){return String(d).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function pe(d){const k=["const","let","var","function","return","for","in","of","if","else","new","true","false","null","undefined","typeof","break","continue"],s=[];let w=0;const o=String(d||"");for(;w<o.length;){const F=o[w];if(F==="/"&&o[w+1]==="/"){let l=o.indexOf(`
`,w);l<0&&(l=o.length),s.push('<span class="c">'+R(o.slice(w,l))+"</span>"),w=l;continue}if(F==='"'||F==="'"){let l=w+1;for(;l<o.length&&o[l]!==F;)o[l]==="\\"&&l++,l++;l=Math.min(l+1,o.length),s.push('<span class="s">'+R(o.slice(w,l))+"</span>"),w=l;continue}if(/[A-Za-z_$]/.test(F)){let l=w;for(;l<o.length&&/[A-Za-z0-9_$]/.test(o[l]);)l++;const _=o.slice(w,l);k.indexOf(_)>=0?s.push('<span class="k">'+_+"</span>"):o[l]==="("?s.push('<span class="f">'+R(_)+"</span>"):s.push(R(_)),w=l;continue}s.push(R(F)),w++}return s.join("")}function xe(d){const k=["const","let","var","function","return","for","in","of","if","else","new","true","false","null","undefined","typeof","break","continue","while","class","import","export","await","async","this","try","catch","switch","case"],s=String(d||""),w=[];let o=0,F=!1;function l(_,J){J&&w.push(_?'<span class="h-'+_+'">'+R(J)+"</span>":R(J))}for(;o<s.length;){const _=s[o],J=s[o+1]||"";if(_==="<"&&s.substr(o,4)==="<!--"){let p=s.indexOf("-->",o+4);p=p===-1?s.length:p+3,l("cm",s.slice(o,p)),o=p;continue}if(_==="/"&&J==="/"){let p=s.indexOf(`
`,o);p=p===-1?s.length:p,l("cm",s.slice(o,p)),o=p;continue}if(_==="/"&&J==="*"){let p=s.indexOf("*/",o+2);p=p===-1?s.length:p+2,l("cm",s.slice(o,p)),o=p;continue}if(_==='"'||_==="'"||_==="`"){let p=o+1;for(;p<s.length&&s[p]!==_;){if(s[p]==="\\"){p=p+2;continue}if(_!=="`"&&s[p]===`
`)break;p++}p=Math.min(p+1,s.length),l("st",s.slice(o,p)),o=p;continue}if(_==="{"&&J==="{"){let p=s.indexOf("}}",o+2);p=p===-1?s.length:p+2,l("mu",s.slice(o,p)),o=p;continue}if(_==="<"&&/[A-Za-z\/]/.test(J)){const p=J==="/";let C=o+1;p&&C++;let O=C;for(;O<s.length&&/[A-Za-z0-9-]/.test(s[O]);)O++;const A=s.slice(C,O).toLowerCase();for(w.push('<span class="h-tg">'+R(s.slice(o,O))+"</span>"),o=O,A==="style"&&(F=!p);o<s.length;){const K=s[o];if(K==='"'||K==="'"){let T=o+1;for(;T<s.length&&s[T]!==K;)T++;T=Math.min(T+1,s.length),l("st",s.slice(o,T)),o=T;continue}if(K==="/"&&s[o+1]===">"){l(null,"/>"),o=o+2;break}if(K===">"){l(null,">"),o++;break}if(/[A-Za-z_@:[\]]/.test(K)){let T=o;for(;T<s.length&&/[A-Za-z0-9_@:.[\]()-]/.test(s[T]);)T++;l("at",s.slice(o,T)),o=T;continue}l(null,K),o++}continue}if(/[0-9]/.test(_)){let p=o;for(;p<s.length&&/[0-9.]/.test(s[p]);)p++;l("nm",s.slice(o,p)),o=p;continue}if(/[A-Za-z_$]/.test(_)){let p=o;for(;p<s.length&&/[A-Za-z0-9_$-]/.test(s[p]);)p++;const C=s.slice(o,p);let O=p;for(;O<s.length&&(s[O]===" "||s[O]==="	");)O++;k.indexOf(C)>=0?l("kw",C):s[p]==="("?l("fn",C):F&&s[O]===":"&&s[O+1]!==":"?l("pr",C):l(null,C),o=p;continue}l(null,_),o++}return w.join("")}async function Oe(d){try{const k=await fetch(d),s=await k.json();return s&&typeof s=="object"&&(s.status=k.status),s}catch{return{ok:!1,status:0,message:"服务没有响应"}}}async function i(d,k){try{return await(await fetch(d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k||{})})).json()}catch{return{ok:!1,message:"服务没有响应"}}}t({setup(){const d=window.LEVELS_BY_SECTION&&window.LEVELS_BY_SECTION[h]||window.LEVELS||[],k=z;document.title="助训 · "+y.name+"编码闯关";const s=f(null),w=f(""),o=f(""),F=f(""),l=f(""),_=f(!1),J=v(()=>!_.value&&w.value.trim()!==""&&o.value.trim()!==""),p=localStorage.getItem("wb_student");if(p)try{s.value=JSON.parse(p)}catch{s.value=null}const C=f({passedCount:0,totalStars:0,unlocked:1,stars:{},attempts:{}}),O=f(1),A=v(()=>d[O.value-1]),K=v(()=>{const e=d[O.value-1];return e&&e.targetSrc?e.targetSrc:""});function T(e){return E.value==="free"?!0:e<=C.value.unlocked}function Q(e){return C.value.stars[e]?"✅":e===O.value?"▶️":T(e)?"📘":"🔒"}function re(e){const n=C.value.stars[e]||0;return n?"⭐".repeat(n):""}const G=v(()=>d.length),ne=v(()=>O.value<G.value&&!!C.value.stars[O.value]),E=f("challenge"),le=f(!1);async function ge(){if(y.forceChallenge){E.value="challenge";return}const e=await Oe("/api/train/mode?studentId="+s.value.id+"&sectionId="+h);e.ok&&(E.value=e.mode==="free"?"free":"challenge")}function we(){const e=C.value.stars||{};for(let n=1;n<=d.length;n++)if(e[n]){for(let a=1;a<n;a++)if(!e[a])return!0}return!1}function me(e){if(!y.forceChallenge&&E.value!==e){if(e==="challenge"&&we()){le.value=!0;return}ue(e)}}async function ue(e){const n=await i("/api/train/mode",{studentId:s.value.id,sectionId:h,mode:e});if(!n.ok){se(n.message||"切换失败，稍后再试");return}E.value=e,le.value=!1,e==="free"?se("已切换到自由通关，所有关卡都能挑战，成绩照常记录"):(se("已切回闯关模式，未按顺序通过的关卡暂时上锁，星级保留"),T(O.value)||Fe(C.value.unlocked,!0))}function ve(e,n){let a=1;for(;a<n&&e[a];)a++;return a}function be(e){const n=e&&e.attemptsBySection?e.attemptsBySection[h]:null;if(!n){C.value={unlocked:1,stars:{},attempts:{},passedCount:0,totalStars:0,totalLevels:d.length};return}const a=n.totalLevels||d.length;C.value={unlocked:ve(n.stars||{},a),stars:n.stars||{},attempts:n.attempts||{},passedCount:n.passedCount||0,totalStars:n.totalStars||0,totalLevels:a}}const U=f(""),m=f(""),D=f(""),L=f(""),V=f(""),c=f("");let q={};const ae=f(!1),lt=v(()=>xe(c.value));function De(e){const n=e&&e.target?e.target:e;if(!n||!n.previousElementSibling)return;const a=n.previousElementSibling,r=n.offsetHeight-n.clientHeight;a.style.paddingBottom=48+r+"px",a.scrollTop=n.scrollTop,a.scrollLeft=n.scrollLeft}const de="    ";function ct(e){const n=[];return[/\/\/\s*TODO_[A-Z][^\n]*\n[\s\S]*?\/\/\s*TODO_[A-Z]_END/g,/<!--\s*TODO_[A-Z][^\n]*-->[\s\S]*?<!--\s*TODO_[A-Z]_END\s*-->/g,/\{\{\s*TODO_[A-Z]\s*\}\}/g].forEach(function(r){let u;for(;(u=r.exec(e))!==null;)n.push([u.index,u.index+u[0].length])}),n}function pt(e){return/<!DOCTYPE|<html|<head|<style|TODO_[A-Z]_END/i.test(e)}function Me(e,n,a){if(!(!s.value||!s.value.id))try{fetch("/api/paste/log",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentId:s.value.id,sectionId:h,moduleNo:O.value,allowed:e,reason:a||"",text:String(n||"").slice(0,2e3)})}).catch(function(){})}catch{}}function ut(e){const n=e.clipboardData||window.clipboardData;if(!n)return;const a=n.getData("text");if(!a)return;const r=e.target,u=r.selectionStart,g=r.selectionEnd,X=a.indexOf(`
`)===-1&&a.indexOf("\r")===-1&&a.trim().length<=30;if(pt(a)){e.preventDefault(),Me(!1,a,"whole"),se("不能整块粘贴。只能把答案填进 TODO 挖空处");return}if(!X&&!ct(r.value).some(function(I){return u>=I[0]&&u<=I[1]&&g<=I[1]})){e.preventDefault(),Me(!1,a,"outside"),se("只能在 TODO 挖空处粘贴，其它代码请保持原样");return}Me(!0,a,X?"small":"");let Z=a.replace(/\r\n?/g,`
`);if(Z.indexOf(`
`)!==-1){const P=r.value.lastIndexOf(`
`,u-1)+1,I=(r.value.slice(P,u).match(/^[ \t]*/)||[""])[0];let $=Z.split(`
`),H=null;if($.forEach(function(Y){if(!Y.trim())return;const te=(Y.match(/^[ \t]*/)||[""])[0];(H===null||te.length<H.length)&&(H=te)}),H&&(Z=$.map(function(Y){return Y.trim()?Y.slice(H.length):Y}).join(`
`)),I){$=Z.split(`
`);for(let Y=1;Y<$.length;Y++)$[Y].trim()&&($[Y]=I+$[Y]);Z=$.join(`
`)}}Z!==a&&(e.preventDefault(),r.value=r.value.slice(0,u)+Z+r.value.slice(g),r.dispatchEvent(new Event("input")),b(function(){const P=u+Z.length;r.setSelectionRange(P,P),De(r)}))}function dt(e){if(e.isComposing||e.keyCode===229||e.ctrlKey||e.altKey||e.metaKey)return;const n=e.target,a=n.value,r=n.selectionStart,u=n.selectionEnd,g=a.lastIndexOf(`
`,r-1)+1,N=a.slice(g,r),X=(N.match(/^[ \t]*/)||[""])[0];function Z(P,ee){e.preventDefault(),n.value=P,n.dispatchEvent(new Event("input")),b(function(){n.setSelectionRange(ee,ee),De(n)})}if(e.key==="Tab"){e.preventDefault();const P=g;let ee=u;u>r&&a[u-1]===`
`&&(ee=u-1);const I=a.indexOf(`
`,ee),$=I===-1?a.length:I,H=a.slice(P,$).split(`
`);let Y=0,te=0;const ce=H.map(function(he,rt){if(e.shiftKey){let fe=0;for(;fe<de.length&&he[fe]===" ";)fe++;return fe===0&&he[0]==="	"&&(fe=1),fe>0&&(he=he.slice(fe),rt===0&&(Y-=fe),te-=fe),he}return he===""?he:(rt===0&&(Y+=de.length),te+=de.length,de+he)}),Lt=a.slice(0,P)+ce.join(`
`)+a.slice($);n.value=Lt,n.dispatchEvent(new Event("input"));const ot=Math.max(P,r+Y),Mt=Math.max(ot,u+te);b(function(){n.setSelectionRange(ot,Mt)});return}if(e.key==="Enter"){let P=X;/(?:[{(\[]|=>)\s*$/.test(N)&&(P+=de);const ee=(a.slice(u).match(/^\s*(.)/)||[])[1]||"";ee&&")]}".indexOf(ee)!==-1&&P.length>=de.length&&(P=P.slice(0,P.length-de.length)),Z(a.slice(0,r)+`
`+P+a.slice(u),r+1+P.length);return}if(e.key==="}"&&r===u&&N.trim()===""&&X.length>=de.length){const P=X.slice(0,X.length-de.length);Z(a.slice(0,g)+P+"}"+a.slice(u),g+P.length+1)}}const ft=6;function je(){return"wb_codes_"+h+"_v"+ft+"_"+(s.value?s.value.id:"guest")}function mt(){try{q=JSON.parse(localStorage.getItem(je())||"{}")}catch{q={}}}function Ie(e){const n=String(e||"").replace(/\s+/g,"");let a=0;for(let r=0;r<n.length;r++)a=a*31+n.charCodeAt(r)|0;return n.length+":"+a}function ht(e,n){let a=0,r="";for(let u=n;u<e.length;u++){const g=e[u];if(r){if(g==="\\"){u++;continue}g===r&&(r="");continue}if(g==="/"&&e[u+1]==="/"){const N=e.indexOf(`
`,u);if(N===-1)return-1;u=N;continue}if(g==="/"&&e[u+1]==="*"){const N=e.indexOf("*/",u+2);if(N===-1)return-1;u=N+1;continue}if(g==='"'||g==="'"||g==="`"){r=g;continue}if(g==="(")a++;else if(g===")"&&(a--,a===0))return u}return-1}function Re(e){let n="",a="";for(let r=0;r<e.length;r++){const u=e[r];if(a){if(n+=u,u==="\\"){n+=e[r+1]||"",r++;continue}u===a&&(a="");continue}if(u==='"'||u==="'"||u==="`"){a=u,n+=u;continue}if(u==="/"&&e[r+1]==="/"){const g=e.indexOf(`
`,r);if(g===-1)break;n+=`
`,r=g;continue}if(u==="/"&&e[r+1]==="*"){const g=e.indexOf("*/",r+2);if(g===-1)break;r=g+1;continue}n+=u}return n}function He(e){const n=String(e||"").match(/template:\s*'#([^']*)'/);if(!n)return"";const a=n[1].trim();return!a||a.indexOf("TODO")!==-1?"":a}function Ke(e,n){const a=n||"D",r=new RegExp("<!--\\s*TODO_"+a+"[^\\n]*-->([\\s\\S]*?)<!--\\s*TODO_"+a+"_END\\s*-->"),u=String(e||"").match(r);return u?u[1].trim():""}function qe(e,n){const a=n||"E",r=String(e||""),u=r.match(new RegExp("\\/\\/\\s*TODO_"+a+"[^\\n]*\\n([\\s\\S]*?)\\/\\/\\s*TODO_"+a+"_END"));if(u){const N=u[1];return Re(N).trim()?N.trim():""}const g=r.split(`
`).find(function(N){return/\.component\s*\(/.test(N)&&N.trim().indexOf("//")!==0});return g?g.trim():""}function Ce(e,n,a){const r=a&&a.regKey||"E",u=a&&a.tagKey||"D",g=a&&a.blockKey||"B";let N="";const X=e.match(/\/\/ TODO_A[^\n]*\n([\s\S]*?)\/\/ TODO_A_END/);if(X){const I=X[1].trim();I&&Re(I).trim()&&(N=I)}const Z=e.match(new RegExp("<!--\\s*TODO_"+g+"[^\\n]*-->([\\s\\S]*?)<!--\\s*TODO_"+g+"_END\\s*-->"));if(Z)return{codeA:N,codeB:Z[1].trim(),codeC:He(e),codeD:Ke(e,u),codeE:qe(e,r)};if(!N&&n){const I=Re(e),$=new RegExp("(?:const|let|var)\\s+"+n+"\\s*=\\s*computed(?:\\s*<[^>]*>)?\\s*\\("),H=I.match($);if(H){const Y=H.index+H[0].length-1,te=ht(I,Y);if(te!==-1){let ce=te+1;I[ce]===";"&&ce++,N=I.slice(H.index,ce).trim()}}}let P="";const ee=/\{\{\s*TODO_B\s*\}\}/.test(e);if(ee)P="";else if(n){const I=new RegExp('data-check="'+n+'"[^>]*>([^<]*?)\\{\\{([\\s\\S]*?)\\}\\}'),$=e.match(I);if($){const H=$[2].trim();H&&H.indexOf("TODO")===-1&&(P=H)}P||new RegExp("\\{\\{\\s*"+n+"\\s*\\}\\}").test(e)&&(P=n)}if(!P&&!ee){const I=[],$=/v-for\s*=\s*"\s*(\w+)\s+in\s+/g;let H;for(;(H=$.exec(e))!==null;)I.push(H[1]);const Y=e.match(/\{\{\s*(\w+)\s*\}\}/g)||[];for(let te=Y.length-1;te>=0;te--){const ce=Y[te].replace(/[{}]/g,"").trim();if(ce.indexOf("TODO")===-1&&/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(ce)&&I.indexOf(ce)===-1){P=ce;break}}}return{codeA:N,codeB:P,codeC:He(e),codeD:Ke(e,u),codeE:qe(e,r)}}function gt(){c.value=A.value.codeTemplate||"";const e=Ce(c.value,A.value.prop,A.value);U.value=e.codeA,m.value=e.codeB,D.value=e.codeC,L.value=e.codeD,V.value=e.codeE,q[O.value]={tv:Ie(A.value.codeTemplate),full:c.value,a:U.value,b:m.value,c:D.value,d:L.value,e:V.value},localStorage.setItem(je(),JSON.stringify(q)),se("已恢复到关卡原始代码模板"),We()}const ie=f([]),Ue=f(""),Ae=f(null),Ee=f(!1),Ze={};function oe(){b(function(){Ae.value&&(Ae.value.scrollTop=Ae.value.scrollHeight)})}function Se(e,n){window.track&&window.track.dialogue("train","preset",h);const a=W({role:"coach",type:"text",full:String(e),shown:n?String(e):""});if(ie.value.push(a),n){oe();return}let r=0;a.timer=setInterval(function(){r+=1,a.shown=a.full.slice(0,r),oe(),r>=a.full.length&&clearInterval(a.timer)},22)}function vt(e,n){ie.value.push({role:"coach",type:"card",title:e,items:n||[]}),oe()}function bt(e,n){ie.value.push({role:"coach",type:"tip",title:e,text:n}),oe()}function xt(e){const n=d[e-1],a=window.LEVEL_TALK&&window.LEVEL_TALK[h]||[];Se(a[e-1]||"第 "+e+" 关："+n.goal+"。");const r=!!y.component,u=["🎯 目标："+n.goal];u.push(r?"🛠 本关要写："+(n.holeTip||"按代码里的 TODO 注释填写"):y.propLabel+"："+(n.bAnswer||n.prop)+y.propTip),u.push(r?"写完后点「提交评价」，小V会真实运行你的代码来批改":h==="p3-3"?"模板绑定处写要显示的数据，比如 sender.name，不用写双大括号":"模板绑定处只写名字，不用写双大括号"),vt("📋 第 "+e+" 关任务",u),h==="p3-3"&&e===2&&bt("🔥 本关难点提示：lastCount 不能省",`这一关最容易踩的坑：在 onUpdated 里直接给 updateCount 加 1，会把你自己的这次更新再次触发，形成死循环，计数器一下子跳到 100。

破解办法：在 onUpdated 外面用 let 记住「上一次的件数」lastCount。每次进来先判断件数有没有真的变化——没变就直接 return，变了才更新记事本并 +1。

一句话：lastCount 是拿来「对暗号」的记事本，删掉它就会死循环，所以不能省。`)}function Fe(e,n){if(!T(e)){se("先通过第 "+(e-1)+" 关，这一关才会解锁");return}O.value=e,localStorage.setItem("wb_last_pos",JSON.stringify({section:h,module:"train",level:e}));const a=q[e],r=(d[e-1].codeTemplate||"").trim(),u=a&&a.full&&a.full.indexOf("<!DOCTYPE")!==-1&&a.tv===Ie(r);c.value=(u?a.full:r).replace(/\r\n?/g,`
`);const g=Ce(c.value,d[e-1].prop,d[e-1]);U.value=g.codeA,m.value=g.codeB,D.value=g.codeC,L.value=g.codeD,V.value=g.codeE,ae.value=!1,n||oe(),Ze[e]||(Ze[e]=!0,xt(e)),We(),b(function(){ke.value&&(ke.value.scrollTop=0,ke.value.scrollLeft=0,De(ke.value))})}const Je=f(!1),Ve=f(0);function $e(e){return e===1?"思路提示":e===2?"代码框架":"完整参考"}async function Xe(e){Je.value=!1,(await i("/api/hint",{studentId:s.value.id,sectionId:h,moduleNo:O.value,level:e})).ok&&(Ve.value=Math.max(Ve.value,e)),ie.value.push({role:"coach",type:"hint",title:e+" 级提示 · "+$e(e),text:A.value.hints[e]}),e>=2&&se("用了 "+e+" 级提示，本关最高 "+(e===2?2:1)+" 星"),oe()}let ze="";async function yt(){const e=Ue.value.trim();if(!e)return;ie.value.push({role:"me",type:"text",shown:e}),Ue.value="";const n=W({role:"coach",type:"text",full:"正在思考…",shown:"正在思考…"});ie.value.push(n),oe();const a=await i("/api/chat",{studentId:s.value.id,sectionId:h,moduleNo:O.value,message:e,codeA:U.value,codeB:m.value,lastResult:ze,hintLevel:Ve.value});window.track&&window.track.dialogue("train",a.source==="llm"?"llm":"rule",h),n.full=String(a.reply||"我这边没听清，你再说一遍？"),n.shown=n.full,oe()}const Pe=f(null),ke=f(null);let Ge=null;function We(){clearTimeout(Ge),Ge=setTimeout(Qe,700)}async function Qe(){if(!Pe.value)return;const e=await window.Runner.renderInto(A.value,U.value,m.value,D.value,L.value,V.value,c.value);e.ok||se("代码暂时跑不起来："+e.message)}const Ne={},et=f("code"),wt=f(!0);function kt(e){et.value=e,e==="preview"&&(ae.value=!1,Qe())}async function _t(){if(Ee.value)return;window.track&&window.track.action("submit_attempt",h);const e=Ce(c.value,A.value.prop,A.value);U.value=e.codeA,m.value=e.codeB,D.value=e.codeC,L.value=e.codeD,V.value=e.codeE,Ee.value=!0,oe();const n=Date.now(),a=A.value;let r;try{r=await window.Runner.evaluate(a,U.value,m.value,D.value,L.value,V.value,c.value)}catch(X){r={passed:!1,checks:[],cases:[],failReason:"评测出错："+X.message}}const u=1200-(Date.now()-n);u>0&&await M(u),Ee.value=!1;const g=await i("/api/submit",{studentId:s.value.id,sectionId:h,moduleNo:a.no,passed:r.passed,codeA:U.value,codeB:m.value,resultDetail:{checks:r.checks,cases:r.cases},failReason:r.failReason||""});let N=0;if(g.ok?(N=g.stars,be(g.progress)):g.message&&se(g.message),ie.value.push({role:"coach",type:"result",title:r.passed?"📮 成绩单 · 第 "+a.no+" 关通过":"📮 成绩单 · 第 "+a.no+" 关还没过",passed:r.passed,stars:N,checks:r.checks||[],cases:r.cases||[],failReason:r.failReason||"",diagnosed:!1,diagnosing:!1}),oe(),r.passed)ze="已通过",Ne[a.no]=0,Se("漂亮！这一关过了，"+(a.no<G.value?"第 "+(a.no+1)+' 关已经解锁，点"下一关"继续。':h==="p3-3"?"恭喜！生命周期三个钩子你都用明白了，onMounted 做事、onUpdated 记变化、onUnmounted 清尾巴！":h==="p3-2"?"全部通关，侦听器的变化追踪已经掌握了！":"六关全部通关，你已经把计算属性用明白了！"));else{ze=r.failReason||"未通过",Ne[a.no]=(Ne[a.no]||0)+1;const X=Ne[a.no];let Z="";X===1?Z="先别急着改代码，回到题目想一想：这一步到底要算什么？":X===2?Z="你的框架部分都没问题，重点看你自己填的这两处，是不是漏了某种情况。":(Z='要不点一下"提示"，我给你个思路，1 级提示不降星。',X===3&&Xe(1)),Se((r.failReason||"这次还没过。")+`
`+Z)}}async function Tt(e){if(!e||e.diagnosed||e.diagnosing)return;e.diagnosing=!0;let n;try{n=await i("/api/train/diagnose",{studentId:s.value.id,sectionId:h,moduleNo:O.value,failReason:e.failReason||ze,checks:(e.checks||[]).concat(e.cases||[]),code:{a:U.value,b:m.value,c:D.value,d:L.value,e:V.value}})}catch{n={ok:!1,message:"网络不太顺，稍后再试"}}if(e.diagnosing=!1,!n||!n.ok){se(n&&n.message||"小V暂时没空，先按成绩单自己排一遍");return}e.diagnosed=!0,window.track&&window.track.action("train_diagnose",h);const a=W({role:"coach",type:"text",full:String(n.reply||"按失败项一条条对，改完再提交。"),shown:""});ie.value.push(a),a.shown=a.full,oe()}function Ot(){ne.value&&Fe(O.value+1)}const Dt=f(!1),tt=f(""),Be=f("");async function Ct(){Be.value="";const e=String(tt.value||"").trim();if(!e){Be.value="请输入教师口令";return}const n=await i("/api/teacher/login",{pwd:e});n.ok?(sessionStorage.setItem("teacherPwd",e),location.href="/teacher"):Be.value=n.message||"口令不正确"}const _e=f(localStorage.getItem("wb_menu")==="1"),ye=f(localStorage.getItem("wb_chatc")==="1"),Te=f(Number(localStorage.getItem("wb_chatw")||430));x(_e,function(e){localStorage.setItem("wb_menu",e?"1":"0")}),x(ye,function(e){localStorage.setItem("wb_chatc",e?"1":"0")}),x(Te,function(e){localStorage.setItem("wb_chatw",String(e))});function At(){_e.value=!_e.value}let Le=!1,nt=0,at=0;function Et(e){ye.value||(Le=!0,nt=e.clientX,at=Te.value,document.body.style.cursor="col-resize",document.body.style.userSelect="none")}function St(e){if(!Le)return;let n=at+(e.clientX-nt);n<360&&(n=360),n>560&&(n=560),Te.value=n}function Ft(){Le&&(Le=!1,document.body.style.cursor="",document.body.style.userSelect="")}function zt(){Te.value=430,ye.value=!1,se("已恢复默认宽度 430px")}document.addEventListener("mousemove",St),document.addEventListener("mouseup",Ft);const st=f(""),Ye=f(!1);let it=null;function se(e){st.value=e,Ye.value=!0,clearTimeout(it),it=setTimeout(function(){Ye.value=!1},1600)}async function Pt(){if(!J.value)return;_.value=!0,l.value="";const e=await i("/api/login",{name:w.value.trim(),stu_no:o.value.trim(),class_name:F.value.trim()});if(_.value=!1,!e.ok){l.value=e.message||"登录失败，稍后再试";return}s.value=e.student,C.value=e.progress,localStorage.setItem("wb_student",JSON.stringify(e.student)),location.href="course.html"}async function Nt(){const e=await Oe("/api/progress?studentId="+s.value.id);return e.ok?(be(e.progress),!0):e.status===401?(s.value=null,localStorage.removeItem("wb_student"),!1):!0}function Bt(){localStorage.removeItem("wb_student"),s.value=null,w.value="",o.value="",F.value="",l.value="",ie.value=[]}return x(c,function(e){const n=Ce(e||"",A.value.prop,A.value);U.value=n.codeA,m.value=n.codeB,D.value=n.codeC,L.value=n.codeD,V.value=n.codeE,s.value&&(q[O.value]={tv:Ie(A.value.codeTemplate),full:e,a:U.value,b:m.value,c:D.value,d:L.value,e:V.value},localStorage.setItem(je(),JSON.stringify(q))),ae.value=!0,We()}),x(s,async function(e){if(!e){B&&(location.href="index.html");return}if(await b(),Pe.value&&window.Runner.bind(Pe.value),mt(),!await Nt())return;await ge(),ie.value=[];const a=C.value.passedCount;let r=C.value.unlocked;try{const g=JSON.parse(localStorage.getItem("wb_last_pos")||"null"),N=g&&g.section===h?Number(g.level):0;N&&(E.value==="free"||N<=C.value.unlocked)&&(r=N)}catch{}const u=Number(new URLSearchParams(location.search).get("level"))||0;u&&(E.value==="free"||u<=C.value.unlocked)&&(r=u),Se("欢迎回来，"+e.name+"！"+(E.value==="free"?"自由通关模式进行中，全部关卡任你挑战。":a?"你已经通关 "+a+" 关，今天从第 "+r+" 关继续。":"这是你的第一关，我们一步步来。"),!0),Fe(r,!0)},{immediate:!0}),window.innerWidth<1180&&(_e.value=!0),window.innerWidth<980&&(ye.value=!0),window.addEventListener("resize",function(){window.innerWidth<980&&(ye.value=!0)}),{allLevels:d,totalLevels:G,coachSvg:k,sectionUi:y,student:s,loginName:w,loginNo:o,loginClass:F,loginErr:l,logging:_,canLogin:J,doLogin:Pt,switchAccount:Bt,progress:C,currentNo:O,level:A,targetSrc:K,isUnlocked:T,levelIcon:Q,starText:re,canNext:ne,trainMode:E,setMode:me,modeConfirmOpen:le,applyMode:ue,codeA:U,codeB:m,codeC:D,codeD:L,codeE:V,fullCode:c,previewFrame:Pe,codeFrame:ke,previewDot:ae,resetCode:gt,codeHtml:lt,syncCodeScroll:De,codeKeydown:dt,codePaste:ut,messages:ie,question:Ue,chatBody:Ae,thinking:Ee,ask:yt,hintOpen:Je,takeHint:Xe,hintName:$e,tab:et,submit:_t,diagnose:Tt,nextLevel:Ot,switchTab:kt,taskCardOpen:wt,teacherOpen:Dt,teacherPwd:tt,teacherErr:Be,teacherLogin:Ct,menuCollapsed:_e,chatCollapsed:ye,chatWidth:Te,toggleMenu:At,startDrag:Et,resetChatWidth:zt,toastText:st,toastShow:Ye,hl:pe,openLevel:Fe}}}).mount("#app")})();
