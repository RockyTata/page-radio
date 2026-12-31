<h1 align="center">一页电台 · Page FM</h1>

<p align="center"><b>拧旋钮，听真电台。</b> 免费、无广告、不用注册。<br>A retro radio you actually tune: turn the knob, hear live Chinese stations.</p>

<p align="center"><a href="https://github.com/RockyTata/page-radio/releases/download/fm-v0.1/page-fm-0.1.apk"><b>下载 APK 0.1</b></a> · <sub>Android 8.0+</sub></p>

<p align="center"><img src="screenshot.webp" width="300" alt="一页电台"></p>

- 右边旋钮按住绕圈拧，或直接在玻璃刻度上拖，甩一下有惯性
- 没对准时混着沙沙声，越准越清楚，绿色电眼会合拢
- 调准后点玻璃窗里的「☆ 收藏」，底下琴键就是你收藏的台，多了左右滑
- 红键「回老家」：点一下跳回老家台，长按把当前台设成老家
- 现在有 27 个大陆台（中国之声、音乐之声、经典音乐、北京文艺、香港之声、央视伴音等），刻度位置为了好调重新排过，不是真实频率

电台地址来自公开的网络直播流，能不能播取决于各台服务器，偶尔有台断线属于正常。

### 自己打包

`build-apk.sh` 借用一页日历的安卓壳（仓库外的 `../android`）。网页版直接用浏览器打开 `index.html` 也能用。

### 开源许可

播放用 [hls.js](https://github.com/video-dev/hls.js)（Apache-2.0）；台名字体截自思源宋体 Noto Serif SC（OFL）；招牌字体 Ma Shan Zheng（OFL）。
