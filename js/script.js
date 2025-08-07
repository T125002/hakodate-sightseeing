// 観光スポットデータ
const spots = [
  {
    name: "五稜郭",
    image: "images/EBP16-54834.webp",
    description: "星形の西洋式城郭で、箱館戦争にて幕府軍の防衛線となりました。ゴールデンウイーク頃には桜が咲くことから、花見スポットとしても有名です。"
  },
  {
    name: "函館山の夜景",
    image: "images/a00336_mv_sp_p.jpg",
    description: "世界三大夜景の一つに数えられる絶景スポットです。かの有名な函館のハンバーガーチェーン「ラッキーピエロ」からは「300万ドルの夜景」と称されています。"
  },
  {
    name: "金森赤レンガ倉庫",
    image: "images/c95b94c9846bfbc1becdd79202e72f4f.jpg",
    description: "ベイエリアに建つ特徴的な赤いレンガで作られた倉庫群です。1988年からはショッピングモール、ビアホール、イベントホールなどとして使われています。"
  },
  {
    name: "四稜郭",
    image: "images/images.jpg",
    description: "五稜郭の鎮守である北海道東照宮を守るため，五稜郭の北方約3kmの函館を一望できる緩斜面台地にも洋式の台場「四稜郭」を急造しました。"
  },
   {
    name: "公会堂",
    image: "images/old_public_hall_of_hakodate_ward01.jpg",
    description: "1910年に住民の集会場所として建てられた洋風建築です。バルコニーからの景色は絶景となっています。現在、国定重要文化財に指定されています。"
  },
    {
    name: "ラッキーピエロ",
    image: "images/2021.07ベイエリア本店外観3.jpg",
    description: "函館の有名なハンバーガーチェーン店であり、そのハンバーガーは全国ご当地バーガー日本一の地位を築いています。カレーやオムライスといったメニューも絶品です。"
  },
    {
    name: "ハセガワストア",
    image: "images/index_sp.jpg",
    description: "函館市にて創業したコンビニエンスストアです。中でも「やきとり弁当」は人気商品となっていますが、中身は焼き鳥ではなく焼き豚となっています。"
  },
    {
    name: "函館朝市",
    image: "images/6fe065ac-fab9-40af-be40-df9305d26399.webp",
    description: "約250もの店舗が連る朝市です。お菓子から珍味など様々なものが販売されていますが、中でも函館の海産物が有名です。訪問の際、函館近海でしかとれない「がごめ昆布」をぜひ購入してみてください。"
  },
    {
    name: "函館ひかりの屋台　大門横丁",
    image: "images/150408TT01.jpg",
    description: "26店舗からなる屋台村です。ラーメン、居酒屋、てんぷら、寿司、ジンギスカン、Barなど食べたいものが必ず見つかる場所となっています。"
  },
    {
    name: "函館市熱帯植物園",
    image: "images/05onshitsu.jpg",
    description: "約300種の熱帯植物が飼育されています。植物の他には昆虫や魚なども飼育されています。また、館内にはニホンザルが飼育されており、湯の川温泉の湯につかっている姿を見ることができます。"
  },
];


// HTMLにカードを追加
function displaySpots() {
  const container = document.getElementById("spot-container");
  if (!container) return;

  spots.forEach(spot => {
    const card = document.createElement("div");
    card.className = "spot_card";

    card.innerHTML = `
      <img src="${spot.image}" alt="${spot.name}">
      <h2>${spot.name}</h2>
      <p>${spot.description}</p>
    `;

    container.appendChild(card);
  });

  console.log("観光スポットが表示されました。");
}

// 表示切り替え機能（クリックでカードを非表示→再表示）
document.addEventListener("DOMContentLoaded", () => {
  displaySpots();

  const container = document.getElementById("spot-container");
  if (container) {
    container.addEventListener("click", () => {
      container.classList.toggle("hidden");
      console.log("観光スポット表示切替：", container.classList.contains("hidden") ? "非表示" : "表示");
    });
  }
});
