const Q=[{no:1,title:"查出选中的快递类型",prop:"typeLabel",file:"level1.html",targetSrc:"/previews/module1.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：typeLabel`},bAnswer:"typeLabel",react:function(e){e.expressType.value="urgent"},cases:[{name:"选标准快递",set:function(e){e.expressType.value="standard"},expect:"标准快递"},{name:"选加急快递",set:function(e){e.expressType.value="urgent"},expect:"加急快递"},{name:"选次日达",set:function(e){e.expressType.value="nextday"},expect:"次日达"},{name:"代号不存在时为空",set:function(e){e.expressType.value="unknown"},expect:""}]},{no:2,title:"拼接目的地地址",prop:"destAddress",file:"level2.html",targetSrc:"/previews/module2.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：destAddress`},bAnswer:"destAddress",react:function(e){e.address.value="测试路 1 号"},cases:[{name:"省份 + 地址",set:function(e){e.province.value="广东省",e.address.value="天河路1号"},expect:"广东省 天河路1号"},{name:"省份为空，只填地址",set:function(e){e.province.value="",e.address.value="天河路1号"},expect:"天河路1号"},{name:"地址为空，只选省份",set:function(e){e.province.value="浙江省",e.address.value=""},expect:"浙江省"},{name:"都为空",set:function(e){e.province.value="",e.address.value=""},expect:"未填写"}]},{no:3,title:"计算运费",prop:"postage",file:"level3.html",targetSrc:"/previews/module3.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：postage`},bAnswer:"postage",react:function(e){e.weight.value=5},cases:[{name:"重量 0",set:function(e){e.expressType.value="standard",e.weight.value=0},expect:"0"},{name:"重量 0.8（只收首重）",set:function(e){e.expressType.value="standard",e.weight.value=.8},expect:"8"},{name:"重量刚好 1kg",set:function(e){e.expressType.value="standard",e.weight.value=1},expect:"8"},{name:"标快 3.5kg = 8 + 3×2",set:function(e){e.expressType.value="standard",e.weight.value=3.5},expect:"14"},{name:"加急 3.5kg = 12 + 3×4",set:function(e){e.expressType.value="urgent",e.weight.value=3.5},expect:"24"}]},{no:4,title:"生成计费说明",prop:"postageDetail",file:"level4.html",targetSrc:"/previews/module4.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：postageDetail`},bAnswer:"postageDetail",react:function(e){e.weight.value=4},cases:[{name:"重量 0 的说明",set:function(e){e.expressType.value="standard",e.weight.value=0},expect:"重量未填写，运费暂按 0 元估算",numbers:[0],words:["重量","运费"]},{name:"标快 0.8kg 的说明",set:function(e){e.expressType.value="standard",e.weight.value=.8},expect:"标准快递：首重 8 元（0.8 kg 未超 1 kg）",numbers:[8,.8,1],words:["标准快递","首重"]},{name:"标快 3.5kg 的说明",set:function(e){e.expressType.value="standard",e.weight.value=3.5},expect:"标准快递：首重 8 元 + 续重 2 元/kg × 3 kg",numbers:[8,2,3],words:["标准快递","首重","续重"]},{name:"加急 2kg 的说明",set:function(e){e.expressType.value="urgent",e.weight.value=2},expect:"加急快递：首重 12 元 + 续重 4 元/kg × 1 kg",numbers:[12,4,1],words:["加急快递","首重","续重"]}]},{no:5,title:"累加增值服务费",prop:"serviceFee",file:"level5.html",targetSrc:"/previews/module5.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：serviceFee`},bAnswer:"serviceFee",react:function(e){e.extraServices.value=["包装服务"]},cases:[{name:"一个都不勾",set:function(e){e.extraServices.value=[]},expect:"0"},{name:"只勾签收回执",set:function(e){e.extraServices.value=["签收回执"]},expect:"3"},{name:"勾签收回执 + 代收货款",set:function(e){e.extraServices.value=["签收回执","代收货款"]},expect:"11"},{name:"全部勾选",set:function(e){e.extraServices.value=["签收回执","包装服务","代收货款","定时配送"]},expect:"20"}]},{no:6,title:"总费用链式派生",prop:"totalFee",file:"level6.html",targetSrc:"/previews/module6.html",codeTemplate:`<!DOCTYPE html>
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

模板里写：totalFee`},bAnswer:"totalFee",react:function(e){e.expressType.value="nextday"},cases:[{name:"标准快递，不要服务",set:function(e){e.expressType.value="standard",e.extraServices.value=[]},expect:"8"},{name:"标准快递 + 签收回执",set:function(e){e.expressType.value="standard",e.extraServices.value=["签收回执"]},expect:"11"},{name:"加急 + 签收回执 + 代收货款",set:function(e){e.expressType.value="urgent",e.extraServices.value=["签收回执","代收货款"]},expect:"23"},{name:"次日达 + 包装服务 + 定时配送",set:function(e){e.expressType.value="nextday",e.extraServices.value=["包装服务","定时配送"]},expect:"24"}]}],ee=[{no:1,title:"挂载时自动带出上次寄件人",prop:"senderName",file:"level3-1.html",targetSrc:"/previews/p3-3-module1.html",codeTemplate:`<!DOCTYPE html>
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

模板里：{{ sender.name }}`},bAnswer:"sender.name",react:function(e){e.sender.value.name="李四"},cases:[{name:"挂载后自动带出收件人信息",set:function(e){},expect:"李四 · 138 0013 8000"}],checkMounted:!0,waitAfterReact:30},{no:2,title:"数据改了就记一次重绘",prop:"updateCount",file:"level3-2.html",targetSrc:"/previews/p3-3-module2.html",codeTemplate:`<!DOCTYPE html>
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
});`},bAnswer:"updateCount",react:function(e){e.packageCount.value=3},cases:[{name:"改件数后计数器加 1",set:function(e){},expect:"1"}],checkUpdated:!0,waitAfterReact:30},{no:3,title:"挂载时启动时钟 + 写清理钩子",prop:"clockTick",file:"level3-3.html",targetSrc:"/previews/p3-3-module3.html",codeTemplate:`<!DOCTYPE html>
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
});`},bAnswer:"clockTick",react:function(e){e.clockTick.value=0},cases:[{name:"时钟在走（至少跳 1 次）",set:function(e){},expect:"至少 1",min:1}],checkMounted:!0,checkUnmounted:!0,waitAfterReact:1600}],te=[{no:1,title:"定义运单卡组件",kind:"component",file:"p4-1-1.html",targetSrc:"/previews/p4-1-module1.html",prop:"waybillCard",holeTip:"setup 里的状态数据（TODO_A）、组件对象里的模板引用 id（TODO_C）、模板里的数据渲染（TODO_B）、把组件全局注册成标签（TODO_E）、根模板里的组件标签（TODO_D）",needC:!0,needD:!0,needE:!0,codeTemplate:`<!DOCTYPE html>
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

