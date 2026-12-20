import { HOERU_TORA_BLACK_OFFERS, HOERU_TORA_WHITE_OFFERS } from '@/lib/designshelf/hoeruToraAmazon';
import { CollectionLanding, collectionMetadata, type CollectionFaq, type CollectionProduct } from '../CollectionLanding';

const title = '虎のTシャツ｜和風イラストの虎・白虎 | utaraska odd';
const description =
  '向かい合う虎、一匹の虎、ドット絵、白虎のオリジナルTシャツ。Tシャツは税込2,300円から。パーカーやトレーナーもある柄はAmazonで選べます。';
const path = '/odd/tiger-t-shirts';

const products: CollectionProduct[] = [
  {
    id: 337,
    title: 'ほえる虎（白文字）',
    image: '/designshelf/images/50_tiger2b/tshirt_model_men.png',
    summary: '吠える虎と白の「TIGER」ロゴ。濃い色のTシャツ向け（50_tiger2b）。',
    offers: [...HOERU_TORA_WHITE_OFFERS],
  },
  {
    id: 338,
    title: 'ほえる虎（黒文字）',
    image: '/designshelf/images/50_tiger2a/design.png',
    summary: '吠える虎と黒の「TIGER」ロゴ。明るい色のTシャツ向け（50_tiger2a）。',
    offers: [...HOERU_TORA_BLACK_OFFERS],
  },
  {
    id: 355,
    title: '猛虎（手描き）',
    image: '/designshelf/images/68_tiger_fullbody/design.jpg',
    summary: '全身の猛虎を、手描きの線とスカジャン風のタッチで描いたデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/dp/B0HWQ78TDN?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5fadb8ffcf489e38418c76507f57e94e&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0HWQBGP3P?customId=B078RWLY49&customizationToken=MC_Assembly_1%23B078RWLY49&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=ef338dc6a3de483bbf143acf90e1934c&ref_=as_li_ss_tl' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0HWQ6KDHS?customId=B078RZCQZR&customizationToken=MC_Assembly_1%23B078RZCQZR&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5a09d2fcdaa9a932a20ec3736ca27d1c&ref_=as_li_ss_tl' },
      { name: 'パーカー', price: '¥4,400', amazonLink: 'https://www.amazon.co.jp/dp/B0HWQ4X3PZ?customId=B078RXQC7K&customizationToken=MC_Assembly_1%23B078RXQC7K&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=eaef1df2033b46f92c6cc3522e31c9bf&ref_=as_li_ss_tl' },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0HWQ2YKQ1?customId=B07P7YGFHL&customizationToken=MC_Assembly_1%23B07P7YGFHL&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bc2d1ea616eec74dd6d9fe5699631cb9&ref_=as_li_ss_tl' },
    ],
  },
  {
    id: 323,
    title: '寅とトラ',
    image: '/designshelf/images/46_tora_kanji/desgin.png',
    summary: '漢字の「寅」と、口を開けた虎の顔を並べたデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/dp/B0HT776WYQ?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 103,
    title: 'ゆるい虎と虎',
    image: '/designshelf/images/7_tigertiger/jp/tshirt_model.jpg',
    summary: '左右対称に配置されたタイガーの顔。胸元のワンポイントで、シンプルな配置とインパクトのバランスを取ったデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/dp/B0D7SSCSYQ?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=18149845a0c78159b9d9cce898a0050f&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0FYDT65SQ?tag=designshelf-22&linkCode=ll2' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0FY3JSSNP?customId=B078RXFXSV&customizationToken=MC_Assembly_1%23B078RXFXSV&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=8090cf4e9f135f916c777d065eff9bc3&ref_=as_li_ss_tl' },
      {
        name: 'パーカー',
        price: '¥4,400',
        amazonLink: 'https://www.amazon.co.jp/dp/B0FWD2HLB2?linkCode=ll2&tag=designshelf-22&linkId=5ee61b5294a323ca487916d150e00aba',
      },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0FWCVKWB6?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 105,
    title: 'ゆるい虎',
    image: '/designshelf/images/3_tiger/jp/tshirt_model.jpg',
    summary: '一匹の虎の顔を、和風の線とゆるいキャラクターの表情で描いたデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0DPX46DRR?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774613922&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-6&customId=B07536XX75&customizationToken=MC_Assembly_1%23B07536XX75&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=68495415e67920815c24fd80e9317b00&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0FW2VSX4Y?tag=designshelf-22&linkCode=ll2' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0FW3D7D4Q?tag=designshelf-22&linkCode=ll2' },
      { name: 'パーカー', price: '¥4,400', amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FW2XZ3Z5?dib=eyJ2IjoiMSJ9.DgcZrcj9ZF4ZwYt72znmJYOLejvlTy7fpr_u4Ius2LESeB8YEXJ1sd5JmVV86w--afEgYwEcNreJ5VK9ZDIlXFtIHgL3Aedj2JXo_osl_FoczlkS5nGD3g85bGvF_k0rfOA1WjaUUtPzlRvwlR_Hi2K4mBXhCc9jMpd5p1PotwtEy23iyDONJem1XvHxAVFpeCej-I8VkZkpQ6vzFnXYQWvNaw6IBgXEjmj0j6icYIoTzV0ux3pHNlMCYPXpe3hRVXQb4ZBSMRlsarZ1apfc2lqaFimsoRmQFcPQ5GoN8rc.tzP_oVOIcN1XhhkfgheTY97YYdbFmm2JBsPky-NCbh8&dib_tag=se&qid=1761865636&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-15&customId=B078RXQC7K&customizationToken=MC_Assembly_1%23B078RXQC7K&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=92ddc06c0544f5b0759cb9d29f294e0b&ref_=as_li_ss_tl' },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0GS4F557Q?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 268,
    title: 'ゆるい虎と虎 2',
    image: '/designshelf/images/42_tigertiger2/tshirt_model.jpg',
    summary: '大きな口を開けて吠える2匹の虎を左右に配置したデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/dp/B0HG7VFLX6?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-5bc9efa78f0fd07c&btn_type=ss&btn_ref=srctok-5bc9efa78f0fd07c&psc=1&linkCode=ll2&tag=designshelf-22&linkId=878c9d06246854df10504fb6c0bf9aa9&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0HG7XB57V?tag=designshelf-22&linkCode=ll2' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0HG7S74FC?tag=designshelf-22&linkCode=ll2' },
      {
        name: 'パーカー',
        price: '¥4,400',
        amazonLink: 'https://www.amazon.co.jp/dp/B0HGCT1RK4?tag=designshelf-22&linkCode=ll2&linkId=afe66aa6cb561220b9b24deb460ba300',
      },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0HGD6FQ25?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 141,
    title: 'ゆるい虎と虎（ドット）',
    image: '/designshelf/images/41_tigertiger_pixel/jp/tshirt_model.jpg',
    summary: '向かい合う虎の顔をドット絵にしたものです。左右対称の配置は、線画の虎と虎と同じです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/dp/B0GV1JQV31?customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=3be5d5dc8d479c077f759023e398844f&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0GV4JGY2F?tag=designshelf-22&linkCode=ll2' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0GV4XKK2H?tag=designshelf-22&linkCode=ll2' },
      { name: 'パーカー', price: '¥4,400', amazonLink: 'https://www.amazon.co.jp/dp/B0GV4VZ3R9?tag=designshelf-22&linkCode=ll2' },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0HQVKY65Y?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 269,
    title: 'ゆるい白虎',
    image: '/designshelf/images/36_whitetiger/tshirt_model.jpg',
    summary: '白虎の顔を胸元のワンポイントにしたデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E7%99%BD%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GCWNNK3S?dib=eyJ2IjoiMSJ9.UN-I_j49zK9K5wyy0sCy2BSEtivglF0jwakPyTl6jIkb03XEcDYLu9oQBi8ow4dnnkfy4hejlrynm2mTU-5W2hPKdSvj47Dvr-D2PUeh4MFvDuG-l0XSm6bkBPcqKItTroSuoSy00C6-3lZq_T3dqjTJ0rN-zJci7K0biNbSzfnnTB6R2cl5qI40BJ1hQ2dpzx0jFFkYjzkdZiCsBdCb3U_zPq_E64YBJM2vJO6PDVqJTdThwICIgWrxKHqKZrQrIXiX2VKtfqeCxHzHRY-nPNVePMUtKPTBWJIb6gN38O8.cklFz39VnsXPjtjhmwJxkiZU9MerlK4EPFjhNCJgAho&dib_tag=se&qid=1788048724&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-70ba99d1bd513505&btn_type=ss&btn_ref=srctok-70ba99d1bd513505&psc=1&linkCode=ll2&tag=designshelf-22&linkId=11f2828e6ddb61f4dc21b95dca63fd17&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0GD71XQXM?tag=designshelf-22&linkCode=ll2' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0GCWTW8DC?tag=designshelf-22&linkCode=ll2' },
      { name: 'パーカー', price: '¥4,400', amazonLink: 'https://www.amazon.co.jp/dp/B0GD73LM4S?tag=designshelf-22&linkCode=ll2' },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0GD7676Y2?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 270,
    title: 'ゆるい白虎と白虎',
    image: '/designshelf/images/38_white_tigertiger/tshirt_model.jpg',
    summary: '左右で向かい合う白虎の顔を配置したデザインです。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86-%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%EF%BC%88%E7%99%BD%E8%99%8E%EF%BC%89-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0GL7K9J53?dib=eyJ2IjoiMSJ9.UN-I_j49zK9K5wyy0sCy2BSEtivglF0jwakPyTl6jIkb03XEcDYLu9oQBi8ow4dnnkfy4hejlrynm2mTU-5W2hPKdSvj47Dvr-D2PUeh4MFvDuG-l0XSm6bkBPcqKItTroSuoSy00C6-3lZq_T3dqjTJ0rN-zJci7K0biNbSzfnnTB6R2cl5qI40BJ1hQ2dpzx0jFFkYjzkdZiCsBdCb3U_zPq_E64YBJM2vJO6PDVqJTdThwICIgWrxKHqKZrQrIXiX2VKtfqeCxHzHRY-nPNVePMUtKPTBWJIb6gN38O8.cklFz39VnsXPjtjhmwJxkiZU9MerlK4EPFjhNCJgAho&dib_tag=se&qid=1788048724&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-45&customId=B0FJKL4LWG&customizationToken=MC_Assembly_1%23B0FJKL4LWG&th=1&ascsubtag=srctok-24ddbd51dc4c44bd&btn_type=ss&btn_ref=srctok-24ddbd51dc4c44bd&psc=1&linkCode=ll2&tag=designshelf-22&linkId=3360d16f2b6145a9c991c7c1bb30e846&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/dp/B0GSW6V8XY?tag=designshelf-22&linkCode=ll2' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0GSW4XJZF?tag=designshelf-22&linkCode=ll2' },
      { name: 'パーカー', price: '¥4,400', amazonLink: 'https://www.amazon.co.jp/dp/B0GSW85D4S?tag=designshelf-22&linkCode=ll2' },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/dp/B0GTHSBNVG?tag=designshelf-22&linkCode=ll2' },
    ],
  },
  {
    id: 102,
    title: 'ゆるい龍と虎',
    image: '/designshelf/images/5_dragon_tiger/jp/tshirt_model.jpg',
    summary: '龍と虎が向かい合う構図です。虎だけの柄とは別に、龍虎をモチーフにしています。',
    offers: [
      { name: 'Tシャツ', price: '¥2,300', amazonLink: 'https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E8%99%8E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7P3W2SF?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5285445ba199ed124c62bfa2fe7c0bb8&ref_=as_li_ss_tl' },
      { name: '長袖Tシャツ', price: '¥2,750', amazonLink: 'https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E8%99%8E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7P3W2SF?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=2f78554e96c7adff9491378f2115b3b0&ref_=as_li_ss_tl' },
      { name: 'トレーナー', price: '¥3,960', amazonLink: 'https://www.amazon.co.jp/dp/B0FV82Q7WL?social_share=cm_sw_r_cp_ud_dp_TQAV7PRW17RZFDZ936YR&customizationToken=MC_Assembly_1%23B078RZW7F5&customId=B078RZW7F5&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=7c88fd310db75600064bb3508307904f&ref_=as_li_ss_tl' },
      { name: 'パーカー', price: '¥4,400', amazonLink: 'https://www.amazon.co.jp/%E9%BE%8D-%E5%AF%BE%E6%B1%BA-%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FV7WXNMV?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-2&customId=B078RWX7VM&customizationToken=MC_Assembly_1%23B078RWX7VM&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=d404744083993151e0ed15ce7a806561&ref_=as_li_ss_tl' },
      { name: 'ジップパーカー', price: '¥4,600', amazonLink: 'https://www.amazon.co.jp/%E9%BE%8D-%E5%AF%BE%E6%B1%BA-%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%82%B8%E3%83%83%E3%83%97%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FV84ZK1C?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=3VU35FW49KJ0W&dib=eyJ2IjoiMSJ9.oShif9uHEZ-RKgeQQjq1cRcfJt5zTkrEf224SG9FBdBamhYprKEZkBXD0ORqDfK3.rpNhRpxie4ASxFU8uJbyZHF5pI469izCeYhsAicCsEM&dib_tag=se&keywords=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3&qid=1773688055&sprefix=%E9%BE%8D%2B%E8%99%8E%2B%E5%AF%BE%E6%B1%BA%2B%E5%92%8C%E9%A2%A8%E3%82%AD%E3%83%A3%E3%83%A9%E3%82%AF%E3%82%BF%E3%83%BC%E3%82%A2%E3%83%BC%E3%83%88%2B%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%2Caps%2C172&sr=8-3&customId=B07PC7MJKM&customizationToken=MC_Assembly_1%23B07PC7MJKM&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=ec74cbabe416ff1c1812bed5b379a625&ref_=as_li_ss_tl' },
    ],
  },
];

