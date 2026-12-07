// Adapted from DIYgod/pinky (Apache-2.0). See ../NOTICE and ../UPSTREAM-LICENSE.
export const brands = [
  {
    "id": "xiaomi",
    "name": "小米 · Redmi · POCO",
    "system": "HyperOS / MIUI",
    "about": "设置 › 我的设备 › 全部参数与信息",
    "tap": "OS版本",
    "aboutNote": "MIUI 系统在“我的设备 › 全部参数”里点按“MIUI版本”。国际版系统在“设置 › 关于手机”里。",
    "dev": "设置 › 更多设置 › 开发者选项",
    "note": "这两个开关都要联网向小米核验，手机需要联网，也可能要求插入 SIM 卡。不需要关闭“系统优化”。",
    "always": "一律允许使用这台计算机进行调试",
    "allow": "允许",
    "switches": [
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      },
      {
        "name": "USB调试（安全设置）",
        "why": "让 Pinky 能点按、输入并开启手机上的 Pinky。手机会连续显示三页警告，每页要等 5 秒。开启后请重启手机，重启后才生效。",
        "off": false,
        "path": ""
      },
      {
        "name": "USB安装",
        "why": "让 Pinky 能安装手机上的 Pinky。需要登录小米账号。之后每次安装手机都会询问，请在 10 秒内点按“继续安装”。",
        "off": false,
        "path": ""
      }
    ]
  },
  {
    "id": "oppo",
    "name": "OPPO · 一加 · 真我",
    "system": "ColorOS / OxygenOS / realme UI",
    "about": "设置 › 关于本机 › 版本信息",
    "tap": "版本号",
    "aboutNote": "较旧的版本在“设置 › 关于手机 › 版本信息”里。",
    "dev": "设置 › 系统与更新 › 开发者选项",
    "note": "ColorOS 13、14 的“开发者选项”在“设置 › 其他设置”的底部，也可以在设置顶部搜索。如果手机询问 USB 的用途，选择“文件传输”。",
    "always": "一律允许使用这台计算机进行调试",
    "allow": "允许",
    "switches": [
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      },
      {
        "name": "禁止权限监控",
        "why": "让 Pinky 能开启手机上的 Pinky。它在“开发者选项”的最底部，开启后请重启手机。ColorOS 16 起，中文界面里没有这一项：把系统语言临时切换成英文，打开“Disable system optimization”，在提示中点按“Turn on anyway”，再切回中文，开关会保持开启。",
        "off": false,
        "path": ""
      }
    ]
  },
  {
    "id": "vivo",
    "name": "vivo · iQOO",
    "system": "OriginOS / Funtouch OS",
    "about": "设置 › 关于手机 › 版本信息",
    "tap": "软件版本号",
    "aboutNote": "OriginOS 3 在“设置 › 系统管理 › 关于手机 › 版本信息”里。也可以在拨号盘输入 *#*#7777#*#* 直接打开开发者选项。",
    "dev": "设置 › 系统管理与升级 › 开发者选项",
    "note": "开发者选项开着时，通知栏会常驻一条通知，不要点它，点了会退出开发者模式。Pinky 安装手机上的 Pinky 时，请在手机上确认安装。",
    "always": "一律允许使用这台计算机进行调试",
    "allow": "允许",
    "switches": [
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      }
    ]
  },
  {
    "id": "honor",
    "name": "荣耀",
    "system": "MagicOS",
    "about": "设置 › 关于手机",
    "tap": "版本号",
    "aboutNote": "只有机主能打开开发人员选项，子用户和隐私空间中不行。",
    "dev": "设置 › 系统和更新 › 开发人员选项",
    "note": "如果手机询问 USB 的用途，选择“传输文件”。",
    "always": "始终允许这台计算机进行调试",
    "allow": "确定",
    "switches": [
      {
        "name": "仅充电模式下允许ADB调试",
        "why": "请先开启它：否则荣耀手机会在一段时间后或拔线后自动关闭“USB 调试”。",
        "off": false,
        "path": ""
      },
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      }
    ]
  },
  {
    "id": "huawei",
    "name": "华为",
    "system": "HarmonyOS / EMUI",
    "about": "设置 › 关于手机",
    "tap": "HarmonyOS 版本",
    "aboutNote": "EMUI 系统点按“版本号”。运行 HarmonyOS 5 及以后版本（HarmonyOS NEXT）的手机没有 Android，也没有供 Android 使用的 USB 调试，Pinky 无法使用。只有机主能打开开发人员选项，子用户、隐私空间和学生模式中不行。",
    "dev": "设置 › 系统和更新 › 开发人员选项",
    "note": "如果手机询问 USB 的用途，选择“传输文件”。如果安装手机上的 Pinky 被拦截，请在“设置 › 系统和更新 › 纯净模式”中关闭“增强防护”。",
    "always": "始终允许使用这台计算机进行调试",
    "allow": "确定",
    "switches": [
      {
        "name": "“仅充电”模式下允许 ADB 调试",
        "why": "请先开启它：华为要求它和“USB 调试”一起开启，否则“USB 调试”可能打不开或自动关闭。",
        "off": false,
        "path": ""
      },
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      },
      {
        "name": "监控ADB安装应用",
        "why": "开着时，每次安装都要在手机上确认。",
        "off": true,
        "path": ""
      }
    ]
  },
  {
    "id": "samsung",
    "name": "三星",
    "system": "One UI",
    "about": "设置 › 关于手机 › 软件信息",
    "tap": "编译编号",
    "aboutNote": "",
    "dev": "设置 › 开发者选项",
    "note": "“开发者选项”在“设置”列表的最下方，部分机型在“常规管理”里。",
    "always": "一律允许使用这台计算机进行调试",
    "allow": "允许",
    "switches": [
      {
        "name": "自动拦截程序",
        "why": "请先关闭它：“自动拦截程序”开着时，“USB 调试”会保持关闭并变灰。关闭时手机可能要求验证指纹或锁屏密码。",
        "off": true,
        "path": "设置 › 安全与隐私 › 自动拦截程序"
      },
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      }
    ]
  },
  {
    "id": "pixel",
    "name": "Google Pixel",
    "system": "原生 Android",
    "about": "设置 › 关于本机",
    "tap": "Build 号",
    "aboutNote": "Android 14 及更早的版本中，“关于本机”叫“关于手机”。",
    "dev": "设置 › 系统 › 开发者选项",
    "note": "",
    "always": "一律允许使用这台计算机进行调试",
    "allow": "允许",
    "switches": [
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      }
    ]
  },
  {
    "id": "other",
    "name": "其他",
    "system": "Android",
    "about": "设置 › 关于手机",
    "tap": "版本号",
    "aboutNote": "部分手机在“关于手机 › 软件信息”里。原生 Android 中这一项叫“Build 号”，Android 15 起“关于手机”叫“关于本机”。",
    "dev": "设置 › 系统 › 开发者选项",
    "note": "如果那里没有“开发者选项”，可以在“设置”中搜索。",
    "always": "一律允许使用这台计算机进行调试",
    "allow": "允许",
    "switches": [
      {
        "name": "USB 调试",
        "why": "",
        "off": false,
        "path": ""
      }
    ]
  }
];
