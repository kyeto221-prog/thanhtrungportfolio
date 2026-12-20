'use strict';
const figure = (file, alt, caption, cls = '') => `<figure class="work-figure ${cls}"><a href="assets/${file}.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: ${alt}"><img src="assets/${file}.webp" alt="${alt}" loading="lazy" decoding="async"><span class="image-expand" aria-hidden="true">↗</span></a><figcaption>${caption}</figcaption></figure>`;
const viSomBody = `
<section class="story-section" aria-labelledby="visom-story"><div><span class="eyebrow">THE IDEA</span><h2 id="visom-story">More than<br><span class="serif">a morning meal.</span></h2></div><div class="story-copy"><p>“Sáng nay ăn gì?” — What should we have for breakfast? Vị Sớm starts with this everyday question and uses it to look at the people, places and routines that make up a Hanoi morning.</p><p>Created by our team, Tứ Đại Visual, the project brings that story into an A5 zine and a short film. The visual language combines cut-out photography, street-sign-inspired typography and a warm yellow, orange and brick-red palette.</p></div></section>
<section class="contribution-note" id="contribution" aria-labelledby="visom-role"><h2 id="visom-role">My contribution</h2><p>I designed <strong>Parts 1 and 3 of the zine</strong> and contributed the <strong>idea for the TVC</strong>. <strong>Trịnh Hữu Hảo</strong> led the TVC's motion design and animation.</p></section>
<section class="project-gallery" id="zine" aria-labelledby="visom-zine"><div class="gallery-heading"><span class="eyebrow">SELECTED ZINE SPREADS</span><h2 id="visom-zine">The rhythm of a morning.</h2><p>Part 1 looks at different ways of having breakfast: on the move, at a familiar stall, or with time to linger. Collage and conversational fragments give the everyday scenes a playful voice.</p></div>
<div class="gallery-two">${figure('vi-som-06-07','Vị Sớm spread showing a pattern of takeaway breakfast foods.','Part 1 · Breakfast on the move.')}${figure('vi-som-08-09','Vị Sớm spread with repeated breakfast diners and a hand carrying takeaway food.','Part 1 · Repetition, routine and the weekday rush.')}</div>
<div class="gallery-heading subsection"><span class="eyebrow">PART 3</span><h2>Faces behind familiar places.</h2><p>Part 3 moves into Hanoi's neighbourhood food spots. Portraits, storefronts, food and familiar objects turn the locations into small stories about the people who make them part of the city.</p></div>
${figure('vi-som-44-45','Vị Sớm spread about Bánh Cuốn Bà Hoành with a vendor portrait, shop sign and food collage.','Part 3 · Bánh Cuốn Bà Hoành.')}
<div class="gallery-two">${figure('vi-som-40-41','Vị Sớm spread about Bánh Mì Hàng Gai with a portrait and warm yellow background.','Part 3 · Bánh Mì Hàng Gai.')}${figure('vi-som-48-49','Vị Sớm spread about Phở Thìn with portraits and everyday table objects.','Part 3 · Phở Thìn.')}</div></section>
<section class="project-film" id="film" aria-labelledby="film-title"><div class="gallery-heading"><span class="eyebrow">COLLABORATIVE TVC</span><h2 id="film-title">The story, in motion.</h2><p>The film carries the zine's collage language into a moving portrait of Hanoi's mornings.</p></div><video controls playsinline preload="none" poster="assets/vi-som-film-poster.webp" aria-label="Vị Sớm collaborative TVC"><source src="assets/vi-som-tvc.mp4" type="video/mp4"><p>Your browser cannot play this video. <a href="assets/vi-som-tvc.mp4">Open the TVC</a>.</p></video><p class="film-credit"><strong>TVC idea:</strong> Thành Trung &nbsp;·&nbsp; <strong>Motion design &amp; animation led by:</strong> Trịnh Hữu Hảo.</p></section>`;
const loiDinhBody = `
<section class="story-section" aria-labelledby="loi-story"><div><span class="eyebrow">THE PROJECT</span><h2 id="loi-story">One identity.<br><span class="serif">Three compositions.</span></h2></div><div class="story-copy"><p>Lôi Đình is an individual student poster series for a three-city rock concert concept featuring Mưa Phùn. Each poster carries the same identity into a different composition for Hanoi, Da Nang and Ho Chi Minh City.</p><p>A saturated red field, tactile blue and yellow-green marks, and oversized white type give the series a loud, restless character. The title moves from the top to the centre to the bottom, while angled information follows the energy of the textures.</p></div></section>
<section class="contribution-note" aria-labelledby="loi-role"><h2 id="loi-role">My contribution</h2><p><strong>Individual project.</strong> I designed all three posters, developing the visual direction and adapting the typography and event information across the series.</p></section>
`;
const auraBody = `
<section class="story-section" aria-labelledby="aura-story"><div><span class="eyebrow">THE PROJECT</span><h2 id="aura-story">An appetite<br><span class="serif">for design.</span></h2></div><div class="story-copy"><p>AURA — Taste the Brand is a collaborative magazine exploring the relationship between food, branding and visual culture. I designed its opening chapter, <em>Appetite, Brand &amp; Culture</em>.</p><p>The chapter moves between expressive headlines, quieter reading columns and image-led spreads. Contrasting serif and sans-serif type, generous white space and changes in scale create a reading rhythm across different articles.</p></div></section>
<section class="contribution-note" aria-labelledby="aura-role"><h2 id="aura-role">My contribution</h2><p><strong>Editorial design for the whole of Chapter 01 — Appetite, Brand &amp; Culture.</strong> The magazine was produced as a group project; the chapter shown here is my design work.</p></section>
<section class="project-gallery" aria-labelledby="aura-gallery"><div class="gallery-heading"><span class="eyebrow">CHAPTER 01 / SELECTED SPREADS</span><h2 id="aura-gallery">Type sets the tone.</h2><p>Article openings use shifts in typeface and scale to establish a point of entry. Photography and the reading grid then guide the pace through longer pieces.</p></div>
${figure('aura-07','AURA spread titled Biting into Branding with mixed type styles beside a full-page storefront photograph.','Restaurant design trends · Article opening.')}
${figure('aura-10','AURA spread with Can you Taste Design and Why traditional branding systems are dead in contrasting serif and sans-serif type.','Expressive typography · Two article openings.')}
<div class="gallery-two">${figure('aura-11','AURA chapter spread balancing a large portrait photograph with reading columns.','Photography and reading rhythm.')}${figure('aura-12','AURA chapter spread with articles, quotes and examples of brand graphics.','A flexible editorial grid.')}</div>
<details class="more-spreads"><summary>View the remaining Chapter 01 spreads <span aria-hidden="true">+</span></summary><div class="gallery-two">
${figure('aura-08','AURA Chapter 01 spread about layered restaurant design.','Chapter 01 · Spread 3.')}
${figure('aura-09','AURA Chapter 01 spread about simplicity in restaurant branding.','Chapter 01 · Spread 4.')}
${figure('aura-13','AURA Chapter 01 spread combining reading columns, calligraphy and a restaurant photograph.','Chapter 01 · Spread 8.')}
${figure('aura-14','AURA Chapter 01 final spread with cafe photography and editorial columns.','Chapter 01 · Closing spread.')}
</div></details><p class="source-credit">This is an academic editorial-layout project. Article text, photography and featured brand identities belong to their original credited creators; my contribution is the chapter design.</p></section>`;
const peakyHero = `
<figure class="project-film title-film">
  <div class="sequence-player">
  <video id="sequence" controls playsinline preload="none" poster="assets/peaky-chess.webp" aria-label="Peaky Blinders, alternate opening titles by Bùi Thành Trung" aria-describedby="sequence-caption">
    <source src="assets/peaky-blinders-720.mp4" media="(max-width: 760px)" type="video/mp4">
    <source src="assets/peaky-blinders.mp4" type="video/mp4">
    <a href="assets/peaky-blinders.mp4">Open the film</a>
  </video>
  <button class="play-sequence" type="button" data-time="0" aria-controls="sequence"><span aria-hidden="true">▶</span> Play film · 01:01</button>
  </div>
  <figcaption class="film-credit" id="sequence-caption">An unofficial opening for Season 1 by Bùi Thành Trung. Music by Nick Cave &amp; The Bad Seeds, <em>Red Right Hand</em>.</figcaption>
</figure>`;

