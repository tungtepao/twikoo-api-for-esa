# twikoo api for esa

开源个人博客评论插件twikoo的阿里云esa部署版本

[twikoo](https://github.com/twikoojs/twikoo)

## 阿里云ESA部署

1.  创建一个esa函数
2.  配置一个环境变量，变量值是你新建的KV存储的namespace

![lv](docs/images/4.png)

3. 编译与部署

A. 使用esa编译部署

```bash
# 1. 
pnpm install

# 2.
pnpm build

# 3. 
esa delploy
```

B. 使用阿里云esa关联github仓库自动部署

## 二次开发

目前twikoo的后端部署，除了独立服务器部署外，还有很多云函数的部署，从腾讯云、到vercel,还有cf workers，唯独没用esa的函数部署。

所以想借着这次esa大赛的机会，尝试一下使用esa函数来部署twikoo后端代码。

### 代码结构简单说明

1. 使用itty-router管理路由

itty-router是一个超轻量级的专门用于serverless的路由库，本项目也选择用其来管理路由

2. kv存储

考虑将数据直接存储在阿里云KV中，可以实现轻量级的存储，对应大部分普通用户的评论详细存储，足够了。

但是阿里云并没有提供ts的定义，只能自己猜了一个： esakv.ts





### 本项目由阿里云ESA提供加速、计算和保护

![aliyun](docs/images/aliyun.png)