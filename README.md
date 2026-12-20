# KSDF 公式サイト 初期版（ロゴ・SNS・加入フォーム対応）

## ファイル
- `index.html`：ホームページ本体
- `style.css`：デザイン
- `script.js`：メニュー・リンク動作
- `config.js`：公式SNSとGoogleフォームのURL設定
- `ksdf-logo.png`：以前作成したKSDF公式ロゴ

## 設定済みリンク
- Instagram：https://www.instagram.com/ksdf.official/
- X：https://x.com/ksdf_official
- 加入申し込みフォーム：https://forms.gle/cr1pUMz2UXtTbTvb6

リンクを変更する場合は `config.js` を編集してください。

## 加入フォームのおすすめ設問
Googleフォームで以下を作成し、回答URLを `joinFormUrl` に貼り付けてください。
1. 氏名（必須）
2. 学校名（大学・専門学校等）
3. 学年
4. メールアドレスまたは連絡可能なSNSアカウント
5. 参加希望（個人参加／大学・サークル単位で加盟／運営参加）
6. ダーツ経験（未経験／初心者／経験者）
7. 所属サークル名（任意）
8. 参加目的・質問（任意）
9. 個人情報の利用目的・取り扱いへの同意（必須チェック）

フォームの説明欄には、回答情報をKSDFの連絡・運営目的にのみ使用すること、本人の同意なく第三者に提供しないこと、問い合わせ先を明記してください。

## 無料公開
GitHubの公開リポジトリにこのフォルダの中身をアップロードし、Settings → Pages → Deploy from a branch → main / root を選択して保存します。
GitHub Pagesの公開URLが発行されたらSNSプロフィール等に掲載できます。