const moments = [
  [0, 'street', 'Birmingham, 1919', 'I stretched a wall across the street to cut from a vanishing point to an overhead view of the canal.'],
  [16, 'cover', 'Tommy’s entrance', 'I adjusted a 16-frame walk cycle on an existing horse rig. As the horse crosses the screen, Tommy’s name appears behind it.'],
  [33, 'polly', 'From Ada to Polly', 'Ada’s pram uncovers her name. A swinging cross sweeps it away and brings Polly into the same space.'],
  [45, 'pour', 'A shared pour', 'I animated the stream with Trim Paths. The rising liquid reveals John and Arthur together, then returns as a red drip before the title.']
];
const peakyBody = `
<section class="story-section" aria-labelledby="peaky-idea">
  <div><span class="eyebrow">THE IDEA</span><h2 id="peaky-idea">A cast of<br><span class="serif">objects.</span></h2></div>
  <div class="story-copy">
    <p>How do you introduce Tommy Shelby without showing his face? My first sketch used his flat cap. A walking horse gave me a way to bring his name on screen and a link to the family’s betting business.</p>
    <p>I used the same approach for the rest of the cast. Campbell and Grace take their places among chess pieces. Each name arrives in two beats, with the actor first and the character second.</p>
  </div>
</section>
<section class="scene-breakdown" aria-labelledby="peaky-scenes">
  <div class="gallery-heading"><span class="eyebrow">PROCESS / PLAY BY SCENE</span><h2 id="peaky-scenes">How the credits move.</h2></div>
  <div class="scene-grid">${moments.map(([time, image, name, description]) => `
    <article>
      <button type="button" data-time="${time}" aria-controls="sequence" aria-label="Play ${name} from ${time} seconds">
        <img loading="lazy" src="assets/peaky-${image}.webp" width="960" height="540" alt="">
        <span class="scene-time">▶ &nbsp;00:${String(time).padStart(2,'0')}</span>
      </button>
      <h3>${name}</h3><p>${description}</p>
    </article>`).join('')}
  </div>
</section>
<section class="contribution-note"><h2>Type &amp; texture</h2><p>I drew the scenes in Illustrator and animated them in After Effects. The sequence runs at 12 fps, but I stepped the credits down to 7 fps for a slight flicker. A worn paper texture ties the lettering to the silhouettes.</p></section>
<p class="source-credit">Horse rig by <a href="https://dribbble.com/shots/2367550-Horse-Run-Walk-FREE-After-Effects-Rig" target="_blank" rel="noopener noreferrer">James Hazael</a> · Paper texture by <a href="https://texturelabs.org/textures/paper_163/" target="_blank" rel="noopener noreferrer">Texturelabs</a> · Typefaces are Roman Wood Type JNL and Bellerose Light.</p>`;

