<template>
  <article>
    <!-- HEADER -->
    <section class="relative pt-32 pb-10 lg:pt-40 overflow-hidden">
      <div class="absolute inset-0 -z-10">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[80rem] h-[40rem] bg-gradient-to-br from-navy-50 via-white to-warm-bg opacity-60 blur-3xl"></div>
      </div>
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-5">
        <NuxtLink :to="localePath('blog')" class="text-sm font-semibold text-warm-ink/60 hover:text-warm-ink inline-flex items-center gap-1 w-fit">
          ← {{ $t('blog.back') }}
        </NuxtLink>
        <p class="text-sm font-semibold uppercase tracking-wider text-navy-500">{{ post.tag }}</p>
        <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl text-warm-ink font-bold leading-[1.1]">
          {{ post.title }}
        </h1>
        <p class="font-display text-xl lg:text-2xl text-navy-500 font-semibold leading-snug">
          {{ post.subtitle }}
        </p>
        <p class="text-sm text-warm-gray">{{ post.dateDisplay }} · {{ post.readTime }}</p>
      </div>
    </section>

    <!-- HERO IMAGE -->
    <section class="pb-14">
      <div class="mx-auto max-w-5xl px-6 lg:px-8">
        <img
          src="/images/blog/microtherm_logo.jpg"
          alt='De wand bij Microtherm in Oudkarspel, met het logo "Een Vink bedrijf"'
          class="w-full aspect-[16/9] object-cover rounded-2xl shadow-card"
        />
      </div>
    </section>

    <!-- HET DILEMMA -->
    <section class="pb-16">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-6">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight">Het dilemma: grondig óf betaalbaar</h2>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          Erik Duis is KAM &amp; MVO-adviseur van Vink Kunststoffen: "Een goede RI&amp;E begint bij de mensen die het werk doen. Zij weten waar zwaar getild wordt, welk materiaal bij het frezen een penetrante geur geeft en welke noodstop slecht bereikbaar is. Maar iedereen spreken kost dagen per vestiging. Dus spreekt de adviseur meestal de leidinggevende, niet de operator achter de machine."
        </p>
        <p class="font-display text-xl lg:text-2xl text-warm-ink font-bold leading-snug">
          Volledig is te duur. Onvolledig verdwijnt in de la.
        </p>

        <figure class="relative bg-white rounded-2xl p-8 lg:p-10 shadow-card overflow-hidden my-4">
          <span aria-hidden="true" class="pointer-events-none absolute -top-6 -left-2 font-display text-[10rem] leading-none text-navy-500/10 select-none">„</span>
          <blockquote class="relative font-display text-lg lg:text-xl text-warm-ink font-semibold leading-snug mb-3">
            „Een rapport waarin de werkvloer zichzelf niet herkent, verandert niets. De maatregelen blijven liggen. En als je met de input niks doet, gaan mensen de volgende keer ook niet meer mee."
          </blockquote>
          <figcaption class="relative text-sm text-warm-ink/70">Erik Duis, KAM &amp; MVO-adviseur Vink Kunststoffen</figcaption>
        </figure>

        <p class="text-lg text-warm-ink/85 leading-relaxed">
          Sinds 1 juli 2026 is een RI&amp;E zonder werknemers bovendien geen optie meer. Na een aanscherping van de Arbowet moet elke werkgever, groot of klein, werknemers raadplegen over het arbobeleid. De RI&amp;E wordt daarbij met name genoemd. Dat gaat via de OR of PVT, of rechtstreeks als die er niet is. De Arbeidsinspectie kan erop handhaven.
        </p>
      </div>
    </section>

    <!-- DE NIEUWE METHODE -->
    <section class="py-16 bg-white border-y border-warm-border">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-6">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight">De nieuwe methode: eerst luisteren naar de werkvloer, dan het oordeel</h2>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          RIEfresh draait het om. Eerst interviewt RIEfresh de mensen die het werk doen, daarna beoordeelt de adviseur. Medewerkers voeren gesprekken met een AI-interviewer, op het moment dat het hun uitkomt.
        </p>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          De AI-interviewer werkt zoals een ervaren veiligheidskundige. Hij stelt open vragen, vraagt door naar voorbeelden en bewijs, onthoudt eerdere antwoorden en markeert tegenstrijdigheden. Wat iemand niet weet, wordt een open punt voor de adviseur.
        </p>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          <strong class="text-warm-ink font-semibold">Zo wordt haalbaar wat vroeger onbetaalbaar was</strong>: iedereen spreken die de risico's kent, van General Manager tot medewerker op de vloer. Het oordeel blijft bij de adviseur.
        </p>

        <figure class="relative bg-warm-bg rounded-2xl p-8 lg:p-10 overflow-hidden mt-2">
          <span aria-hidden="true" class="pointer-events-none absolute -top-6 -left-2 font-display text-[10rem] leading-none text-navy-500/10 select-none">„</span>
          <blockquote class="relative font-display text-lg lg:text-xl text-warm-ink font-semibold leading-snug mb-3">
            „Collega's voeren het gesprek in een eigen omgeving, zonder leidinggevende ernaast. Dan heb je een veilige omgeving waar je niet bang hoeft te zijn voor wat je zegt."
          </blockquote>
          <figcaption class="relative text-sm text-warm-ink/70">Kevin Visser, General Manager Microtherm Kunststoffen</figcaption>
        </figure>
      </div>
    </section>

    <!-- VAN KICK-OFF TOT TOETSING -->
    <section class="py-16 lg:py-20">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-5 text-lg text-warm-ink/85 leading-relaxed">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight mb-1">Van kick-off tot toetsing</h2>
        <p>
          Vink begon bij Microtherm in Oudkarspel, waar kunststof onderdelen worden gedraaid, gefreesd en geassembleerd. Het was de eerste werkmaatschappij van Vink die de RI&amp;E op deze manier deed.
        </p>
        <p>
          Uit alle antwoorden bouwde RIEfresh per onderwerp een bevinding. Bij elke bevinding zijn de oorspronkelijke antwoorden terug te lezen, is de grondoorzaak vastgesteld en worden tegenstrijdigheden tussen gesprekken zichtbaar gemaakt. Elk risico kreeg een score en een beheersmaatregel in het plan van aanpak.
        </p>
        <p>
          RIEfresh vulde daarmee ook zelf het plan van aanpak, met per risico de mogelijke verbeteringen, rechtstreeks afgeleid uit wat de werkvloer vertelde. Bij de toetsing beoordeelde de kerndeskundige ook dit plan van aanpak.
        </p>
        <p>
          Erik beoordeelde elke bevinding, vulde aan waar nodig en liet open punten verder uitdiepen. Na zijn rondgang in november voegde hij zijn waarnemingen toe aan hetzelfde plan van aanpak. Zo ontstond één lijst waar Microtherm direct mee aan de slag kon. Op 8 december, binnen twee maanden na de kick-off, lag de RI&amp;E klaar voor de externe toetsing.
        </p>
      </div>
    </section>

    <!-- PRECIES WAT IK VERWACHT HAD -->
    <section class="py-16 bg-white border-y border-warm-border">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-6">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight">"Precies wat ik ervan had verwacht en gehoopt"</h2>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          Voor Erik Duis telden twee vragen: doet de werkvloer echt mee, en houdt het resultaat stand bij een toetser? Op allebei kwam een overtuigend ja.
        </p>

        <figure class="relative bg-warm-bg rounded-2xl p-8 lg:p-10 overflow-hidden">
          <span aria-hidden="true" class="pointer-events-none absolute -top-6 -left-2 font-display text-[10rem] leading-none text-navy-500/10 select-none">„</span>
          <blockquote class="relative font-display text-lg lg:text-xl text-warm-ink font-semibold leading-snug mb-3">
            „De tool deed precies wat ik ervan had verwacht en gehoopt. Het systeem is grondig, snel en heel gebruiksvriendelijk. Binnen zeer korte tijd en met relatief weinig werk ligt er een uitgebreide RI&amp;E die bij ons past."
          </blockquote>
          <figcaption class="relative text-sm text-warm-ink/70">Erik Duis, KAM &amp; MVO-adviseur Vink Kunststoffen</figcaption>
        </figure>

        <p class="text-lg text-warm-ink/85 leading-relaxed">
          De regie bleef bij hem. Elke bevinding bleef concept tot Erik die had beoordeeld, en zijn aanvullingen wogen direct mee in de risicoscore. Is de adviseur het niet eens met een risicoscore, dan kan hij die zelf aanpassen.
        </p>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          Ook Kevin is enthousiast. Hij voerde zijn gesprekken zelf, op momenten die in zijn agenda pasten.
        </p>

        <figure class="relative bg-warm-bg rounded-2xl p-8 lg:p-10 overflow-hidden">
          <span aria-hidden="true" class="pointer-events-none absolute -top-6 -left-2 font-display text-[10rem] leading-none text-navy-500/10 select-none">„</span>
          <blockquote class="relative font-display text-lg lg:text-xl text-warm-ink font-semibold leading-snug mb-3">
            „Ik vond het gewoon heel gaaf, de vrijheid die je hebt om de gesprekken te voeren. Het was een stuk makkelijker, het scheelde ons een hoop tijd en geld, en er wordt goed doorgevraagd."
          </blockquote>
          <figcaption class="relative text-sm text-warm-ink/70">Kevin Visser, General Manager Microtherm Kunststoffen</figcaption>
        </figure>

        <figure class="mt-4 flex flex-col gap-2">
          <img
            src="/images/blog/microtherm_jaap.jpg"
            alt="Groepsfoto bij Microtherm, 8 december 2026. Jaap Koelewijn (RIEfresh), Kevin Visser en Erik Duis."
            class="w-full aspect-[3/2] object-cover rounded-2xl shadow-card"
          />
          <figcaption class="text-sm text-warm-ink/60 italic">Bij Microtherm. Jaap Koelewijn (RIEfresh), Kevin Visser en Erik Duis.</figcaption>
        </figure>
      </div>
    </section>

    <!-- HET OORDEEL VAN DE KERNDESKUNDIGE -->
    <section class="py-16 lg:py-20">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-6">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight">Het oordeel van de kerndeskundige</h2>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          Een RI&amp;E is pas af als een gecertificeerde deskundige hem heeft getoetst. Bij Microtherm deed <a href="https://snippe-safety.nl/" target="_blank" rel="noopener noreferrer" class="text-navy-500 font-semibold hover:text-navy-600 underline-offset-2 hover:underline">Rob Snippe</a> dat: arbeidshygiënist en hogere veiligheidskundige.
        </p>
        <p class="text-lg text-warm-ink/85 leading-relaxed">
          <strong class="text-warm-ink font-semibold">Zijn conclusie:</strong> de RI&amp;E is akkoord. Hij doet niet onder voor wat er in de markt gebeurt en is op punten beter dan de gangbare branche-RI&amp;E's. Het meest zag hij in wat de gesprekken opleveren.
        </p>

        <figure class="relative bg-white rounded-2xl p-8 lg:p-10 shadow-card overflow-hidden">
          <span aria-hidden="true" class="pointer-events-none absolute -top-6 -left-2 font-display text-[10rem] leading-none text-navy-500/10 select-none">„</span>
          <blockquote class="relative font-display text-lg lg:text-xl text-warm-ink font-semibold leading-snug mb-3">
            „Veel branche-RI&amp;E's zijn te kort door de bocht. Omdat hier met interviews wordt gewerkt, krijg je veel meer informatie op tafel. Daarmee kun je beschrijven welke risico's er zijn, welke maatregelen al zijn genomen en wat er overblijft."
          </blockquote>
          <figcaption class="relative text-sm text-warm-ink/70">Rob Snippe, arbokerndeskundige, Snippe Safety &amp; Health</figcaption>
        </figure>

        <figure class="mt-4 flex flex-col gap-2">
          <img
            src="/images/blog/microtherm_snippe.jpg"
            alt="Na de toetsing bij Microtherm. Kevin Visser, Rob Snippe en Erik Duis."
            class="w-full aspect-[3/2] object-cover rounded-2xl shadow-card"
          />
          <figcaption class="text-sm text-warm-ink/60 italic">Na de toetsing bij Microtherm. Kevin Visser, Rob Snippe en Erik Duis.</figcaption>
        </figure>
      </div>
    </section>

    <!-- VAN ÉÉN WERKMAATSCHAPPIJ NAAR DE HELE GROEP -->
    <section class="py-16 bg-white border-y border-warm-border">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-5 text-lg text-warm-ink/85 leading-relaxed">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight mb-1">Van één werkmaatschappij naar de hele groep</h2>
        <p>
          Microtherm was het begin. Na een evaluatie met het management wordt deze werkwijze ook bij de andere werkmaatschappijen ingevoerd voor nieuwe RI&amp;E's.
        </p>
        <p>
          Vink neemt daarbij de belangrijkste les uit de eerste ronde mee: laat per thema de mensen aan het woord die het werk echt kennen, en dat zijn vaak juist de mensen op de vloer.
        </p>
        <p>
          Voor een KAM-adviseur met meerdere vestigingen verandert daarmee de rekensom. De werkvloer spreken kost geen dagen per locatie meer, en de tijd van de adviseur gaat naar waar die het meest waard is: het oordeel.
        </p>
      </div>
    </section>

    <!-- NA DE TOETSING -->
    <section class="py-16 lg:py-20">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 flex flex-col gap-5 text-lg text-warm-ink/85 leading-relaxed">
        <h2 class="font-display text-3xl lg:text-4xl text-warm-ink font-bold leading-tight mb-1">Na de toetsing begint het echte werk</h2>
        <p>
          Dan volgt het uitvoeren van het plan van aanpak. De taken daaruit zijn in RIEfresh bij te houden, zodat de werkgever aan iedereen die erbij betrokken is kan aantonen wat er met elk risico gebeurt, van medewerkers tot de Arbeidsinspectie.
        </p>
        <p>
          Ook het actueel houden van de RI&amp;E wordt eenvoudiger. De Arbowet noemt geen vaste termijn, maar in de praktijk wordt een RI&amp;E vaak om de vier à vijf jaar helemaal opnieuw opgesteld. Met RIEfresh laat je elk jaar per vestiging een aantal interviews doen. Samen met het afwerken van het plan van aanpak blijft de RI&amp;E zo aantoonbaar actueel, en zonder grote veranderingen in de organisatie is een volledig nieuwe RI&amp;E dan niet nodig. Dat scheelt tijd en geld.
        </p>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 lg:py-24 bg-navy-500 text-white">
      <div class="mx-auto max-w-3xl px-6 lg:px-8 text-center flex flex-col gap-5 items-center">
        <h2 class="font-display text-3xl lg:text-4xl font-bold leading-tight">
          Benieuwd wat jouw werkvloer te vertellen heeft?
        </h2>
        <p class="text-lg text-white/85 leading-relaxed max-w-2xl">
          Plan een kennismaking van twintig minuten. Je ervaart direct wat RIEfresh voor jouw werkvloer kan betekenen.
        </p>
        <a
          href="https://riefresh.nl/#demo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[3rem] py-3 items-center justify-center rounded-full px-7 bg-white text-navy-500 font-semibold hover:bg-warm-bg transition-colors shadow-card mt-2"
        >
          Plan een kennismaking →
        </a>
        <p class="text-sm text-white/60 mt-3">
          <a href="https://riefresh.nl" target="_blank" rel="noopener noreferrer" class="text-white font-semibold hover:text-navy-300 underline-offset-2 hover:underline">RIEfresh</a>
          — een Helpr.ai product.
        </p>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'global' })
const localePath = useLocalePath()
const { bySlug } = useBlogPosts()
const post = bySlug('vink-microtherm-rie-werkvloer')!

useHead(() => ({
  title: `${post.title} · Helpr.ai`,
  meta: [
    { name: 'description', content: post.subtitle }
  ]
}))
</script>