根模板：<waybill-card></waybill-card>`},check:async function(e,x,O){const a=[],r=function(){return x.querySelectorAll(".waybill-card")},s=function(E){if(!E)return"";const V=E.querySelector(".status"),Z=V?V.textContent:E.textContent;return Z.indexOf("已签收")!==-1?"已签收":Z.indexOf("待揽收")!==-1?"待揽收":""},f=r().length;a.push({name:"渲染出 1 张运单卡",ok:f===1,detail:f===1?"卡片已出现":f===0?"一张卡都没有：先检查 TODO_E 的注册语句写没写，再看标签写没写":"现在有 "+f+" 张，卡片最外层 class 要用 waybill-card"});const c=s(r()[0]);a.push({name:"状态初始是「待揽收」",ok:c==="待揽收",detail:c?"读到「"+c+"」":"没读到状态文字，检查 .status 那一行"});const b=r()[0],i=b?b.querySelector(".sign-btn")||b.querySelector("button"):null;i&&i.click(),await O();const o=s(r()[0]);let d;o?d="点完读到「"+o+"」":i?d="点完没读到状态文字":d="卡片里没有按钮：按钮上的 v-if 依赖 status，先把模板里的数据名和 setup 补好",a.push({name:"点「确认签收」后变成「已签收」",ok:o==="已签收",detail:d});const v=!!(r()[0]&&r()[0].querySelector(".sign-btn"));return a.push({name:"签收后按钮消失",ok:!v,detail:v?"状态变了但按钮还在，检查模板里按钮那行的 v-if":"按钮已隐藏，签收只能做一次"}),{checks:a}}},{no:2,title:"运单卡组件复用",kind:"component",file:"p4-1-2.html",targetSrc:"/previews/p4-1-module2.html",prop:"waybillCard",holeTip:"根模板里的三个组件标签（TODO_A）",needB:!0,blockKey:"A",codeTemplate:`<!DOCTYPE html>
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

