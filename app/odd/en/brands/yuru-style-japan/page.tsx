'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { UtaraskaCorporateLink } from '@/lib/designshelf/UtaraskaCorporateLink';

export default function YuruStyleJapan() {
  const [expandedDetails, setExpandedDetails] = useState<number | null>(null);
  const [popupImage, setPopupImage] = useState<string | null>(null);
  const [popupId, setPopupId] = useState<string | null>(null);
  const [currentImageType, setCurrentImageType] = useState<'product' | 'design' | 'model'>('product');
  const [isZoomed, setIsZoomed] = useState(false);
  const [carouselIndices, setCarouselIndices] = useState<Record<number, number>>({});

  type ProductVariation = {
    name: string;
    price: string;
    amazonLink: string;
    videoUrl?: string;
    instagramPreparing?: boolean;
  };

  type Product = {
    id: number;
    title: string;
    brand: string;
    image: string;
    designImage: string;
    price: string;
    amazonLink: string;
    features: string[];
    description: string;
    modelImage?: string;
    videoUrl?: string;
    variations?: ProductVariation[]; // 商品バリエーション（Tシャツ、パーカーなど）
    carouselImages?: string[]; // カルーセル用の画像配列
  };

  const isBaseStoreLink = (link: string) => link.includes('store.utaraska.co.jp');

  // ESCキーでポップアップを閉じる
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && popupImage) {
        closeImagePopup();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [popupImage]);

  const toggleDetails = (index: number) => {
    setExpandedDetails(expandedDetails === index ? null : index);
  };

  const openImagePopup = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setPopupImage(product.image);
      setPopupId(`imagePopup${productId}`);
      setCurrentImageType('product');
      setIsZoomed(false);
      document.body.style.overflow = 'hidden';
    }
  };

  const closeImagePopup = () => {
    setPopupImage(null);
    setPopupId(null);
    setIsZoomed(false);
    document.body.style.overflow = '';
  };

  const switchImageType = (type: 'product' | 'design' | 'model') => {
    if (!popupId) return;
    const productId = parseInt(popupId.replace('imagePopup', ''));
    const product = products.find(p => p.id === productId);
    if (product) {
      setCurrentImageType(type);
      setPopupImage(type === 'product' ? product.image : type === 'design' ? product.designImage : (product.modelImage ?? product.image));
      setIsZoomed(false);
    }
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  // ゆるスタイル・ジャパンの商品データ
  const products: Product[] = [
    {
      id: 103,
      title: "ゆるい虎と虎",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/7_tigertiger/jp/7_tigertiger_tshirt_model_jp.jpg",
      designImage: "/designshelf/images/7_tigertiger/7_tigertiger_design.png",
      modelImage: "/designshelf/images/7_tigertiger/7_tigertiger_sweatshirt_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0D7SSCSYQ?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=72985a87907bb776ad546ebc1cca7a99&ref_=as_li_ss_tl",
      features: [
        "左右対称に配置されたタイガーの顔がユニークな構成。シンプルなデザインに込められたインパクトとバランスが魅力。",
        "和風アートの虎モチーフに、現代的なポップイラストのテイストを融合。ストリートファッションやアート好きに刺さるキャッチーな表現。"
      ],
      description: "このデザインは、虎（タイガー）の顔を左右対称に配置したユーモラスかつ力強いグラフィックアートです。伝統的な日本の動物モチーフに、アメコミ風のポップアートテイストを加えることで、アジアン×モダンな独自の世界観を表現。ミニマルな配置ながら視線を惹きつけるデザインは、和柄、アニマルデザイン、タイガーアート、ストリート系、レトロポップ、アートファッションといったジャンルに幅広く親和性があります。視覚的インパクトと遊び心が共存する、唯一無二のビジュアルです。",
      videoUrl: "https://www.instagram.com/reel/DWT8nuqgQuS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0D7SSCSYQ?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=72985a87907bb776ad546ebc1cca7a99&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWT8nuqgQuS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/dp/B0FY3JSSNP?customId=B078RXFXSV&customizationToken=MC_Assembly_1%23B078RXFXSV&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=d62beeabafd9a0d5045d90bd93cd4ea7&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQX05pPASTA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" }
      ],
      carouselImages: [
        "/designshelf/images/7_tigertiger/jp/7_tigertiger_tshirt_model_jp.jpg",
        "/designshelf/images/7_tigertiger/7_tigertiger_sweatshirt_model.png",
        "/designshelf/images/7_tigertiger/7_tigertiger_design.png"
      ]
    },
    {
      id: 117,
      title: "ゆるいパンダとパンダ",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/33_panda/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/33_panda/design.png",
      modelImage: "/designshelf/images/33_panda/jp/hoodie_model.jpg",
      price: "¥2,300",
      amazonLink: "https://store.utaraska.co.jp/items/153112461",
      features: [
        "左右に向かい合うゆるいタッチのパンダの顔をワンポイントで配したビジュアル。太めの輪郭と点描風の毛並み表現で視認性を高めつつ、表情はゆるく抑えて日常使いしやすい仕上げにしています",
        "モノトーンを基調に部分的なアクセント色を抑えることで、色違い展開や複数アイテム展開がしやすい構成にしています。胸元ワンポイントのため重ね着やジャケットとの相性が良く、ギフト展開にも適したデザインです"
      ],
      description: "このデザインは、向かい合う二つのパンダ顔を中心に据えたシンプルなイラストです。線は太めに取り、顔の輪郭と表情を明確にすることで遠目でも目を引き、点描的な毛並みや手のひらのパーツで細部の親しみやすさを出しています。胸元ワンポイントに収めることで主張が強くなりすぎず、普段着への取り入れやすさを重視しました。",
      videoUrl: "https://www.instagram.com/reel/DRuPBASgbfU/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://store.utaraska.co.jp/items/153112461"
        },
      ],
      carouselImages: [
        "/designshelf/images/33_panda/jp/tshirt_model.jpg",
        "/designshelf/images/33_panda/design.png",
        "/designshelf/images/33_panda/jp/hoodie_model.jpg"
      ]
    },
    {
      id: 114,
      title: "ゆるい般若と般若",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/30_hannya/jp/30_tshirt_model_jp.jpg",
      designImage: "/designshelf/images/30_hannya/30_hannya_design.png",
      modelImage: "/designshelf/images/30_hannya/hoodie/30_hannya_model_hoodie.png",
      price: "¥2,300",
      amazonLink: "https://store.utaraska.co.jp/items/153118426",
      features: [
        "向かい合う般若の顔を炎で囲んだ和風モチーフ。輪郭は太めでゆるいタッチにまとめ、強すぎない存在感を狙ったビジュアル設計。",
        "デザインを主役にするワンポイント配置。和の伝統要素とポップな線表現を組み合わせ、年代や性別を問わずコーデに取り入れやすい見え方を意識している。"
      ],
      description: "向かい合う二つの般若の顔を、炎のモチーフで包んだ和風イラストです。線は柔らかめにしつつ表情の輪郭を強調することで、和の雰囲気を保ちながら日常使いしやすいデザインに仕上げています。胸元ワンポイントに収めることで主張が強くなりすぎず、ジャケットや重ね着とも相性が良くなります。",
      videoUrl: "https://www.instagram.com/reel/DWeHNH6AS2_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://store.utaraska.co.jp/items/153118426",
          videoUrl: "https://www.instagram.com/reel/DWeHNH6AS2_/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
        },
      ],
      carouselImages: [
        "/designshelf/images/30_hannya/jp/30_tshirt_model_jp.jpg",
        "/designshelf/images/30_hannya/hoodie/30_hannya_model_hoodie.png",
        "/designshelf/images/30_hannya/design.png",
        "/designshelf/images/30_hannya/30_hannya_design.png"
      ]
    },
    {
      id: 113,
      title: "ゆるいユニコーンとユニコーン",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/29_unicorn/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/29_unicorn/design.png",
      modelImage: "/designshelf/images/29_unicorn/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86%E3%82%86%E3%82%8B%E3%81%84%E3%83%A6%E3%83%8B%E3%82%B3%E3%83%BC%E3%83%B3-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0G3B88CZZ?dib=eyJ2IjoiMSJ9.J82KLkJyOhaz4yvdkLbzHihTIcla7FstjWQhCDijtVcSeB8YEXJ1sd5JmVV86w--w0SZ2JqRtYqCBTKdEgTJDdxvgF-TPSz7IMhxsIEdt4Cvv8p3heyfLmxjj-MHWgs1BnXYNsYuS8ENFvdRn3c3MDMRM8jiHGS67y768_qPthNt_nlmO6tb_AuGd7wJTyuJc2f4z4eRuQrN7-cFraSgo8HqKtZbRExCzEaQCPPaIDyeDQApYgEP2tvpJTwlXrAhfFjObEGQjhcufNeZSRNfroG43g0RaU7BM3qcDKhYysM.G0Kh1O_oo5xThhIdt9Khn4jgKZc-Yotgzj1L6XSK-dc&dib_tag=se&qid=1776988357&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKX4N1W&customizationToken=MC_Assembly_1%23B0FJKX4N1W&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=467da08f28ae4479febc54217ad88b4f&ref_=as_li_ss_tl",
      features: [
        "左右に向かい合うユニコーンの顔をこだわりのゆるいタッチで描かれているデザイン。可愛さとユーモアを両立させ、日常のコーデに馴染む見え方を意識しています。",
        "どんな色でも映える配色設計で、ギフトやプレゼント、季節商品としても扱いやすいです。"
      ],
      description: "向かい合う二つのユニコーン顔を中心にしたシンプルなビジュアルデザインです。線を太めにしつつ表情はゆるくまとめているため、子供から大人まで幅広く使いやすいのが特徴です。胸元ワンポイントに収めることで主張が強くなりすぎず、複数の色やアイテムに展開しやすい設計にしています。",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%90%91%E3%81%8B%E3%81%84%E5%90%88%E3%81%86%E3%82%86%E3%82%8B%E3%81%84%E3%83%A6%E3%83%8B%E3%82%B3%E3%83%BC%E3%83%B3-face2face-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0G3B88CZZ?dib=eyJ2IjoiMSJ9.J82KLkJyOhaz4yvdkLbzHihTIcla7FstjWQhCDijtVcSeB8YEXJ1sd5JmVV86w--w0SZ2JqRtYqCBTKdEgTJDdxvgF-TPSz7IMhxsIEdt4Cvv8p3heyfLmxjj-MHWgs1BnXYNsYuS8ENFvdRn3c3MDMRM8jiHGS67y768_qPthNt_nlmO6tb_AuGd7wJTyuJc2f4z4eRuQrN7-cFraSgo8HqKtZbRExCzEaQCPPaIDyeDQApYgEP2tvpJTwlXrAhfFjObEGQjhcufNeZSRNfroG43g0RaU7BM3qcDKhYysM.G0Kh1O_oo5xThhIdt9Khn4jgKZc-Yotgzj1L6XSK-dc&dib_tag=se&qid=1776988357&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-8&customId=B0FJKX4N1W&customizationToken=MC_Assembly_1%23B0FJKX4N1W&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=467da08f28ae4479febc54217ad88b4f&ref_=as_li_ss_tl",
          videoUrl: "https://www.instagram.com/reel/DXh4T-aAdV4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
        {
          name: "トレーナー",
          price: "¥3,960",
          amazonLink: "https://www.amazon.co.jp/dp/B0G3B6RT4W?dib=eyJ2IjoiMSJ9.i3I9sKr4eHkgWgga8v2FIX90Kg8OtQTdZl4tDEP0cxbifOguakJ3HCNZMJUZCbR1KKLOYqNknkycMhBLw_5jNmugN6OoJmJZ_yFV9CTgSvHmNcK4sHEXFx0LLc-lRmk8i4TC4A0lYRlYmTdV9nBCFhOocwGPX3ktw46aHtS8s3skvE7jmjBzD0RpsfIf32Bo7d7ImZWtLqaZqUg3BxyM1W-oi9vvfBItc38X7u1S-kdwl0Nm--knsx9EC4MWvzD9HngsTF0JJxG0p2S-xzxNG_VzZx6TWcu9TgWWTARMMM8.Ypf4XeZWon56ng5ZSeo4k62IczuHW4bcl1j2AN3KGbU&dib_tag=se&qid=1763778675&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-13&customId=B078RZCQZR&customizationToken=MC_Assembly_1%23B078RZCQZR&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=9bc59ee2ee9bb28723677f74b020a7bf&ref_=as_li_ss_tl",
          videoUrl: "https://www.instagram.com/reel/DRWeWdfgaLw/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
      ],
    },
    {
      id: 112,
      title: "ゆるい風神雷神",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/1_fujin_raijin/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/1_fujin_raijin/design.png",
      modelImage: "/designshelf/images/1_fujin_raijin/jp/sweat_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/UNSTOPPABLE-%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B09JJZ7CYL?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=16BXF8JLVJYH8&dib=eyJ2IjoiMSJ9.8FGzkuSUtFcutETQj8B1F3hq6tGhcZcyvz4LVrJKBMfyV3BL94XDkQ3U5WTEcYzViI0xOqvyNG8_kM1J3F55C4wkZue7QdCPmdrlIi81nUElH2VMsaikhKYjQHiEKuS8I_E9WBvloHjgzLVgS2GAWeGGZM82lQoSMg0ecdazZfCMJumadYqxfV4FdL8iAPXGkXWzUx839s9OG0Ya1uxuMuJ7CONN6cTm882Hv6Ang1RfpXsa-SG5WBV2jXrbxq3c00HW6lqAzS2gWfC8pFHEL7O8MwBbTTaJ200JRb_0mjI.4y1az5zT80oVw_6mRH43pgeMgZGUOyJfot7742qts8Y&dib_tag=se&keywords=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E%2Bt%E3%82%B7%E3%83%A3%E3%83%84&qid=1773848900&sprefix=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9Et%E3%82%B7%E3%83%A3%E3%83%84%2Caps%2C195&sr=8-28&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=7da06f5029533cf02d839bb7873e943c&ref_=as_li_ss_tl",
      features: [
        "風神と雷神を可愛くデフォルメしたキャラクターアート。伝統モチーフをユーモラスに再構築した現代和風デザイン",
        "左右対称の配置とコンパクトな構図が印象的。ミニマルながらアート性が高く、ストリート系やポップアートファッションに最適"
      ],
      description: "このデザインは、日本の伝統美術に登場する「風神」と「雷神」をベースに、親しみやすいデフォルメキャラクターとして表現した和風ポップアートです。軽妙な表情とポップな色使いが特徴で、古典的な神話モチーフを現代的なスタイルへと再解釈しています。「風神雷神デザイン」「ポップアートファッション」など複数のキーワードに親和性が高く、日常着としてもギフトとしても魅力的なビジュアルアートです。",
      videoUrl: "https://www.instagram.com/reel/DWCClKQgdg2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/UNSTOPPABLE-%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B09JJZ7CYL?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&crid=16BXF8JLVJYH8&dib=eyJ2IjoiMSJ9.8FGzkuSUtFcutETQj8B1F3hq6tGhcZcyvz4LVrJKBMfyV3BL94XDkQ3U5WTEcYzViI0xOqvyNG8_kM1J3F55C4wkZue7QdCPmdrlIi81nUElH2VMsaikhKYjQHiEKuS8I_E9WBvloHjgzLVgS2GAWeGGZM82lQoSMg0ecdazZfCMJumadYqxfV4FdL8iAPXGkXWzUx839s9OG0Ya1uxuMuJ7CONN6cTm882Hv6Ang1RfpXsa-SG5WBV2jXrbxq3c00HW6lqAzS2gWfC8pFHEL7O8MwBbTTaJ200JRb_0mjI.4y1az5zT80oVw_6mRH43pgeMgZGUOyJfot7742qts8Y&dib_tag=se&keywords=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E%2Bt%E3%82%B7%E3%83%A3%E3%83%84&qid=1773848900&sprefix=%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9Et%E3%82%B7%E3%83%A3%E3%83%84%2Caps%2C195&sr=8-28&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=7da06f5029533cf02d839bb7873e943c&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWCClKQgdg2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "トレーナー", price: "¥3,980", amazonLink: "https://www.amazon.co.jp/%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E7%A5%9E%E3%82%AD%E3%83%A3%E3%83%A9-%E3%83%9D%E3%83%83%E3%83%97%E3%82%A2%E3%83%BC%E3%83%88%E3%83%95%E3%82%A1%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E5%92%8C%E9%A2%A8-%E3%83%88%E3%83%AC%E3%83%BC%E3%83%8A%E3%83%BC/dp/B0FVKY6GG7?dib=eyJ2IjoiMSJ9.Djs-xnpnjutTH01g4qR5a8Kdz8HIqKL8nog0hy5bJdSZj0lqkKu4hDwWogm_1LtKKvC8v0VjiAL6eFBGi8rWpmugN6OoJmJZ_yFV9CTgSvHmNcK4sHEXFx0LLc-lRmk8i4TC4A0lYRlYmTdV9nBCFtX6FhSVDO86Ya_4Hp2eDl2K1NSb3KU3VpaT4SdyH0TMz8rFrAzrxx1vt4bVitkf-zichJL21cdxc-78YtnTP2Fn5sVPVHeSQpG_ppqf7bfjlA5ycZPZgy_HtznDbBdOiIJk5wmIpXmFLlXj4H7ZkRs.4H07JeCdfFnkz-KWqppmw8x9aonL779FLfFhyLs6eLc&dib_tag=se&qid=1763080463&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-24&customId=B078RZR8ZS&customizationToken=MC_Assembly_1%23B078RZR8ZS&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=aaedc370c7f9527b5233472705dca40a&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DRBGUjCgQZ4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "ジップパーカー", price: "¥4,480", amazonLink: "https://www.amazon.co.jp/%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1%E7%A5%9E%E3%82%AD%E3%83%A3%E3%83%A9-%E3%83%9D%E3%83%83%E3%83%97%E3%82%A2%E3%83%BC%E3%83%88%E3%83%95%E3%82%A1%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E5%92%8C%E9%A2%A8-%E3%82%B8%E3%83%83%E3%83%97%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FVKQ2ZWB?dib=eyJ2IjoiMSJ9.Hp_1I66NCXAZfU-BIU7LMw9KmjqjVtdT4UKfHVpY6u14zcPP1y_0eQm4wJ8LC3jxPw6as1enhNqJ8Vj5vcHc0H6pwxJsKhocJ5mBTtGpCnaxesiM6naJR-B848K-jVNDxbfg6iZHkhj3bpiDIsEYKLHUkKupvEc4O49xGgtHjuBPlleTyiTQb_cBCYc_easGbTNmXiTBjYaUf4zhvR8KLIlrOg-j3HcPmrkKQ7jbAJNqW1JeQi7RGGep50rcp0iaEFyo4oTadXMRz7jkey7SR9NsV0GxtWswrNVyHkWdzxY.FpwaIX2BfSVriAi53IIcJkSk7UG2-7TZGM-LyNxoIPA&dib_tag=se&qid=1761380626&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-11&customId=B07PB7M4F1&customizationToken=MC_Assembly_1%23B07PB7M4F1&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5eda7097590e2f695ca204a46b7ad8ca&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQOlTdWAWx8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" }
      ],
      carouselImages: [
        "/designshelf/images/1_fujin_raijin/jp/tshirt_model.jpg",
        "/designshelf/images/1_fujin_raijin/jp/sweat_model.png",
        "/designshelf/images/1_fujin_raijin/jp/zip_hoodie_model.png",
        "/designshelf/images/1_fujin_raijin/design.png"
      ]
    },
    {
      id: 108,
      title: "ゆるいライオン",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/26_lion/jp/tshirt_model.jpg",
      designImage: "/designshelf/images/26_lion/design.png",
      modelImage: "/designshelf/images/26_lion/jp/tshirt_model.jpg",
      price: "¥2,300",
      amazonLink: "https://store.utaraska.co.jp/items/153114726",
      features: [
        "ライオンを大胆で印象的なゆるいタッチで表現。ユニークで目を引くアートスタイル",
        "普段着、カジュアルコーデ、ギフト用途まで幅広く使える汎用性の高いデザイン"
      ],
      description: "力強さと愛嬌を併せ持つこのライオンモチーフは、日本文化やアジアンテイストを好む方におすすめ。個性を演出したいシーンやプレゼントにも最適です。単体での着用はもちろん、重ね着やカジュアルな外出着としても使いやすいデザインです。贈り物としても選びやすいデザインで、年代を問わず合わせやすい点が特徴です。",
      videoUrl: "https://www.instagram.com/reel/DXe0xx5AXm0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        {
          name: "Tシャツ",
          price: "¥2,300",
          amazonLink: "https://store.utaraska.co.jp/items/153114726",
          videoUrl: "https://www.instagram.com/reel/DXe0xx5AXm0/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
        },
      ],
    },
    {
      id: 107,
      title: "ゆるい阿修羅",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/4_ashura/tshirt_model.jpg",
      designImage: "/designshelf/images/4_ashura/4_ashura_design.png",
      modelImage: "/designshelf/images/4_ashura/4_ashura_hoodie_model.png",
      price: "¥2,300",
      amazonLink: "https://store.utaraska.co.jp/items/153118438",
      features: [
        "阿修羅像をモチーフに、ゆるキャラ風に再構築したユニークなアートデザイン。伝統とユーモアが融合した現代風ミニマル仏像イラスト。",
        "シンプルながら存在感のある線画スタイルと、和柄をあしらった腰巻がアクセント。仏像ファンや仏教カルチャーに興味のある人にも刺さる個性派グラフィック。"
      ],
      description: "このデザインは、日本で広く知られる阿修羅像を、ポップかつユーモラスなタッチで表現した\"ゆるアート\"作品です。宗教的荘厳さよりも、日常に溶け込むかわいさと不思議な存在感を持ち、仏像・仏教カルチャー・和風アート・ご利益デザイン・ゆるキャラ・サブカル・アジアンテイストといった複数のジャンルにアピールします。シンプルな白地に映えるミニマル構成で、老若男女問わず楽しめるデザインです。ユニークなギフトを探している方におすすめ。",
      videoUrl: "https://www.instagram.com/reel/DWY3QEmgS7C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://store.utaraska.co.jp/items/153118438", videoUrl: "https://www.instagram.com/reel/DWY3QEmgS7C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
      ],
      carouselImages: [
        "/designshelf/images/4_ashura/tshirt_model.jpg",
        "/designshelf/images/4_ashura/4_ashura_hoodie_model.png",
        "/designshelf/images/4_ashura/4_ashura_design.png"
      ]
    },
    {
      id: 106,
      title: "ゆるい日本のお面たち",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/2_japanese_masks/jp/japanese_masks_tshirt_model_jp.jpg",
      designImage: "/designshelf/images/2_japanese_masks/japanese_masks_design.png",
      modelImage: "/designshelf/images/2_japanese_masks/japanese_masks_sweat_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/dp/B0D7X1JWJV?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=032c91e7be0ce8e092edae6f795632a9&ref_=as_li_ss_tl",
      features: [
        "6種類の日本伝統仮面をポップに表現した、視覚的にインパクトのあるデザイン。",
        "能・狂言・祭りなどに登場する仮面をモチーフに、日本文化の奥深さをユーモラスに表現。"
      ],
      description: "「JAPANESE MASKS」の文字の上に、6種類の日本の伝統的な仮面がカラフルに描かれたユニークなデザインです。それぞれの仮面は、能や狂言、祭りなどで使用されるもので、文化的な背景や象徴的な意味を持っています。表情豊かで個性的な仮面が並ぶことで、日本文化の多様性や奥深さをユーモラスかつアーティスティックに表現しています。インパクトのあるビジュアルで、日本文化が好きな方、和モチーフのアートを楽しみたい方、個性的なスタイルを求める方におすすめです。",
      videoUrl: "https://www.instagram.com/reel/DWWOXW5gTSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/dp/B0D7X1JWJV?customId=B07537SGL9&customizationToken=MC_Assembly_1%23B07537SGL9&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=032c91e7be0ce8e092edae6f795632a9&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWWOXW5gTSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "トレーナー", price: "¥3,960", amazonLink: "https://www.amazon.co.jp/%E6%97%A5%E6%9C%AC%E3%81%AE%E3%81%8A%E9%9D%A2-%E3%83%87%E3%83%95%E3%82%A9%E3%83%AB%E3%83%A1-%E5%92%8C%E9%A2%A8%E3%83%9D%E3%83%83%E3%83%97%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-JAPANESE-MASKS/dp/B0FH9VJRZ4?dib=eyJ2IjoiMSJ9.aoRJrvTZ8QOe4Ok-rHY_0ujHxhzjsq8pwrIInV9apCoubCVEgc8V5qyRDRPsCYl9W5Afke1WKq6BaUL0m3u8NNFSCxohwBthLLQ7dFBDxqPFcSZhpC7kJwEdk2f5PY2Z6LNDdiImIgYChMMLgg68gbWDd55s12EiPjkIF5MXqhsTdtondotTXqDRoM9obhq1DYUe5fwoUJiI9THYQscl9zth23u9gpnIudAyKeumB21U33_dXyIkQTH6Ya6Nnv-ilsHJDIUUWrjqs_T4-OjetzfKgTtcu7LVi2JgIOViNtE.PuhZbDF1Nh1z04eddeIDjoWEoJ_D83Dd_XtpdvQNh6U&dib_tag=se&qid=1762003843&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-26&customId=B0FHPK3XWN&customizationToken=MC_Assembly_1%23B0FHPK3XWN&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bd4418261c639c3f22c3836ac9dbdb53&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWWOXW5gTSY/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" }
      ],
      carouselImages: [
        "/designshelf/images/2_japanese_masks/jp/japanese_masks_tshirt_model_jp.jpg",
        "/designshelf/images/2_japanese_masks/japanese_masks_sweat_model.png",
        "/designshelf/images/2_japanese_masks/japanese_masks_design.png"
      ]
    },
    {
      id: 105,
      title: "ゆるい虎",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/3_tiger/3_tiger_tshirt_model_jp.jpg",
      designImage: "/designshelf/images/3_tiger/3_tiger_design.png",
      modelImage: "/designshelf/images/3_tiger/3_tiger_hooodie_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0DPX46DRR?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774613922&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-6&customId=B07536XX75&customizationToken=MC_Assembly_1%23B07536XX75&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5500c213e2d65e40f6eae19f7bc88cd6&ref_=as_li_ss_tl",
      features: [
        "大胆で印象的な虎の顔を和風テイストで表現した、ユニークで目を引くアートスタイル。",
        "ゆるキャラ風のかわいらしさと、伝統的なジャパニーズタトゥーアートの要素を融合したポップなデザイン。"
      ],
      description: "このデザインは、和風のタトゥーアートから着想を得た虎の顔を、ポップでゆるいキャラクター風にアレンジしたものです。力強さと愛嬌を併せ持つこの虎モチーフは、日本文化やアジアンテイストを好む方におすすめ。個性を演出したいシーンやプレゼントにも最適です。",
      videoUrl: "https://www.instagram.com/reel/DWXiuyAAeuG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0DPX46DRR?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774613922&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-6&customId=B07536XX75&customizationToken=MC_Assembly_1%23B07536XX75&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=5500c213e2d65e40f6eae19f7bc88cd6&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWXiuyAAeuG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3-%E5%92%8C%E9%A2%A8%E3%82%BF%E3%82%A4%E3%82%AC%E3%83%BC%E3%83%95%E3%82%A7%E3%82%A4%E3%82%B9-%E2%80%93-%E3%82%86%E3%82%8B%E3%81%8B%E3%82%8F%E8%99%8E%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3-%E3%83%91%E3%83%BC%E3%82%AB%E3%83%BC/dp/B0FW2XZ3Z5?dib=eyJ2IjoiMSJ9.DgcZrcj9ZF4ZwYt72znmJYOLejvlTy7fpr_u4Ius2LESeB8YEXJ1sd5JmVV86w--afEgYwEcNreJ5VK9ZDIlXFtIHgL3Aedj2JXo_osl_FoczlkS5nGD3g85bGvF_k0rfOA1WjaUUtPzlRvwlR_Hi2K4mBXhCc9jMpd5p1PotwtEy23iyDONJem1XvHxAVFpeCej-I8VkZkpQ6vzFnXYQWvNaw6IBgXEjmj0j6icYIoTzV0ux3pHNlMCYPXpe3hRVXQb4ZBSMRlsarZ1apfc2lqaFimsoRmQFcPQ5GoN8rc.tzP_oVOIcN1XhhkfgheTY97YYdbFmm2JBsPky-NCbh8&dib_tag=se&qid=1761865636&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-15&customId=B078RXQC7K&customizationToken=MC_Assembly_1%23B078RXQC7K&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=389006cc8f0cee5ffe601cc89ebfe1e4&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQc5u-SgTfA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" }
      ],
      carouselImages: [
        "/designshelf/images/3_tiger/3_tiger_tshirt_model_jp.jpg",
        "/designshelf/images/3_tiger/3_tiger_hooodie_model.png",
        "/designshelf/images/3_tiger/3_tiger_design.png"
      ]
    },
    {
      id: 104,
      title: "ゆるい龍と龍",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/6_dragondragon/6_dragondragon_tshirt_model.jpg",
      designImage: "/designshelf/images/6_dragondragon/6_dragondragon_design.png",
      modelImage: "/designshelf/images/6_dragondragon/6_dragondragon_model.png",
      price: "¥2,300",
      amazonLink: "https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E9%BE%8D-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7ST3BCV?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774614140&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=796c3be75fbfc6f7c847d35f74608832&ref_=as_li_ss_tl",
      features: [
        "左右対称に配置されたドラゴンの顔がユニークで目を引くアートデザイン。ミニマルな構成ながらインパクト抜群。",
        "和風モチーフにポップアートの要素を加えた現代的グラフィック。アジアンテイスト、カジュアルファッション、ストリートアートにマッチ。"
      ],
      description: "このデザインは、左右対称に配置された龍（ドラゴン）の顔が特徴の、ポップで遊び心あふれる和風アートです。アート、ストリート系、アジアンモチーフ、和柄ファッション、オリエンタルデザインなど、幅広いジャンルに対応。デフォルメされた龍の表情がキャッチーで、男女問わず着こなしのアクセントとして最適です。個性的なファッションを楽しみたい方、ギフト用途にもおすすめの一着です。",
      videoUrl: "https://www.instagram.com/reel/DWYyGmEgUvG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      variations: [
        { name: "Tシャツ", price: "¥2,300", amazonLink: "https://www.amazon.co.jp/%E3%82%A6%E3%82%BF%E3%83%A9%E3%82%B9%E3%82%AB-%E9%BE%8D%E3%81%A8%E9%BE%8D-T%E3%82%B7%E3%83%A3%E3%83%84/dp/B0D7ST3BCV?dib=eyJ2IjoiMSJ9.Rcm0veJav0VWzU5WWYDk7f7Tj3sfSCgdZ7KvedTwyAt9vT_IE6gId3I47oK_Rpm0eQAbI5PRdhgjNO6iCzKzsTk4rnzHrR4d9PHnSSXBdbqDty54vl856GM8EfBCOmGKgEfDSBskwtOqafZUsyRcrl__2HRDZX14jfmGhD8fKgbgNL0rsLpW-JTrE89nVCgjOCEeAu1Iuohg7FbtDzx-OfZCghKnHDSghivnxCCeSmt1IPPccE7Va4NlGEkD1y7I0vkVV-Kapn7rHr-mzNQnyhgTeqQy3olO93qd0aXTrrY.r2cHPeo54QTDAO8goOcVuEFsXzTZN0eoi2g-8FX-Htg&dib_tag=se&qid=1774614140&refinements=p_4%3A%E3%82%86%E3%82%8B%E3%82%B9%E3%82%BF%E3%82%A4%E3%83%AB%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%91%E3%83%B3&s=apparel&sr=1-1&customId=B0FJL6Q9CC&customizationToken=MC_Assembly_1%23B0FJL6Q9CC&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=796c3be75fbfc6f7c847d35f74608832&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DWYyGmEgUvG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" },
        { name: "パーカー", price: "¥4,400", amazonLink: "https://www.amazon.co.jp/dp/B0FY6LHTK1?customId=B0FHTJ9SL4&customizationToken=MC_Assembly_1%23B0FHTJ9SL4&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=bee5e49720836eb6dd191321cd1e6af6&ref_=as_li_ss_tl", videoUrl: "https://www.instagram.com/reel/DQaXIDAgQbC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" }
      ],
      carouselImages: [
        "/designshelf/images/6_dragondragon/6_dragondragon_tshirt_model.jpg",
        "/designshelf/images/6_dragondragon/6_dragondragon_model.png",
        "/designshelf/images/6_dragondragon/6_dragondragon_design.png"
      ]
    },
    {
      id: 102,
      title: "ゆるい龍と虎 パーカー",
      brand: "ゆるスタイル・ジャパン",
      image: "/designshelf/images/5_dragon_tiger/5_dragon_tiger.png",
      designImage: "/designshelf/images/5_dragon_tiger/5_dragon_tiger_design.png",
      modelImage: "/designshelf/images/5_dragon_tiger/5_dragon_tiger_hoodie_model.png",
      price: "¥4,400",
      amazonLink: "https://www.amazon.co.jp/dp/B0FV7WXNMV?customId=B078RWX7VM&customizationToken=MC_Assembly_1%23B078RWX7VM&th=1&psc=1&linkCode=ll2&tag=designshelf-22&linkId=710e4a0b62aa1a02213f536e664073b0&ref_=as_li_ss_tl",
      features: [
        "伝説の神獣「龍」と猛獣「虎」が向かい合う、力強くもユーモラスな構図。和風×対称構図の王道をポップなイラストで再構築。",
        "キャラクター調にデフォルメされた表情が印象的。親しみやすさとエネルギーを兼ね備えた現代アジアンアートの一作。"
      ],
      description: "このデザインは、東洋の象徴的存在である「龍」と「虎」が向かい合う\"龍虎相対\"の構図を、ポップなテイストとキャラクター風の表現で現代的に再解釈したアートワークです。左右に配置された顔が視線を交わすことで、静的ながらも緊張感のある対峙を演出。伝統的な龍虎モチーフにユーモアと親しみやすさを加えることで、アートファッション・和風ポップ・ストリート系・デフォルメアニマルデザインなど多ジャンルにマッチするビジュアルに仕上がっています。文化的象徴性とデザイン性の両方を兼ね備えた作品です。",
      videoUrl: "https://www.instagram.com/reel/DQSnANAgZiM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    },
  ];

  // 現在のポップアップ対象（サムネやタブ表示に使用）
  const currentProductId = popupId ? parseInt(popupId.replace('imagePopup', '')) : null;
  const currentProduct: Product | undefined = currentProductId ? products.find(p => p.id === currentProductId) : undefined;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm">
        <nav>
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
            <Link href="/odd/en" className="flex items-center">
              <Image 
                src="/designshelf/images/logo.png" 
                alt="utaraska odd" 
                width={120} 
                height={60}
                className="w-[100px] sm:w-[120px] h-auto hover:scale-105 transition-transform"
              />
              
            </Link>
            <div className="flex items-center gap-6">
              <Link href="https://www.utaraska.co.jp/odd/en" className="text-gray-600 hover:text-gray-900 transition-colors">ホーム</Link>
              <Link href="/odd/en/brands" className="text-gray-600 hover:text-gray-900 transition-colors">ブランド</Link>
              <Link href="/odd/en/contact" className="text-gray-600 hover:text-gray-900 transition-colors">お問い合わせ</Link>
              <Link href="/odd/en/about" className="text-gray-600 hover:text-gray-900 transition-colors">運営者情報</Link>
            </div>
          </div>
        </nav>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* ブランドヘッダー */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-center mb-4 text-gray-800">ゆるスタイル・ジャパン</h1>
            <p className="text-lg text-center text-gray-600 max-w-4xl mx-auto">
              伝統的な日本のモチーフを、かわいくデフォルメしたポップアートデザインを展開するブランド。和風キャラクターアートの新しい表現を追求します。
            </p>
          </div>
        </section>

        {/* 商品セクション */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">ゆるスタイル・ジャパンの商品</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-300 w-full self-start">
                <div 
                  className="p-4 flex justify-center items-center h-72 bg-white cursor-pointer relative"
                  onClick={() => openImagePopup(product.id)}
                >
                  {product.carouselImages && product.carouselImages.length > 0 ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {product.carouselImages.map((img, imgIndex) => (
                        <Image
                          key={imgIndex}
                          src={img}
                          alt={`${product.title} - 画像${imgIndex + 1}`}
                          width={256}
                          height={256}
                          className={`object-contain hover:scale-105 transition-opacity duration-300 absolute ${
                            (carouselIndices[product.id] ?? 0) === imgIndex ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      ))}
                      {product.carouselImages.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCarouselIndices(prev => ({
                                ...prev,
                                [product.id]: prev[product.id] === undefined ? product.carouselImages!.length - 1 : (prev[product.id] - 1 + product.carouselImages!.length) % product.carouselImages!.length
                              }));
                            }}
                            className="absolute left-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors"
                            aria-label="前の画像"
                          >
                            ‹
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCarouselIndices(prev => ({
                                ...prev,
                                [product.id]: prev[product.id] === undefined ? 1 : (prev[product.id] + 1) % product.carouselImages!.length
                              }));
                            }}
                            className="absolute right-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors"
                            aria-label="次の画像"
                          >
                            ›
                          </button>
                          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-10">
                            {product.carouselImages.map((_, dotIndex) => (
                              <button
                                key={dotIndex}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCarouselIndices(prev => ({
                                    ...prev,
                                    [product.id]: dotIndex
                                  }));
                                }}
                                className={`w-2 h-2 rounded-full transition-colors ${
                                  (carouselIndices[product.id] ?? 0) === dotIndex ? 'bg-white' : 'bg-white/50'
                                }`}
                                aria-label={`画像${dotIndex + 1}に移動`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <Image 
                      src={product.modelImage ?? product.image} 
                      alt={product.title}
                      width={256}
                      height={256}
                      className="object-contain hover:scale-105 transition-transform"
                    />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1 min-h-[3rem]">{product.title}</h3>
                  <Link 
                    href={
                      product.brand === "ゆるスタイル・ジャパン" ? "/odd/en/brands/yuru-style-japan" :
                      product.brand === "ワロタ商店" ? "/odd/en/brands/warota-shoten" :
                      product.brand === "Japanese Art Studio" ? "/odd/en/brands/japanese-art-studio" :
                      "/odd/en/brands"
                    }
                    className="text-blue-600 font-medium mb-4 hover:text-blue-800 transition-colors"
                  >
                    {product.brand}
                  </Link>
                  
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleDetails(index);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className={`text-gray-600 hover:text-gray-900 mb-4 text-left transition-colors relative after:absolute after:right-0 ${expandedDetails === index ? "after:content-['−']" : "after:content-['+']"}`}
                  >
                    商品詳細
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedDetails === index ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                    style={{ pointerEvents: 'none' }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onMouseUp={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onTouchEnd={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <div className="mb-4">
                      {product.features.map((feature, idx) => (
                        <p 
                          key={idx} 
                          className="text-sm text-gray-600 mb-2"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        >
                          {feature}
                        </p>
                      ))}
                    </div>
                    <p 
                      className="text-sm text-gray-700 leading-relaxed"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                    >
                      {product.description}
                    </p>
                  </div>
                  
                  {product.variations ? (
                    <div className="mt-auto pt-4 space-y-3">
                      {product.variations.map((variation, idx) => (
                        <div key={idx} className="flex flex-col gap-1 border-b border-gray-200 pb-2 last:border-b-0">
                          <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="text-sm font-medium text-gray-800">{variation.name}</span>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-lg font-bold text-gray-800">{variation.price}</span>
                                <span className="text-xs text-gray-500">税込</span>
                              </div>
                            </div>
                            <a
                              href={variation.amazonLink}
                              target="_blank"
                              rel="noopener noreferrer nofollow"
                              className={isBaseStoreLink(variation.amazonLink) ? 'base-btn' : 'amazon-btn'}
                              aria-label={
                                isBaseStoreLink(variation.amazonLink)
                                  ? `BASEストアで${variation.name}を見る`
                                  : `Amazonで${variation.name}を見る`
                              }
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span className="label">
                                {isBaseStoreLink(variation.amazonLink) ? (
                                  <>
                                    BASE
                                    <br />
                                    で見る
                                  </>
                                ) : (
                                  <>
                                    Amazon
                                    <br />
                                    で見る
                                  </>
                                )}
                              </span>
                            </a>
                          </div>
                          {variation.instagramPreparing && (
                            <p className="text-xs text-gray-500">Instagram：準備中</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-800">{product.id === 102 ? '¥4,400' : product.id === 103 ? '¥3,960' : product.price}</span>
                        <span className="text-sm text-gray-500">税込</span>
                      </div>
                      <a 
                        href={product.amazonLink}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className={isBaseStoreLink(product.amazonLink) ? 'base-btn' : 'amazon-btn'}
                        aria-label={
                          isBaseStoreLink(product.amazonLink)
                            ? 'BASEストアでこの商品を見る'
                            : 'Amazonでこの商品を見る'
                        }
                      >
                        <span className="label">
                          {isBaseStoreLink(product.amazonLink) ? (
                            <>
                              BASE
                              <br />
                              で見る
                            </>
                          ) : (
                            <>
                              Amazon
                              <br />
                              で見る
                            </>
                          )}
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 画像ポップアップ */}
      {popupImage && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={closeImagePopup}
        >
          <div className="relative w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col md:flex-row items-center gap-4 md:gap-8" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeImagePopup}
              className="absolute -top-8 md:-top-10 right-0 text-white text-3xl cursor-pointer p-2 z-10"
            >
              &times;
            </button>
            
            {/* 画像表示エリア */}
            <div className="relative w-full md:max-w-[80vw] h-full md:max-h-[80vh] bg-black rounded-lg flex justify-center items-center flex-1">
              <Image
                src={popupImage}
                alt="拡大画像"
                width={800}
                height={800}
                className={`w-full h-full max-w-full max-h-[85vh] md:max-h-[80vh] object-contain cursor-pointer transition-transform ${
                  isZoomed ? 'scale-150' : 'scale-100'
                }`}
                onClick={toggleZoom}
              />
              <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-sm">
                拡大
              </div>
            </div>
            
            {/* コントロールエリア */}
            <div className="flex flex-row md:flex-col gap-2 md:gap-4 md:min-w-[200px] w-full md:w-auto justify-center md:justify-start">
              {currentProduct && (
                <>
                  <button
                    onClick={() => switchImageType('product')}
                    className={`flex flex-col items-center p-3 rounded transition-colors ${
                      currentImageType === 'product' 
                        ? 'bg-white text-black' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Image
                      src={currentProduct.image}
                      alt="商品画像"
                      width={64}
                      height={64}
                      className="object-contain mb-2"
                    />
                    <span className="text-sm">商品画像</span>
                  </button>
                  <button
                    onClick={() => switchImageType('design')}
                    className={`flex flex-col items-center p-3 rounded transition-colors ${
                      currentImageType === 'design' 
                        ? 'bg-white text-black' 
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Image
                      src={currentProduct.designImage}
                      alt="デザイン画像"
                      width={64}
                      height={64}
                      className="object-contain mb-2"
                    />
                    <span className="text-sm">デザイン画像</span>
                  </button>
                  {currentProduct.modelImage && (
                    <button
                      onClick={() => switchImageType('model')}
                      className={`flex flex-col items-center p-3 rounded transition-colors ${
                        currentImageType === 'model' 
                          ? 'bg-white text-black' 
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <Image
                        src={currentProduct.modelImage}
                        alt="着用イメージ"
                        width={64}
                        height={64}
                        className="object-contain mb-2"
                      />
                      <span className="text-sm">着用イメージ</span>
                    </button>
                  )}
                  {currentProduct.videoUrl && (
                    <a
                      href={currentProduct.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 rounded bg-white/20 text-white hover:bg-white/30 transition-colors mt-2"
                    >
                      <Image
                        src="/designshelf/images/Instagram_logo.png"
                        alt="Instagram"
                        width={20}
                        height={20}
                        className="w-5 h-5"
                        unoptimized
                      />
                      <span className="text-sm">Instagramで見る</span>
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* フッター */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                <UtaraskaCorporateLink className="hover:text-gray-200 transition-colors" />
              </h3>
              <p className="text-gray-300 mb-2">〒150-0001 東京都渋谷区神宮前4-18-9</p>
              <p className="text-gray-300">contact@utaraska.co.jp</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">utaraska odd</h4>
              <ul className="space-y-2">
                <li><Link href="/odd/en/brands" className="text-gray-300 hover:text-white transition-colors">ブランド一覧</Link></li>
                <li><Link href="/odd/en/about" className="text-gray-300 hover:text-white transition-colors">運営者情報</Link></li>
                <li>
                  <Link href="/odd/en/contact" className="text-gray-300 hover:text-white transition-colors">お問い合わせ</Link>
                  <div className="text-xs text-gray-500 mt-1">v0.1.4</div>
                </li>
              </ul>
              <div className="mt-6">
                <a 
                  href="https://www.instagram.com/utaraska_odd/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                >
                  <Image 
                    src="/designshelf/images/Instagram_logo.png" 
                    alt="Instagram" 
                    width={20} 
                    height={20}
                    className="w-5 h-5"
                    unoptimized
                  />
                  <span className="text-sm">@utaraska_odd</span>
                </a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-gray-700">
            <p className="text-gray-400 mb-2">&copy; 2025 <UtaraskaCorporateLink className="hover:text-gray-300 transition-colors">ウタラスカ合同会社</UtaraskaCorporateLink>. All rights reserved.</p>
            <p className="text-xs text-gray-500 max-w-4xl mx-auto">
              一部の着用画像はAIで生成・編集しており、色味や細部が実物と異なる場合があります。ご購入前はAmazonの商品説明等をご確認ください。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
