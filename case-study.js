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

const caseStudies = {
 'peaky-blinders': {title:'Peaky Blinders',number:'01',kind:'STUDENT CONCEPT',description:'An alternate opening for Season 1. Each object reveals a name as it moves through the frame.',category:'Motion design',role:'Title design & animation',format:'01:01 · 1920 × 1080 · 12 fps',videoHero:peakyHero,body:peakyBody,next:'vi-som',nextTitle:'Vị Sớm'},
 'vi-som': {title:'Vị Sớm',number:'02',kind:'TEAM PROJECT',description:"Hanoi's morning rituals, told through breakfast.",category:'Editorial & visual storytelling',role:'Zine Parts 1 & 3 · TVC idea',format:'A5 zine + collaborative TVC',hero:'vi-som-12-13',heroAlt:'A Vị Sớm zine spread showing Hanoi breakfast vendors and diners through warm collage.',heroCaption:'Part 1 · Zine spread designed by Thành Trung.',body:viSomBody,next:'loi-dinh',nextTitle:'Lôi Đình'},
 'loi-dinh': {title:'Lôi Đình',number:'03',kind:'INDIVIDUAL PROJECT',description:'Three cities. One loud visual language.',category:'Poster & graphic design',role:'Concept & design · All three posters',format:'Three A1 concert posters',hero:'loi-dinh-01',heroAlt:'The Hanoi poster from the Lôi Đình rock concert concept series.',heroCaption:'Concert poster study · Individual student project.',body:loiDinhBody,next:'aura',nextTitle:'AURA — Taste the Brand'},
 'aura': {title:'AURA',number:'04',kind:'TEAM PROJECT',description:'Taste the Brand — Chapter 01: Appetite, Brand & Culture.',category:'Editorial & typography',role:'Chapter 01 design',format:'Group magazine project',hero:'aura-06',heroAlt:'AURA chapter opener Appetite, Brand and Culture with red cafe chairs and white typography.',heroCaption:'Chapter 01 opener · Editorial design by Thành Trung.',body:auraBody,next:'peaky-blinders',nextTitle:'Peaky Blinders'}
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
 const hero = project.videoHero || (key==='loi-dinh' ? `<div class="poster-hero">${[1,2,3].map(n=>`<a href="assets/loi-dinh-0${n}.webp" target="_blank" rel="noopener noreferrer" aria-label="View Lôi Đình poster ${n} at full size"><img src="assets/loi-dinh-0${n}.webp" alt="Lôi Đình rock concert poster ${n}." width="1695" height="2400"></a>`).join('')}</div>` : `<figure class="case-real-hero"><img src="assets/${project.hero}.webp" alt="${project.heroAlt}" fetchpriority="high"><figcaption>${project.heroCaption}</figcaption></figure>`);
 container.innerHTML=`<section aria-labelledby="case-title"><div class="case-eyebrow"><span class="eyebrow">SELECTED WORK / ${project.number}</span><span class="project-kind">${project.kind}</span></div><h1 class="case-title" id="case-title">${project.title}</h1><p class="case-description">${project.description}</p><dl class="case-meta"><div><dt>Discipline</dt><dd>${project.category}</dd></div><div><dt>My role</dt><dd>${project.role}</dd></div><div><dt>Format</dt><dd>${project.format}</dd></div></dl>${hero}</section>${project.body}<nav class="case-next" aria-label="Other projects"><div><p>Next project</p><a href="case-study.html?project=${project.next}">${project.nextTitle}</a></div><a href="case-study.html?project=${project.next}" aria-label="View ${project.nextTitle}">↗</a></nav>`;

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