注意：注册语句 app.component('waybill-card', WaybillCard) 已经写好了，不用再写一遍。`},check:async function(e,x,O){const a=[],r=function(){return x.querySelectorAll(".waybill-card")},s=function(v){if(!v)return"";const E=v.querySelector(".status"),V=E?E.textContent:v.textContent;return V.indexOf("已签收")!==-1?"已签收":V.indexOf("待揽收")!==-1?"待揽收":""},f=r().length;a.push({name:"渲染出 3 张运单卡",ok:f===3,detail:f===3?"三张卡都出现了":"现在有 "+f+" 张，检查 .cards 里的标签写了几行"});const c=[0,1,2].map(function(v){return s(r()[v])});a.push({name:"三张卡初始都是「待揽收」",ok:c.length===3&&c[0]==="待揽收"&&c[1]==="待揽收"&&c[2]==="待揽收",detail:c.join("、")||"没读到状态"});const b=r()[0],i=b?b.querySelector(".sign-btn")||b.querySelector("button"):null;i&&i.click(),await O();const o=[0,1,2].map(function(v){return s(r()[v])});a.push({name:"点第 1 张，只有它变成「已签收」",ok:o[0]==="已签收"&&o[1]==="待揽收"&&o[2]==="待揽收",detail:o.join("、")||"没读到状态"});const d=[0,1,2].map(function(v){const E=r()[v];return!!(E&&E.querySelector(".sign-btn"))});return a.push({name:"只有第 1 张的签收按钮消失",ok:d[0]===!1&&d[1]===!0&&d[2]===!0,detail:d[0]===!1&&d[1]===!0&&d[2]===!0?"第 1 张按钮没了，另两张还在":"三张按钮状态是 "+d.map(function(v){return v?"在":"没了"}).join("、")+"，检查模板里按钮那行的 v-if"}),{checks:a}}},{no:3,title:"组件的注册范围",kind:"component",file:"p4-1-3.html",targetSrc:"/previews/p4-1-module3.html",prop:"waybillList",holeTip:"列表组件的局部注册与模板（TODO_A）、把列表组件注册成标签（TODO_B）、根模板里使用列表标签（TODO_C）",needE:!0,needD:!0,regKey:"B",tagKey:"C",regTip:"在 TODO_B 处把列表组件注册成 waybill-list 标签：app.component('waybill-list', WaybillList);",tagTip:"在根模板「运单列表」下面写一行 <waybill-list></waybill-list>，把列表组件摆到页面上",codeTemplate:`<!DOCTYPE html>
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
<waybill-list></waybill-list>`},check:async function(e,x,O){const a=[],r=x.querySelectorAll(".waybill-list .waybill-card").length;a.push({name:"列表里渲染出 2 张运单卡",ok:r===2,detail:r===2?"两张卡都在列表里":"现在有 "+r+" 张，先看列表组件有没有注册成 waybill-list，再检查局部注册和两个标签"});const s=x.querySelectorAll(".stray .waybill-card").length;return a.push({name:"根组件里那一行标签没有渲染出卡片",ok:s===0,detail:s?"渲染出了 "+s+" 张——说明你把 waybill-card 登记给了整个应用，这一关要的是只登记给列表组件":"没有渲染，符合预期：范围之外用不了"}),{checks:a}}}],ne=[{no:1,title:"重量超限就提醒",prop:"overTip",file:"p3-2-1.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：overTip`},bAnswer:"overTip",skipReact:!0,react:function(e){e.weight.value=12},cases:[{name:"重量 0",set:function(e){e.weight.value=0},expect:""},{name:"重量 8（正常范围内）",set:function(e){e.weight.value=8},expect:""},{name:"重量正好 10（还没超）",set:function(e){e.weight.value=10},expect:""},{name:"重量 10.5（刚超一点）",set:function(e){e.weight.value=10.5},expect:"超重，需拆分包裹"},{name:"重量 12",set:function(e){e.weight.value=12},expect:"超重，需拆分包裹"},{name:"改回 6（提示要清空）",set:function(e){e.weight.value=6},expect:""}]},{no:2,title:"重量没变就不重复提交",prop:"submitCount",file:"p3-2-2.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：submitCount`},bAnswer:"submitCount",skipReact:!0,checkFirstPaint:{name:"页面打开时还没提交过（初始值不算一次）",expect:"0"},react:function(e){e.weight.value=8},cases:[{name:"改成 8（提交一次）",set:function(e){e.weight.value=8},expect:"1"},{name:"又填 8（值没变，不重复提交）",set:function(e){e.weight.value=8},expect:"1"},{name:"改成 15（再提交一次）",set:function(e){e.weight.value=15},expect:"2"},{name:"又填 15（值没变，还是不提交）",set:function(e){e.weight.value=15},expect:"2"}]},{no:3,title:"表单里改了某一项也要响应",prop:"completeTip",file:"p3-2-3.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：completeTip`},bAnswer:"completeTip",skipReact:!0,react:function(e){e.sender.value.phone="13800138000"},cases:[{name:"只填姓名（还不完整）",set:function(e){e.sender.value.name="张三"},expect:""},{name:"再填电话（完整了）",set:function(e){e.sender.value.phone="13800138000"},expect:"寄件人信息已完整"},{name:"把电话清空（又不完整）",set:function(e){e.sender.value.phone=""},expect:""},{name:"整体换成一个完整的对象",set:function(e){e.sender.value={name:"李四",phone:"13900139000"}},expect:"寄件人信息已完整"}]},{no:4,title:"页面一打开就校验一次",prop:"overTip",file:"p3-2-4.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：overTip`},bAnswer:"overTip",skipReact:!0,checkFirstPaint:{name:"页面一打开就提示超重（客户没改过）",expect:"超重，需拆分包裹"},react:function(e){e.weight.value=6},cases:[{name:"改成 6（不超重了）",set:function(e){e.weight.value=6},expect:""},{name:"改成 12（又超重）",set:function(e){e.weight.value=12},expect:"超重，需拆分包裹"}]},{no:5,title:"记下每一次重量调整",prop:"lastChange",file:"p3-2-5.html",kind:"watch",codeTemplate:`<!DOCTYPE html>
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

模板里写：lastChange`},bAnswer:"lastChange",skipReact:!0,react:function(e){e.weight.value=5},cases:[{name:"12 改成 8",set:function(e){e.weight.value=8},expect:"12kg → 8kg"},{name:"8 改成 5",set:function(e){e.weight.value=5},expect:"8kg → 5kg"},{name:"5 改成 15",set:function(e){e.weight.value=15},expect:"5kg → 15kg"}]}],ae=[{no:1,title:"加一个「费用明细」选项卡",kind:"component",file:"p4-2-1.html",targetSrc:"/previews/p4-2-module1.html",prop:"currentComp",holeTip:"切换变量 current、组件名换算 currentComp、把「费用明细」加进 tabs（TODO_A）；切换占位（TODO_B）；注册费用明细组件（TODO_E）",needE:!0,regTip:"在 TODO_E 处写 app.component('fee-detail', FeeDetail);",codeTemplate:`<!DOCTYPE html>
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
app.component('fee-detail', FeeDetail);`},check:async function(e,x,O){const a=[],r=x.querySelectorAll(".tabs button"),s=function(o){return!!x.querySelector(".panel ."+o)},f=function(){return["info","track","fee"].filter(s).length},c=function(o){for(let d=0;d<r.length;d++)if((r[d].textContent||"").indexOf(o)!==-1)return r[d];return null};a.push({name:"标签栏渲染出 3 个按钮",ok:r.length===3,detail:r.length===3?"三个标签都在":"现在有 "+r.length+" 个按钮：检查 tabs 里有没有加费用明细"}),a.push({name:"初始只显示「基本信息」",ok:s("info")&&!s("track")&&!s("fee"),detail:s("info")?"初始面板正确":"初始没有显示基本信息：检查 current 初值是不是 info，以及面板里有没有写 <component :is>"});const b=c("费用明细");b&&b.click(),await O(),a.push({name:"点「费用明细」能切到费用面板",ok:!s("info")&&s("fee"),detail:s("fee")?"已切到费用明细":"点了没切过去：检查 currentComp 是否找到 fee-detail，以及 fee-detail 有没有注册"});const i=c("物流轨迹");return i&&i.click(),await O(),a.push({name:"点「物流轨迹」能切回轨迹",ok:!s("fee")&&s("track"),detail:s("track")?"已切回物流轨迹":"点了没切回：检查 current 是否跟着按钮改变"}),a.push({name:"同一时间只显示一块面板",ok:f()===1,detail:f()===1?"面板互斥正常":"现在同时显示了 "+f()+" 块：切换应该用 <component :is>，不要用 v-if 把多块都放进去"}),{checks:a}}},{no:2,title:"再加一个「电子回单」选项卡",kind:"component",file:"p4-2-2.html",targetSrc:"/previews/p4-2-module2.html",prop:"currentComp",holeTip:"往 tabs 里加「电子回单」（TODO_A）；注册电子回单组件（TODO_E）",needE:!0,regTip:"在 TODO_E 处写 app.component('e-receipt', EReceipt);",codeTemplate:`<!DOCTYPE html>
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

app.component('e-receipt', EReceipt);`},check:async function(e,x,O){const a=[],r=x.querySelectorAll(".tabs button"),s=function(d){return!!x.querySelector(".panel ."+d)},f=function(){return["info","track","fee","receipt"].filter(s).length},c=function(d){for(let v=0;v<r.length;v++)if((r[v].textContent||"").indexOf(d)!==-1)return r[v];return null};a.push({name:"标签栏渲染出 4 个按钮",ok:r.length===4,detail:r.length===4?"四个标签都在":"现在有 "+r.length+" 个按钮：检查 tabs 里有没有加电子回单"}),a.push({name:"初始只显示「基本信息」",ok:s("info")&&f()===1,detail:s("info")?"初始面板正确":"初始没有显示基本信息"});const b=c("电子回单");b&&b.click(),await O(),a.push({name:"点「电子回单」能切到回单面板",ok:!s("info")&&s("receipt"),detail:s("receipt")?"已切到电子回单":"点了没切过去：检查 tabs 里 receipt 的 comp 是不是 e-receipt，以及有没有注册"});const i=c("费用明细");i&&i.click(),await O(),a.push({name:"点「费用明细」能切回去",ok:!s("receipt")&&s("fee"),detail:s("fee")?"已切到费用明细":"点了没切过去：检查原有标签是否被破坏"});const o=c("物流轨迹");return o&&o.click(),await O(),a.push({name:"原来的「物流轨迹」仍然正常",ok:!s("fee")&&s("track"),detail:s("track")?"原有标签正常":"原有标签被破坏了：检查有没有改动切换逻辑"}),a.push({name:"同一时间只显示一块面板",ok:f()===1,detail:f()===1?"面板互斥正常":"同时显示了 "+f()+" 块"}),{checks:a}}},{no:3,title:"切走再切回，备注还在",kind:"component",file:"p4-2-3.html",targetSrc:"/previews/p4-2-module3.html",prop:"remark",holeTip:"remark 状态（TODO_A）、备注输入框（TODO_B）、keep-alive 包住切换占位（TODO_D）",codeTemplate:`<!DOCTYPE html>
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
<keep-alive><component :is="currentComp"></component></keep-alive>`},check:async function(e,x,O){const a=[],r=x.querySelectorAll(".tabs button"),s=function(i){return!!x.querySelector(".panel ."+i)},f=function(){return["info","track","fee","receipt"].filter(s).length},c=x.querySelector(".panel .remark"),b=function(i){for(let o=0;o<r.length;o++)if((r[o].textContent||"").indexOf(i)!==-1)return r[o];return null};if(a.push({name:"基本信息里有备注输入框",ok:!!c,detail:c?"找到 .remark 输入框":'没找到 .remark：检查 TODO_B 的 input 有没有写 class="remark"'}),a.push({name:"四个标签都还在",ok:r.length===4,detail:r.length===4?"标签完整":"标签数量变少了，检查有没有改动 tabs"}),c){c.value="测试备注",c.dispatchEvent(new Event("input",{bubbles:!0})),await O();const i=b("费用明细");i&&i.click(),await O();const o=b("基本信息");o&&o.click(),await O();const d=x.querySelector(".panel .remark");a.push({name:"切走再切回，备注还在",ok:!!d&&d.value==="测试备注",detail:d&&d.value==="测试备注"?"备注被保留：keep-alive 生效":"备注丢了：面板里是不是没有用 <keep-alive> 包住 <component>"})}return a.push({name:"同一时间只显示一块面板",ok:f()===1,detail:f()===1?"面板互斥正常":"同时显示了 "+f()+" 块"}),{checks:a}}}],ie=[{no:1,title:"把运单数据传给卡片",kind:"component",file:"p4-3-1.html",targetSrc:"/previews/p4-3-module1.html",prop:"waybill",holeTip:"子组件声明 props（TODO_A）、模板里用 waybill 的字段显示数据（TODO_B）、父组件标签上用 :waybill 传值（TODO_C）",codeTemplate:`<!DOCTYPE html>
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
<waybill-card :waybill="waybill"></waybill-card>`},check:async function(e,x,O){const a=[],r=function(){return x.querySelectorAll(".waybill-card")},s=function(o){const d=r()[o];return d?d.textContent:""},f=r().length;a.push({name:"渲染出 1 张运单卡",ok:f===1,detail:f===1?"卡片已出现":f===0?"一张卡都没有：先看 TODO_C 有没有写组件标签，再看 TODO_A 的 props 声明":"现在有 "+f+" 张，卡片外层 class 要用 waybill-card"});const c=s(0);a.push({name:"卡片显示运单号 WX20261201001",ok:c.indexOf("WX20261201001")!==-1,detail:c.indexOf("WX20261201001")!==-1?"运单号已显示":"没读到运单号：模板里用 {{ waybill.no }} 取数据，别把文字写死"}),a.push({name:"卡片显示收件人「张明」",ok:c.indexOf("张明")!==-1,detail:c.indexOf("张明")!==-1?"收件人已显示":"没读到收件人：模板里用 {{ waybill.receiver }} 取数据"}),a.push({name:"卡片显示状态「待揽收」",ok:c.indexOf("待揽收")!==-1,detail:c.indexOf("待揽收")!==-1?"状态已显示":"没读到状态：模板里用 {{ waybill.status }} 取数据"});let b=!1,i="没找到父组件的 waybill 数据";try{const o=e.__test__;o&&o.waybill&&o.waybill.value&&(o.waybill.value.receiver="李娜",await O(),b=s(0).indexOf("李娜")!==-1,i=b?"父组件数据一变，卡片立即跟着更新":"改了父组件的数据，卡片没跟着变：模板里可能把文字写死了，应该绑定 waybill 的字段")}catch(o){i="检查时出错："+(o&&o.message?o.message:o)}return a.push({name:"改父组件数据，卡片跟着更新",ok:b,detail:i}),{checks:a}}},{no:2,title:"用 v-for 渲染运单列表",kind:"component",file:"p4-3-2.html",targetSrc:"/previews/p4-3-module2.html",prop:"waybills",holeTip:"父组件模板里的 v-for 列表渲染（TODO_A）：循环 waybills、写 :key、把每一项用 :waybill 传给卡片",codeTemplate:`<!DOCTYPE html>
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

检查三处：v-for 循环的是 waybills；:key 用 item.no；:waybill 传的是 item（不是 waybills）。`},check:async function(e,x,O){const a=[],r=function(){return x.querySelectorAll(".waybill-card")},s=function(o){const d=r()[o];return d?d.textContent:""},f=r().length;a.push({name:"渲染出 3 张运单卡",ok:f===3,detail:f===3?"三张卡都出现了":"现在有 "+f+" 张：检查 TODO_A 的 v-for 是否循环 waybills"});const c=s(0),b=s(1),i=s(2);return a.push({name:"第 1 张显示张明的运单",ok:c.indexOf("WX20261201001")!==-1&&c.indexOf("张明")!==-1,detail:c.indexOf("WX20261201001")!==-1&&c.indexOf("张明")!==-1?"第 1 张数据正确":"第 1 张读到："+(c||"空")+"，检查 :waybill 是否传的 item"}),a.push({name:"第 2 张显示李娜的运单",ok:b.indexOf("WX20261201002")!==-1&&b.indexOf("李娜")!==-1,detail:b.indexOf("WX20261201002")!==-1&&b.indexOf("李娜")!==-1?"第 2 张数据正确":"第 2 张读到："+(b||"空")+"，三张卡是不是显示成了同一条数据"}),a.push({name:"第 3 张显示王芳的运单",ok:i.indexOf("WX20261201003")!==-1&&i.indexOf("王芳")!==-1&&i.indexOf("已签收")!==-1,detail:i.indexOf("WX20261201003")!==-1&&i.indexOf("王芳")!==-1&&i.indexOf("已签收")!==-1?"第 3 张数据正确":"第 3 张读到："+(i||"空")+"，检查每条数据是否都传给了自己的卡片"}),{checks:a}}}];window.LEVELS_BY_SECTION={"p3-1":Q,"p3-2":ne,"p3-3":ee,"p4-1":te,"p4-2":ae,"p4-3":ie};window.LEVELS=window.LEVELS_BY_SECTION["p3-1"];window.LEVEL_TALK={"p3-1":["第 1 关来了！这关要解决一个很常见的问题：单选框拿到的是代号，面单上却要显示中文。",'第 2 关：把省份和详细地址拼成面单上的目的地。省份没选时，面单上也要显示详细地址；省份和地址都没填，才显示"未填写"。',"第 3 关：算运费。首重 + 续重，重量超一点点也要多算一公斤的钱。","第 4 关：把刚才的运费算账过程，写成一句人能看懂的话。","第 5 关：勾了哪些增值服务，就把它们的价格加在一起。","最后一关：把运费和服务费加起来得到总费用。这一关要用到前面两个计算属性。"],"p3-2":["第 1 关：客户改重量，面单上要跟着出现超重提醒。用 watch 盯住 weight，回调里改 overTip。这里有个最常见的坑：第一个参数写 weight，不是 weight.value——写了 .value 就悄悄失效，页面一动不动。","第 2 关：重量每改一次就要提交一次，但重复填同一个值不该重复提交。Vue 的 watch 自己就会跳过同一个值，所以这关不用写判断，别画蛇添足。","第 3 关：寄件人是一个对象，客户改的是对象里面的属性。默认的 watch 只盯对象本身换没换，看不到里面动了，得加 { deep: true } 才看得进去。",'第 4 关：这一单是从后台带进来的，一打开就是 12kg，客户没动过输入框。可 watch 默认只在"变了"的时候才触发，首屏根本不会跑。加 { immediate: true } 让它建立的那一刻先执行一次。','最后一关：要记下"改之前 → 改之后"。回调的两个参数是新值和旧值，顺序是 (n, o)，写反了记录就变成倒着的——这是这一节最高频的 bug。'],"p3-3":['第 1 关：onMounted 是"页面渲染完成后自动执行"的钩子。你要在里面把"上次寄件人"的信息重新带出来，让用户不用每次重填。','第 2 关：数据一变，页面重新渲染完成，onUpdated 就会触发一次。这关用计数器记录"件数改动了几次"，顺便看清一个坑：计数器自己也是响应式数据，直接在里面 ++ 会无限触发，得先判断件数有没有变。','第 3 关：onMounted 里启动一个 setInterval 让时钟每秒跳一次。注意：组件被卸载时（比如点"离开寄件页"）必须用 clearInterval 清掉，否则即使组件没了定时器还在后台跑，这叫"内存泄漏"。'],"p4-1":["第 1 关：先把「一张运单卡」写成一个组件对象——setup 造一份「待揽收」的状态，template 指向写好的模板，再把它注册成 waybill-card 标签，页面上写一次标签就能看到这张卡。","第 2 关：注册上一关已经练过了，这一关只做一件事——组件登记了一次，标签写几个就复用它几次，三张卡各管各的状态。","第 3 关：这是难点。先把列表组件注册成 waybill-list 标签，让它出现在页面上；再让它把运单卡只登记给自己——列表里两张卡正常，根组件里那一行同样的标签没登记，就显示不出来。谁登记，谁才能用。"],"p4-2":["第 1 关：运单详情页已经有两个标签了。这一关要加第三个「费用明细」，同时把切换逻辑补全：一个变量记住当前选谁，一个占位标签按变量放组件。","第 2 关：这一关不写切换逻辑，只做两件事——往 tabs 里加「电子回单」、注册对应组件。做完你会发现，加一个标签真的只加一项。","第 3 关：给基本信息加一个备注框，再用 keep-alive 包住切换占位。切到别的标签再切回来，备注要还在——这就是缓存组件状态。"],"p4-3":["第 1 关：卡片自己不造数据，数据在父组件。你要做三件事：子组件声明 props 接收 waybill、模板里用 waybill 的字段显示、父组件标签上用 :waybill 把数据递进去。",'第 2 关：一条数据变成三条。用 v-for 让同一行标签按数组长度重复，再用 :key 区分每一项、:waybill="item" 把当前这一条交给卡片。']};window.Runner=function(){let e=null,x=null;function O(t){e=t}function a(t){return fetch("/levels/"+t,{cache:"no-store"}).then(function(p){if(!p.ok)throw new Error("关卡文件读取失败");return p.text()})}function r(){return x||(x=fetch("/vue.global.js").then(function(t){return t.text()})),x}function s(t,p,h,w,_,m){return t.split("/*__BLANK_A__*/").join(p||"").split("__BLANK_B__").join(h||"").split("__BLANK_C__").join(w||"").split("__BLANK_D__").join(_||"").split("__BLANK_E__").join(m||"")}function f(t){let p=String(t||"");return p=p.replace(/<script\b[^>]*\bsrc\s*=\s*["'][^"']*vue\.global\.js[^"']*["'][^>]*>\s*<\/script>/gi,""),p=p.replace(/<script(?![^>]*\bsrc\s*=)(?![^>]*\btype\s*=)[^>]*>/gi,'<script type="text/plain" id="boot">'),p}function c(t,p,h,w,_,m,D){return D&&String(D).indexOf("<html")!==-1?Promise.resolve(f(D)):a(t.file).then(function(u){return s(u,p,h,w,_,m)})}function b(t,p,h,w,_,m,D){return Promise.all([c(t,p,h,w,_,m,D),r()]).then(function(u){const A=u[0],H=u[1];return new Promise(function(F){let z=!1;const j=setTimeout(function(){z||(z=!0,F({ok:!1,message:"页面加载超时，检查一下代码有没有死循环"}))},5e3);e.onload=function(){setTimeout(function(){if(!z){z=!0,clearTimeout(j);try{const T=e.contentWindow;if(T.eval(H),T.Vue&&typeof T.Vue.createApp=="function"){const k=T.Vue.createApp;T.Vue.createApp=function(S){if(S&&typeof S.setup=="function"){const L=S.setup;S.setup=function(){const N=L.apply(this,arguments);if(N&&typeof N=="object"){const U={};Object.keys(N).forEach(function(y){U[y]=N[y]}),T.__test__=U}return N}}return k.apply(this,arguments)}}const M=e.contentDocument.getElementById("boot");if(!M)throw new Error("页面里没有找到启动脚本");T.eval(M.textContent),F({ok:!0})}catch(T){F({ok:!1,message:T&&T.message?T.message:String(T)})}}},20)},e.removeAttribute("srcdoc"),e.srcdoc=A})})}function i(t){return String(t??"").replace(/¥/g,"").replace(/\u3000/g," ").replace(/\s+/g," ").trim()}function o(t){return i(t).replace(/（/g,"(").replace(/）/g,")").replace(/：/g,":").replace(/，/g,",").replace(/、/g,",").replace(/[×✕✖＊*]/g,"x").replace(/／/g,"/").replace(/＋/g,"+").replace(/\s+/g,"").replace(/[，,、：:；;（）()「」“”‘’？！?!]/g,"")}function d(t,p){const h=i(t),w=i(p);if(h===w||h!==""&&o(h)===o(w))return!0;const _=Number(h),m=Number(w);return h!==""&&w!==""&&isFinite(_)&&isFinite(m)?Math.abs(_-m)<1e-6:!1}function v(t){const p=i(t).match(/[0-9]+(?:\.[0-9]+)?/g);return p?p.map(Number):[]}function E(t,p){if(d(p,t.expect))return{ok:!0,why:""};if(typeof t.min=="number"){const m=v(p);return m.length?m[0]<t.min?{ok:!1,why:"时钟还没走起来（读到 "+m[0]+"，至少要 "+t.min+"）"}:{ok:!0,why:""}:{ok:!1,why:"没读到数字，时钟还没开始走"}}if(!t.numbers||!t.numbers.length)return{ok:!1,why:"说法和期望不一致"};const h=v(p);if(h.length!==t.numbers.length)return{ok:!1,why:"数字个数对不上（你写了 "+h.length+" 个，应为 "+t.numbers.length+" 个）"};for(let m=0;m<h.length;m++)if(Math.abs(h[m]-t.numbers[m])>1e-6)return{ok:!1,why:"第 "+(m+1)+" 个数字应为 "+t.numbers[m]+"，你写的是 "+h[m]};const w=o(p),_=(t.words||[]).filter(function(m){return w.indexOf(o(m))===-1});return _.length?{ok:!1,why:"缺了这些信息："+_.join("、")}:{ok:!0,why:""}}function V(t,p,h,w,_,m,D){return b(t,p,h,w,_,m,D)}async function Z(t,p,h,w,_,m,D){const u=[],A=[],H=!!(D&&t.codeTemplate&&String(D).replace(/\s+/g,"")!==String(t.codeTemplate).replace(/\s+/g,"")),F=t.regKey||"E",z=t.tagKey||"D",j=t.blockKey||"B",T={A:p,B:h,C:w,D:_,E:m},M=function(n){const B=new RegExp("(?:<!--|//)\\s*TODO_"+n+"\\s*([^\\n]*?)\\s*(?:-->)?\\s*\\n").exec(String(D||""));if(!B||!B[1])return"";const Y=String(B[1]).replace(/-->$/,"").replace(/[：:]\s*$/,"").trim();return Y.length>=4?Y.slice(0,60):""},k={};if(j!=="A"){const n=i(p)!=="",B=M("A");k.A={ok:n,skip:!n&&H,name:"TODO_A 的核心代码还没写",done:"TODO_A 的核心代码已填写",detail:B||"先写这一关最前面的状态 / 切换逻辑，后面的模板和注册都要引用它"}}if(t.needC){const n=i(w)!=="";k.C={ok:n,name:"模板引用 id 还没填（TODO_C）",done:"模板引用 id 已填写",detail:n?"已引用：# "+i(w):"组件对象里的 template 还写着 '#TODO_C'，换成上面 <template> 标签的 id"}}if(t.needB){const n=i(h)!=="";k[j]={ok:n,name:"页面里的组件内容还没写（TODO_"+j+"）",done:"页面里的组件内容已填写",detail:n?"已写："+i(h):"按代码注释把这一块补上"}}if(t.needE){const n=/\.component\s*\(/.test(m||"");k[F]={ok:n,name:"组件还没注册（TODO_"+F+"）",done:"组件已注册",detail:n?"已注册："+i(m):t.regTip||"写一行 app.component(...) 把组件登记成标签"}}if(t.needD){const n=i(_)!=="";k[z]={ok:n,name:"页面里还没写组件标签（TODO_"+z+"）",done:"页面里已写组件标签",detail:n?"已写："+i(_):t.tagTip||"在根模板里写一行组件标签"}}const S={},L=/TODO_([A-Z])(?![A-Z0-9_])/g;let N;for(;(N=L.exec(String(D||"")))!==null;)S[N[1]]=1;const U=function(n){const B=i(T[n])!=="",Y=M(n);return{ok:B,name:"TODO_"+n+" 还没写",done:"TODO_"+n+" 已填写",detail:B?"已填写":Y?"这一处要做的："+Y:"按代码里 TODO_"+n+" 的注释把这一处补上"}},y=[];k.A&&y.push(k.A),t.needC&&k.C&&y.push(k.C),t.needB&&k[j]&&y.push(k[j]),["B","D","C","A","E"].forEach(function(n){S[n]&&!k[n]&&y.push(U(n))}),t.needE&&k[F]&&y.push(k[F]),t.needD&&k[z]&&y.push(k[z]);const R=y.filter(function(n){return!n.skip}),X=R.filter(function(n){return!n.ok})[0],G=R.some(function(n){return n.ok});if(!H&&(R.forEach(function(n){u.push({name:n.ok?n.done:n.name,ok:!!n.ok,detail:n.detail})}),!G))return{passed:!1,checks:u,cases:A,failReason:X?"本关共 "+R.length+" 处要写，第一步是「"+X.name+"」："+X.detail:"代码区还是空的，先把这一关要写的代码补上"};const I=await b(t,p,h,w,_,m,D);if(!I.ok)return u.push({name:"代码能正常运行",ok:!1,detail:I.message}),{passed:!1,checks:u,cases:A,failReason:"代码没能运行起来："+I.message};u.push({name:"代码能正常运行",ok:!0,detail:"页面已成功挂载"});const q=e.contentWindow,K=e.contentDocument,$=function(){return new Promise(function(n){setTimeout(n,40)})};let W={checks:[],cases:[]};try{typeof t.check=="function"&&(W=await t.check(q,K,$))}catch(n){u.push({name:"检查过程出错",ok:!1,detail:String(n&&n.message?n.message:n)})}(W.checks||[]).forEach(function(n){u.push(n)}),(W.cases||[]).forEach(function(n){A.push(n)});const l=u.filter(function(n){return!n.ok})[0],g=A.filter(function(n){return!n.ok})[0],C=!l&&!g;let P="";return C||(l?P=l.name+(l.detail?"："+l.detail:""):g&&(P="「"+g.name+"」："+(g.detail||""))),{passed:C,checks:u,cases:A,failReason:P}}async function J(t,p,h,w,_,m,D){if(t.kind==="component")return Z(t,p,h,w,_,m,D);const u=[],A=[];if(!!!(D&&t.codeTemplate&&String(D).replace(/\s+/g,"")!==String(t.codeTemplate).replace(/\s+/g,""))){const l=i(p)!=="",g=i(h)!=="";if(u.push({name:l?"TODO_A 的核心代码已填写":"TODO_A 的核心代码还没写",ok:l,detail:l?"已填写":"先写这一关的计算属性 / 侦听器 / 生命周期钩子，模板要显示的结果靠它算出来"}),u.push({name:g?"模板绑定处已填写":"模板绑定处还没填（TODO_B）",ok:g,detail:g?"已填写："+i(h):"那里只需要写属性名，比如 "+t.prop}),!l)return{passed:!1,checks:u,cases:A,failReason:"本关共 "+(g?1:2)+" 处要写，第一步是「TODO_A 的核心代码还没写」：先写这一关的核心代码，模板显示什么由它决定"};if(!g)return{passed:!1,checks:u,cases:A,failReason:"模板绑定处（TODO_B）还没填，只需要写属性名，比如 "+t.prop}}const F=await b(t,p,h,w,_,m,D);if(!F.ok)return u.push({name:"代码能正常运行",ok:!1,detail:F.message}),{passed:!1,checks:u,cases:A,failReason:"代码没能运行起来："+F.message};const z=e.contentWindow,j=e.contentDocument,T=z.__test__;if(!T)return u.push({name:"代码能正常运行",ok:!1,detail:"__test__ 未挂载"}),{passed:!1,checks:u,cases:A,failReason:"页面没有正常启动，可能有语法错误，先看控制台第一条红字"};u.push({name:"代码能正常运行",ok:!0,detail:"页面已成功挂载"});const M=!!(t.checkMounted||t.checkUpdated||t.checkUnmounted),k=t.kind==="watch",S=M||k?"变量":"计算属性";if(T.missing)return u.push({name:"找到名为 "+t.prop+" 的"+S,ok:!1,detail:"没有找到 "+t.prop+"，检查变量名有没有拼错"}),{passed:!1,checks:u,cases:A,failReason:"没有找到名为 "+t.prop+" 的"+S+"，检查一下变量名是否写对"};u.push({name:"找到名为 "+t.prop+" 的"+S,ok:!0,detail:"变量名正确"});const L=function(){const l=j.querySelector('[data-check="'+t.prop+'"]');return l?l.textContent.trim():""},N=function(){return new Promise(function(l){setTimeout(l,30)})};let U=null;t.checkFirstPaint&&(U=L());let y=!!t.skipReact;if(!t.skipReact){try{t.cases[0].set(T),await N();const l=L();t.react(T);const g=t.waitAfterReact||30;await new Promise(function(P){setTimeout(P,g)});const C=L();y=l!==C}catch{y=!1}u.push({name:"数据变了，结果会跟着变",ok:y,detail:y?"改动依赖后页面同步更新":"改动数据后结果没变，检查一下钩子有没有写对"})}const R=/onMounted\s*[<(]/.test(p||""),X=/onUpdated\s*[<(]/.test(p||""),G=/onUnmounted\s*[<(]/.test(p||""),I=/computed\s*[<(]/.test(p||"");if(M){let l=t.checkMounted?"onMounted":"";t.checkUpdated&&(l=(l?l+" + ":"")+"onUpdated"),t.checkUnmounted&&(l=(l?l+" + ":"")+"onUnmounted");const g=!t.checkMounted||R,C=!t.checkUpdated||X,P=!t.checkUnmounted||G,n=g&&C&&P;u.push({name:"使用生命周期钩子（"+l+"）",ok:n||y,detail:n?"已使用 "+l:y?"没匹配到钩子名，但行为正确":"挖空 A 里没有出现对应钩子"})}else if(k){const l=/watch\s*[<(]/.test(p||"")||/watchEffect\s*[<(]/.test(p||"");u.push({name:"用 watch 创建侦听器",ok:l,detail:l?"已使用 watch(":y?"没匹配到 watch(，但行为正确":"挖空 A 里没有出现 watch("})}else u.push({name:"用 computed 创建计算属性",ok:I||y,detail:I?"已使用 computed(":y?"没匹配到 computed(，但行为符合计算属性":"挖空 A 里没有出现 computed("});if(t.requireRefs&&t.requireRefs.length){const l=(p||"").replace(/\s+/g,""),g=t.requireRefs.filter(function(C){return l.indexOf(C.replace(/\s+/g,""))===-1});u.push({name:"引用了 postage 和 serviceFee",ok:g.length===0||y,detail:g.length===0?"两个计算属性都引用到了":y?"没匹配到关键字，但结果会随依赖变化，建议直接引用 postage.value / serviceFee.value":"缺少："+g.join("、")})}let q=!0,K="";if(t.checkFirstPaint){const l=t.checkFirstPaint,g=E(l,U||"");A.unshift({name:l.name,ok:g.ok,actual:U||"",expect:l.expect}),g.ok||(q=!1,K="「"+l.name+"」：你显示「"+(U||"（空）")+"」，期望「"+l.expect+"」")}for(let l=0;l<t.cases.length;l++){const g=t.cases[l];let C="";try{g.set(T);const B=t.waitAfterReact||30;await new Promise(function(Y){setTimeout(Y,B)}),C=L()}catch{C="（运行出错）"}const P=E(g,C),n=P.ok;A.push({name:g.name,ok:n,actual:C,expect:g.expect}),!n&&q&&(q=!1,K="「"+g.name+"」：你显示「"+C+"」，期望「"+g.expect+"」"+(P.why?"（"+P.why+"）":""))}const $=y&&q;let W="";return $||(y?W=K:M?W="改动数据后结果没变，说明钩子没把数据写到页面上，检查 onMounted / onUpdated 里有没有给模板用的变量赋值":k?W="改动数据后结果没变，说明侦听器没生效。检查 watch 的第一个参数写的是不是 ref 本身（写成 weight.value 就再也盯不上了）":W="改动数据后结果没变，这说明它不是计算属性（普通变量不会跟着数据变化）"),{passed:$,checks:u,cases:A,failReason:W}}return{bind:O,renderInto:V,evaluate:J,same:d,caseMatches:E}}();
