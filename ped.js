// SpecVisit PED category and exclusions calculator (Directive 2014/68/EU, Art. 1, 13, 14, Annex II)
(()=>{
const box=document.getElementById('pedc');if(!box)return;
const L=window.PEDL||'en',CT=window.PEDC||'/contact/';
const DN=[[6,10.2],[8,13.5],[10,17.2],[15,21.3],[20,26.9],[25,33.7],[32,42.4],[40,48.3],[50,60.3],[65,76.1],[80,88.9],[100,114.3],[125,139.7],[150,168.3],[200,219.1],[250,273],[300,323.9],[350,355.6],[400,406.4],[450,457],[500,508],[600,610],[700,711],[800,813],[900,914],[1000,1016],[1200,1219]];
const MAIN=['a','b','c','f','j','l','s','t','u'],REST=['d','e','g','h','i','k','m','n','o','p','q','r'];
const S={
pl:{h1:'1. Kategoria urządzenia',qp:'Co sprawdzasz?',pv:'Zbiornik',pp:'Rurociąg',pa:'Armatura (zawór, filtr)',qs:'Co jest w środku?',sg:'Gaz lub para',sl:'Ciecz',hs:'Ciecz, która w temperaturze pracy ma prężność pary powyżej 0,5 bar, licz jak gaz.',qg:'Jaki to płyn?',g2:'Grupa 2: woda, para wodna, powietrze, azot, CO₂',g1:'Grupa 1: palny, toksyczny, utleniający',hg:'Grupa 1 to płyny niebezpieczne według rozporządzenia CLP, np. wodór, gaz ziemny, propan, amoniak, tlen. Wszystkie pozostałe to grupa 2.',qps:'Najwyższe dopuszczalne ciśnienie PS',ups:'bar, nadciśnienie',qv:'Pojemność V',uv:'litrów',qdn:'Średnica nominalna DN',od:'rura Ø',un:'Gaz niestabilny (np. acetylen)',hot:'Temperatura płynu powyżej 350 °C',
need:'Wpisz ciśnienie i pojemność, a wynik pojawi się od razu.',needdn:'Wpisz ciśnienie, a wynik pojawi się od razu.',bad:'Wpisz liczbę większą od zera, np. 10 albo 2,5.',
cat:['Poza PED','Art. 4 ust. 3','Kategoria I','Kategoria II','Kategoria III','Kategoria IV'],tab:'Tablica {t} załącznika II',low:'PS nie przekracza 0,5 bar (art. 1 ust. 1)',
mout:'Dyrektywa PED nie obowiązuje.',m43a:'Bez znaku CE i bez deklaracji zgodności PED.',m43b:'Wymagana dobra praktyka inżynierska: bezpieczny projekt i wykonanie, instrukcja oraz oznaczenie producenta.',mce:'Znak CE i deklaracja zgodności UE.',mnb0:'Bez jednostki notyfikowanej: producent ocenia zgodność sam.',mnb:'Potrzebna jednostka notyfikowana.',mod:'Moduły oceny zgodności: ',bd:'typ projektu',bp:'typ produkcji',
w1:'Spawanie: kwalifikowane technologie i spawacze; PED nie wymaga zatwierdzenia przez stronę trzecią (zał. I pkt 3.1.2).',w2:'Spawanie: technologie (WPQR) i spawacze zatwierdzeni przez jednostkę notyfikowaną lub uznaną organizację strony trzeciej (zał. I pkt 3.1.2).',w3:'NDT: personel zatwierdzony przez uznaną organizację strony trzeciej (zał. I pkt 3.1.3).',
nun:'Gaz niestabilny: kategorię I lub II podnosi się do III.',nhot:'Powyżej 350 °C kategorię II podnosi się do III.',nval:'Armaturę klasyfikuje się zwykle według DN, jak rurociąg. Jeśli właściwa jest też pojemność, obowiązuje wyższa kategoria.',nves:'Kotły i urządzenia ogrzewane płomieniem (tablica 5) liczy się inaczej.',
leg:['do 0,5 bar','art. 4.3','I','II','III','IV'],ax:'PS [bar]',chart:'Wykres tablicy {t}: punkt pokazuje urządzenie na tle granic kategorii.',
send:'Wyślij wynik do SpecVisit',copy:'Kopiuj wynik',copied:'Skopiowano',ctap:'Chcesz, żebym sprawdził u dostawcy, czy dokumentacja odpowiada tej kategorii? Wyślij wynik, odpiszę z wyceną.',
h2:'2. Czy urządzenie w ogóle podlega PED?',exl:'Zaznacz, jeśli urządzenie należy do jednej z grup wyłączonych w art. 1 ust. 2 dyrektywy.',exm:'Pozostałe wyłączenia (12)',exn:'Nic nie zaznaczono: urządzenie podlega PED, jeśli PS przekracza 0,5 bar.',exlow:'PS nie przekracza 0,5 bar: urządzenie jest poza PED niezależnie od wyłączeń.',exy:'Prawdopodobnie poza PED: art. 1 ust. 2 lit. {x}. Sprawdź pełne brzmienie wyłączenia i wytyczne WGP.',exf:'Lit. f działa tylko do kategorii I. Przy wyniku „{c}” urządzenie podlega PED.',exr:'Lit. r wymaga PS·V ≤ 500 bar·L i PS ≤ 7 bar. Wpisane dane tego nie spełniają.',lit:'lit.',
sum:'Kalkulator PED: {p}, {s}, grupa {g}, PS {ps} bar, {x} → {c} ({t}). Wyłączenia: {e}.',none:'brak',
X:{a:'Rurociąg przesyłowy poza instalacją (od ostatniego zaworu odcinającego w instalacji). Stacje redukcyjne i sprężarkowe nie są wyłączone.',b:'Sieć wodociągowa, rozdzielcza lub kanalizacyjna albo rurociąg derywacyjny elektrowni wodnej (rurociąg ciśnieniowy, sztolnia, szyb).',c:'Prosty zbiornik ciśnieniowy według dyrektywy 2014/29/UE.',d:'Pojemnik aerozolowy.',e:'Wyposażenie do działania pojazdów: samochodów, ciągników, motocykli (przepisy o homologacji).',f:'Maszyna, dźwig, sprzęt elektryczny niskiego napięcia, wyrób medyczny, urządzenie gazowe lub urządzenie ATEX, w kategorii nie wyższej niż I.',g:'Sprzęt wojskowy (art. 346 ust. 1 lit. b TFUE).',h:'Element do zastosowań jądrowych, którego awaria może spowodować emisję radioaktywną.',i:'Urządzenia do kontroli ciśnienia w odwiercie przy poszukiwaniu i wydobyciu ropy, gazu, energii geotermalnej oraz w magazynach podziemnych.',j:'Korpus lub maszyna, w której o wymiarach decyduje wytrzymałość i sztywność, a nie ciśnienie: silniki, turbiny, sprężarki, pompy, siłowniki.',k:'Wielki piec z chłodzeniem i oczyszczaniem gazu, piec do redukcji bezpośredniej, konwertor i kadzie do topienia, odgazowania i odlewania stali, żeliwa i metali nieżelaznych.',l:'Obudowa urządzeń elektrycznych wysokiego napięcia: rozdzielnice, transformatory, maszyny wirujące.',m:'Rura ciśnieniowa osłaniająca kable energetyczne lub telefoniczne.',n:'Statek, rakieta, samolot, ruchoma jednostka offshore albo wyposażenie do zabudowy na nich lub do ich napędu.',o:'Urządzenie z elastyczną powłoką: opony, poduszki powietrzne, piłki, pontony.',p:'Tłumik wydechowy lub wlotowy.',q:'Butelka lub puszka na napoje gazowane.',r:'Zbiornik do transportu i wydawania napojów o PS·V ≤ 500 bar·L i PS ≤ 7 bar.',s:'Urządzenie objęte przepisami o transporcie towarów niebezpiecznych (ADR, RID, ADN, IMDG, ICAO).',t:'Grzejnik lub rura instalacji ogrzewania ciepłą wodą.',u:'Zbiornik na ciecz, w którym ciśnienie gazu nad cieczą nie przekracza 0,5 bar.'}},
en:{h1:'1. Equipment category',qp:'What are you checking?',pv:'Vessel',pp:'Piping',pa:'Valve or accessory',qs:'What is inside?',sg:'Gas or vapour',sl:'Liquid',hs:'Treat a liquid as gas if its vapour pressure at the operating temperature is above 0.5 bar.',qg:'Which fluid?',g2:'Group 2: water, steam, air, nitrogen, CO₂',g1:'Group 1: flammable, toxic, oxidising',hg:'Group 1 covers dangerous fluids under the CLP Regulation, e.g. hydrogen, natural gas, propane, ammonia, oxygen. All others are group 2.',qps:'Maximum allowable pressure PS',ups:'bar, gauge',qv:'Volume V',uv:'litres',qdn:'Nominal size DN',od:'pipe Ø',un:'Unstable gas (e.g. acetylene)',hot:'Fluid temperature above 350 °C',
need:'Enter pressure and volume and the result appears at once.',needdn:'Enter the pressure and the result appears at once.',bad:'Enter a number above zero, e.g. 10 or 2.5.',
cat:['Outside the PED','Article 4(3)','Category I','Category II','Category III','Category IV'],tab:'Annex II, table {t}',low:'PS does not exceed 0.5 bar (Article 1(1))',
mout:'The Pressure Equipment Directive does not apply.',m43a:'No CE marking and no PED declaration of conformity.',m43b:'Sound engineering practice is required: safe design and manufacture, instructions for use and manufacturer identification.',mce:'CE marking and EU declaration of conformity.',mnb0:'No notified body: the manufacturer assesses conformity alone.',mnb:'A notified body is required.',mod:'Conformity assessment modules: ',bd:'design type',bp:'production type',
w1:'Welding: qualified procedures and welders; the PED does not require third-party approval (Annex I, 3.1.2).',w2:'Welding: procedures (WPQR) and welders approved by a notified body or a recognised third-party organisation (Annex I, 3.1.2).',w3:'NDT: personnel approved by a recognised third-party organisation (Annex I, 3.1.3).',
nun:'Unstable gas: category I or II is raised to III.',nhot:'Above 350 °C, category II is raised to III.',nval:'Valves are usually classified by DN, like piping. Where volume is also relevant, the higher category applies.',nves:'Boilers and fired equipment (table 5) are classified differently.',
leg:['up to 0.5 bar','Art. 4(3)','I','II','III','IV'],ax:'PS [bar]',chart:'Chart of table {t}: the dot shows your equipment against the category limits.',
send:'Send the result to SpecVisit',copy:'Copy result',copied:'Copied',ctap:'Want me to check at your supplier whether the documents match this category? Send the result and I will reply with a quote.',
h2:'2. Is the equipment covered by the PED at all?',exl:'Tick if the equipment belongs to one of the groups excluded in Article 1(2) of the directive.',exm:'Other exclusions (12)',exn:'Nothing ticked: the equipment is covered by the PED if PS is above 0.5 bar.',exlow:'PS does not exceed 0.5 bar: the equipment is outside the PED whatever the exclusions.',exy:'Probably outside the PED: Article 1(2)({x}). Check the full wording of the exclusion and the WGP guidelines.',exf:'Point (f) applies only up to category I. With the result “{c}” the equipment is covered by the PED.',exr:'Point (r) requires PS·V ≤ 500 bar·L and PS ≤ 7 bar. The data entered do not meet this.',lit:'point',
sum:'PED calculator: {p}, {s}, group {g}, PS {ps} bar, {x} → {c} ({t}). Exclusions: {e}.',none:'none',
X:{a:'Transmission pipeline outside the installation (from the last isolation device in the installation). Pressure reduction and compressor stations are not excluded.',b:'Water supply, distribution or drainage network, or a headrace of a hydroelectric plant (penstock, pressure tunnel, pressure shaft).',c:'Simple pressure vessel under Directive 2014/29/EU.',d:'Aerosol dispenser.',e:'Equipment for the functioning of vehicles: cars, tractors, motorcycles (type-approval rules).',f:'Machinery, lift, low-voltage electrical equipment, medical device, gas appliance or ATEX equipment, no higher than category I.',g:'Military equipment (Article 346(1)(b) TFEU).',h:'Item specifically designed for nuclear use whose failure may release radioactivity.',i:'Well-control equipment in oil, gas and geothermal exploration and extraction, and in underground storage.',j:'Casing or machinery where strength, rigidity and stability, not pressure, drive the design: engines, turbines, compressors, pumps, actuators.',k:'Blast furnace with its cooling and gas cleaning, direct reducing cupola, converter and pans for melting, degassing and casting steel, iron and non-ferrous metals.',l:'Enclosure of high-voltage electrical equipment: switchgear, transformers, rotating machines.',m:'Pressurised pipe containing power or telephone cables.',n:'Ship, rocket, aircraft, mobile offshore unit, or equipment installed on board or for their propulsion.',o:'Equipment with a flexible casing: tyres, air cushions, balls, inflatable craft.',p:'Exhaust or inlet silencer.',q:'Bottle or can for carbonated drinks.',r:'Vessel for transport and distribution of drinks with PS·V ≤ 500 bar·L and PS ≤ 7 bar.',s:'Equipment covered by dangerous-goods transport rules (ADR, RID, ADN, IMDG, ICAO).',t:'Radiator or pipe of a warm-water heating system.',u:'Vessel for liquids with a gas pressure above the liquid of not more than 0.5 bar.'}},
de:{h1:'1. Kategorie des Geräts',qp:'Was prüfen Sie?',pv:'Behälter',pp:'Rohrleitung',pa:'Armatur (Ventil, Filter)',qs:'Was ist darin?',sg:'Gas oder Dampf',sl:'Flüssigkeit',hs:'Eine Flüssigkeit mit einem Dampfdruck über 0,5 bar bei Betriebstemperatur wie Gas behandeln.',qg:'Welches Fluid?',g2:'Gruppe 2: Wasser, Dampf, Luft, Stickstoff, CO₂',g1:'Gruppe 1: brennbar, giftig, brandfördernd',hg:'Gruppe 1 sind gefährliche Fluide nach der CLP-Verordnung, z. B. Wasserstoff, Erdgas, Propan, Ammoniak, Sauerstoff. Alle anderen sind Gruppe 2.',qps:'Maximal zulässiger Druck PS',ups:'bar, Überdruck',qv:'Volumen V',uv:'Liter',qdn:'Nennweite DN',od:'Rohr Ø',un:'Instabiles Gas (z. B. Acetylen)',hot:'Temperatur des Fluids über 350 °C',
need:'Druck und Volumen eingeben, das Ergebnis erscheint sofort.',needdn:'Druck eingeben, das Ergebnis erscheint sofort.',bad:'Eine Zahl größer null eingeben, z. B. 10 oder 2,5.',
cat:['Außerhalb der DGRL','Artikel 4 Absatz 3','Kategorie I','Kategorie II','Kategorie III','Kategorie IV'],tab:'Anhang II, Tabelle {t}',low:'PS nicht über 0,5 bar (Artikel 1 Absatz 1)',
mout:'Die Druckgeräterichtlinie gilt nicht.',m43a:'Keine CE-Kennzeichnung und keine DGRL-Konformitätserklärung.',m43b:'Gute Ingenieurpraxis erforderlich: sichere Auslegung und Fertigung, Betriebsanleitung und Kennzeichnung des Herstellers.',mce:'CE-Kennzeichnung und EU-Konformitätserklärung.',mnb0:'Ohne benannte Stelle: der Hersteller bewertet die Konformität selbst.',mnb:'Eine benannte Stelle ist erforderlich.',mod:'Module der Konformitätsbewertung: ',bd:'Entwurfsmuster',bp:'Baumuster',
w1:'Schweißen: qualifizierte Verfahren und Schweißer; die DGRL verlangt keine Anerkennung durch Dritte (Anhang I, 3.1.2).',w2:'Schweißen: Verfahren (WPQR) und Schweißer anerkannt durch eine benannte Stelle oder eine anerkannte unabhängige Prüfstelle (Anhang I, 3.1.2).',w3:'ZfP: Personal anerkannt durch eine anerkannte unabhängige Prüfstelle (Anhang I, 3.1.3).',
nun:'Instabiles Gas: Kategorie I oder II wird zu III.',nhot:'Über 350 °C wird Kategorie II zu III.',nval:'Armaturen werden meist nach DN wie Rohrleitungen eingestuft. Ist auch das Volumen maßgebend, gilt die höhere Kategorie.',nves:'Kessel und befeuerte Geräte (Tabelle 5) werden anders eingestuft.',
leg:['bis 0,5 bar','Art. 4 Abs. 3','I','II','III','IV'],ax:'PS [bar]',chart:'Diagramm der Tabelle {t}: der Punkt zeigt Ihr Gerät zwischen den Kategoriegrenzen.',
send:'Ergebnis an SpecVisit senden',copy:'Ergebnis kopieren',copied:'Kopiert',ctap:'Soll ich beim Lieferanten prüfen, ob die Unterlagen zu dieser Kategorie passen? Senden Sie das Ergebnis, ich antworte mit einem Angebot.',
h2:'2. Fällt das Gerät überhaupt unter die DGRL?',exl:'Ankreuzen, wenn das Gerät zu einer der in Artikel 1 Absatz 2 ausgenommenen Gruppen gehört.',exm:'Weitere Ausnahmen (12)',exn:'Nichts angekreuzt: das Gerät fällt unter die DGRL, wenn PS über 0,5 bar liegt.',exlow:'PS nicht über 0,5 bar: das Gerät liegt unabhängig von den Ausnahmen außerhalb der DGRL.',exy:'Wahrscheinlich außerhalb der DGRL: Artikel 1 Absatz 2 Buchstabe {x}. Den vollen Wortlaut und die WGP-Leitlinien prüfen.',exf:'Buchstabe f gilt nur bis Kategorie I. Beim Ergebnis „{c}“ fällt das Gerät unter die DGRL.',exr:'Buchstabe r verlangt PS·V ≤ 500 bar·L und PS ≤ 7 bar. Die eingegebenen Daten erfüllen das nicht.',lit:'Buchst.',
sum:'DGRL-Rechner: {p}, {s}, Gruppe {g}, PS {ps} bar, {x} → {c} ({t}). Ausnahmen: {e}.',none:'keine',
X:{a:'Fernleitung außerhalb der Anlage (ab der letzten Absperreinrichtung in der Anlage). Druckregel- und Verdichterstationen sind nicht ausgenommen.',b:'Netz zur Wasserversorgung, -verteilung oder -ableitung oder Triebwasserleitung eines Wasserkraftwerks (Druckrohrleitung, Druckstollen, Druckschacht).',c:'Einfacher Druckbehälter nach Richtlinie 2014/29/EU.',d:'Aerosolpackung.',e:'Ausrüstung für den Betrieb von Fahrzeugen: Pkw, Zugmaschinen, Motorräder (Typgenehmigung).',f:'Maschine, Aufzug, Niederspannungsbetriebsmittel, Medizinprodukt, Gasverbrauchseinrichtung oder ATEX-Gerät, höchstens Kategorie I.',g:'Militärische Ausrüstung (Artikel 346 Absatz 1 Buchstabe b AEUV).',h:'Speziell für kerntechnische Anlagen ausgelegtes Teil, dessen Versagen Radioaktivität freisetzen kann.',i:'Bohrlochkontrollgeräte bei Exploration und Förderung von Erdöl, Erdgas und Erdwärme sowie in Untertagespeichern.',j:'Gehäuse oder Maschine, bei der Festigkeit, Steifigkeit und Stabilität, nicht der Druck, die Auslegung bestimmen: Motoren, Turbinen, Verdichter, Pumpen, Stellantriebe.',k:'Hochofen mit Kühlung und Gasreinigung, Direktreduktionsofen, Konverter und Pfannen zum Schmelzen, Entgasen und Gießen von Stahl, Eisen und Nichteisenmetallen.',l:'Gehäuse elektrischer Hochspannungsbetriebsmittel: Schaltanlagen, Transformatoren, rotierende Maschinen.',m:'Druckrohr zur Aufnahme von Strom- oder Telefonkabeln.',n:'Schiff, Rakete, Luftfahrzeug, bewegliche Offshore-Anlage oder an Bord bzw. zum Antrieb eingebaute Ausrüstung.',o:'Gerät mit flexibler Hülle: Reifen, Luftkissen, Bälle, Schlauchboote.',p:'Auspuff- oder Ansaugschalldämpfer.',q:'Flasche oder Dose für kohlensäurehaltige Getränke.',r:'Behälter zum Transport und Ausschank von Getränken mit PS·V ≤ 500 bar·L und PS ≤ 7 bar.',s:'Gerät nach den Vorschriften zur Beförderung gefährlicher Güter (ADR, RID, ADN, IMDG, ICAO).',t:'Heizkörper oder Rohr einer Warmwasserheizung.',u:'Behälter für Flüssigkeiten mit einem Gasdruck über der Flüssigkeit von höchstens 0,5 bar.'}}
}[L]||{};
// Annex II: tables 1-4 (vessels, x = V in L) and 6-9 (piping and valves, x = DN). -1 = PS not above 0.5 bar, 0 = Article 4(3)
function pedCat(prod,ps,x,st,g,un,hot){
 if(!(ps>.5))return[-1,0];
 const m=Math.round(ps*x*1e6)/1e6;let c,t;
 if(prod!=='ves'){
  if(st==='gas'&&g===1){t=6;c=x<=25?0:x<=100?(m<=1000?1:2):x<=350&&m<=3500?2:3}
  else if(st==='gas'){t=7;c=x<=32||m<=1000?0:x<=100||m<=3500?1:x<=250||m<=5000?2:3;if(hot&&c===2)c=3}
  else if(g===1){t=8;c=x<=25||m<=2000?0:ps<=10?1:ps<=500?2:3}
  else{t=9;c=x<=200||ps<=10||m<=5000?0:ps<=500?1:2}
 }else{
  if(st==='gas'&&g===1){t=1;c=x<=1?(ps<=200?0:ps<=1000?3:4):m<=25?0:m<=50?1:m<=200?2:m<=1000?3:4}
  else if(st==='gas'){t=2;c=x<=1?(ps<=1000?0:ps<=3000?3:4):m<=50?0:m<=200?1:m<=1000?2:m<=3000||ps<=4?3:4}
  else if(g===1){t=3;c=ps>500?(x<=1?2:3):x>1&&m>200?(ps<=10?1:2):0}
  else{t=4;c=ps>1000?(x<=10?1:2):ps>10&&m>10000?(ps<=500?1:2):0}
 }
 if(un&&st==='gas'&&g===1&&(c===1||c===2))c=3;
 return[c,t];
}
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=s=>{s=String(s).trim().replace(/\s/g,'').replace(',','.');return /^\d*\.?\d+$/.test(s)?parseFloat(s):NaN};
const fmt=v=>(Math.round(v*100)/100).toLocaleString(L==='en'?'en-GB':L,{maximumFractionDigits:2});
const seg=(n,q,opts,hint)=>`<fieldset class="seg"><legend>${e(q)}</legend><div>${opts.map(([v,t],i)=>`<label><input type="radio" name="${n}" value="${v}"${i?'':' checked'}><span>${e(t)}</span></label>`).join('')}</div>${hint?`<p class="hint">${e(hint)}</p>`:''}</fieldset>`;
const MOD={1:'A',2:'A2, D1, E1',3:`B (${S.bd}) + D, B (${S.bd}) + F, B (${S.bp}) + E, B (${S.bp}) + C2, H`,4:`B (${S.bp}) + D, B (${S.bp}) + F, G, H1`};
const exItem=k=>`<label class="exi"><input type="checkbox" name="ex" value="${k}"><span><b>${S.lit} ${k}</b> ${e(S.X[k])}</span></label>`;
box.innerHTML=`<div class="pcg"><section class="pcard" aria-labelledby="pc-h1"><h2 id="pc-h1">${e(S.h1)}</h2>
${seg('prod',S.qp,[['ves',S.pv],['pipe',S.pp],['valve',S.pa]])}
${seg('st',S.qs,[['gas',S.sg],['liq',S.sl]],S.hs)}
${seg('g',S.qg,[['2',S.g2],['1',S.g1]],S.hg)}
<div class="pin"><label><span>${e(S.qps)}</span><span class="iu"><input id="pc-ps" inputmode="decimal" autocomplete="off" value="10"><em>${e(S.ups)}</em></span></label>
<label id="pc-vw"><span>${e(S.qv)}</span><span class="iu"><input id="pc-v" inputmode="decimal" autocomplete="off" value="100"><em>${e(S.uv)}</em></span></label>
<label id="pc-dw" hidden><span>${e(S.qdn)}</span><select id="pc-dn">${DN.map(([d,o])=>`<option value="${d}"${d===100?' selected':''}>DN ${d} (${e(S.od)}${fmt(o)} mm)</option>`).join('')}</select></label></div>
<p class="err" id="pc-err" role="alert"></p>
<label class="chk" id="pc-unw"><input type="checkbox" id="pc-un"> <span>${e(S.un)}</span></label>
<label class="chk" id="pc-hotw" hidden><input type="checkbox" id="pc-hot"> <span>${e(S.hot)}</span></label>
<div class="pres" id="pc-res" aria-live="polite"></div>
<figure class="pch"><canvas id="pc-cv" role="img"></canvas><figcaption id="pc-leg"></figcaption></figure>
<p class="ctap">${e(S.ctap)}</p><div class="bts"><button type="button" class="btn" id="pc-send">${e(S.send)}</button><button type="button" class="btn alt" id="pc-copy">${e(S.copy)}</button></div>
</section><section class="pcard" aria-labelledby="pc-h2"><h2 id="pc-h2">${e(S.h2)}</h2><p class="hint">${e(S.exl)}</p>
<div class="exs">${MAIN.map(exItem).join('')}</div><details class="exd"><summary>${e(S.exm)}</summary><div class="exs">${REST.map(exItem).join('')}</div></details>
<div class="pres sm" id="pc-ex" aria-live="polite"></div></section></div>`;
const $=id=>document.getElementById(id),val=n=>box.querySelector(`input[name="${n}"]:checked`).value;
const COL=['#dcd8cc','#f4f1e6','#fbe7a1','#f8c500','#e08a00','#9d3b29'];
let cur=null;
function state(){
 const prod=val('prod'),st=val('st'),g=+val('g'),ps=num($('pc-ps').value),dn=prod!=='ves',x=dn?+$('pc-dn').value:num($('pc-v').value);
 return{prod,st,g,ps,x,dn,un:$('pc-un').checked&&st==='gas'&&g===1,hot:$('pc-hot').checked&&st==='gas'&&g===2&&dn};
}
function upd(){
 const s=state();
 $('pc-vw').hidden=s.dn;$('pc-dw').hidden=!s.dn;$('pc-unw').hidden=!(s.st==='gas'&&s.g===1);$('pc-hotw').hidden=!(s.st==='gas'&&s.g===2&&s.dn);
 const okps=s.ps>0,okx=s.x>0,res=$('pc-res');
 $('pc-ps').setAttribute('aria-invalid',String(!okps&&$('pc-ps').value!==''));$('pc-v').setAttribute('aria-invalid',String(!s.dn&&!okx&&$('pc-v').value!==''));
 if(!okps||!okx){$('pc-err').textContent=($('pc-ps').value===''||(!s.dn&&$('pc-v').value===''))?'':S.bad;res.innerHTML=`<p class="hint">${e(s.dn?S.needdn:S.need)}</p>`;cur=null;draw(s,null);ex();return}
 $('pc-err').textContent='';
 const[c,t]=pedCat(s.prod,s.ps,s.x,s.st,s.g,s.un,s.hot),base=pedCat(s.prod,s.ps,s.x,s.st,s.g,false,false)[0];
 const sub=c<0?S.low:S.tab.replace('{t}',t)+` · PS × ${s.dn?'DN':'V'} = ${fmt(s.ps*s.x)} ${s.dn?'bar':'bar·L'}`;
 const li=[];
 if(c<0)li.push(S.mout);else if(c===0)li.push(S.m43a,S.m43b);else{li.push(S.mce,c===1?S.mnb0:S.mnb,S.mod+MOD[c],c===1?S.w1:S.w2);if(c>=3)li.push(S.w3)}
 const nt=[];if(s.un&&c!==base)nt.push(S.nun);if(s.hot&&c!==base)nt.push(S.nhot);if(s.prod==='valve')nt.push(S.nval);if(s.prod==='ves')nt.push(S.nves);
 res.innerHTML=`<p class="pk c${c+1}">${e(S.cat[c+1])}</p><p class="ps">${e(sub)}</p><ul>${li.map(x=>`<li>${e(x)}</li>`).join('')}</ul>${nt.map(x=>`<p class="hint">${e(x)}</p>`).join('')}`;
 cur={s,c,t};draw(s,c);ex();
}
function ex(){
 const sel=[...box.querySelectorAll('input[name="ex"]:checked')].map(i=>i.value),o=$('pc-ex'),c=cur?cur.c:null,s=cur&&cur.s;
 let h,out='';$('pc-res').querySelector('.exw')?.remove();
 if(c===-1)h=S.exlow;
 else if(!sel.length)h=S.exn;
 else{const ok=sel.filter(k=>!(k==='f'&&c!==null&&c>1)&&!(k==='r'&&s&&!(s.prod==='ves'&&s.ps<=7&&s.ps*s.x<=500)));const msg=[];
  if(ok.length)msg.push(out=S.exy.replace('{x}',ok.join(', ')));
  if(sel.includes('f')&&c!==null&&c>1)msg.push(S.exf.replace('{c}',S.cat[c+1]));
  if(sel.includes('r')&&s&&!(s.prod==='ves'&&s.ps<=7&&s.ps*s.x<=500))msg.push(S.exr);
  h=msg.join(' ')}
 o.innerHTML=`<p>${e(h)}</p>`;if(cur)cur.out=out;if(out&&c!==null)$('pc-res').insertAdjacentHTML('afterbegin',`<p class="exw">${e(out)}</p>`);
}
function draw(s,c){
 const cv=$('pc-cv'),W=Math.min(cv.parentNode.clientWidth||520,620),H=Math.round(W*.62),dpr=window.devicePixelRatio||1;
 cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
 const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 const pl=46,pb=44,pt=8,pr=24,w=W-pl-pr,h=H-pt-pb,[x0,x1]=s.dn?[5,2000]:[.1,1e4],[y0,y1]=[.1,1e4];
 const lx=Math.log10,X=v=>pl+(lx(v)-lx(x0))/(lx(x1)-lx(x0))*w,Y=v=>pt+h-(lx(v)-lx(y0))/(lx(y1)-lx(y0))*h;
 const nx=Math.round(w/2),ny=Math.round(h/2);
 for(let i=0;i<nx;i++){const xv=10**(lx(x0)+(i+.5)/nx*(lx(x1)-lx(x0)));for(let j=0;j<ny;j++){const yv=10**(lx(y0)+(j+.5)/ny*(lx(y1)-lx(y0)));const k=pedCat(s.prod,yv,xv,s.st,s.g,s.un,s.hot)[0];g.fillStyle=COL[k+1];g.fillRect(pl+i*w/nx,pt+h-(j+1)*h/ny,w/nx+.6,h/ny+.6)}}
 g.strokeStyle='rgba(23,21,15,.25)';g.lineWidth=1;g.fillStyle=getComputedStyle(box).color;g.font='12px Barlow, system-ui, sans-serif';g.textAlign='center';
 for(let p=Math.ceil(lx(x0));p<=lx(x1);p++){const xx=X(10**p);g.beginPath();g.moveTo(xx,pt);g.lineTo(xx,pt+h);g.stroke();g.fillText(String(10**p),xx,pt+h+16)}
 g.textAlign='right';for(let p=-1;p<=4;p++){const yy=Y(10**p);g.beginPath();g.moveTo(pl,yy);g.lineTo(pl+w,yy);g.stroke();g.fillText(p<0?'0.1':String(10**p),pl-6,yy+4)}
 g.strokeStyle='#17150f';g.lineWidth=1.5;g.strokeRect(pl,pt,w,h);
 g.save();g.translate(12,pt+h/2);g.rotate(-Math.PI/2);g.textAlign='center';g.fillText(S.ax,0,0);g.restore();g.textAlign='center';g.fillText(s.dn?'DN':'V [L]',pl+w/2,H-4);
 if(c!==null&&s.ps>0&&s.x>0){const px=X(Math.min(Math.max(s.x,x0),x1)),py=Y(Math.min(Math.max(s.ps,y0),y1));g.beginPath();g.arc(px,py,7,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(px,py,4.5,0,7);g.fillStyle='#17150f';g.fill()}
 cv.setAttribute('aria-label',S.chart.replace('{t}',cur?cur.t:''));
 $('pc-leg').innerHTML=S.leg.map((t,i)=>`<span><i style="background:${COL[i]}"></i>${e(t)}</span>`).join('');
}
function summary(){
 if(!cur)return'';const s=cur.s,sel=[...box.querySelectorAll('input[name="ex"]:checked')].map(i=>i.value);
 return S.sum.replace('{p}',{ves:S.pv,pipe:S.pp,valve:S.pa}[s.prod]).replace('{s}',s.st==='gas'?S.sg:S.sl).replace('{g}',s.g).replace('{ps}',fmt(s.ps)).replace('{x}',s.dn?'DN '+s.x:'V '+fmt(s.x)+' L').replace('{c}',S.cat[cur.c+1]).replace('{t}',cur.c<0?S.low:S.tab.replace('{t}',cur.t)).replace('{e}',sel.length?S.lit+' '+sel.join(', '):S.none)+(cur.out?'\n'+cur.out:'');
}
box.addEventListener('input',upd);box.addEventListener('change',upd);
$('pc-send').addEventListener('click',()=>{const t=summary();try{if(t)sessionStorage.setItem('sv-scope',t)}catch{}location.href=CT+'?k=docs'});
$('pc-copy').addEventListener('click',async ev=>{const t=summary();if(!t)return;try{await navigator.clipboard.writeText(t);ev.target.textContent=S.copied;setTimeout(()=>ev.target.textContent=S.copy,2000)}catch{}});
let rt;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>draw(cur?cur.s:state(),cur?cur.c:null),150)});
upd();
})();
