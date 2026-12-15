// 고객이 가장 먼저 확인하는 정보 순으로 묶고, 같은 주제는 한 주소만 사용합니다.
export const sections = [
  ['한 그릇 식사', [
    ['haejangguk','맑은 해장국과 얼큰해장국'], ['ttarogukbap','따로국밥 주문 방법'],
    ['galbitang','청우 약전 소갈비탕'], ['gukbap','소고기국밥 세 가지 비교'],
    ['kalguksu','가을·겨울 장칼국수'], ['yukhoe','육회비빔밥'],
  ]],
  ['나눠 먹는 요리와 모임', [
    ['jjimgalbi','마늘 소갈비찜과 찜갈비'], ['suyuk','아롱사태 수육과 전골'],
    ['oxtail','소꼬리찜'], ['family','부모님 생신과 가족 외식'],
    ['yearend','단체 회식과 연말 모임'], ['reservation','전화 예약과 주차'],
  ]],
  ['매장 주변과 포장', [
    ['banwoldang','반월당역과 더현대 대구에서 점심'], ['hansik','약전골목 한식당'],
    ['dongseongno','동성로에서 걸어오는 길'], ['takeout','포장 메뉴와 주문 방법'],
  ]],
  ['대구 여행과 먹거리', [
    ['food-tour','대구 여행 맛집 코스'], ['10mi','대구 10미와 먹는 동네'],
    ['modern-alley','근대골목 2코스와 약령시'], ['attractions','대구에서 가볼 만한 곳'],
    ['dongdaegu','동대구역에서 지하철로 오는 길'],
  ]],
];
const labels = new Map(sections.flatMap(([,rows]) => rows));
const pathFor = slug => slug === 'reservation' ? 'reservation.html' : 'daegu-' + slug + '.html';
export function guideIndex() {
  return '<nav class="guide-index" aria-label="메뉴와 방문 안내">' + sections.map(([title,rows]) =>
    '<div><h3>' + title + '</h3><ul>' + rows.map(([slug,text]) =>
      '<li><a href="' + pathFor(slug) + '" data-track="guide" data-track-label="index-' + slug + '">' + text + '</a></li>'
    ).join('') + '</ul></div>'
  ).join('\n') + '</nav>';
}

// 본문 내용과 관련 있는 다음 선택지만 안내합니다.
const related = {
  '10mi':['ttarogukbap','jjimgalbi','food-tour'], attractions:['food-tour','modern-alley','dongdaegu'],
  banwoldang:['gukbap','family','dongseongno'], dongdaegu:['banwoldang','food-tour','takeout'],
  dongseongno:['banwoldang','haejangguk','modern-alley'], family:['yearend','galbitang','suyuk'],
  'food-tour':['10mi','modern-alley','dongdaegu'], galbitang:['haejangguk','family','takeout'],
  gukbap:['ttarogukbap','galbitang','haejangguk'], haejangguk:['ttarogukbap','galbitang','takeout'],
  hansik:['family','yearend','10mi'], jjimgalbi:['10mi','haejangguk','takeout'],
  kalguksu:['haejangguk','yukhoe','banwoldang'], 'modern-alley':['hansik','food-tour','attractions'],
  oxtail:['suyuk','family','yearend'], suyuk:['oxtail','yearend','family'],
  takeout:['galbitang','jjimgalbi','yukhoe'], ttarogukbap:['10mi','haejangguk','food-tour'],
  yearend:['family','jjimgalbi','suyuk'], yukhoe:['takeout','gukbap','banwoldang'],
};
const translated = {
  'beef-soup-en':['Plan your visit','food-tour-en','Daegu food walk','en','Directions and parking','Reservations by phone'],
  'food-tour-en':['Plan your lunch','beef-soup-en','Beef soup and galbitang','en','Directions and parking','Reservations by phone'],
  'banwoldang-food-ja':['周辺ガイド','food-tour-ja','大邱の食べ歩きコース','ja','アクセス・駐車場','電話予約'],
  'food-tour-ja':['お食事のご案内','banwoldang-food-ja','半月堂で牛肉スープとカルビタン','ja','アクセス・駐車場','電話予約'],
  'banwoldang-food-tw':['周邊散步','food-tour-tw','大邱一日遊美食路線','tw','交通和停車','電話訂位'],
  'food-tour-tw':['用餐指南','banwoldang-food-tw','半月堂的牛肉湯和牛排骨湯','tw','交通和停車','電話訂位'],
};
export function relatedNav(slug) {
  const tr = translated[slug];
  const title = tr ? tr[0] : '함께 보면 좋은 안내';
  const links = tr ? [[pathFor(tr[1]),tr[2]],['/'+tr[3]+'.html#visit',tr[4]],['/'+tr[3]+'.html#reserve',tr[5]]] :
    related[slug].map(id=>[pathFor(id),labels.get(id)]);
  return '<nav class="tip related" aria-label="'+title+'"><b>'+title+'</b><ul>'+links.map(([href,name],i)=>
    '<li><a href="'+href+'" data-track="guide" data-track-label="related-'+slug+'-'+i+'">'+name+'</a></li>'
  ).join('')+'</ul></nav>';
}
