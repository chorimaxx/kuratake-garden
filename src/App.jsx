import React, { useState, useMemo } from 'react';
import { Search, Flower, Sprout, Calendar, Info, Leaf, Utensils, Sparkles, Shovel, Languages } from 'lucide-react';

const gardenData = [
  {
    month: 1,
    label: { en: "January", ja: "1月 / Jan" },
    entries: [
      { name: { en: "Kikuimo (Jerusalem Artichoke)", ja: "菊芋 (Kikuimo)" }, type: "veg", action: "harvest", note: { en: "Harvesting Kikuimo. Very healthy.", ja: "キクイモの収穫。健康に良い。" } },
      { name: { en: "Maito Melons", ja: "メロン (Melons)" }, type: "veg", action: "general", note: { en: "Managing melon patch.", ja: "Maito melonsの管理。" } },
      { name: { en: "Spiral Broccoli", ja: "スパイラルブロッコリー" }, type: "veg", action: "harvest", note: { en: "Unique spiral shape.", ja: "Spiral Broccoli" } },
      { name: { en: "Shiitake Mushrooms", ja: "しいたけ (Shiitake)" }, type: "veg", action: "harvest", note: { en: "Drying (Dried) for preservation.", ja: "乾燥（Dried）保存。" } },
      { name: { en: "Green Onions (Negi)", ja: "ネギ (Green Onions)" }, type: "veg", action: "harvest", note: { en: "Harvesting for cooking.", ja: "収穫して料理に使用。" } },
      { name: { en: "Kinkan (Kumquat)", ja: "金柑 (Kinkan)" }, type: "veg", action: "harvest", note: { en: "Winter citrus harvest.", ja: "冬の収穫。" } },
      { name: { en: "Broccoli", ja: "ブロッコリー" }, type: "veg", action: "harvest", date: { en: "Jan 2", ja: "1/2" }, note: { en: "Broccoli harvest.", ja: "収穫。" } },
      { name: { en: "Yuzu", ja: "柚子" }, type: "veg", action: "harvest", date: { en: "Jan 5", ja: "1/5" }, note: { en: "Yuzu harvest.", ja: "柚子の収穫。" } },
      { name: { en: "Pink Lilies", ja: "ピンクの百合" }, type: "flower", action: "bloom", date: { en: "Jan 7", ja: "1/7" }, note: { en: "Pink lilies bloom.", ja: "開花。" } },
      { name: { en: "Purple Daikon", ja: "紫大根" }, type: "veg", action: "general", date: { en: "Jan 10", ja: "1/10" }, note: { en: "Purple daikon.", ja: "記録。" } },
      { name: { en: "Citrus", ja: "柑橘類" }, type: "veg", action: "harvest", date: { en: "Jan 11", ja: "1/11" }, note: { en: "Citrus harvest.", ja: "収穫。" } },
      { name: { en: "Purple Cabbage", ja: "紫キャベツ" }, type: "veg", action: "general", date: { en: "Jan 13", ja: "1/13" }, note: { en: "Medium size.", ja: "中くらいのサイズへ成長。" } },
      { name: { en: "Plum & Red Camellia", ja: "梅と赤い椿" }, type: "flower", action: "bloom", date: { en: "Jan 16", ja: "1/16" }, note: { en: "Blossoms.", ja: "梅と赤い椿が開花。" } },
      { name: { en: "Carrots", ja: "にんじん" }, type: "veg", action: "harvest", date: { en: "Jan 17", ja: "1/17" }, note: { en: "Carrot harvest.", ja: "収穫。" } },
      { name: { en: "Amanatsu", ja: "甘夏" }, type: "veg", action: "harvest", date: { en: "Jan 23", ja: "1/23" }, note: { en: "Amanatsu harvest.", ja: "甘夏の収穫。" } },
      { name: { en: "Kumquat", ja: "金柑" }, type: "veg", action: "harvest", date: { en: "Jan 27", ja: "1/27" }, note: { en: "Kumquat harvest.", ja: "金柑の収穫。" } }
    ]
  },
  {
    month: 2,
    label: { en: "February", ja: "2月 / Feb" },
    entries: [
      { name: { en: "Asparagus", ja: "アスパラガス (Asparagus)" }, type: "veg", action: "plant", note: { en: "Preparing for spring growth.", ja: "春に向けた準備。" } },
      { name: { en: "Potatoes", ja: "ジャガイモ (Potatoes)" }, type: "veg", action: "plant", note: { en: "Planted on Jan 20th.", ja: "1/20に植え付け。" } },
      { name: { en: "Snapdragons", ja: "金魚草 (Snapdragons)" }, type: "flower", action: "plant", note: { en: "Starting planting phase.", ja: "植え付け。" } },
      { name: { en: "Lettuce & Cabbage", ja: "レタス・キャベツ" }, type: "veg", action: "plant", note: { en: "Already planted. Rainbow leaves observed.", ja: "虹色の葉（rainbow leaves）の記録。" } },
      { name: { en: "Spinach", ja: "ほうれん草 (Spinach)" }, type: "veg", action: "harvest", note: { en: "Winter harvest.", ja: "冬の収穫。" } },
      { name: { en: "Snow Drops", ja: "スノードロップ" }, type: "flower", action: "bloom", note: { en: "First signs of spring.", ja: "早春の開花。" } },
      { name: { en: "Daffodils", ja: "水仙 (Daffodils)" }, type: "flower", action: "bloom", note: { en: "Recorded on March 16th later.", ja: "3/16の記録あり。" } },
      { name: { en: "Magnolia", ja: "木蓮 (Magnolia)" }, type: "flower", action: "bloom", note: { en: "Around Feb 15th. Spring is coming.", ja: "2/15頃。春の訪れ。" } },
      { name: { en: "Crocuses", ja: "クロッカス (Crocuses)" }, type: "flower", action: "bloom", note: { en: "Confirmed blooming on Feb 28th.", ja: "2/28に開花確認。" } },
      { name: { en: "Pansies", ja: "パンジー" }, type: "flower", action: "bloom", date: { en: "Feb 3", ja: "2/3" }, note: { en: "Pansies look nice.", ja: "花がきれいに咲いている。" } },
      { name: { en: "Kumquat", ja: "金柑" }, type: "veg", action: "harvest", date: { en: "Feb 4, 22", ja: "2/4, 22" }, note: { en: "Kumquat harvest.", ja: "収穫の記録。" } },
      { name: { en: "Red Cabbage", ja: "紫キャベツ" }, type: "veg", action: "general", date: { en: "Feb 5", ja: "2/5" }, note: { en: "Starting to form ball.", ja: "結球し始めた。" } },
      { name: { en: "Ladybugs", ja: "てんとう虫" }, type: "veg", action: "general", date: { en: "Feb 7", ja: "2/7" }, note: { en: "Ladybugs observed.", ja: "てんとう虫を観察。" } },
      { name: { en: "Oranges", ja: "オレンジ" }, type: "veg", action: "harvest", date: { en: "Feb 8", ja: "2/8" }, note: { en: "Harvest oranges.", ja: "収穫。" } },
      { name: { en: "Rapeseed & Plum", ja: "菜の花と梅" }, type: "flower", action: "bloom", date: { en: "Feb 15, 17", ja: "2/15, 17" }, note: { en: "Full bloom recorded.", ja: "満開。" } },
      { name: { en: "Magnolia", ja: "木蓮" }, type: "flower", action: "bloom", date: { en: "Feb 21-26", ja: "2/21-26" }, note: { en: "Starting to bloom to 80%.", ja: "開花が始まり、80%まで開花。" } },
      { name: { en: "Radishes & Broccoli", ja: "大根とブロッコリー" }, type: "veg", action: "harvest", date: { en: "Feb 25", ja: "2/25" }, note: { en: "Harvest day.", ja: "記録。" } }
    ]
  },
  {
    month: 3,
    label: { en: "March", ja: "3月 / Mar" },
    entries: [
      { name: { en: "Broccoli", ja: "ブロッコリー (Broccoli)" }, type: "veg", action: "harvest", note: { en: "Purple broccoli also recorded.", ja: "紫ブロッコリーの記録もあり。" } },
      { name: { en: "Purple Cauliflower", ja: "紫カリフラワー" }, type: "veg", action: "harvest", note: { en: "Rich color.", ja: "Purple Cauliflower" } },
      { name: { en: "Wasabi & Edamame", ja: "わさび・枝豆" }, type: "veg", action: "plant", note: { en: "Seed sowing and planting prep.", ja: "種まき・植え付けの準備。" } },
      { name: { en: "Pumpkins", ja: "かぼちゃ (Pumpkins)" }, type: "veg", action: "plant", note: { en: "Management around March 30th.", ja: "3/30頃に管理。" } },
      { name: { en: "Sunflowers", ja: "ひまわり (Sunflowers)" }, type: "flower", action: "plant", note: { en: "Sowing seeds for summer.", ja: "夏に向けて種まき。" } },
      { name: { en: "Roses", ja: "バラ (Roses)" }, type: "flower", action: "general", note: { en: "Maintenance around March 17th.", ja: "3/17頃、手入れ。" } },
      { name: { en: "Peonies" }, type: "flower", action: "general", note: { en: "Growth progress record." } },
      { name: { en: "Pansies", ja: "パンジー (Pansies)" }, type: "flower", action: "bloom", note: { en: "Edible pansies recorded.", ja: "食べられるパンジー。" } },
      { name: { en: "Magnolia", ja: "木蓮" }, type: "flower", action: "bloom", date: { en: "Mar 1", ja: "3/1" }, note: { en: "Magnolia 100%.", ja: "100% 満開。" } },
      { name: { en: "Daffodils", ja: "水仙" }, type: "flower", action: "bloom", date: { en: "Mar 2", ja: "3/2" }, note: { en: "Daffodils.", ja: "開花の記録。" } },
      { name: { en: "Rapeseed", ja: "菜の花" }, type: "flower", action: "bloom", date: { en: "Mar 3-17", ja: "3/3-17" }, note: { en: "Rapeseed blossoms continuous record.", ja: "継続して開花の記録。" } },
      { name: { en: "Carrots & Onions", ja: "にんじんと玉ねぎ" }, type: "veg", action: "general", date: { en: "Mar 6, 17", ja: "3/6, 17" }, note: { en: "Recorded.", ja: "記録。" } },
      { name: { en: "Strawberry", ja: "いちご" }, type: "flower", action: "bloom", date: { en: "Mar 7", ja: "3/7" }, note: { en: "Strawberry flower.", ja: "いちごの花が開花。" } },
      { name: { en: "Pansies", ja: "パンジー" }, type: "flower", action: "bloom", date: { en: "Mar 10, 19", ja: "3/10, 19" }, note: { en: "Pansies 100%.", ja: "100% 満開。" } },
      { name: { en: "Cauliflower", ja: "カリフラワー" }, type: "veg", action: "general", date: { en: "Mar 13", ja: "3/13" }, note: { en: "Recorded.", ja: "記録。" } },
      { name: { en: "Hyacinths & Daisies", ja: "ヒヤシンスとデージー" }, type: "flower", action: "bloom", date: { en: "Mar 21, 22", ja: "3/21-22" }, note: { en: "Spring bloom.", ja: "リビングストンデージーと共に開花。" } },
      { name: { en: "Maple Leaves", ja: "もみじ" }, type: "flower", action: "general", date: { en: "Mar 23", ja: "3/23" }, note: { en: "New maple leaves.", ja: "新緑のもみじ。" } },
      { name: { en: "Wild Cherry Trees", ja: "山桜" }, type: "flower", action: "bloom", date: { en: "Mar 24-27", ja: "3/24-27" }, note: { en: "80% to 100% bloom.", ja: "80%から100%の満開へ。" } },
      { name: { en: "Freesia, Mitsubatsutsuji, Sweet Peas", ja: "フリージア、ミツバツツジ、スイートピー" }, type: "flower", action: "bloom", date: { en: "Mar 30", ja: "3/30" }, note: { en: "Multiple flowers bloom.", ja: "複数の花が開花。" } }
    ]
  },
  {
    month: 4,
    label: { en: "April", ja: "4月 / Apr" },
    entries: [
      { name: { en: "Chives", ja: "チャイブ (Chives)" }, type: "veg", action: "harvest", note: { en: "Herb harvest.", ja: "ハーブの収穫。" } },
      { name: { en: "Lettuce", ja: "レタス (Lettuce)" }, type: "veg", action: "harvest", note: { en: "Harvested on April 15th.", ja: "4/15 収穫。" } },
      { name: { en: "Garlic", ja: "にんにく (Garlic)" }, type: "veg", action: "general", note: { en: "Growing. Fertilizer record.", ja: "成長中。肥料の記録。" } },
      { name: { en: "Broad beans", ja: "そら豆 (Broad beans)" }, type: "veg", action: "harvest", note: { en: "Harvested on April 15th.", ja: "4/15 収穫。" } },
      { name: { en: "Marigolds", ja: "マリーゴールド" }, type: "flower", action: "plant", note: { en: "Planted on April 15th.", ja: "4/15 植え付け。" } },
      { name: { en: "Foxgloves", ja: "ジギタリス (Foxgloves)" }, type: "flower", action: "bloom", note: { en: "Blooming. Also recorded on March 17th.", ja: "開花。3/17にも記録あり。" } },
      { name: { en: "Sweet Peas", ja: "スイートピー" }, type: "flower", action: "bloom", note: { en: "Spring blossoms.", ja: "春の開花。" } },
      { name: { en: "Hydrangea", ja: "あじさい (Hydrangea)" }, type: "flower", action: "general", note: { en: "Preparing for May 7th.", ja: "5/7に向けて準備。" } }
    ]
  },
  {
    month: 5,
    label: { en: "May", ja: "5月 / May" },
    entries: [
      { name: { en: "Plum", ja: "梅 (Plum)" }, type: "veg", action: "harvest", note: { en: "Harvested on May 10th.", ja: "5/10 収穫。" } },
      { name: { en: "Onion", ja: "玉ねぎ (Onion)" }, type: "veg", action: "harvest", note: { en: "Harvested around May 15th.", ja: "5/15頃 収穫。" } },
      { name: { en: "Garlic", ja: "にんにく (Garlic)" }, type: "veg", action: "harvest", note: { en: "Final harvest.", ja: "収穫。" } },
      { name: { en: "Wheat", ja: "小麦 (Wheat)" }, type: "veg", action: "harvest", note: { en: "Harvested. Sowing corn next.", ja: "収穫。この後トウモロコシへ。" } },
      { name: { en: "Peanuts", ja: "落花生 (Peanuts)" }, type: "veg", action: "plant", note: { en: "Planted on May 19th.", ja: "5/19 植え付け。" } },
      { name: { en: "White Lilies", ja: "白百合 (White Lilies)" }, type: "flower", action: "bloom", note: { en: "Bloomed on May 17th.", ja: "5/17 開花。" } },
      { name: { en: "Dahlia", ja: "ダリア (Dahlia)" }, type: "flower", action: "bloom", note: { en: "Early summer bloom.", ja: "初夏の開花。" } },
      { name: { en: "Irises" }, type: "flower", action: "bloom", note: { en: "Vibrant colors." } } 
    ]
  },
  {
    month: 6,
    label: { en: "June", ja: "6月 / Jun" },
    entries: [
      { name: { en: "Corn", ja: "トウモロコシ (Corn)" }, type: "veg", action: "harvest", note: { en: "Harvested on June 25th. Great yield.", ja: "6/25 収穫。非常に良い出来。" } },
      { name: { en: "Bayberry", ja: "ヤマモモ (Bayberry)" }, type: "veg", action: "harvest", note: { en: "Harvested June 20-25th.", ja: "6/20-25 収穫。" } },
      { name: { en: "Edamame", ja: "枝豆 (Edamame)" }, type: "veg", action: "harvest", note: { en: "Harvested on June 29th.", ja: "6/29 収穫。" } },
      { name: { en: "Eggplant", ja: "なす (Eggplant)" }, type: "veg", action: "harvest", note: { en: "Summer harvest starts.", ja: "夏の収穫開始。" } },
      { name: { en: "Ginger & Turmeric" }, type: "veg", action: "general", note: { en: "Checking growth." } },
      { name: { en: "Tomatoes", ja: "トマト (Tomatoes)" }, type: "veg", action: "harvest", note: { en: "Peak harvest season.", ja: "収穫シーズン。" } },
      { name: { en: "Water Lilies", ja: "睡蓮 (Water Lilies)" }, type: "flower", action: "bloom", note: { en: "Pond display.", ja: "池の彩り。" } }
    ]
  },
  {
    month: 7,
    label: { en: "July", ja: "7月 / Jul" },
    entries: [
      { name: { en: "Kabocha Squash", ja: "かぼちゃ (Kabocha)" }, type: "veg", action: "harvest", note: { en: "Harvested on July 2nd.", ja: "7/2 収穫。" } },
      { name: { en: "Hot Peppers", ja: "唐辛子 (Hot Peppers)" }, type: "veg", action: "harvest", note: { en: "Spicy harvest.", ja: "辛い収穫。" } },
      { name: { en: "Cucumbers", ja: "きゅうり (Cucumbers)" }, type: "veg", action: "harvest", note: { en: "Classic summer veg.", ja: "夏野菜の盛り。" } },
      { name: { en: "Watermelons", ja: "スイカ (Watermelons)" }, type: "veg", action: "harvest", note: { en: "Summer treats.", ja: "夏の楽しみ。" } },
      { name: { en: "Lotus", ja: "蓮 (Lotus)" }, type: "flower", action: "bloom", note: { en: "Bloomed around July 15th.", ja: "7/15頃 開花。" } },
      { name: { en: "Passion Fruit" }, type: "veg", action: "harvest", note: { en: "Tropical harvest." } } 
    ]
  },
  {
    month: 8,
    label: { en: "August", ja: "8月 / Aug" },
    entries: [
      { name: { en: "Okra", ja: "オクラ (Okra)" }, type: "veg", action: "harvest", note: { en: "Mid-summer harvest.", ja: "真夏の収穫。" } },
      { name: { en: "Air Potato", ja: "エアーポテト" }, type: "veg", action: "harvest", note: { en: "Unique harvest.", ja: "空飛ぶジャガイモ。" } },
      { name: { en: "Zucchini", ja: "ズッキーニ (Zucchini)" }, type: "veg", action: "harvest", note: { en: "Prolific harvest.", ja: "多産な収穫。" } },
      { name: { en: "Oranges", ja: "オレンジ (Oranges)" }, type: "veg", action: "general", note: { en: "Checking tree health.", ja: "木の状態をチェック。" } },
      { name: { en: "Passion Fruit", ja: "パッションフルーツ" }, type: "veg", action: "harvest", date: { en: "Aug 7", ja: "8/7" }, note: { en: "Big passionfruit harvest.", ja: "大量の収穫。" } },
      { name: { en: "Purple Corn & Watermelon", ja: "紫とうもろこしとスイカ" }, type: "veg", action: "harvest", date: { en: "Aug 9", ja: "8/9" }, note: { en: "Harvest along with passionfruit.", ja: "パッションフルーツと共に収穫。" } },
      { name: { en: "Morning Glories", ja: "朝顔" }, type: "flower", action: "bloom", date: { en: "Aug 28", ja: "8/28" }, note: { en: "Morning glories are perfect.", ja: "完璧に咲き誇る。" } },
      { name: { en: "Rainbow Corn", ja: "虹色とうもろこし" }, type: "veg", action: "harvest", date: { en: "Aug 30", ja: "8/30" }, note: { en: "Rainbow corn harvest.", ja: "収穫。" } },
      { name: { en: "Hechima (Luffa)", ja: "へちま" }, type: "flower", action: "bloom", date: { en: "Aug 31", ja: "8/31" }, note: { en: "Hechima flowers bloom.", ja: "へちまの花が開花。" } }
    ]
  },
  {
    month: 9,
    label: { en: "September", ja: "9月 / Sep" },
    entries: [
      { name: { en: "Roselle", ja: "ローゼル (Roselle)" }, type: "veg", action: "harvest", note: { en: "Perfect for jam.", ja: "ジャム作りに最適。" } },
      { name: { en: "Moonflower", ja: "夕顔 (Moonflower)" }, type: "flower", action: "bloom", note: { en: "Night-blooming flower.", ja: "夜に咲く花。" } },
      { name: { en: "Morning Glory", ja: "朝顔 (Morning Glory)" }, type: "flower", action: "bloom", note: { en: "Late summer beauty.", ja: "夏の終わりを彩る。" } },
      { name: { en: "Echinacea", ja: "エキナセア" }, type: "flower", action: "bloom", note: { en: "Herbal uses.", ja: "ハーブティーにも。" } },
      { name: { en: "Fig", ja: "イチジク" }, type: "veg", action: "harvest", date: { en: "Sep 4", ja: "9/4" }, note: { en: "Fig harvest.", ja: "イチジクの収穫。" } },
      { name: { en: "Makuwauri (Oriental Melon)", ja: "まくわうり" }, type: "veg", action: "harvest", date: { en: "Sep 5", ja: "9/5" }, note: { en: "Harvest day.", ja: "収穫。" } },
      { name: { en: "White Bulbs", ja: "白い球根植物" }, type: "flower", action: "bloom", date: { en: "Sep 16", ja: "9/16" }, note: { en: "White bulbs bloom.", ja: "開花。" } },
      { name: { en: "Chestnuts", ja: "栗" }, type: "veg", action: "harvest", date: { en: "Sep 19-29", ja: "9/19-29" }, note: { en: "Continuous consecutive harvest.", ja: "連日のように栗の収穫を確認。" } },
      { name: { en: "Spider Lily (Higanbana)", ja: "彼岸花 (ひがんばな)" }, type: "flower", action: "bloom", date: { en: "Sep 22, 28", ja: "9/22, 28" }, note: { en: "Full bloom recorded.", ja: "満開の記録。" } },
      { name: { en: "Roselle", ja: "ローゼル" }, type: "veg", action: "harvest", date: { en: "Sep 22-24", ja: "9/22-24" }, note: { en: "Consecutive roselle harvest.", ja: "ローゼルの収穫が続く。" } },
      { name: { en: "Shiso & Hechima", ja: "しそ、へちま" }, type: "veg", action: "general", date: { en: "Sep 24", ja: "9/24" }, note: { en: "Recorded in diary.", ja: "日記に記録。" } },
      { name: { en: "Pumpkins & Gourds", ja: "かぼちゃ・ひょうたん" }, type: "veg", action: "harvest", date: { en: "Sep 25, 29", ja: "9/25, 29" }, note: { en: "Small green pumpkin, giant gourd.", ja: "小さな緑のかぼちゃ、巨大なひょうたん。" } },
      { name: { en: "Purple Water Lilies", ja: "紫の睡蓮" }, type: "flower", action: "bloom", date: { en: "Sep 28", ja: "9/28" }, note: { en: "Bloom recorded.", ja: "開花を記録。" } }
    ]
  },
  {
    month: 10,
    label: { en: "October", ja: "10月 / Oct" },
    entries: [
      { name: { en: "Konnyaku (Konjac)", ja: "こんにゃく (Konnyaku)" }, type: "veg", action: "harvest", note: { en: "Root harvest.", ja: "芋の収穫。" } },
      { name: { en: "Chestnut", ja: "栗 (Chestnut)" }, type: "veg", action: "harvest", note: { en: "Chestnut Harvest. Party record.", ja: "栗拾い。パーティーの記録。" } },
      { name: { en: "Sesame", ja: "ごま (Sesame)" }, type: "veg", action: "harvest", note: { en: "Harvested on Oct 18th.", ja: "10/18 収穫。" } },
      { name: { en: "Snow Peas", ja: "スナップエンドウ" }, type: "veg", action: "plant", note: { en: "Planted on Oct 1st.", ja: "10/1 植え付け。" } },
      { name: { en: "Kinmokusei (Osmanthus)", ja: "金木犀" }, type: "flower", action: "bloom", note: { en: "Fragrant season (Oct 14th).", ja: "10/14 香りの季節。" } },
      { name: { en: "Spider Lilies", ja: "彼岸花" }, type: "flower", action: "bloom", note: { en: "Autumn scenery.", ja: "秋の風景。" } },
      { name: { en: "Chestnuts", ja: "栗" }, type: "veg", action: "harvest", date: { en: "Oct 1-7", ja: "10/1-7" }, note: { en: "Chestnut harvest continues.", ja: "引き続き栗の収穫。" } },
      { name: { en: "Jalapeno Pepper", ja: "ハラペーニョ" }, type: "veg", action: "harvest", date: { en: "Oct 5", ja: "10/5" }, note: { en: "Jalapeno pepper recorded along with roselle.", ja: "ローゼルと共に記録。" } },
      { name: { en: "Purple Water Lily", ja: "紫の睡蓮" }, type: "flower", action: "bloom", date: { en: "Oct 6", ja: "10/6" }, note: { en: "Bloom recorded.", ja: "開花。" } },
      { name: { en: "Pumpkin (Medium)", ja: "かぼちゃ (中)" }, type: "veg", action: "harvest", date: { en: "Oct 9-16", ja: "10/9-16" }, note: { en: "Medium sized pumpkin harvest.", ja: "中サイズのかぼちゃの収穫。" } },
      { name: { en: "Amaryllis", ja: "アマリリス" }, type: "flower", action: "bloom", date: { en: "Oct 10", ja: "10/10" }, note: { en: "Amaryllis blooms.", ja: "開花の記録。" } },
      { name: { en: "Myoga", ja: "みょうが" }, type: "veg", action: "harvest", date: { en: "Oct 13", ja: "10/13" }, note: { en: "Myoga harvest.", ja: "収穫。" } },
      { name: { en: "Yellow Spider Lily", ja: "黄色の彼岸花" }, type: "flower", action: "bloom", date: { en: "Oct 14", ja: "10/14" }, note: { en: "Yellow spider lily blooms.", ja: "黄色い彼岸花が開花。" } },
      { name: { en: "Orange Cosmos", ja: "オレンジのコスモス" }, type: "flower", action: "bloom", date: { en: "Oct 16", ja: "10/16" }, note: { en: "Orange cosmos.", ja: "開花の記録。" } },
      { name: { en: "Red Rose & Hibiscus", ja: "赤いバラとハイビスカス" }, type: "flower", action: "bloom", date: { en: "Oct 18", ja: "10/18" }, note: { en: "Red rose and hibiscus bloom.", ja: "開花の記録。" } },
      { name: { en: "Eggplant", ja: "なす" }, type: "veg", action: "harvest", date: { en: "Oct 20", ja: "10/20" }, note: { en: "Eggplant harvest.", ja: "なすの収穫。" } },
      { name: { en: "Passionfruit & Morning Glories", ja: "パッションフルーツと朝顔" }, type: "veg", action: "general", date: { en: "Oct 22", ja: "10/22" }, note: { en: "Passionfruit green.", ja: "パッションフルーツの実は緑。" } },
      { name: { en: "Orange Cosmos", ja: "オレンジのコスモス" }, type: "flower", action: "bloom", date: { en: "Oct 25", ja: "10/25" }, note: { en: "Bloom.", ja: "開花。" } },
      { name: { en: "Roselle, Pumpkin, Goya", ja: "ローゼル、かぼちゃ、ゴーヤ等" }, type: "veg", action: "harvest", date: { en: "Oct 26", ja: "10/26" }, note: { en: "Harvest day.", ja: "紫セージと共に複数収穫。" } },
      { name: { en: "Purple Cabbage", ja: "紫キャベツ" }, type: "veg", action: "plant", date: { en: "Oct 31", ja: "10/31" }, note: { en: "Plant seedlings.", ja: "苗を植え付け。" } }
    ]
  },
  {
    month: 11,
    label: { en: "November", ja: "11月 / Nov" },
    entries: [
      { name: { en: "Mini Tomatoes", ja: "ミニトマト" }, type: "veg", action: "harvest", note: { en: "Continuing until Nov 7th.", ja: "11/7まで収穫継続。" } },
      { name: { en: "Hoshigaki (Persimmons)", ja: "干し柿 (Hoshigaki)" }, type: "veg", action: "general", note: { en: "Hanging persimmons on Nov 22nd.", ja: "11/22 柿を吊るす。" } },
      { name: { en: "Wheat", ja: "小麦 (Wheat)" }, type: "veg", action: "plant", note: { en: "Planted on Nov 7th.", ja: "11/7 植え付け。" } },
      { name: { en: "Daikon Radish", ja: "大根 (Daikon)" }, type: "veg", action: "harvest", note: { en: "Winter harvest.", ja: "冬の収穫。" } },
      { name: { en: "Camellias", ja: "椿 (Camellias)" }, type: "flower", action: "bloom", note: { en: "Winter blossoms.", ja: "冬の花。" } },
      { name: { en: "Fall Colors", ja: "紅葉 (Fall Colors)" }, type: "flower", action: "bloom", note: { en: "Peak on Nov 30th.", ja: "11/30 庭が鮮やかに。" } },
      { name: { en: "Blue/Pink Morning Glories", ja: "青・ピンクの朝顔" }, type: "flower", action: "bloom", date: { en: "Nov 1-27", ja: "11/1-27" }, note: { en: "Continuous bloom all month.", ja: "一ヶ月を通して繰り返し開花記録。" } },
      { name: { en: "Gourds", ja: "ひょうたん" }, type: "veg", action: "general", date: { en: "Nov 2", ja: "11/2" }, note: { en: "Gourds recorded.", ja: "記録。" } },
      { name: { en: "Banana Flowers", ja: "バナナの花" }, type: "flower", action: "bloom", date: { en: "Nov 3", ja: "11/3" }, note: { en: "Banana flowers.", ja: "開花の記録。" } },
      { name: { en: "Kinmokusei (Osmanthus)", ja: "金木犀" }, type: "flower", action: "bloom", date: { en: "Nov 4", ja: "11/4" }, note: { en: "Full bloom.", ja: "満開。" } },
      { name: { en: "Moon flower", ja: "夕顔" }, type: "flower", action: "bloom", date: { en: "Nov 5", ja: "11/5" }, note: { en: "Moon flower bloom.", ja: "夕顔の開花。" } },
      { name: { en: "Eggplant, Peppers, Zucchini", ja: "なす・ピーマン等" }, type: "veg", action: "harvest", date: { en: "Nov 7", ja: "11/7" }, note: { en: "Harvest day.", ja: "記録。" } },
      { name: { en: "Dry Persimon", ja: "干し柿" }, type: "veg", action: "general", date: { en: "Nov 10-14", ja: "11/10-14" }, note: { en: "Making dry persimons.", ja: "干し柿づくり。" } },
      { name: { en: "Roselle Flowers", ja: "ローゼルの花" }, type: "flower", action: "bloom", date: { en: "Nov 12", ja: "11/12" }, note: { en: "Roselle flowers.", ja: "開花。" } },
      { name: { en: "Dahlias", ja: "ダリア" }, type: "flower", action: "bloom", date: { en: "Nov 13", ja: "11/13" }, note: { en: "Blooming.", ja: "開花。" } },
      { name: { en: "Peanuts", ja: "落花生" }, type: "veg", action: "general", date: { en: "Nov 15", ja: "11/15" }, note: { en: "Peanuts recorded.", ja: "記録。" } },
      { name: { en: "Sweet Potatoes", ja: "さつまいも" }, type: "veg", action: "harvest", date: { en: "Nov 18, 24", ja: "11/18, 24" }, note: { en: "Harvest sweet potatoes.", ja: "さつまいもの収穫。" } },
      { name: { en: "Radishes", ja: "ラディッシュ (二十日大根)" }, type: "veg", action: "harvest", date: { en: "Nov 21, 26, 30", ja: "11/21-30" }, note: { en: "Radish harvest.", ja: "大根と共に収穫。" } },
      { name: { en: "Wheat & Rye", ja: "小麦とライ麦" }, type: "veg", action: "plant", date: { en: "Nov 25", ja: "11/25" }, note: { en: "Plant wheat and rye.", ja: "植え付け。" } },
      { name: { en: "Small Orange Pumpkin", ja: "小さなオレンジかぼちゃ" }, type: "flower", action: "bloom", date: { en: "Nov 28", ja: "11/28" }, note: { en: "Moringa flowers also recorded.", ja: "モリンガの花と共に記録。" } }
    ]
  },
  {
    month: 12,
    label: { en: "December", ja: "12月 / Dec" },
    entries: [
      { name: { en: "Quinoa", ja: "キヌア (Quinoa)" }, type: "veg", action: "harvest", note: { en: "Harvested mid-Nov to Dec.", ja: "11/16-12 収穫。" } },
      { name: { en: "Golden Peas", ja: "ゴールデンピース" }, type: "veg", action: "harvest", note: { en: "Winter peas.", ja: "Golden Peas" } },
      { name: { en: "Sweet Potato", ja: "さつまいも" }, type: "veg", action: "harvest", note: { en: "Stored for winter.", ja: "冬の保存食。" } },
      { name: { en: "Tsuwabuki", ja: "つわぶき (Tsuwa)" }, type: "flower", action: "bloom", note: { en: "Seasonal bloom on Dec 2nd.", ja: "12/2 季節の花。" } },
      { name: { en: "Snow", ja: "雪 (Snow)" }, type: "flower", action: "general", note: { en: "Recorded snowfall on Dec 22nd.", ja: "12/22 降雪の記録。" } },
      { name: { en: "Lemons, Banpeiyu", ja: "レモン、晩白柚、唐辛子" }, type: "veg", action: "harvest", date: { en: "Dec 2", ja: "12/2" }, note: { en: "Harvest day.", ja: "記録。" } },
      { name: { en: "Akebi", ja: "あけび" }, type: "veg", action: "harvest", date: { en: "Dec 7", ja: "12/7" }, note: { en: "Akebi.", ja: "あけび。" } },
      { name: { en: "Daikon", ja: "大根" }, type: "veg", action: "harvest", date: { en: "Dec 8, 18, 27", ja: "12/8, 18, 27" }, note: { en: "Harvest.", ja: "紫大根と共に収穫。" } },
      { name: { en: "Unbe & Pink Camelias", ja: "うんべ（むべ）とピンクの椿" }, type: "flower", action: "bloom", date: { en: "Dec 9, 15", ja: "12/9, 15" }, note: { en: "Pink camelias bloom.", ja: "うんべ、ピンクの椿が開花。" } },
      { name: { en: "Broccoli", ja: "ブロッコリー" }, type: "veg", action: "harvest", date: { en: "Dec 10", ja: "12/10" }, note: { en: "Harvest.", ja: "収穫。" } },
      { name: { en: "Kumquats & Lettuce", ja: "金柑とレタス" }, type: "veg", action: "general", date: { en: "Dec 11", ja: "12/11" }, note: { en: "Maple tree fall colors.", ja: "もみじの紅葉。" } },
      { name: { en: "Radishes", ja: "ラディッシュ" }, type: "veg", action: "harvest", date: { en: "Dec 13, 18", ja: "12/13, 18" }, note: { en: "Harvest.", ja: "収穫。" } },
      { name: { en: "Small Pumpkin", ja: "小さなかぼちゃ" }, type: "flower", action: "bloom", date: { en: "Dec 15", ja: "12/15" }, note: { en: "Peak fall colors.", ja: "紅葉がピーク。" } },
      { name: { en: "Quince", ja: "カリン (Quince)" }, type: "veg", action: "harvest", date: { en: "Dec 20", ja: "12/20" }, note: { en: "Quince harvest.", ja: "カリンの収穫。" } },
      { name: { en: "Banpeiyu", ja: "晩白柚 (Banpeiyu)" }, type: "veg", action: "general", date: { en: "Dec 22", ja: "12/22" }, note: { en: "Banpeiyu recorded.", ja: "記録。" } },
      { name: { en: "Dekopon", ja: "デコポン" }, type: "veg", action: "harvest", date: { en: "Dec 28", ja: "12/28" }, note: { en: "Dekopon harvest.", ja: "デコポンの収穫。" } },
      { name: { en: "Kumquat & Rosehip", ja: "金柑とローズヒップ" }, type: "veg", action: "harvest", date: { en: "Dec 30", ja: "12/30" }, note: { en: "Harvest.", ja: "収穫。" } },
      { name: { en: "Purple Kohlrabi", ja: "紫コールラビ" }, type: "veg", action: "harvest", date: { en: "Dec 31", ja: "12/31" }, note: { en: "Last day harvest.", ja: "年末の収穫。" } }
    ]
  }
];

