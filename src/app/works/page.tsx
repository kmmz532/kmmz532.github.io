"use client";
import styles from "../page.module.css";
import Link from "next/link";
import { Carousel } from "react-bootstrap";

export default function Works() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
      <h1>Works</h1>

        <div className={styles.content}>

          <h2>持ち物図鑑（Itempedia）</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/itempedia-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/itempedia-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/itempedia-screenshot-3.svg" alt="Itempedia 設定画面" />
            </Carousel.Item>
          </Carousel>
          <p>
            持ち物を写真と一緒に記録・整理できるWebアプリです。もともとは1dayインターンでBolt AIを使って開発し、現在はVercel＋Supabaseで運用しています。<br /><br />
            写真をアップロードするとAIが名前・カテゴリ・説明を推定し、親子関係（デスクの中のパソコンなど）で持ち物同士の関連性を表現できます。共有・履歴・検索に加え、ログイン不要のゲスト利用（端末内保存・ローカルAI推定）やPWAのオフライン起動にも対応しています。<br /><br />
            Website: <Link href="https://itempedia.kmmz.jp/" target="_blank" rel="noopener noreferrer" title="持ち物図鑑（Itempedia）">https://itempedia.kmmz.jp/</Link><br />
          </p>

          <h2>Wash Developer Toolkit</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/wash-screenshot.svg" alt="Wash ターミナルの画面" />
            </Carousel.Item>
          </Carousel>
          <p>
            VS Code for the Web上で使えるUNIX風シェル「Wash」を中心とした開発ツール群です。ブラウザー内のワークスペースでコマンドを実行でき、Wash GitによるGit操作や、Like-CによるC/C++プログラムのコンパイル・実行にも対応します。関連拡張機能をまとめて導入できるDeveloper Toolkitも提供しています。<br /><br />
            Wash: <Link href="https://github.com/kmmz532/wash" target="_blank" rel="noopener noreferrer" title="Wash">GitHub</Link><br />
            Wash for VS Code: <Link href="https://github.com/kmmz532/vscode-wash" target="_blank" rel="noopener noreferrer" title="Wash for VS Code">GitHub</Link><br />
            Wash Git: <Link href="https://github.com/kmmz532/wash-git" target="_blank" rel="noopener noreferrer" title="Wash Git">GitHub</Link><br />
            Like-C: <Link href="https://github.com/kmmz532/vscode-like-c" target="_blank" rel="noopener noreferrer" title="Like-C">GitHub</Link><br />
            Developer Toolkit: <Link href="https://github.com/kmmz532/vscode-wash-pack" target="_blank" rel="noopener noreferrer" title="Wash Developer Toolkit">GitHub</Link>
          </p>

          <h2>RepoOps for GitHub</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/repoops-screenshot.svg" alt="RepoOps for GitHub" />
            </Carousel.Item>
          </Carousel>
          <p>
            GitHubリポジトリをブラウザーから管理するWebツールです。リポジトリの一覧・検索・統計、個別・一括編集、ブランチ整理、Forkや独立コピー、設定バックアップなどに対応しています。<br /><br />
            Website: <Link href="https://kmmz.jp/repoops4gh/" target="_blank" rel="noopener noreferrer" title="RepoOps for GitHub">https://kmmz.jp/repoops4gh/</Link><br />
            GitHub: <Link href="https://github.com/kmmz532/repoops4gh" target="_blank" rel="noopener noreferrer" title="RepoOps for GitHub">https://github.com/kmmz532/repoops4gh</Link>
          </p>

          <h2>RasterRelay</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/raster-relay-screenshot.svg" alt="RasterRelay" />
            </Carousel.Item>
          </Carousel>
          <p>
            画像をブラウザー内で一括リサイズ・圧縮・形式変換できるツールです。GIFの作成・分解や、形式ごとの変換ページも提供しています。<br /><br />
            Website: <Link href="https://kmmz.jp/raster-relay/" target="_blank" rel="noopener noreferrer" title="RasterRelay">https://kmmz.jp/raster-relay/</Link><br />
            GitHub: <Link href="https://github.com/kmmz532/raster-relay" target="_blank" rel="noopener noreferrer" title="RasterRelay">https://github.com/kmmz532/raster-relay</Link>
          </p>

          <h2>Video Optimizer</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/video-optimizer-screenshot.svg" alt="Video Optimizer" />
            </Carousel.Item>
          </Carousel>
          <p>
            動画の圧縮・切り取り・形式変換に加え、Real-ESRGANによるAI画質補正（試験的機能）も備えたブラウザー完結型ツールです。<br /><br />
            GitHub: <Link href="https://github.com/kmmz532/video-optimizer" target="_blank" rel="noopener noreferrer" title="Video Optimizer">https://github.com/kmmz532/video-optimizer</Link>
          </p>

          <h2>Video Compressor</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/video-compressor-screenshot.svg" alt="Video Compressor" />
            </Carousel.Item>
          </Carousel>
          <p>
            ブラウザー内で動画を圧縮・切り取り・形式変換できるツールです。動画データを外部サーバーへ送信せず、WebCodecsやWeb Workerなどを活用して端末内で処理します。<br /><br />
            GitHub: <Link href="https://github.com/kmmz532/video-compressor" target="_blank" rel="noopener noreferrer" title="Video Compressor">https://github.com/kmmz532/video-compressor</Link>
          </p>

          <h2>Night Hotel</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/night-hotel-screenshot.svg" alt="Night Hotel のロビー" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/night-hotel-screenshot-2.svg" alt="Night Hotel 001室" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/night-hotel-screenshot-3.svg" alt="Which Shoji" />
            </Carousel.Item>
          </Carousel>
          <p>
            Metaroomをエンジンとして利用した、独立した3Dワールドプロジェクトです。Night HotelとWhich Shojiの世界を楽しめます。AIプレイヤーや独自のRoom・Pluginも開発しています。<br /><br />
            GitHub: <Link href="https://github.com/kmmz532/nighthotel" target="_blank" rel="noopener noreferrer" title="Night Hotel">https://github.com/kmmz532/nighthotel</Link>
          </p>

          <h2>Metaroom</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/metaroom-screenshot.svg" alt="Metaroom lobby" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/metaroom-screenshot-2.svg" alt="Metaroom 庭園" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/metaroom-screenshot-3.svg" alt="Metaroom ロビー" />
            </Carousel.Item>
          </Carousel>
          <p>
            ブラウザー上で動作する3Dワールド構築ライブラリです。RoomやObjectを組み合わせて仮想空間を構築でき、プレイヤー・アバター・プラグイン・ワールド間ポータルなどを備えています。P2Pによるマルチプレイにも対応しています。<br /><br />
            Website: <Link href="https://kmmz.jp/metaroom/" target="_blank" rel="noopener noreferrer" title="Metaroom">https://kmmz.jp/metaroom/</Link><br />
            GitHub: <Link href="https://github.com/kmmz532/metaroom" target="_blank" rel="noopener noreferrer" title="Metaroom">https://github.com/kmmz532/metaroom</Link>
          </p>

          <h2>このKmmz1127のウェブサイト</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/kmmz-site-screenshot.svg" alt="Kmmz1127 ウェブサイトのトップページ" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/kmmz-site-screenshot-2.svg" alt="Works" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/kmmz-site-screenshot-3.svg" alt="ブログ" />
            </Carousel.Item>
          </Carousel>
          <p>
            Next.js + Vite + TypeScript + Bootstrap + Bunを用いて実装しています。<br />
            GitHub Pages上でホスティングしてます。
          </p>


          <h2>PHPMLearning (AI駆動開発)</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/phpmlearning-screenshot.svg" alt="PHPMLearning の train.php" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/phpmlearning-screenshot-2.svg" alt="PHPMLearning" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/phpmlearning-screenshot-3.svg" alt="PHPMLearning" />
            </Carousel.Item>
          </Carousel>
          <p>
            PHP上で機械学習っぽいことをしてみたかったのでニューラルネットワーク風のものを作ってみました。<br />
            LLMを使いながらニューラルネットワークをPHPで作ってみました。これってつまり、ニューラルネットワークが活用されたAIがニューラルネットワークを間接的に実装したってことですよね（笑）<br />
            これを開発してニューラルネットワークの仕組みがなんとなくわかったような気がして面白かったです。そしてAIも進化してきたのでより勉強しやすくなった時代に入ったと思いました。とはいっても、複雑なものとなるとまだまだおかしなところもあるので人の手の修正も必要ではありました。<br />
            <br />
            GitHub: <Link href="https://github.com/kmmz532/PHPMLearning" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/PHPMLearning</Link>
          </p>

          <h2>Pyssembler</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/pyssembler-screenshot.svg" alt="Pyssembler の実行画面" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/pyssembler-screenshot-2.svg" alt="Pyssembler" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/upload/pyssembler-screenshot-3.svg" alt="Pyssembler" />
            </Carousel.Item>
          </Carousel>
          <p>
            当時、1回生の頃、コンピュータの仕組みという講義でアセンブラ言語に少しだけ触れたんですよね。
            それがとにかく、面白くて普段使っている高級言語とは違って実際の処理の動きを直接書いているようで面白みを感じました。とはいえ機械語までは触れてませんが。<br />
            そのため、Python上で動くインタプリタの疑似アセンブラ言語を作りたいと思ったわけです。<br />
            <br />
            GitHub: <Link href="https://github.com/kmmz532/pyssembler" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/pyssembler</Link>
          </p>

          <h2>電研公式サイト</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/osu-denken-web-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/osu-denken-web-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            大阪産業大学 電子計算研究部の公式サイトです。コンピュータ系のクラブなのだからウェブサイトぐらいは必要でしょうと1回生の頃に思ってました。そのため、2回生の頃に開発し、入部フォームもアクセスしやすくして部員がブログを編集できるシステムを開発しました。<br />
            フロントエンドはNext.js + Vite + TypeScript + Node.jsでの実装でバックエンド(OSU-Denken Web API)はCloudflare Workersを用いてTypeScriptで実装しています。<br />
            
            <br />
            電研公式サイト: <Link href="https://osu-denken.github.io/" target="_blank" rel="noopener noreferrer" title="電子計算研究部">https://osu-denken.github.io/</Link><br />            
            GitHub: <Link href="https://github.com/osu-denken/osu-denken.github.io" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/osu-denken/osu-denken.github.io</Link>
          </p>

          <h2>SQLダンジョン</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/sqldungeons-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/sqldungeons-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/sqldungeons-3.png"
                alt="Third slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            SQLを学習するためのRPG風ゲームです。<br />
            ちょうどその頃は2回生で応用情報技術者試験を勉強していた時期であり、データベース言語をよくわかっていなかったので理解するためにSQLを学習するためのゲーム的なものをつくっちまおうという発想から生まれたものです。生JSで作ってAIも利用しつつなんとか作ったのですが、やはりフレームワークを使わずに大規模なものをつくるのは保守が大変だなと思いました。<br />
            ここ最近はReactとTypeScriptを使うことが増えているのでこういうのはReactが向いてるんだろうなと思いました。<br />
            なお、PWAに対応させているのでインストールすることもできます！<br />
            
            <br />
            SQLダンジョン: <Link href="https://kmmz532.github.io/sql-dungeons/" target="_blank" rel="noopener noreferrer" title="SQLダンジョン">https://kmmz532.github.io/sql-dungeons/</Link><br />
            GitHub: <Link href="https://github.com/kmmz532/sql-dungeons" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/sql-dungeons</Link>
          </p>

          <h2>Rubir.io</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/rubirio-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/rubirio-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/rubirio-3.png"
                alt="Third slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            大学の講義で作成したゲーム「Rubir.io」です。<br />
            Agar.ioという粒、敵を吸収して大きくなっていくゲームが元ネタです。Rubyで開発したのでRubir.ioという名前にしました。<br />
            この1回生のフィールドプラクティスという講義で初めてRubyを使い、開発期間はその講義内で3,4回ほど、約2～3週間の短期間だったかと思います。普段、趣味ではウェブやアプリとかばっかりでなかなかゲームなんて作らないので作っていて楽しかったです！<br />
            <br />
            GitHub: <Link href="https://github.com/kmmz532/rubirio"target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/rubirio</Link>
          </p>

          <h2>ガラポン抽選器</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/kng44pcfes-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/kng44pcfes-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/kng44pcfes-3.png"
                alt="Third slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            大阪府立金剛高校のインターネット部の文化祭で開発したガラガラ抽選器です。高3の時に部長をしていたのでその頃です。<br />
            教室にQRコードを貼っていたのでそれを来場者に読み込ませてこのウェブアプリにアクセスし、ガラガラを回させます。<br />
            1等、2等、3等あるため、結果画面が表示されているスマートフォンを部員に見せて景品を渡すという企画でした。<br />
            一人一回のみにするため、IPアドレスで回したことを記録していました。
            <br /><br />
            GitHub: <Link href="https://github.com/kmmz532/kng-44-pc-fes" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/kng-44-pc-fes</Link>
          </p>

          <h2>花粉症・限界突破エクスキューズジェネレーター</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/excuse-by-pollen-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/excuse-by-pollen-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/excuse-by-pollen-3.png"
                alt="Third slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            技育CAMP2026 ハッカソン Vol.1にて2週間、即席5人チームで開発したものです。私はフロント側プログラムリーダーを担当、またPM不在時、3日間だけですが、臨時でPMも担当しました。<br />
            短期間でプロジェクトを進めるには役割分担を予め決めておき、やり取りを柔軟にできるような仕組み作りが必要であると思いました。これを通してメンバー間で通じ合うことの大切さと難しさを学びました。
            <br />
            <br />
            花粉症を理由に言い訳を生成するジョークジェネレーターです。ユーザーは花粉症の症状や状況を入力し、AIがそれに基づいてユニークな言い訳を生成します。<br />
            生成された言い訳は、SNSで共有できます。そして生成した言い訳をさらに追加で指示して、再生成することもできます。詳しくはGitHubのREADME.mdを見ていただけると嬉しいです！
            <br /><br />
            GitHub: <Link href="https://github.com/toriaezu-yattemitai/excuse-by-pollen" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/toriaezu-yattemitai/excuse-by-pollen</Link><br />
            Website: <Link href="https://excuse-by-pollen.vercel.app/" target="_blank" rel="noopener noreferrer" title="花粉症・限界突破エクスキューズジェネレーター">https://excuse-by-pollen.vercel.app/</Link>
          </p>


          <h2>Web Authenticator</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/web-authenticator-1.png"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="/upload/web-authenticator-2.png"
                alt="Second slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            ウェブ上で完結する認証コード（OTP）管理ツールです。<br /><br />
            自分が使いやすいように作りました。<br />
            PCでもそのまま使えます。また、PWA対応で、E2EEによるクラウド同期もできます。
            <br /><br />
            {/* GitHub: <Link href="https://github.com/kmmz532/web-authenticator" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/web-authenticator</Link><br /> */}
            Website: <Link href="https://totp.kmmz.jp/" target="_blank" rel="noopener noreferrer" title="Web Authenticator">https://totp.kmmz.jp/</Link>
          </p>
          
          <h2>Simple LaTeX Preview</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://blog.kmmz.jp/images/2026/0amtvk0r.webp"
                alt="First slide"
              />
            </Carousel.Item>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://github.com/kmmz532/vscode-latex-preview/raw/HEAD/images/screenshot.png"
                alt="Second slide"
              />
            </Carousel.Item>
          </Carousel>
          <p>
            Web版VSCodeでも利用できるLaTeXプレビュー拡張機能です。<br /><br />
            LaTeXのコンパイル時間が待ち遠しいのでMarkdownプレビューのようにリアルタイムに表示します。
            <br /><br />
            GitHub: <Link href="https://github.com/kmmz532/vscode-latex-preview" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/vscode-latex-preview</Link><br />
            Website: <Link href="https://blog.kmmz.jp/posts/2026-10-23-84/" target="_blank" rel="noopener noreferrer" title="Simple LaTeX Preview - かみみずブログ">https://blog.kmmz.jp/posts/2026-10-23-84/</Link>
          </p>

          <h2>わたしのネットワーク屋</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="https://blog.kmmz.jp/images/2026/5dxigq2z.webp" alt="First slide" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="https://blog.kmmz.jp/images/2026/wlfez2ly.webp" alt="Second slide" />
            </Carousel.Item>
          </Carousel>
          <p>
            ネットワーク構築を学習する、体験できる経営シミュレーションゲームです。<br /><br />
            初回は5x5の狭い自社のオフィスで社員2人とデスク2つがあります！<br />
            社員の給与を払うために、案件を受注し、他社のオフィスにてネットワークを構築するなどして稼ぎます！
            <br /><br />
            GitHub: <Link href="https://github.com/kmmz532/my-network-guy" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/my-network-guy</Link><br />
            Website: <Link href="https://kmmz.jp/my-network-guy/" target="_blank" rel="noopener noreferrer" title="わたしのネットワーク屋">https://kmmz.jp/my-network-guy/</Link>
          </p>

          <h2>Blogit</h2>
          <Carousel className="w-100">
            <Carousel.Item>
              <img className="d-block w-100" src="https://blogit.kmmz.jp/og.png" alt="First slide" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="https://blogit.kmmz.jp/themes/default-home-dark.png" alt="Second slide" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="https://blogit.kmmz.jp/screens/setup-dark.png" alt="Third slide" />
            </Carousel.Item>
          </Carousel>
          <p>
            GitHub PagesやGitLab Pages、Cloudflare PagesなどでHugoブログを構築するWebツールです。<br /><br />
            少しの技術的な見識は必要かもしれませんが、無料でブログを構築できます。
            <br /><br />
            GitHub: <Link href="https://github.com/kmmz532/blogit" target="_blank" rel="noopener noreferrer" title="GitHub">https://github.com/kmmz532/blogit</Link><br />
            Website: <Link href="https://blogit.kmmz.jp/" target="_blank" rel="noopener noreferrer" title="Blogit">https://blogit.kmmz.jp/</Link>
          </p>

        </div>
      </main>
    </div>  
  );
}
