# Android 手机设置指南

静态网页，无构建步骤或运行依赖。在本目录运行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

打开 http://127.0.0.1:4173/ 。ES modules 需要通过 HTTP 访问，不能直接双击 HTML。

- `dist/brands.js`：8 类品牌的菜单、系统差异和特殊开关。
- `dist/app.js`：USB、Wi-Fi、Tailscale 指南，完成进度与排障弹窗。
- `dist/styles.css`：桌面侧栏和手机端布局。

进度按品牌及连接方式保存在 localStorage；配对 IP 和配对码不保存。Wi-Fi 表单只校验并生成 `adb pair` 命令，不执行命令。网页不连接 ADB 服务，不检测或控制手机。

内容改编自 [DIYgod/pinky](https://github.com/DIYgod/pinky)，来源版本与改动见 [NOTICE](NOTICE)，原许可证见 [UPSTREAM-LICENSE](UPSTREAM-LICENSE)。

检查脚本语法：

```sh
node --check dist/app.js
node --check dist/brands.js
```
