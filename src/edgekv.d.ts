declare global {
    class EdgeKV {
        constructor({ namespace: string }) { }

        /**
         * 获取存储的值
         * @param key - 键名
         * @returns 存储的值或 null
         */
        async get(key: string, options?: { type: stream | text | json | arrayBuffer }): Promise;

        /**
         * 设置存储的值
         * @param key - 键名
         * @param value - 要存储的值
         */
        async put(key: string, value: string, options?: { type: string | ReadableStream | ArrayBuffer | Response }): Promise;

        /**
         * 删除存储的值
         * @param key - 键名
         */
        async delete(key: string): Promise;

        /**
         * 列出命名空间中的所有键
         * @param namespace - 命名空间
         * @returns 键名数组
         */
        // TODO: 这个方法经过测试是我臆测出来的，恍恍惚惚哪里看到的
        async list(): Promise;
    }
    interface Console {
        alert(...args: any[]): void;
    }
};
export { };