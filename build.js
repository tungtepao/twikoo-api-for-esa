import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';

// 确保存在 dist 目录
if (!fs.existsSync('./dist')) {
  fs.mkdirSync('./dist', { recursive: true });
}

// 递归查找所有需要打包的文件（包括入口文件和其他模块文件）
function findEntryPoints(dir, baseDir = 'src') {
  const entries = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    const relativePath = path.relative(baseDir, fullPath);

    if (item.isDirectory()) {
      // 递归查找子目录
      entries.push(...findEntryPoints(fullPath, baseDir));
    } else if (item.isFile() && (item.name.endsWith('.ts') || item.name.endsWith('.js'))) {
      // 找到所有 TypeScript 和 JavaScript 文件
      // 排除 .d.ts 声明文件
      if (!item.name.endsWith('.d.ts')) {
        entries.push({
          input: fullPath,
          output: path.join('dist', relativePath.replace(/\.ts$/, '.js').replace(/\.js$/, '.js'))
        });
      }
    }
  }

  return entries;
}

// 创建 esbuild 插件，用于将项目内的相对路径模块标记为 external
function createExternalPlugin() {
  return {
    name: 'external-internal-modules',
    setup(build) {
      // 拦截所有导入路径，但排除入口文件本身
      build.onResolve({ filter: /.*/ }, (args) => {
        // 如果是入口文件（importer 为空），不处理
        if (!args.importer) {
          return undefined;
        }
        // 如果是相对路径导入（项目内的模块），标记为 external
        if (args.path.startsWith('./') || args.path.startsWith('../')) {
          return {
            path: args.path,
            external: true
          };
        }
        // 其他情况继续正常解析
        return undefined;
      });
    }
  };
}

async function build() {
  try {
    console.log('开始按模块打包到 dist 目录...');

    // 查找所有入口文件
    const entryPoints = findEntryPoints('./src');
    
    // 确保主入口文件存在
    const mainEntry = entryPoints.find(entry => entry.input === 'src/index.ts');
    if (!mainEntry) {
      entryPoints.unshift({
        input: 'src/index.ts',
        output: 'dist/index.js'
      });
    }

    console.log(`找到 ${entryPoints.length} 个模块需要打包:`);
    entryPoints.forEach(entry => {
      console.log(`  - ${entry.input} -> ${entry.output}`);
    });

    // 创建插件，用于将项目内的相对路径模块标记为 external
    const externalPlugin = createExternalPlugin();

    // 为每个模块单独打包
    const buildPromises = entryPoints.map(async (entry) => {
      const outputDir = path.dirname(entry.output);
      
      // 确保输出目录存在
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      await esbuild.build({
        entryPoints: [entry.input],
        bundle: true,
        platform: 'node',
        target: 'node24',
        format: 'esm',
        outfile: entry.output,
        // 外部 npm 包标记为 external
        external: ['itty-router'],
        // 使用插件将项目内的相对路径模块也标记为 external
        plugins: [externalPlugin],
        sourcemap: false,
        treeShaking: true,
        minify: false,
        logLevel: 'info',
        loader: {
          '.ts': 'ts'
        },
        // 确保 Node.js 模块解析正确
        resolveExtensions: ['.ts', '.js', '.json', '.node'],
        mainFields: ['module', 'main'],
        conditions: ['node', 'import']
      });

      console.log(`✅ 已打包: ${entry.output}`);
    });

    await Promise.all(buildPromises);

    console.log('\n✅ 所有模块打包完成！');
    console.log('📦 模块已按需打包到 dist 目录，支持按需加载');
    console.log('💡 每个模块都是独立的文件，可以通过 import 按需加载');
  } catch (error) {
    console.error('❌ 打包失败:', error);
    process.exit(1);
  }
}

build();