const faqs: CollectionFaq[] = [
  {
    question: '虎のTシャツはいくらですか？',
    answer:
      'Tシャツは税込2,300円です。長袖Tシャツは税込2,750円、トレーナーは税込3,960円、パーカーは税込4,400円、ジップパーカーは税込4,600円の柄があります。',
  },
  {
    question: 'どこで購入できますか？',
    answer: '各デザインの「Amazonで見る」から、柄とアイテムを選んで購入できます。',
  },
  {
    question: '白虎のデザインはありますか？',
    answer: 'あります。「ゆるい白虎」と、左右で向かい合う「ゆるい白虎と白虎」の2種類です。どちらもTシャツ、長袖Tシャツ、トレーナー、パーカー、ジップパーカーがあります。',
  },
  {
    question: '着用画像は実物と同じですか？',
    answer:
      '一部の着用画像はAIで生成・編集しており、色味や細部が実物と異なる場合があります。購入前にAmazonの商品説明を確認してください。',
  },
];

export const metadata = collectionMetadata({
  title,
  description,
  path,
  image: '/designshelf/images/7_tigertiger/jp/tshirt_model.jpg',
  imageAlt: '向かい合う虎のイラストTシャツ',
});

export default function TigerTShirtsPage() {
  return (
    <CollectionLanding
      path={path}
      name="虎のTシャツ"
      description={description}
      h1="虎のイラストTシャツ"
      lead="ウタラスカが描いた虎のグラフィックを集めました。スカジャン風の「ほえる虎」（TIGERロゴの白文字・黒文字）、手描きの全身の猛虎、一匹の虎、左右で向かい合う虎、ドット絵の虎、白虎、寅とトラ、龍と向き合う虎があります。胸元のワンポイントで、普段着やプレゼントに使えます。"
      brand="utaraska odd"
      products={products}
      faqs={faqs}
      sibling={{ href: '/odd/basketball-t-shirts', label: 'ODD HOOPERSのバスケTシャツ' }}
    />
  );
}