const packDir = 'assets/huong-tich/';
const packViews = [
  ['system', 'Bottle and carton', 'Amber apricot wine in a frosted bottle beside the matching Hương Tích carton.'],
  ['front', 'Front panel', 'The product name sits in the pale sky above a mountain silhouette.'],
  ['corner', 'Folded corner', 'Fine lines cross the fold of the carton above the mountain landscape.'],
  ['back', 'Reverse panels', 'The landscape continues around the back of the folded carton.']
];
const packIntro = `
<section class="pack-intro" aria-labelledby="case-title">
  <div class="pack-heading">
    <div class="case-eyebrow"><span class="eyebrow">SELECTED WORK / 01</span><span class="project-kind">STUDENT PROJECT</span></div>
    <h1 class="case-title" id="case-title" lang="vi">Hương Tích</h1>
    <p class="case-description">A gift carton and bottle label for Vietnamese apricot wine, inspired by the mountains of Hương Sơn and the silk of Phùng Xá.</p>
    <dl class="pack-specs">
      <div><dt>My role</dt><dd>Packaging design &amp; prototyping</dd></div>
      <div><dt>Format</dt><dd>Label &amp; carton for a 720 mL bottle</dd></div>
      <div><dt>Paper</dt><dd>Magic Touch H-White · 350 gsm</dd></div>
    </dl>
  </div>
  <div class="pack-viewer" role="group" aria-label="Prototype photographs">
    <a class="pack-photo" href="${packDir}system.webp" target="_blank" rel="noopener">
      <img src="${packDir}system.webp" width="1350" height="1800" fetchpriority="high" alt="${packViews[0][2]}">
      <span class="image-expand" aria-hidden="true">↗</span>
    </a>
    <div class="pack-controls">
      ${packViews.map(([file,label],i)=>`<button type="button" data-view="${i}" aria-label="Show ${label}" aria-pressed="${i===0}"><img src="${packDir}${file}-sm.webp" width="45" height="60" alt=""></button>`).join('')}
      <span aria-live="polite">01 / 04 · Bottle and carton</span>
    </div>
  </div>
</section>`;

