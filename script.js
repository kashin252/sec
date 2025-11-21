// 全100問のデータソース
const allCardData = [
    // --- 1. 脅威とサイバー攻撃 (1-20) ---
    { id: "threats", category: "脅威・攻撃", question: "ランサムウェア(Ransomware)とは？", answer: "データを暗号化し、復号のための身代金を要求するマルウェア", explanation: "近年はデータの暴露を脅す「二重脅迫」型も増加しています。" },
    { id: "threats", category: "脅威・攻撃", question: "APT攻撃 (Advanced Persistent Threat) の特徴は？", answer: "特定の組織を標的に、長期間・執拗に行われる攻撃", explanation: "潜伏期間が長く、検知が難しいのが特徴です。" },
    { id: "threats", category: "脅威・攻撃", question: "サプライチェーン攻撃とは？", answer: "標的企業の取引先や子会社、利用ソフトを経由して攻撃すること", explanation: "セキュリティの弱い関連組織を踏み台にします。" },
    { id: "threats", category: "脅威・攻撃", question: "ゼロデイ攻撃とは？", answer: "脆弱性が発見され、修正パッチが公開される前に行われる攻撃", explanation: "対策が困難なため、振る舞い検知や緩和策が重要です。" },
    { id: "threats", category: "脅威・攻撃", question: "ドライブバイダウンロード攻撃とは？", answer: "Webサイトを閲覧しただけでマルウェアに感染させる攻撃", explanation: "改ざんされた正規サイトや広告を悪用します。" },
    { id: "threats", category: "脅威・攻撃", question: "フィッシング (Phishing) とは？", answer: "正規の機関を装ったメール等で偽サイトに誘導し情報を盗む詐欺", explanation: "最近はSMSを使う「スミッシング」も増えています。" },
    { id: "threats", category: "脅威・攻撃", question: "DoS攻撃 / DDoS攻撃の違いは？", answer: "DoSは単一、DDoSは複数(分散)の機器から攻撃を行う", explanation: "DDoSはボットネットを利用することが多いです。" },
    { id: "threats", category: "脅威・攻撃", question: "中間者攻撃 (MITM) とは？", answer: "通信を行う二者の間に割り込み、盗聴や改ざんを行う攻撃", explanation: "公衆無線LANでの盗聴などが該当します。" },
    { id: "threats", category: "脅威・攻撃", question: "リプレイ攻撃とは？", answer: "盗聴した正当な認証データを再送信して不正ログインする攻撃", explanation: "対策としてワンタイムパスワードやタイムスタンプが有効です。" },
    { id: "threats", category: "脅威・攻撃", question: "辞書攻撃とは？", answer: "辞書にある単語やその組み合わせを総当たりで試すパスワード攻撃", explanation: "意味のある単語を使わないことが対策になります。" },
    { id: "threats", category: "脅威・攻撃", question: "パスワードリスト攻撃とは？", answer: "他所で流出したID/パスワードを使って不正ログインを試みる攻撃", explanation: "パスワードの使い回しをしていると被害に遭います。" },
    { id: "threats", category: "脅威・攻撃", question: "ソーシャルエンジニアリングとは？", answer: "人の心理的な隙や行動のミスにつけ込んで情報を盗む手法", explanation: "電話での聞き出しや、ゴミ箱漁り（スキャベンジング）など。" },
    { id: "threats", category: "脅威・攻撃", question: "Emotet (エモテット) の主な感染経路は？", answer: "メールの添付ファイルや不正なURL", explanation: "正規の返信を装うなど巧妙な手口で感染を広げます。" },
    { id: "threats", category: "脅威・攻撃", question: "ファイルレスマルウェアとは？", answer: "実行ファイルを作らず、メモリ上で動作するマルウェア", explanation: "PowerShellなどを悪用し、痕跡を残しにくい。" },
    { id: "threats", category: "脅威・攻撃", question: "クリプトジャッキングとは？", answer: "他人のPCのリソースを勝手に使い、暗号資産のマイニングを行うこと", explanation: "PCの動作が遅くなるなどの影響が出ます。" },
    { id: "threats", category: "脅威・攻撃", question: "水飲み場型攻撃とは？", answer: "標的がよく利用するWebサイトを改ざんして待ち伏せする攻撃", explanation: "特定の業界や組織を狙う際によく使われます。" },
    { id: "threats", category: "脅威・攻撃", question: "バッファオーバーフロー攻撃とは？", answer: "メモリ領域の上限を超えてデータを書き込み、誤作動させる攻撃", explanation: "C言語などで境界チェックを行わない場合に発生します。" },
    { id: "threats", category: "脅威・攻撃", question: "IPスプーフィングとは？", answer: "送信元IPアドレスを偽装すること", explanation: "DoS攻撃の身元隠蔽や、アクセス制御の回避に使われます。" },
    { id: "threats", category: "脅威・攻撃", question: "セッションハイジャックとは？", answer: "正規のセッションIDを盗み、その利用者になりすます攻撃", explanation: "Webサイトにログインした状態を乗っ取ります。" },
    { id: "threats", category: "脅威・攻撃", question: "ビジネスメール詐欺 (BEC) とは？", answer: "経営層や取引先になりすまし、金銭を振り込ませる詐欺", explanation: "技術的な攻撃よりも、巧妙な嘘による詐欺手法です。" },

    // --- 2. 暗号と認証 (21-40) ---
    { id: "crypto", category: "暗号・認証", question: "共通鍵暗号方式の代表的なアルゴリズムは？", answer: "AES (Advanced Encryption Standard)", explanation: "高速に処理でき、無線LAN (WPA2/3) など広く使われます。" },
    { id: "crypto", category: "暗号・認証", question: "公開鍵暗号方式の代表的なアルゴリズムは？", answer: "RSA", explanation: "素因数分解の困難性を安全性の根拠としています。" },
    { id: "crypto", category: "暗号・認証", question: "ハイブリッド暗号方式とは？", answer: "データ本体を共通鍵で、共通鍵の受け渡しを公開鍵で行う方式", explanation: "共通鍵の「処理の速さ」と公開鍵の「鍵配送の容易さ」を両立します。" },
    { id: "crypto", category: "暗号・認証", question: "ハッシュ関数の特性「衝突困難性」とは？", answer: "同じハッシュ値になる異なる入力を２つ見つけるのが難しい性質", explanation: "改ざん検知に重要な性質です。" },
    { id: "crypto", category: "暗号・認証", question: "電子署名で保証できる3つの性質は？", answer: "本人確認、完全性（非改ざん）、否認防止", explanation: "機密性（秘匿）は保証しない点に注意。" },
    { id: "crypto", category: "暗号・認証", question: "PKI における CA (認証局) の役割は？", answer: "公開鍵の正当性を証明する「デジタル証明書」を発行する", explanation: "なりすましを防ぐための第三者機関です。" },
    { id: "crypto", category: "暗号・認証", question: "CRL (証明書失効リスト) とは？", answer: "有効期限内だが、秘密鍵漏洩などで無効になった証明書のリスト", explanation: "証明書利用者はこれをチェックする必要があります。" },
    { id: "crypto", category: "暗号・認証", question: "OCSP とは？", answer: "証明書の失効状態をリアルタイムに問い合わせるプロトコル", explanation: "CRL全体をダウンロードする手間を省けます。" },
    { id: "crypto", category: "暗号・認証", question: "SSL/TLS で使われる「前方秘匿性 (PFS)」とは？", answer: "将来秘密鍵が漏れても、過去の通信内容は解読されない性質", explanation: "セッションごとに異なる一時的な鍵（Ephemeral鍵）を使います。" },
    { id: "crypto", category: "暗号・認証", question: "ハッシュ化における「ソルト (Salt)」の役割は？", answer: "同じパスワードでも異なるハッシュ値を生成し、レインボーテーブル攻撃を防ぐ", explanation: "ランダムな文字列をパスワードに付加してハッシュ化します。" },
    { id: "crypto", category: "暗号・認証", question: "ストレッチングとは？", answer: "ハッシュ化を数千回以上繰り返し、総当たり攻撃の時間を稼ぐ手法", explanation: "パスワード保存時のセキュリティ強度を高めます。" },
    { id: "crypto", category: "暗号・認証", question: "多要素認証 (MFA) の「認証の3要素」は？", answer: "知識(SYK)、所有(SYH)、生体(SYA)", explanation: "パスワード(知識)とスマホ(所有)など、異なる種類を組み合わせます。" },
    { id: "crypto", category: "暗号・認証", question: "FIDO (ファイド) とは？", answer: "パスワードを使わない「パスワードレス認証」の規格", explanation: "生体認証などをデバイス側で行い、サーバーには認証結果だけ送ります。" },
    { id: "crypto", category: "暗号・認証", question: "OAuth 2.0 とは？", answer: "認可（アクセス権限の付与）を行うためのフレームワーク", explanation: "「Googleでログイン」などで、パスワードを渡さずに権限を与えます。" },
    { id: "crypto", category: "暗号・認証", question: "OpenID Connect (OIDC) とは？", answer: "OAuth 2.0 を拡張して「認証」を行えるようにした規格", explanation: "IDトークン（JWT形式）を用いて本人確認情報を伝えます。" },
    { id: "crypto", category: "暗号・認証", question: "SAML (サムル) とは？", answer: "異なるドメイン間で認証情報をXMLで連携する規格", explanation: "企業内のSSO（シングルサインオン）やクラウド連携でよく使われます。" },
    { id: "crypto", category: "暗号・認証", question: "Kerberos (ケルベロス) 認証の特徴は？", answer: "チケット方式を用いて、PWをネットに流さずSSOを実現する", explanation: "WindowsのActive Directory標準の認証方式です。" },
    { id: "crypto", category: "暗号・認証", question: "耐タンパ性とは？", answer: "内部の情報を外部から読み取られたり解析されたりしにくい性質", explanation: "ICカードやTPMチップなどに求められる性質です。" },
    { id: "crypto", category: "暗号・認証", question: "楕円曲線暗号 (ECC) のメリットは？", answer: "RSAより短い鍵長で同等の強度を実現できる", explanation: "処理負荷が軽いため、IoT機器やスマホで重宝されます。" },
    { id: "crypto", category: "暗号・認証", question: "TPM (Trusted Platform Module) とは？", answer: "PCのマザーボード等に搭載されるセキュリティチップ", explanation: "暗号鍵の安全な保管や、システムの改ざん検知に使われます。" },

    // --- 3. ネットワークセキュリティ (41-60) ---
    { id: "network", category: "ネットワーク", question: "DMZ (非武装地帯) の役割は？", answer: "外部公開サーバを配置し、内部NWへの直接攻撃を防ぐ緩衝地帯", explanation: "インターネットと内部LANの間に設置します。" },
    { id: "network", category: "ネットワーク", question: "ファイアウォールの「ステートフルパケットインスペクション」とは？", answer: "通信の状態（文脈）を把握し、戻りのパケットを自動許可する機能", explanation: "単純なパケットフィルタリングより安全で便利です。" },
    { id: "network", category: "ネットワーク", question: "WAF (Web Application Firewall) が防御するものは？", answer: "Webアプリへの攻撃（SQLインジェクションやXSSなど）", explanation: "HTTP/HTTPS通信の中身（ペイロード）を検査します。" },
    { id: "network", category: "ネットワーク", question: "IDS と IPS の違いは？", answer: "IDSは検知・通知のみ、IPSは通信の遮断まで行う", explanation: "IPSはライン上に配置され、攻撃を能動的に防ぎます。" },
    { id: "network", category: "ネットワーク", question: "UTM (統合脅威管理) とは？", answer: "FW, VPN, AV, IPSなどを1つの機器に統合したもの", explanation: "中小企業などで、運用の手間を減らすために導入されます。" },
    { id: "network", category: "ネットワーク", question: "VPN における IPsec の特徴は？", answer: "ネットワーク層(L3)で暗号化し、拠点間接続によく使われる", explanation: "どのアプリの通信も透過的に暗号化できます。" },
    { id: "network", category: "ネットワーク", question: "SSL-VPN の特徴は？", answer: "Webブラウザだけで利用でき、導入が容易", explanation: "専用ソフト不要で、テレワークのリモートアクセスによく使われます。" },
    { id: "network", category: "ネットワーク", question: "SIEM (シーム) とは？", answer: "複数の機器のログを一元管理し、相関分析して脅威を検知するシステム", explanation: "大量のログから攻撃の予兆を見つけ出します。" },
    { id: "network", category: "ネットワーク", question: "DNSキャッシュポイズニング対策として有効なのは？", answer: "DNSSEC (DNS Security Extensions)", explanation: "電子署名を用いて、DNS応答の正当性を検証します。" },
    { id: "network", category: "ネットワーク", question: "ARPスプーフィングとは？", answer: "偽のARP応答を送り、通信を盗聴・乗っ取る攻撃", explanation: "LAN内の通信を攻撃者の端末に迂回させます。" },
    { id: "network", category: "ネットワーク", question: "SSH (Secure Shell) の用途は？", answer: "サーバの遠隔操作を暗号化して安全に行う", explanation: "Telnetの後継として、パスワードやコマンドを暗号化します。" },
    { id: "network", category: "ネットワーク", question: "NAPT (IPマスカレード) のセキュリティ効果は？", answer: "内部のプライベートIPを隠蔽し、外部からの直接アクセスを防ぐ", explanation: "本来はIP枯渇対策ですが、簡易的なFWの役割も果たします。" },
    { id: "network", category: "ネットワーク", question: "検疫ネットワークとは？", answer: "社内LAN接続前に、PCのセキュリティ状態（パッチ、定義ファイル）を検査する仕組み", explanation: "不備があるPCは隔離ネットワークに接続されます。" },
    { id: "network", category: "ネットワーク", question: "無線LANのセキュリティ規格「WPA3」の特徴は？", answer: "SAEハンドシェイクにより、辞書攻撃への耐性が強化された", explanation: "KRACKs脆弱性などWPA2の弱点を克服しています。" },
    { id: "network", category: "ネットワーク", question: "ゼロトラストネットワークの考え方は？", answer: "「社内なら安全」という境界防御を捨て、全てのアクセスを都度検証する", explanation: "場所を問わず、常に認証・認可・検査を行います。" },
    { id: "network", category: "ネットワーク", question: "ハニーポットとは？", answer: "あえて攻撃されやすい囮（おとり）サーバーを設置し、攻撃手法を観察する仕組み", explanation: "攻撃者の行動パターンを分析するために使います。" },
    { id: "network", category: "ネットワーク", question: "リバースプロキシの役割は？", answer: "Webサーバの前段に置き、負荷分散やセキュリティ対策を行う", explanation: "直接Webサーバを公開しないため、攻撃を受けにくくなります。" },
    { id: "network", category: "ネットワーク", question: "SDN (Software Defined Networking) のメリットは？", answer: "ソフトウェアで動的にNW構成を変更・制御できること", explanation: "攻撃検知時に自動で通信を遮断するなどの連携が可能です。" },
    { id: "network", category: "ネットワーク", question: "フォワードプロキシのセキュリティ効果は？", answer: "社内から社外への通信を中継し、URLフィルタリングやログ取得を行う", explanation: "内部PCの身元隠蔽や、不正サイトへのアクセス防止に役立ちます。" },
    { id: "network", category: "ネットワーク", question: "C&Cサーバ (Command and Control) とは？", answer: "攻撃者が乗っ取ったボットネットに指令を出すサーバ", explanation: "これとの通信を遮断することが、ボット対策の鍵です。" },

    // --- 4. アプリ・開発技術 (61-80) ---
    { id: "app", category: "アプリ・開発", question: "SQLインジェクションとは？", answer: "入力値にSQL文を紛れ込ませ、DBを不正に操作する攻撃", explanation: "情報の漏洩や改ざん、認証回避などが起こります。" },
    { id: "app", category: "アプリ・開発", question: "SQLインジェクションの根本的対策は？", answer: "プレースホルダ（静的プレースホルダ）を利用する", explanation: "SQL文の組み立てをデータベース側で安全に行わせます。" },
    { id: "app", category: "アプリ・開発", question: "クロスサイトスクリプティング (XSS) とは？", answer: "Webページに悪意あるスクリプトを埋め込み、閲覧者のブラウザで実行させる攻撃", explanation: "Cookieの盗取（セッションハイジャック）などが起こります。" },
    { id: "app", category: "アプリ・開発", question: "XSSの根本的対策は？", answer: "HTML出力時に、特殊文字をエスケープ（サニタイジング）する", explanation: "< や > などを無害な文字に変換します。" },
    { id: "app", category: "アプリ・開発", question: "クロスサイトリクエストフォージェリ (CSRF) とは？", answer: "ログイン中の利用者に罠を踏ませ、意図しない操作（送金など）を行わせる攻撃", explanation: "掲示板への書き込みや設定変更などを勝手にさせます。" },
    { id: "app", category: "アプリ・開発", question: "CSRFの対策は？", answer: "予測困難なトークン（ワンタイムトークン）を埋め込み、検証する", explanation: "正規の画面からのリクエストかどうかを確認します。" },
    { id: "app", category: "アプリ・開発", question: "ディレクトリトラバーサル攻撃とは？", answer: "パス指定に「../」等を使い、非公開のファイルにアクセスする攻撃", explanation: "重要ファイル（/etc/passwdなど）が盗まれる危険があります。" },
    { id: "app", category: "アプリ・開発", question: "OSコマンドインジェクションとは？", answer: "Webアプリ経由で、OSのコマンドを不正に実行させる攻撃", explanation: "サーバの乗っ取りにつながる危険な攻撃です。" },
    { id: "app", category: "アプリ・開発", question: "HTTPヘッダインジェクションとは？", answer: "HTTPレスポンスヘッダに改行コードを入れ、任意のヘッダやボディを偽造する攻撃", explanation: "偽のCookieセットや、偽画面の表示に使われます。" },
    { id: "app", category: "アプリ・開発", question: "クリックジャッキングとは？", answer: "透明なボタン等を罠サイトの上に重ね、利用者に意図せずクリックさせる攻撃", explanation: "X-Frame-Optionsヘッダで、iframe内での表示を禁止して防ぎます。" },
    { id: "app", category: "アプリ・開発", question: "セキュアコーディングにおける「入力値検証」の原則は？", answer: "ホワイトリスト方式（許可するものだけ通す）で行う", explanation: "ブラックリスト方式では、未知の攻撃パターンを防げません。" },
    { id: "app", category: "アプリ・開発", question: "WAFでは防げない攻撃は？", answer: "ロジックの悪用（仕様上の欠陥をつく攻撃）や、暗号化された通信内の攻撃", explanation: "HTTPS通信の中身は、WAFで復号設定しないと検査できません。" },
    { id: "app", category: "アプリ・開発", question: "Cookieの「Secure属性」の意味は？", answer: "HTTPS（暗号化）通信の時のみCookieを送信する", explanation: "平文通信での盗聴を防ぎます。" },
    { id: "app", category: "アプリ・開発", question: "Cookieの「HttpOnly属性」の意味は？", answer: "JavaScriptからのCookieアクセスを禁止する", explanation: "XSS攻撃を受けた際に、Cookieを盗まれにくくします。" },
    { id: "app", category: "アプリ・開発", question: "ファジング (Fuzzing) とは？", answer: "問題を起こしそうなデータを大量に入力し、バグや脆弱性を探すテスト手法", explanation: "予期せぬクラッシュやエラーを発見するのに有効です。" },
    { id: "app", category: "アプリ・開発", question: "ペネトレーションテストとは？", answer: "実際に攻撃の手法を用いて侵入を試み、耐性を確認するテスト", explanation: "脆弱性診断よりも実践的で、侵入後の影響範囲まで調査します。" },
    { id: "app", category: "アプリ・開発", question: "DevSecOps とは？", answer: "開発(Dev)と運用(Ops)に、初期段階からセキュリティ(Sec)を統合する考え方", explanation: "「シフトレフト（工程の前倒し）」がキーワードです。" },
    { id: "app", category: "アプリ・開発", question: "サプライチェーンセキュリティにおけるSBOMとは？", answer: "ソフトウェア部品表 (Software Bill of Materials)", explanation: "ソフトに含まれるライブラリ等を一覧化し、脆弱性管理に使います。" },
    { id: "app", category: "アプリ・開発", question: "OWASP Top 10 とは？", answer: "Webアプリの重大なセキュリティリスクのトップ10ランキング", explanation: "セキュリティ対策の優先順位を決める参考になります。" },
    { id: "app", category: "アプリ・開発", question: "レイスコンディション (競合状態) 脆弱性とは？", answer: "処理のタイミング（順序）のズレを悪用し、不正な操作を行うバグ", explanation: "ファイルアクセスのチェックと実行の隙間などが狙われます。" },

    // --- 5. マネジメント・法規 (81-100) ---
    { id: "mgmt", category: "マネジメント", question: "ISMS (情報セキュリティマネジメントシステム) の規格は？", answer: "JIS Q 27001 (ISO/IEC 27001)", explanation: "組織が情報を適切に管理するための枠組みです。" },
    { id: "mgmt", category: "マネジメント", question: "リスクアセスメントの3ステップは？", answer: "リスク特定 → リスク分析 → リスク評価", explanation: "資産を洗い出し、脅威と脆弱性を分析し、対策の要否を決めます。" },
    { id: "mgmt", category: "マネジメント", question: "リスク対応の4分類 (受容・低減・回避・移転) で、保険加入はどれ？", answer: "リスク移転 (共有)", explanation: "損失を他社（保険会社）に肩代わりしてもらいます。" },
    { id: "mgmt", category: "マネジメント", question: "リスク低減 (緩和) とは？", answer: "セキュリティ対策を行い、発生確率や影響度を下げること", explanation: "暗号化やFW設置など、最も一般的な対応です。" },
    { id: "mgmt", category: "マネジメント", question: "J-CSIP (ジェイシップ) とは？", answer: "サイバー攻撃の情報を、参加組織間で共有する取り組み", explanation: "IPAが事務局となり、重工・電力などの重要インフラ企業が参加します。" },
    { id: "mgmt", category: "マネジメント", question: "J-CRAT (ジェイクラート) とは？", answer: "標的型サイバー攻撃の被害調査・支援を行うIPAの特別チーム", explanation: "相談を受けると、被害組織の支援に動きます。" },
    { id: "mgmt", category: "マネジメント", question: "CSIRT (シーサート) とは？", answer: "組織内のセキュリティインシデントに対応する専門チーム", explanation: "Computer Security Incident Response Team の略。" },
    { id: "mgmt", category: "マネジメント", question: "SOC (ソック) とは？", answer: "24時間体制でネットワークやデバイスを監視・分析するセンター", explanation: "Security Operation Center の略。CSIRTと連携します。" },
    { id: "mgmt", category: "マネジメント", question: "サイバーセキュリティ基本法における国の役割は？", answer: "サイバーセキュリティ戦略の策定と実施", explanation: "内閣にサイバーセキュリティ戦略本部が設置されています。" },
    { id: "mgmt", category: "マネジメント", question: "個人情報保護法において、漏洩時に委員会への報告が義務となるのは？", answer: "要配慮個人情報の漏洩や、不正アクセスによる漏洩など", explanation: "単なる紛失ではなく、権利利益を害する恐れが大きい場合です。" },
    { id: "mgmt", category: "マネジメント", question: "GDPR (EU一般データ保護規則) の特徴は？", answer: "違反時の制裁金が極めて高額（全世界売上の4%等）", explanation: "EU域内の個人データを扱う日本企業も対象になります。" },
    { id: "mgmt", category: "マネジメント", question: "不正アクセス禁止法で処罰される行為は？", answer: "他人のID/PWでのログインや、セキュリティホールの攻撃", explanation: "ID/PWを無断で第三者に提供する行為も禁止されています。" },
    { id: "mgmt", category: "マネジメント", question: "プロバイダ責任制限法とは？", answer: "ネット上の権利侵害情報の削除や、発信者情報開示のルールを定めた法", explanation: "誹謗中傷の書き込み主の特定などに使われます。" },
    { id: "mgmt", category: "マネジメント", question: "デジタルフォレンジックとは？", answer: "犯罪捜査などのために、電磁的記録を保全・解析すること", explanation: "証拠能力を持たせるための手順が重要です。" },
    { id: "mgmt", category: "マネジメント", question: "SPF (Sender Policy Framework) の仕組みは？", answer: "送信元IPアドレスをDNSで検証し、なりすましメールを防ぐ", explanation: "ドメインの所有者が、許可するメールサーバのIPを公開します。" },
    { id: "mgmt", category: "マネジメント", question: "DKIM (ディーキム) の仕組みは？", answer: "メールに電子署名を付与し、改ざんとなりすましを検知する", explanation: "受信側はDNS上の公開鍵で署名を検証します。" },
    { id: "mgmt", category: "マネジメント", question: "DMARC (ディーマーク) の役割は？", answer: "SPF/DKIM認証失敗時のメールの扱い（拒否・隔離）を定める", explanation: "認証結果のレポートを受け取ることも可能です。" },
    { id: "mgmt", category: "マネジメント", question: "PCI DSS とは？", answer: "クレジットカード情報を扱う事業者が準拠すべきセキュリティ基準", explanation: "カード情報の非保持化などが求められます。" },
    { id: "mgmt", category: "マネジメント", question: "BCP (事業継続計画) における RTO とは？", answer: "目標復旧時間（いつまでに復旧させるか）", explanation: "RPO（目標復旧時点：どの時点のデータに戻すか）とセットで考えます。" },
    { id: "mgmt", category: "マネジメント", question: "BYOD (Bring Your Own Device) のリスク対策は？", answer: "MDM (モバイルデバイス管理) ツールなどで紛失・盗難対策を行う", explanation: "私用端末の業務利用は、情報漏洩リスクが高いため管理が必要です。" }
];

