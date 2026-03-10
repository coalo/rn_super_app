# SuperApp - React Native 0.73.1 Super App

基于 React Native 0.73.1 的超级 App 架构，支持按需加载子系统 bundle。

## 项目结构

```
rn-superapp/
├── index.js                        # 入口 -> 注册宿主 App
├── src/
│   ├── host/                       # 宿主 App
│   │   ├── App.tsx                 # 路由壳：Launcher / SubSystem 切换
│   │   ├── screens/
│   │   │   ├── LauncherScreen.tsx  # 展示所有子系统卡片
│   │   │   └── SubSystemScreen.tsx # 加载子系统后渲染其根组件
│   │   ├── services/
│   │   │   ├── BundleRegistry.ts   # 子系统元信息注册表
│   │   │   └── BundleLoader.ts     # 动态加载 bundle (native / fetch+eval 兜底)
│   │   └── components/
│   │       ├── SubSystemCard.tsx    # 子系统入口卡片
│   │       └── LoadingOverlay.tsx   # 加载遮罩
│   ├── subsystems/                 # 3 个独立子系统
│   │   ├── home/
│   │   │   ├── index.ts            # AppRegistry.registerComponent('HomeSubSystem')
│   │   │   ├── HomeApp.tsx
│   │   │   └── screens/HomeScreen.tsx
│   │   ├── shop/
│   │   │   ├── index.ts            # AppRegistry.registerComponent('ShopSubSystem')
│   │   │   ├── ShopApp.tsx
│   │   │   └── screens/ProductList.tsx
│   │   └── profile/
│   │       ├── index.ts            # AppRegistry.registerComponent('ProfileSubSystem')
│   │       ├── ProfileApp.tsx
│   │       └── screens/ProfileScreen.tsx
│   └── shared/                     # 公共类型 & 主题
│       ├── types.ts
│       └── theme.ts
├── native/
│   ├── ios/BundleLoader/           # ObjC 原生模块 (executeSourceCode)
│   │   ├── BundleLoaderModule.h
│   │   └── BundleLoaderModule.m
│   └── android/BundleLoader/       # Java 原生模块 (loadScriptFromFile)
│       ├── BundleLoaderModule.java
│       └── BundleLoaderPackage.java
├── scripts/
│   ├── module-id-factory.js        # 确定性 moduleId + 持久化
│   ├── build-base-bundle.js        # 构建基座 bundle
│   ├── build-subsystem-bundle.js   # 构建单个子系统 bundle
│   └── build-all.js                # 一键全量构建
├── metro.base.config.js            # 基座 Metro 配置 (排除 subsystems)
├── metro.subsystem.config.js       # 子系统 Metro 配置 (排除 node_modules/host/shared)
└── bundles/                        # 构建产物
    ├── base.ios.bundle             # ~836K (React + RN + 宿主)
    ├── home.ios.bundle             # ~1.8K (仅业务代码)
    ├── shop.ios.bundle             # ~3.1K
    └── profile.ios.bundle          # ~2.1K
```

## 核心机制

| 层 | 说明 |
|---|---|
| **Module ID 分区** | base=0+, home=100000+, shop=200000+, profile=300000+ — 多 bundle 共存无冲突 |
| **Bundle 拆分** | Metro `processModuleFilter` 按路径排除，子系统 bundle 不含 React/RN |
| **运行时加载** | 原生模块 `BundleLoaderModule` 将 JS bundle 注入同一 JS Context；开发模式下 fetch+eval 兜底 |
| **组件发现** | 子系统通过 `AppRegistry.registerComponent` 注册，宿主通过 `AppRegistry.getRunnable` 取出并渲染 |

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm start         # 启动 Metro dev server
npm run ios       # 运行 iOS
npm run android   # 运行 Android
```

### 构建 Bundle

```bash
# 一键构建全部 bundle (base + 3 个子系统)
npm run build:all:ios
npm run build:all:android

# 单独构建基座
npm run build:base:ios
npm run build:base:android

# 单独构建某个子系统
npm run build:sub:home
npm run build:sub:shop
npm run build:sub:profile
```

## 集成原生模块

### iOS

将 `native/ios/BundleLoader/` 目录下的 `.h` 和 `.m` 文件拖入 Xcode 项目（SuperApp target）。

### Android

1. 将 `native/android/BundleLoader/` 下的 `.java` 文件复制到 `android/app/src/main/java/com/superapp/bundleloader/`

2. 在 `MainApplication.kt` 的 `getPackages()` 中注册：

```kotlin
override fun getPackages(): List<ReactPackage> {
  val packages = PackageList(this).packages
  packages.add(com.superapp.bundleloader.BundleLoaderPackage())
  return packages
}
```

## 新增子系统

1. 在 `src/subsystems/<name>/` 下创建子系统代码
2. 入口文件调用 `AppRegistry.registerComponent('<Name>SubSystem', () => RootComponent)`
3. 在 `src/host/services/BundleRegistry.ts` 的 manifest 中添加配置（分配唯一 `moduleIdOffset`）
4. 在 `scripts/build-all.js` 的 `subsystems` 数组中添加对应条目
5. 运行 `npm run build:all:ios` 构建

## 技术栈

- React Native 0.73.1
- React 18.2.0
- Metro Bundler (多配置拆包)
- TypeScript 5.0.4
