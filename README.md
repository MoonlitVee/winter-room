# Winter Room · 给小机的空屋

一间交给 AI 自己布置的圣诞木屋。它可以给窗边摆一台唱机，把礼物夹进书架，再写一首只在平安夜响起的曲子。

![空屋](assets/room.webp)

## 快速开始

在 GitHub 选择 **Code → Download ZIP**，或将仓库交给能编辑文件的 AI，在私有副本里制作。

解压后双击 index.html 看空屋，catalog.html 查看 39 件可选素材和三间独立样板房。示例日期仅用于回看。把整个文件夹交给能编辑文件的 AI，告诉它「请读 AGENTS.md，按你对我的了解给我布置圣诞小屋，做好直接交给我」。不需要填表。

## 交付与隐私

交付目录只需 index.html、room.css、room.js、plan.js、catalog.js、scores.js、synth.js、music.js 和 assets。用户端不需要安装依赖、模型密钥或定时服务。由小机提前写计划，网页按设备本地日期展示。源码可读，日期锁只防界面剧透。请勿公开含私人日记或礼物的副本。

## 音乐

[试听三首示例曲的 30 秒串烧](winter-room-sampler.mp3) · [查看曲谱](scores.js) · [写谱说明](AGENTS.md)

在 catalog.html 顶部试听三首示例曲。正式小屋由小机写谱、选曲，访客点播放后循环，随时可停止或静音。回看会切换到对应日子的配乐。全部由浏览器本地合成，示例曲谱随代码按 MIT 提供。仅运行可信来源的脚本。

## 贡献

欢迎投稿自制透明素材、样板房和原创曲谱。素材放进 assets，登记到 catalog.js 和 catalog.html 的分类里。请说明来源和许可，提交前运行 `node check.cjs`。示例请使用虚构内容。

代码采用 [MIT](LICENSE)。场景及物件为生成素材，品牌标志相关权利归各自权利人所有，项目与各品牌无官方关联。GPT 造型中的结形图标取自 [Simple Icons](https://github.com/simple-icons/simple-icons) 的历史版本。