const packBody = `
<section class="story-section" aria-labelledby="pack-idea">
  <div><span class="eyebrow">01 / VISUAL DIRECTION</span><h2 id="pack-idea">Hương Sơn<br><span class="serif">on silk.</span></h2></div>
  <div class="story-copy">
    <p>The bottle of Rượu Ông Đường apricot wine I started with came without a box. I wanted the experience of unwrapping it to feel like a journey along the water towards the Perfume Pagoda.</p>
    <p>In Photoshop, I softened the light in a landscape photograph and added a woven texture inspired by Phùng Xá silk. I kept the ridge sharp enough to recognise it again on the bottle.</p>
  </div>
</section>
<figure class="pack-compare">
  <div class="pack-split">
    <img src="${packDir}texture_after.webp" width="1600" height="1067" alt="The landscape in warm grey and muted green with a woven grain." loading="lazy">
    <img class="pack-original" src="${packDir}texture_before.webp" width="1600" height="1067" alt="Original photograph of the mountains, trees and water under a grey sky." loading="lazy">
    <span class="pack-before">Original</span><span class="pack-after">Silk treatment</span>
    <span class="pack-divider" aria-hidden="true"></span>
    <input type="range" min="0" max="100" value="50" aria-label="Compare original photograph with silk treatment" aria-valuetext="50% original">
  </div>
  <figcaption>Drag the divider to compare the original photograph with the silk effect I created in Photoshop.</figcaption>
</figure>
<section class="project-gallery" aria-labelledby="pack-wrap">
  <div class="gallery-heading"><span class="eyebrow">02 / ARTWORK</span><h2 id="pack-wrap">One landscape, four folds.</h2>
  <p>On my first folded sample, the mountain and the fine lines broke where the last panel met the first. I adjusted the wrap in Illustrator and checked the corner by hand. On the box, the name sits in the sky. On the smaller label, it moves down to the water.</p></div>
  <div class="pack-art">
    ${figure('huong-tich/flat','Unfolded Hương Tích carton showing the panorama across four panels and the circular neck opening.','Carton layout study · Four panels, neck support and folding base.')}
    ${figure('huong-tich/label','Flat label with Hương Tích lettering in white over dark water.','Bottle label · The same ridge at a smaller scale.')}
    ${figure('huong-tich/texture','A detail of the white rounded lettering and sweeping lines on the printed box.','Print detail · White lettering on textured stock.')}
  </div>
</section>
<section class="project-gallery" aria-labelledby="pack-fit">
  <div class="gallery-heading"><span class="eyebrow">03 / PROTOTYPING</span><h2 id="pack-fit">Folding around the bottle.</h2>
  <p>The taped seam on my first 350 gsm sample pulled apart. Two 300 gsm papers felt too thin. I tested overlapping base flaps on 420 gsm stock and added a circular panel to steady the neck. For the final prototype I chose 350 gsm Magic Touch H-White for the way it folded and felt in the hand.</p></div>
  <div class="pack-trials">
    ${figure('huong-tich/three_print_tests','Three early carton samples with different treatments of the sky and linework beside the original bottle.','01 · Early print tests for contrast and line weight.')}
    ${figure('huong-tich/latest_420gsm_base','The underside of a trial carton showing diagonal folds and interlocking bottom flaps.','02 · Overlapping bottom flaps on the 420 gsm trial.')}
    ${figure('huong-tich/inside','Looking down into the open carton at the bottle cap and circular retaining panel.','03 · A circular insert locates the bottle neck.')}
  </div>
</section>
<section class="pack-finish" aria-labelledby="pack-finish">
  <div class="gallery-heading"><span class="eyebrow">04 / THE BOTTLE</span><h2 id="pack-finish">After unwrapping.</h2>
  <p>Once the carton comes off, the amber wine frames the landscape. I left the neck clear so the colour of the drink stays visible above the label.</p></div>
  ${figure('huong-tich/bottle','The full apricot wine bottle with a pale cap, clear neck and dark landscape label.','The 720 mL prototype.')}
  ${figure('huong-tich/label-detail','Close view of the printed Hương Tích lettering near the base of the amber bottle.','The label on curved glass.')}
</section>`;

