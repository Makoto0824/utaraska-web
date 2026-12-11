# Amazon 商品リンク検証

## 背景

- **JP** (`/odd`): `amazon.co.jp` の ASIN・URL（`jpAmazonDp`）
- **US** (`/odd/en`): `amazon.com` の ASIN・URL（`usAmazonDp` / `enOfferAmazonLink`）

マーケット別 ASIN を混在させないこと。

## コマンド

```bash
# EN カタログの amazon.com 存在確認 + JP 差分 ASIN の誤掲載チェック
python3 scripts/amazon_links/check_en_us_catalog.py

# リポジトリ内の ASIN 参照を抽出し co.jp / com を HTTP 検証（時間がかかります）
python3 scripts/amazon_links/validate_amazon_asins.py
```

## レポート

`scripts/amazon_links/reports/` に JSON を出力します。

## バックアップ

データ変更前は `scripts/amazon_links/backups/` に手動またはスクリプトでコピーしてください。