const uiTexts = {
  title: { en: "SunnySpot Sakaime Almanac", ja: "SunnySpot Sakaime Almanac" },
  subtitle: { en: "Interactive Seasonal Planner & Record", ja: "菜園・花暦インタラクティブカレンダー" },
  plant: { en: "PLANT", ja: "PLANT" },
  harvest: { en: "HARVEST", ja: "HARVEST" },
  bloom: { en: "BLOOM", ja: "BLOOM" },
  searchPlaceholder: { en: "Search plants or notes...", ja: "植物やメモを検索..." },
  all: { en: "ALL", ja: "すべて" },
  veg: { en: "VEG", ja: "野菜" },
  flowers: { en: "FLOWERS", ja: "お花" },
  anyPhase: { en: "ANY PHASE", ja: "全フェーズ" },
  planting: { en: "PLANTING", ja: "植え付け" },
  harvesting: { en: "HARVESTING", ja: "収穫期" },
  blooming: { en: "BLOOMING", ja: "開花期" },
  noMatchesSearch: { en: "No matches found", ja: "一致する記録がありません" },
  noMatches: { en: "No specific records", ja: "記録がありません" },
  userGuide: { en: "User Guide", ja: "使い方ガイド" },
  guideText: { 
    en: "This digital garden diary is reconstructed from Leanne's original notes. Hover over any plant entry to reveal detailed cultivation notes and specific dates from the diary. Use the phase filters to plan your planting and harvesting schedule throughout the year.",
    ja: "このデジタルガーデン日記は、オリジナルノートから再構築されたものです。植物の項目にカーソルを合わせると、詳細な栽培メモや具体的な日付が表示されます。フェーズフィルターを活用して、年間を通した植え付けや収穫のスケジュールを立てましょう。"
  }
};

