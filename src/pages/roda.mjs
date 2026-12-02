import { esc, media } from '../lib.mjs';
import { blob } from '../components.mjs';

export const rodaPhoto = 'img/soirees/quai-3.jpg';
export const rodaDescription = 'RODA DJS, le mix collectif de Visual Rhythms : au moins trois DJ, un seul set improvisé avec le public. Un format pour festivals et événements.';

export function roda({ site }) {
  const booking = `mailto:${esc(site.email)}?subject=${encodeURIComponent('Programmation RODA DJS')}`;
  return `
<section class="row g-hero" aria-labelledby="roda-title">
  <div class="card hero-card">
    ${blob('width:490px;height:490px;left:-180px;top:-190px;opacity:.75;--dur:17s', { veil: 'tl' })}
    <div class="z">
      <p class="label label--wide">Visual Rhythms · Mix collectif</p>
      <h1 class="hero-title" id="roda-title">RODA DJS</h1>
      <p class="roda-lead">Trois DJ ou plus. Un seul set. Le public donne le tempo.</p>
      <p class="roda-copy">On pousse le back-to-back plus loin : derrière les platines, on se répond, on se passe la main et on change de cap quand la piste nous surprend.</p>
    </div>
    <a class="z btn-ghost roda-action" href="${booking}">Programmer RODA DJS <span aria-hidden="true">↗</span></a>
  </div>
  <figure class="card card--media hero-media roda-media">
    ${media({ src: rodaPhoto, alt: 'Public sur le dancefloor du Quai 3', eager: true, position: '50% 45%' })}
    <figcaption class="roda-caption">Visual Rhythms au Quai 3 · photo d’archive</figcaption>
  </figure>
</section>

<section class="section" aria-labelledby="roda-game">
  <header class="section-head"><h2 class="section-title" id="roda-game">Le jeu, derrière les platines</h2></header>
  <div class="roda-grid g-three">
    <div class="card tint tint-a roda-panel"><p class="label">01 · Lancer</p><h3>Deux DJ ouvrent le jeu</h3><p>Comme dans une roda, un cercle où l’on entre et dont on ressort, deux DJ lancent le jeu. Un troisième arrive avec un disque, et quelqu’un lui fait de la place.</p></div>
    <div class="card tint tint-b roda-panel"><p class="label">02 · Se répondre</p><h3>Le relais fait partie du set</h3><p>Pas de mini-sets à la suite : les DJ prennent le relais sans casser l’élan. On voit les échanges, on entend les surprises.</p></div>
    <div class="card tint tint-c roda-panel"><p class="label">03 · Écouter la piste</p><h3>Le public change la suite</h3><p>La piste s’anime, hésite ou en redemande : les DJ le sentent et ajustent le prochain morceau. Le set se construit autant devant les platines que derrière.</p></div>
  </div>
</section>

<section class="section" aria-labelledby="roda-programme">
  <header class="section-head"><h2 class="section-title" id="roda-programme">Quel moment pour votre événement&nbsp;?</h2></header>
  <div class="roda-grid g-two">
    <div class="card roda-panel"><p class="label">Ouverture · Scène chill-out</p><h3>De l’écoute à la danse</h3><p>Des textures ambient, une pulsation qui s’installe, puis le premier morceau qui donne envie de bouger.</p></div>
    <div class="card roda-panel"><p class="label">Après un live · Scène danse</p><h3>Prendre le relais sans couper l’élan</h3><p>Repartir du groove d’un concert ou d’une piste déjà en mouvement : house, progressive, trance ou techno, selon le lieu et le moment.</p></div>
  </div>
</section>

<section class="section row--last" aria-labelledby="roda-contact">
  <div class="card tint tint-a roda-panel">
    <p class="label">Festivals &amp; événements</p>
    <h2 class="section-title" id="roda-contact">Parlons de votre créneau</h2>
    <p>Vous avez une scène ou un moment en tête ? Dites-nous où, quand et quelle énergie vous imaginez.</p>
    <div class="roda-links">
      <a class="btn-ghost roda-action" href="${booking}">Contacter Visual Rhythms <span aria-hidden="true">↗</span></a>
      <a class="btn-ghost roda-action" href="https://soundcloud.com/visual-rhythms/vr_minimistan_grenoble_11-10">Écouter le collectif au Minimistan <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>`;
}
