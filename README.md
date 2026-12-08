# Android 手机设置指南

仅包含 USB 设置指南。直接用浏览器打开 `dist/index.html` 即可使用，无需连接手机或启动服务器。样式、品牌数据与脚本已内嵌，默认步骤也已写入 HTML。

需要通过 HTTP 预览时，在本目录运行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

打开 http://127.0.0.1:4173/ 。

- `dist/brands.js`：8 类品牌的菜单、系统差异和特殊开关。
- `dist/guide.js`：品牌选择与 USB 步骤渲染。
- `dist/app.js`：品牌切换、完成进度与 USB 排障弹窗。
- `dist/styles.css`：桌面侧栏和手机端布局。

进度按品牌保存在 localStorage，保留旧版本的 USB 进度。页面不检测或控制手机；完成勾选表示用户手动确认设置。

指南共 5 步。第五步包含 Pinky 官方最新版本的下载入口、macOS / Windows / Linux 安装包选择、手机端应用安装与体检，以及内置智能体和外部 Agent 两种开始任务的方式。旧版的四步完成记录会保留，第五步需要单独确认。

支持简体中文、英文、西班牙语。默认按照浏览器的语言优先级选择，无法匹配时使用英文；可以在页面的语言菜单中手动选择或恢复“跟随浏览器”。语言偏好单独保存在 localStorage，切换语言不会重置品牌或步骤进度。

- `dist/i18n.js`：界面翻译与浏览器语言匹配。
- `dist/brands.en.js`、`dist/brands.es.js`：英文和西语的品牌说明。

内容改编自 [DIYgod/pinky](https://github.com/DIYgod/pinky)，来源版本与改动见 [NOTICE](NOTICE)，原许可证见 [UPSTREAM-LICENSE](UPSTREAM-LICENSE)。

修改 `index.template.html` 或上述源文件后重新生成单页：

```sh
node build.mjs
```

运行翻译完整性和语言匹配检查：

```sh
npm test
```

## GitHub Pages

发布内容为 `dist/`，通过 `gh-pages` 分支的根目录发布；`main` 保留完整源码。`dist/.nojekyll` 用于直接托管静态文件。

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch → gh-pages → / (root)**。账号套餐需要支持当前仓库的可见性。
