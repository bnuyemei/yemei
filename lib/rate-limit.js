/**
 * 内存滑动窗口限流器
 * - 单进程计数（扣子多实例部署时各实例独立计数，课堂规模够用，且不会误杀）
 * - 不依赖外部存储，零配置，重启即清空
 *
 * 用法：
 *   const limiter = createLimiter(60 * 1000, 15); // 窗口60秒，最多15次
 *   const r = limiter.check('stu:123');
 *   if (!r.allowed) -> 429, Retry-After: r.retryAfter
 */
function createLimiter(windowMs, max) {
    const buckets = new Map(); // key -> number[]（时间戳升序）

    function sweep(key, now) {
        const arr = buckets.get(key);
        if (!arr) return [];
        const cut = now - windowMs;
        while (arr.length && arr[0] <= cut) arr.shift();
        if (!arr.length) buckets.delete(key);
        return arr;
    }

    return {
        check: function (key) {
            const now = Date.now();
            const arr = sweep(key, now);
            if (arr.length >= max) {
                const retryAfter = Math.ceil((arr[0] + windowMs - now) / 1000);
                return { allowed: false, retryAfter: Math.max(1, retryAfter) };
            }
            arr.push(now);
            buckets.set(key, arr);
            return { allowed: true };
        }
    };
}

module.exports = { createLimiter };
