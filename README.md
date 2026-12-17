# 神林励旺のホームページ

東北大学大学院情報科学研究科 修士課程1年、神林励旺の個人ページのソースです。研究分野は自然言語処理です。

- 日本語版: https://reo-kambayashi.github.io/
- 英語版: https://reo-kambayashi.github.io/en/

ページには、プロフィール、研究発表（学会発表とその他の発表）、受賞、実績、学歴と職歴、連絡先を載せています。

## 更新のしかた

ページの文章や発表、経歴などのデータは `src/data/profile.ts` にまとめてあるので、ここを直します。`npm install` のあと `npm run dev` を実行すると、http://localhost:3000 で確認できます。`main` に push すると、GitHub Actions（`.github/workflows/deploy.yml`）がビルドして GitHub Pages に公開します。

開発の決まりは `AGENTS.md` にまとめています。