function setupPackaging() {
  const photo = container.querySelector('.pack-photo');
  const buttons = container.querySelectorAll('[data-view]');
  const slider = container.querySelector('.pack-split input');
  let index = 0;
  function refreshLabels() {
    const [, label, alt] = packViews[index];
    const vi = document.documentElement.lang === 'vi';
    photo.querySelector('img').alt = vi ? vietnamese[alt] : alt;
    container.querySelector('.pack-controls span').textContent =
      '0' + (index + 1) + ' / 04 · ' + (vi ? vietnamese[label] : label);
    slider.setAttribute('aria-valuetext', slider.value + (vi ? '% ảnh gốc' : '% original'));
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    index = Number(button.dataset.view);
    photo.href = packDir + packViews[index][0] + '.webp';
    photo.querySelector('img').src = photo.href;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    refreshLabels();
  }));
  slider.addEventListener('input', () => {
    slider.parentElement.style.setProperty('--split', slider.value + '%');
    refreshLabels();
  });
  document.addEventListener('portfoliolanguage', refreshLabels);
}

const caseStudies = {
 'huong-tich': {title:'Hương Tích',description:'Hương Sơn on Silk, a gift carton and bottle label for Vietnamese apricot wine.',role:'Packaging design and prototyping',intro:packIntro,body:packBody,setup:setupPackaging,next:'peaky-blinders',nextTitle:'Peaky Blinders'},
 'peaky-blinders': {title:'Peaky Blinders',number:'02',kind:'STUDENT CONCEPT',description:'An alternate opening for Season 1. Each object reveals a name as it moves through the frame.',category:'Motion design',role:'Title design & animation',format:'01:01 · 1920 × 1080 · 12 fps',videoHero:peakyHero,body:peakyBody,next:'vi-som',nextTitle:'Vị Sớm'},
 'vi-som': {title:'Vị Sớm',number:'03',kind:'TEAM PROJECT',description:"Hanoi's morning rituals, told through breakfast.",category:'Editorial & visual storytelling',role:'Zine Parts 1 & 3 · TVC idea',format:'A5 zine + collaborative TVC',hero:'vi-som-12-13',heroAlt:'A Vị Sớm zine spread showing Hanoi breakfast vendors and diners through warm collage.',heroCaption:'Part 1 · Zine spread designed by Thành Trung.',body:viSomBody,next:'loi-dinh',nextTitle:'Lôi Đình'},
 'loi-dinh': {title:'Lôi Đình',number:'04',kind:'INDIVIDUAL PROJECT',description:'Three cities. One loud visual language.',category:'Poster & graphic design',role:'Concept & design · All three posters',format:'Three A1 concert posters',hero:'loi-dinh-01',heroAlt:'The Hanoi poster from the Lôi Đình rock concert concept series.',heroCaption:'Concert poster study · Individual student project.',body:loiDinhBody,next:'aura',nextTitle:'AURA — Taste the Brand'},
 'aura': {title:'AURA',number:'05',kind:'TEAM PROJECT',description:'Taste the Brand — Chapter 01: Appetite, Brand & Culture.',category:'Editorial & typography',role:'Chapter 01 design',format:'Group magazine project',hero:'aura-06',heroAlt:'AURA chapter opener Appetite, Brand and Culture with red cafe chairs and white typography.',heroCaption:'Chapter 01 opener · Editorial design by Thành Trung.',body:auraBody,next:'huong-tich',nextTitle:'Hương Tích'}
};
const params = new URLSearchParams(window.location.search);
const originalKey = params.get('project');
const aliases = {visual:'vi-som',motion:'loi-dinh',type:'aura'};
const key = Object.hasOwn(aliases,originalKey) ? aliases[originalKey] : originalKey;
const project = Object.hasOwn(caseStudies,key) ? caseStudies[key] : null;
const container = document.getElementById('case-content');
if(!project){
 document.title='Project not found — Thành Trung';
 container.innerHTML='<section class="case-not-found"><span class="eyebrow">PROJECT NOT FOUND</span><h1>Let’s head back<br>to the portfolio.</h1><p>This project link is not available.</p><a class="text-link" href="./#work">View selected work <span aria-hidden="true">↗</span></a></section>';
}else{
 document.title=project.title+' — Thành Trung';
 document.querySelector('meta[name="description"]').content=project.description+' '+project.role+'.';
 document.body.classList.add('case-'+key);
 document.querySelector('.breadcrumb').href = './#' + key;
 let intro = project.intro;
 if (!intro) {
  const hero = project.videoHero || (key==='loi-dinh' ? `<div class="poster-hero">${[1,2,3].map(n=>`<a href="assets/loi-dinh-0${n}.webp" target="_blank" rel="noopener noreferrer" aria-label="View Lôi Đình poster ${n} at full size"><img src="assets/loi-dinh-0${n}.webp" alt="Lôi Đình rock concert poster ${n}." width="1695" height="2400"></a>`).join('')}</div>` : `<figure class="case-real-hero"><img src="assets/${project.hero}.webp" alt="${project.heroAlt}" fetchpriority="high"><figcaption>${project.heroCaption}</figcaption></figure>`);
  intro=`<section aria-labelledby="case-title"><div class="case-eyebrow"><span class="eyebrow">SELECTED WORK / ${project.number}</span><span class="project-kind">${project.kind}</span></div><h1 class="case-title" id="case-title">${project.title}</h1><p class="case-description">${project.description}</p><dl class="case-meta"><div><dt>Discipline</dt><dd>${project.category}</dd></div><div><dt>My role</dt><dd>${project.role}</dd></div><div><dt>Format</dt><dd>${project.format}</dd></div></dl>${hero}</section>`;
 }
 container.innerHTML=`${intro}${project.body}<nav class="case-next" aria-label="Other projects"><div><p>Next project</p><a href="case-study.html?project=${project.next}">${project.nextTitle}</a></div><a href="case-study.html?project=${project.next}" aria-label="View ${project.nextTitle}">↗</a></nav>`;

 project.setup?.();
 const film = document.getElementById('sequence');
 if (film) {
   const playButton = container.querySelector('.play-sequence');
   film.addEventListener('play', () => { playButton.hidden = true; });
   film.addEventListener('ended', () => { playButton.hidden = false; });
   container.querySelectorAll('[data-time]').forEach(button => {
     button.addEventListener('click', () => {
       const seek = () => { film.currentTime = Number(button.dataset.time); };
       if (film.readyState) seek();
       else film.addEventListener('loadedmetadata', seek, {once:true});
       film.focus({preventScroll:true});
       film.scrollIntoView({block:'center', behavior:'instant'});
       film.play().catch(() => { film.controls = true; });
     });
   });
 }
}
