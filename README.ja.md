<h1 align="center">一頁暦</h1>

<p align="center"><a href="README.md">English</a> &nbsp;·&nbsp; <a href="README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <b>日本語</b> &nbsp;·&nbsp; <a href="README.ko.md">한국어</a></p>

<p align="center">📻 姉妹アプリ <a href="page-fm/">一頁ラジオ</a>：同じダイヤルで本物のラジオ局を受信</p>

<p align="center"><a href="https://github.com/RockyTata/page-radio/releases/download/v0.4/one-page-newyear.mp4">🎆 年越しプロモ動画（38秒）</a></p>
<p align="center">🎉 年越しの隠し要素：12月31日をめくると台紙が現れ新しい暦が落ちてくる。0時には8種類が一斉に1月1日へ（スタイル画面のタイトル長押しでリハーサル）</p>

<p align="center"><b>つまみを回して、今日にチューニング。</b><br>オフラインカレンダー · 9種類 · 4言語</p>

<p align="center"><a href="https://github.com/RockyTata/page-radio/releases/download/v0.4/page-radio-0.4.apk"><b>APKを入手 · v0.4</b></a> · <sub>Android 8.0+ · 4.27&nbsp;MiB</sub></p>

<p align="center">
  <img src="demos/ja/radio.webp" width="32%" alt="赤い針が緑の印に重なるとランプが点灯">
  <img src="demos/ja/paper.webp" width="32%" alt="昨日の紙を右下からめくると今日の日付が現れる">
  <img src="demos/ja/press.webp" width="32%" alt="切符に印が押され、半券を切り取る様子">
</p>

- **ラジオ** 右のつまみを回します。赤い針が緑の印に重なると、ランプが点きます。
- **日めくり** 昨日の一枚を斜め上にめくります。引く向きによって破れ目の形が変わります。
- **発券機** 赤いレバーを長く押し下げるほど、印が濃くなります。仕上げに点線に沿って半券を切り取ります。

## 「切替」から、あと6通り

<p align="center">
  <img src="demos/ja/cinema.webp" width="32%" alt="フィルムを引き上げて今日の一コマで止める">
  <img src="demos/ja/flip.webp" width="32%" alt="駅の発車標が29日から30日へ切り替わる">
  <img src="demos/ja/clean.webp" width="32%" alt="赤い点を動かすと日付が回転する">
</p>

- **フィルム** フィルムを引き上げ、指を離すと今日の一コマで止まります。
- **発車標** 札を下にめくると、日付がパタパタと切り替わります。
- **目盛り** 赤い点を右へ滑らせると、今日の日付でカチッと止まります。

<p align="center">
  <img src="demos/ja/fortune.webp" width="32%" alt="赤い紐を引いておみくじを引き抜く">
  <img src="demos/ja/scroll.webp" width="32%" alt="竹簡を右に広げると文字が現れる">
  <img src="demos/ja/orbit.webp" width="32%" alt="月の陰から日付が現れる">
</p>

- **おみくじ** スマホを軽く振って、顔を出したくじを赤い紐で引き抜きます。
- **竹簡** 右に広げると、竹の札に文字が一つずつ浮かびます。
- **日食** 月を右へ動かすと、太陽の中に日付が現れます。

## もう一度めくるには？

「前日」か「翌日」をタップすると、何度でも試せます。日付をタップして月間カレンダーから別の日を選んでも、今日の記録はそのままです。

今日の分をめくれるのは各種類につき1回だけです。「記録箱」で気になる一枚をタップすると、めくったときの動きを再生できます。

<p align="center">
  <img src="demos/ja/shelf.webp" width="32%" alt="9種類のカレンダーを選ぶ画面">
  <img src="demos/ja/month.webp" width="32%" alt="月間カレンダーで日付を選ぶ画面">
  <img src="demos/ja/box.webp" width="32%" alt="9種類の記録が並ぶ記録箱">
</p>

アプリとこのガイドは4言語に対応しています。「設定」で言語を変えても、表示中の日付は変わりません。音は初期設定でオフです。振動の強さも調整できます。

## インストールとプライバシー

Android端末で [page-radio-0.4.apk](https://github.com/RockyTata/page-radio/releases/download/v0.4/page-radio-0.4.apk) を開いてインストールします。この試作版は正式版と一緒に使えます。記録は別々に保存されます。

ラジオの選局は端末内で再現しています。通信は不要で、使う権限は振動だけです。記録は端末内に保存されます。パッケージ名は `vip.rocky233.yiye.radio` です。[SHA-256でAPKを確認](SHA256SUMS.txt)

<details>
<summary>クレジットとライセンス</summary>

旧暦の計算に6tailの [lunar-javascript](https://github.com/6tail/lunar-javascript) 1.7.9（MIT）を使用しています。フォントはNoto Serif SCとMa Shan Zheng（SIL OFL 1.1）です。ライセンス文はAPKに同梱しています。効果音は [BigSoundBank](https://bigsoundbank.com/)（CC0）を使用しています。

</details>