// --- ロジック部分 ---

let cardData = [...allCardData]; // 現在表示対象のデータ
let currentIndex = 0;

const cardElement = document.getElementById('flashcard');
const categoryEl = document.getElementById('category');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const explanationEl = document.getElementById('explanation');
const progressEl = document.getElementById('progress');

// フィルタリング機能
function filterCards() {
    const select = document.getElementById('unit-select');
    const selectedUnit = select.value;

    if (selectedUnit === 'all') {
        cardData = [...allCardData];
    } else {
        cardData = allCardData.filter(item => item.id === selectedUnit);
    }

    // リセット処理
    currentIndex = 0;
    shuffleCards(); // フィルタ変更時にシャッフルして表示
}

function updateCard() {
    cardElement.classList.remove('is-flipped');

    setTimeout(() => {
        const data = cardData[currentIndex];
        // カテゴリ表示の色分け（簡易実装）
        updateCategoryColor(data.id);
        
        categoryEl.textContent = data.category;
        questionEl.textContent = data.question;
        answerEl.textContent = data.answer;
        explanationEl.textContent = data.explanation;
        progressEl.textContent = `${currentIndex + 1} / ${cardData.length}`;
    }, 200);
}

function updateCategoryColor(id) {
    // 単元ごとに色を変える演出
    const colors = {
        threats: "#c62828", // 赤
        crypto: "#1565c0", // 青
        network: "#2e7d32", // 緑
        app: "#ef6c00", // オレンジ
        mgmt: "#6a1b9a"  // 紫
    };
    categoryEl.style.backgroundColor = colors[id] || "#1a237e";
}

function flipCard() {
    cardElement.classList.toggle('is-flipped');
}

function nextCard() {
    if (currentIndex < cardData.length - 1) {
        currentIndex++;
        updateCard();
    } else {
        const loop = confirm("最後の問題です。最初に戻りますか？");
        if(loop) {
            currentIndex = 0;
            updateCard();
        }
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

function shuffleCards() {
    for (let i = cardData.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardData[i], cardData[j]] = [cardData[j], cardData[i]];
    }
    currentIndex = 0;
    updateCard();
}

// 初期化
updateCard();