const getActionLabel = (action, lang, t) => {
  switch (action) {
    case 'plant': return t(uiTexts.planting, lang);
    case 'harvest': return t(uiTexts.harvesting, lang);
    case 'bloom': return t(uiTexts.blooming, lang);
    default: return lang === 'ja' ? "お手入れ" : "Care";
  }
};

export default function App() {
  const [filter, setFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState('en');

  const t = (objId, currentLang) => {
    if (!objId) return "";
    return objId[currentLang] || objId.en;
  };

  const filteredData = useMemo(() => {
    return gardenData.map(month => ({
      ...month,
      entries: month.entries.filter(entry => {
        const matchesType = filter === 'all' || entry.type === filter;
        const matchesAction = actionFilter === 'all' || entry.action === actionFilter;
        
        const entryNameEn = entry.name?.en || "";
        const entryNameJa = entry.name?.ja || "";
        const entryNoteEn = entry.note?.en || "";
        const entryNoteJa = entry.note?.ja || "";
        
        const s = search.toLowerCase();
        const matchesSearch = 
            entryNameEn.toLowerCase().includes(s) || 
            entryNameJa.toLowerCase().includes(s) || 
            entryNoteEn.toLowerCase().includes(s) || 
            entryNoteJa.toLowerCase().includes(s);
            
        return matchesType && matchesAction && matchesSearch;
      })
    }));
  }, [filter, actionFilter, search]);

  const getActionIcon = (action, type) => {
    switch (action) {
      case 'plant': return <Shovel size={14} className="text-orange-500" />;
      case 'harvest': return <Utensils size={14} className="text-emerald-500" />;
      case 'bloom': return <Sparkles size={14} className="text-rose-400" />;
      default: return type === 'veg' ? <Leaf size={14} className="text-stone-400" /> : <Flower size={14} className="text-stone-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-stone-800 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 border-b-2 border-stone-200 pb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 tracking-tight">
                {t(uiTexts.title, lang)}
              </h1>
              <p className="text-stone-500 flex items-center gap-2 mt-1">
                <Calendar size={18} /> {t(uiTexts.subtitle, lang)}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-3">
              {/* Language Toggle */}
              <div className="flex bg-stone-200/60 p-1 rounded-xl shadow-inner w-fit">
                <button 
                  onClick={() => setLang('en')} 
                  className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1 ${lang === 'en' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLang('ja')} 
                  className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1 ${lang === 'ja' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500 hover:text-stone-700'}`}
                >
                  JA
                </button>
              </div>

              <div className="bg-stone-100 p-2 rounded-xl flex gap-3">
                <span className="text-[11px] bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-stone-200 font-bold text-stone-700">
                  <Shovel size={12} className="text-orange-500" /> {t(uiTexts.plant, lang)}
                </span>
                <span className="text-[11px] bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-stone-200 font-bold text-stone-700">
                  <Utensils size={12} className="text-emerald-500" /> {t(uiTexts.harvest, lang)}
                </span>
                <span className="text-[11px] bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-stone-200 font-bold text-stone-700">
                  <Sparkles size={12} className="text-rose-400" /> {t(uiTexts.bloom, lang)}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Search & Filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
            <input
              type="text"
              placeholder={t(uiTexts.searchPlaceholder, lang)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-stone-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex p-1 bg-stone-200/50 rounded-xl">
              <button onClick={() => setFilter('all')} className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${filter === 'all' ? 'bg-white shadow text-stone-900' : 'text-stone-500'}`}>{t(uiTexts.all, lang)}</button>
              <button onClick={() => setFilter('veg')} className={`px-5 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${filter === 'veg' ? 'bg-emerald-600 text-white shadow' : 'text-stone-500'}`}><Sprout size={14}/> {t(uiTexts.veg, lang)}</button>
              <button onClick={() => setFilter('flower')} className={`px-5 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${filter === 'flower' ? 'bg-rose-500 text-white shadow' : 'text-stone-500'}`}><Flower size={14}/> {t(uiTexts.flowers, lang)}</button>
            </div>

            <div className="flex p-1 bg-stone-200/50 rounded-xl">
              <button onClick={() => setActionFilter('all')} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${actionFilter === 'all' ? 'bg-white shadow text-stone-900' : 'text-stone-500'}`}>{t(uiTexts.anyPhase, lang)}</button>
              <button onClick={() => setActionFilter('plant')} className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${actionFilter === 'plant' ? 'bg-orange-500 text-white shadow' : 'text-stone-500'}`}><Shovel size={14}/> {t(uiTexts.planting, lang)}</button>
              <button onClick={() => setActionFilter('harvest')} className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${actionFilter === 'harvest' ? 'bg-emerald-600 text-white shadow' : 'text-stone-500'}`}><Utensils size={14}/> {t(uiTexts.harvesting, lang)}</button>
              <button onClick={() => setActionFilter('bloom')} className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${actionFilter === 'bloom' ? 'bg-rose-500 text-white shadow' : 'text-stone-500'}`}><Sparkles size={14}/> {t(uiTexts.blooming, lang)}</button>
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredData.map((month) => (
            <div key={month.month} className={`group bg-white rounded-3xl shadow-sm border-2 border-stone-100 overflow-hidden flex flex-col transition-all hover:border-emerald-200 hover:shadow-xl ${month.entries.length === 0 && search !== '' ? 'opacity-30' : 'opacity-100'}`}>
              <div className="bg-stone-50 border-b border-stone-100 px-6 py-5 flex justify-between items-center group-hover:bg-emerald-50 transition-colors">
                <span className="text-2xl font-serif font-bold text-stone-900">{t(month.label, lang)}</span>
                <div className="h-10 w-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs font-black text-stone-400">
                  {month.month.toString().padStart(2, '0')}
                </div>
              </div>
              
              <div className="p-5 flex-grow space-y-5">
                {month.entries.length > 0 ? (
                  month.entries.map((entry, idx) => (
                    <div key={idx} className="relative pl-8 group/item">
                      <div className="absolute left-0 top-0.5">
                        {getActionIcon(entry.action, entry.type)}
                      </div>
                      
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-stone-800 leading-tight">
                            {t(entry.name, lang)}
                          </span>
                          {entry.date && (
                            <span className="text-[11px] text-stone-500 font-medium font-mono">
                              ({t(entry.date, lang)})
                            </span>
                          )}
                          <span className={`text-[9px] px-2 py-0.5 rounded-full uppercase font-black tracking-widest ${
                            entry.action === 'plant' ? 'bg-orange-100 text-orange-700' :
                            entry.action === 'harvest' ? 'bg-emerald-100 text-emerald-700' :
                            entry.action === 'bloom' ? 'bg-rose-100 text-rose-600' :
                            'bg-stone-100 text-stone-600'
                          }`}>
                            {getActionLabel(entry.action, lang, t)}
                          </span>
                        </div>
                        
                        <div className="mt-1.5 bg-stone-50/50 p-2.5 rounded-xl border border-stone-100 hidden group-hover/item:block shadow-inner">
                          <p className="text-[11px] text-stone-600 leading-relaxed">
                            {t(entry.note, lang)}
                          </p>
                        </div>
                        <p className="text-[10px] text-stone-400 mt-1 line-clamp-1 group-hover/item:hidden italic">
                          {t(entry.note, lang)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-32 flex flex-col items-center justify-center text-stone-300 text-xs italic gap-2">
                    <Leaf size={24} className="opacity-20" />
                    <span>{search ? t(uiTexts.noMatchesSearch, lang) : t(uiTexts.noMatches, lang)}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <footer className="mt-16 mb-12 p-8 bg-stone-900 rounded-3xl text-center text-stone-400">
          <h3 className="text-white font-bold mb-4 flex items-center justify-center gap-2">
            <Info size={18} className="text-emerald-400" /> {t(uiTexts.userGuide, lang)}
          </h3>
          <p className="text-sm max-w-2xl mx-auto leading-relaxed">
            {t(uiTexts.guideText, lang)}
          </p>
        </footer>
      </div>
    </div>
  );
}
