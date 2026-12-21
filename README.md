# Personal Style & Colour Guide

**A bilingual (Finnish and English) demo project for personal colour exploration and style inspiration.**

**Live demo:** https://marikamatala.github.io/personal-style-colour-guide/ (GitHub Pages; deployment should be checked after publishing.)

**Portfolio:** https://marikamatala.github.io/tyonaytteet.html#personal-style-colour-guide


## Automated checks

[![Website quality checks](https://github.com/MarikaMatala/personal-style-colour-guide/actions/workflows/quality-checks.yml/badge.svg)](https://github.com/MarikaMatala/personal-style-colour-guide/actions/workflows/quality-checks.yml)

GitHub Actions checks HTML validity, JavaScript syntax, browser interactions, and local page links. Playwright runs the main guide, colour-family builder and legal page in Chromium; axe-core checks WCAG-related accessibility rules and fails on serious or critical findings. Automated scans are a baseline, not a complete accessibility audit.

[Suomeksi](#suomeksi) · [In English](#in-english)

---


## My role and responsibilities

I am the project owner and creator of this portfolio prototype. My responsibilities include defining the concept and user-facing goals, planning the information structure, designing the interface in Figma, implementing the first browser prototype with HTML, CSS and JavaScript, and preparing the Finnish and English content. I also work on responsive presentation, accessibility considerations, palette interactions, documentation and iterative testing.

This is an independent learning and portfolio project. I use AI tools as development and learning support, as described below, and review their suggestions rather than treating generated output as automatically correct. The published prototype is not a finished colour-analysis service: several analysis and styling features described in the roadmap remain planned work.

## Screenshots and demo

- **Live demo:** [Personal Style & Colour Guide](https://marikamatala.github.io/personal-style-colour-guide/)
- **Portfolio overview:** [Project in my portfolio](https://marikamatala.github.io/tyonaytteet.html#personal-style-colour-guide)
- Screenshots: the live prototype is the current visual reference; a separate screenshot gallery is not currently maintained in this README.


## Security and privacy

The demo's data-handling boundaries and responsible vulnerability-reporting guidance are documented in [SECURITY.md](SECURITY.md). The palette builder uses this browser's local storage; avoid entering sensitive information.

## Suomeksi

### Projektista

Personal Style & Colour Guide on kaksikielinen demo- ja portfoliohanke, jonka tavoitteena on auttaa käyttäjiä tutkimaan omaa värimaailmaansa ja löytämään inspiraatiota henkilökohtaiseen tyyliin.

Sivuston ensimmäinen versio perustuu **manuaaliseen värianalyysiin**: käyttäjä valitsee itse omia piirteitään kuvaavia vaihtoehtoja ja saa niiden perusteella suuntaa-antavia väri- ja tyylivinkkejä. Tarkoituksena ei ole määrätä, mitä käyttäjä saa tai ei saa käyttää, vaan tarjota tietoa, vaihtoehtoja ja inspiraatiota.

Projekti toimii samalla oppimisympäristönä ja työnäytteenä, jossa harjoitellaan frontend-kehitystä, käyttöliittymäsuunnittelua, saavutettavuutta, kansainvälistämistä ja dokumentointia.

### Tavoitteet

- Rakentaa selkeä, responsiivinen ja saavutettava verkkosovellus.
- Tarjota käyttöliittymä suomeksi ja englanniksi.
- Tutkia laajaa värianalyysien kirjoa: esimerkiksi lämpimiä, viileitä, neutraaleja, vaaleita, keskisyviä, tummia, pehmeitä ja kirkkaita väriperheitä sekä niiden alatyyppejä.
- Huomioida yksilölliset ominaisuudet ja niiden yhdistelmät sen sijaan, että jokainen käyttäjä sijoitettaisiin väkisin yhteen valmiiseen vuodenaikaan.
- Tarjota inspiraatiota vaatteiden, korujen, meikkien, hiusten värien ja asusteiden valintaan.
- Kehittää projektia vaiheittain ja dokumentoida tekniset ratkaisut.

### Manuaalisessa analyysissä huomioitavia ominaisuuksia

Analyysin suunnittelussa voidaan huomioida esimerkiksi:

- **Iho:** ihon sävy ja syvyys, pohjasävyn vivahteet, pintasävy, pisamat ja ihon sävyn vaihtelu.
- **Silmät:** laaja värivalikoima, värien sekoittuminen, kirkkaus, kontrasti, keskusheterokromia, sektoraalinen heterokromia ja eriväriset silmät.
- **Hiukset:** luonnollinen ja värjätty väri, juuren ja latvojen erot, raidat, liukuvärit ja moniväriset hiukset.
- **Hiusten rakenne:** suorat, laineikkaat, kiharat, tiukasti kiharat, sekalaiset, ajellut tai hiuksettomat vaihtoehdot.
- **Kasvojen muoto:** soikeat, pyöreät, neliömäiset, pitkät, sydämenmuotoiset, timantinmuotoiset ja kolmionmuotoiset kasvot; valintaa tukevat kuvaukset ja mittasuhteiden arviointiohjeet.
- **Huulet:** huulten luonnollinen väri ja sen vivahteet.
- **Muut havainnot:** esimerkiksi verisuonten havaittu sävy sekä kasvojen ja piirteiden kokonaiskontrasti.

Yksittäinen havainto, kuten verisuonten väri, ei yksin ratkaise ihon pohjasävyä tai analyysitulosta. Käyttäjälle annetaan mahdollisuus ohittaa kysymyksiä ja valita vaihtoehto, joka ei vastaa valmiita luokkia.

### Värianalyysin lähestymistapa

Projekti ei rajoitu neljän vuodenajan yleisesittelyyn. Suunnittelussa tutkitaan laajempia väriperheitä ja käytössä olevia alatyyppejä, kuten esimerkiksi Warm Autumn, Soft Autumn, Deep/Dark Autumn, Cool Winter, Deep/Dark Winter, Bright Winter ja niiden rinnakkaisia luokituksia.

Eri värianalyysijärjestelmät voivat käyttää samoja nimityksiä eri tavoin. Siksi luokittelun määritelmät, päällekkäisyydet ja käytetty viitekehys dokumentoidaan ennen kuin niistä rakennetaan analyysin sääntöjä. Tulokset ovat suuntaa-antavia, eivät objektiivisia tai ehdottomia diagnooseja.

### Suunnitellut ominaisuudet

- Manuaalinen värianalyysi ja käyttäjän oma profiili.
- Oma kaksikielinen Colour Families -sivu, jossa voi selata ja suodattaa väriperheitä ilman analyysikyselyä.
- Väriperheiden ja alatyyppien esittely värinäytteineen, HEX-koodeineen ja kopiointitoiminnolla.
- Henkilökohtainen väripaletti, jossa on aiempaa laajempi valikoima sävyjä.
- Profiilin värisuunnan, syvyyden ja kontrastin mukaan mukautuvat meikki-, huulipuna-, hiusväri-, hiustyyli-, kynsilakka- ja asustevinkit.
- Hiusten rakenteeseen ja valittuun kasvojen muotoon perustuvat hiustyyli-ideat sekä ohjeet kasvojen muodon arviointiin.
- Vaatteiden väri- ja yhdistelyvinkit.
- Meikki- ja huulivärivinkit.
- Hiusten värjäyksen inspiraatio.
- Korujen, metallien ja asusteiden sävyvinkit; useita korumateriaaleja ja korutyyppejä voi valita samanaikaisesti.
- Silmien väriä ja kokonaiskontrastia huomioivat vinkit.
- Suomen- ja englanninkielinen käyttöliittymä.

### Mahdollinen myöhempi kehitys

Myöhemmässä versiossa voidaan tutkia **Advanced Analysis** -toiminnallisuutta, kuten kuvien lataamista ja avustettua värien tunnistamista. Se ei kuulu ensimmäisen version vaatimuksiin.

Kuvapohjainen analyysi edellyttää erityistä huolellisuutta: valaistus, kameran asetukset, kuvankäsittely, meikki ja näytön väritoisto voivat muuttaa havaittuja värejä. Mahdollinen tunnistus esitetään siksi käyttäjän tarkistettavana arviona, ei varmana tuloksena.

### Teknologiat

Ensimmäinen selainpohjainen prototyyppi on toteutettu seuraavilla teknologioilla:

- HTML – sivun rakenne ja sisältö.
- CSS – responsiivinen ulkoasu ja käyttöliittymän tyylit.
- JavaScript – kielenvaihto ja interaktiivinen väripalettidemo.
- Figma – käyttöliittymän ja visuaalisen ilmeen suunnittelu.
- Git ja GitHub – versionhallinta ja projektinhallinta.
- GitHub Pages – verkkosivuston julkaisualusta.

Angular-, TypeScript- ja SCSS-pohjaista sovellusarkkitehtuuria voidaan tutkia myöhemmässä kehitysvaiheessa. Teknologiat ja toteutuksen tila päivitetään projektin edetessä.

### Tekoäly työskentelyn tukena ja oppimisessa

Tässä projektissa on hyödynnetty tekoälypohjaisia työkaluja sekä projektin suunnittelun ja kehittämisen tukena että oman osaamisen ja oppimisen edistämiseksi.

Työskentelyssä on hyödynnetty seuraavia työkaluja:

- **ChatGPT:** ideointi, suunnittelu, ongelmanratkaisu, tekninen ohjaus ja uusien asioiden opiskelu.
- **OpenAI Codex:** ohjelmointityön tukeminen, koodin tarkastelu ja ohjelmistokehityksen käytäntöjen oppiminen.
- **Google Gemini:** tiedonhaku, ideointi ja vaihtoehtoisten ratkaisujen tarkastelu.
- **Claude:** ideointi, sisältöjen arviointi ja erilaisten lähestymistapojen vertailu.

Tekoälytyökaluja käytetään oppimisen tukena, ei automaattisina totuuden tai valmiiden ratkaisujen lähteinä. Niiden ehdotuksia arvioidaan kriittisesti, ja projektin keskeisenä tavoitteena on kehittää omaa osaamista, oppia uusia teknologioita ja työskentelytapoja sekä ymmärtää paremmin tekoälypohjaisten työkalujen mahdollisuuksia ja rajoituksia.

Yksi projektin tavoitteista on myös harjoitella sitä, miten tekoälyä voidaan hyödyntää vastuullisesti ja tarkoituksenmukaisesti teknisessä ja luovassa työssä.

### Saavutettavuus ja vastuullisuus

Saavutettavuus huomioidaan suunnittelusta lähtien. Tavoitteena ovat näppäimistöllä käytettävät toiminnot, selkeät tekstivastineet, riittävät kontrastit, responsiivisuus sekä se, ettei väri ole koskaan ainoa tapa välittää tietoa.

Värianalyysi on tyylin ja värien tutkimisen apuväline. Se ei määritä käyttäjän arvoa, identiteettiä tai pukeutumisen sääntöjä. Sivusto pyrkii huomioimaan erilaiset ihonsävyt, pigmentaation vaihtelun ja yksilölliset piirteet kunnioittavasti. Käyttäjä saa itse päättää, mitä värejä ja tyylejä haluaa käyttää.

### Kehitysvaiheet

1. Projektin tavoitteet, vaatimukset ja sisältörakenne.
2. Värianalyysin luokittelun ja tietomallin suunnittelu.
3. Figma-wireframet ja design system.
4. Angular-sovelluksen perustaminen.
5. Manuaalisen analyysin toteutus.
6. Väripalettien ja tyylioppaiden toteutus.
7. Suomen- ja englanninkielisen sisällön viimeistely.
8. Saavutettavuus-, responsiivisuus- ja toiminnallisuustestaus.
9. Dokumentointi ja demosivuston julkaisu.

### Projektin tila

**Ensimmäinen selainprototyyppi on julkaistu kehitysversiona.** Sivusto sisältää suomen- ja englanninkielisen käyttöliittymän sekä interaktiivisen kokeilupaletin, jossa ihon pohjasävy, ihon syvyys, silmien ja hiusten väri sekä piirteiden kokonaiskontrasti vaikuttavat paletin muodostumiseen. Analyysilogiikka, värivalikoimat ja sisältö ovat edelleen kehitysvaiheessa. Julkaistun sivun toimivuus tarkistetaan eri selaimilla ja laitteilla.

---

## In English

### About the project

Personal Style & Colour Guide is a bilingual demo and portfolio project designed to help people explore their personal colour characteristics and find inspiration for their individual style.

The first release will focus on **manual colour analysis**. Users will select options that describe their own features and receive indicative colour and style suggestions. The purpose is not to dictate what someone can or cannot wear, but to provide information, alternatives and inspiration.

The project is also a learning environment and a portfolio piece for practising frontend development, UI/UX design, accessibility, internationalisation and technical documentation.

### Goals

- Build a clear, responsive and accessible web application.
- Provide the interface in Finnish and English.
- Explore a broad range of colour dimensions and families, including warm, cool, neutral, light, medium-depth, deep, soft and bright characteristics and their subtypes.
- Consider individual features and combinations instead of forcing every user into a predefined seasonal category.
- Offer inspiration for clothing, jewellery, makeup, hair colours and accessories.
- Develop the project incrementally and document technical decisions.

### Features considered in the manual analysis

The analysis may take the following characteristics into account:

- **Skin:** skin tone and depth, undertone nuances, surface colour, freckles and changes in skin tone.
- **Eyes:** a broad range of colours, mixed colours, clarity, contrast, central heterochromia, sectoral heterochromia and complete heterochromia.
- **Hair:** natural and dyed colours, different root and tip colours, highlights, gradients and multicoloured hair.
- **Hair texture:** straight, wavy, curly, coily, mixed, shaved or no-hair options.
- **Face shape:** oval, round, square, oblong, heart, diamond and triangle shapes, with descriptions and guidance for estimating proportions.
- **Lips:** natural lip colour and its nuances.
- **Other observations:** perceived vein colour and overall facial and feature contrast.

No single observation, such as vein colour, determines a person's undertone or analysis result on its own. Users should be able to skip questions and choose options that do not fit predefined categories.

### Colour analysis approach

The project will not be limited to a basic four-season overview. It will explore broader colour families and subtypes, including examples such as Warm Autumn, Soft Autumn, Deep/Dark Autumn, Cool Winter, Deep/Dark Winter and Bright Winter, alongside related classification systems.

Different colour analysis systems may use the same labels in different ways. Definitions, overlaps and the chosen framework will therefore be documented before analysis rules are implemented. Results are indicative suggestions, not objective or definitive diagnoses.

### Planned features

- Manual colour analysis and a user profile.
- A dedicated bilingual Colour Families page for browsing and filtering colour families without completing the analysis.
- Colour family and subtype guides with swatches, HEX values and copy-to-clipboard controls.
- Personal colour palettes with a broader range of shades.
- Makeup, lip colour, hair colour, hairstyle, nail colour and accessory ideas adapted to the selected colour direction, depth and contrast.
- Hairstyle ideas based on selected hair texture and face shape, plus guidance for estimating face shape.
- Clothing colour and combination suggestions.
- Makeup and lip colour suggestions.
- Hair colour inspiration.
- Jewellery, metal and accessory suggestions, with support for selecting multiple materials and jewellery types.
- Suggestions that take eye colour and overall contrast into account.
- Finnish and English interface.

### Possible future development

A later release may explore **Advanced Analysis**, such as image uploads and assisted colour recognition. This is not part of the first release requirements.

Image-based analysis requires care: lighting, camera settings, image processing, makeup and display colour reproduction can all affect perceived colours. Any future recognition should therefore be presented as an estimate that users can review and correct, not as a guaranteed result.

### Technologies

The first browser-based prototype uses:

- HTML – page structure and content.
- CSS – responsive layout and interface styling.
- JavaScript – language switching and interactive colour palette demo.
- Figma – interface and visual design.
- Git and GitHub – version control and project management.
- GitHub Pages – website hosting and publishing.

An Angular, TypeScript and SCSS application architecture may be explored in a later development phase. Technologies and implementation status will be updated as the project evolves.

### AI Tools for Learning and Development

AI-powered tools have been used throughout this project to support planning and development, as well as personal learning and skills development.

The tools used include:

- **ChatGPT:** brainstorming, planning, problem-solving, technical guidance and learning new concepts.
- **OpenAI Codex:** programming assistance, code review and learning software development practices.
- **Google Gemini:** research, brainstorming and exploring alternative solutions.
- **Claude:** brainstorming, content review and comparing different approaches.

These tools are used as learning aids, not as automatic sources of truth or ready-made solutions. Their suggestions are critically evaluated. A central goal of the project is to develop personal skills, learn new technologies and workflows, and gain a better understanding of the capabilities and limitations of AI-powered tools.

Another objective is to learn how to use AI responsibly and effectively in both technical and creative work.

### Accessibility and responsible design

Accessibility will be considered from the beginning. Goals include keyboard-operable interactions, meaningful text alternatives, sufficient contrast, responsive layouts and ensuring that colour is never the only way information is communicated.

Colour analysis is a tool for exploring style and colour. It does not define a person's worth, identity or clothing rules. The project aims to respectfully consider a wide range of skin tones, pigmentation variations and individual features. Users remain free to wear any colours and styles they enjoy.

### Development roadmap

1. Define project goals, requirements and content structure.
2. Design the colour classification and data model.
3. Create Figma wireframes and a design system.
4. Set up the Angular application.
5. Implement manual analysis.
6. Build colour palettes and style guides.
7. Complete Finnish and English content.
8. Test accessibility, responsiveness and functionality.
9. Finalise documentation and publish the demo site.

### Project status

**The first browser prototype is published as a development version.** The site includes Finnish and English interfaces and an interactive exploration palette influenced by skin undertone, skin depth, eye colour, hair colour and overall feature contrast. The analysis logic, colour range and content are still under development. The published site should be checked across browsers and devices.

---

## Licence

A licence has not yet been selected. Reuse and distribution terms will be documented once the project licence and any third-party asset licences have been decided.


---

## Privacy, copyright and reuse | Tietosuoja, tekijänoikeudet ja käyttö

- [Privacy and data handling / Tietosuoja ja tietojen käsittely](PRIVACY.md)
- [Copyright and permitted use / Tekijänoikeudet ja materiaalin käyttö](COPYRIGHT.md)

These documents describe this repository and its current project boundaries. They are informational notices, not general contract terms. / Nämä dokumentit kuvaavat tämän repositorion ja projektin nykyisiä toimintarajoja. Ne ovat informatiivisia selosteita, eivät yleisiä sopimusehtoja.
