/* Obsah aplikace „Němčina do práce“.
   Slovíčka: každé téma je blok řádků „česky = německy“.
   Prvních FREE_WORDS slov každého oboru (z prvního tématu) je zdarma. */
"use strict";
const RAW_TRADES = {
zaklad:{n:"Stavba a BOZP",e:"🦺",d:"Základ pro každého",free:true,t:{
"Ochranné pomůcky":`
přilba = der Schutzhelm
reflexní vesta = die Warnweste
ochranné brýle = die Schutzbrille
pracovní rukavice = die Arbeitshandschuhe
bezpečnostní obuv = die Sicherheitsschuhe
chrániče sluchu = der Gehörschutz
respirátor = die Atemschutzmaske
postroj proti pádu = der Auffanggurt
pracovní oděv = die Arbeitskleidung
pracovní kalhoty = die Arbeitshose
kombinéza = der Overall
čelovka = die Stirnlampe
lékárnička = der Verbandskasten
hasicí přístroj = der Feuerlöscher`,
"Na stavbě":`
staveniště = die Baustelle
lešení = das Gerüst
žebřík = die Leiter
schůdky = die Stehleiter
stavební buňka = der Baucontainer
stavební suť = der Bauschutt
odpad = der Abfall
beton = der Beton
cihla = der Ziegel
zeď = die Wand
strop = die Decke
podlaha = der Boden
střecha = das Dach
okno = das Fenster
dveře = die Tür
schodiště = die Treppe
sklep = der Keller
patro = das Stockwerk
přízemí = das Erdgeschoss
podkroví = das Dachgeschoss
technická místnost = der Technikraum
prostup ve zdi = der Durchbruch
šachta = der Schacht
fasáda = die Fassade
jeřáb = der Kran
paleta = die Palette
kolečko = die Schubkarre`,
"Lidé a firma":`
stavbyvedoucí = der Bauleiter
parťák (předák) = der Vorarbeiter
šéf = der Chef
kolega = der Kollege
zákazník = der Kunde
stavebník (investor) = der Bauherr
architekt = der Architekt
subdodavatel = der Subunternehmer
firma = die Firma
učeň = der Lehrling
pomocník = der Helfer
vyučený řemeslník = der Geselle
mistr (s mistrovskou zkouškou) = der Meister
agentura (pronájem pracovníků) = die Zeitarbeitsfirma`,
"Práce a mzda":`
pracovní doba = die Arbeitszeit
přestávka = die Pause
přesčas = die Überstunde
konec směny (padla) = der Feierabend
směna = die Schicht
hodinová mzda = der Stundenlohn
mzda = der Lohn
výplatní páska = die Lohnabrechnung
pracovní smlouva = der Arbeitsvertrag
zkušební doba = die Probezeit
dovolená = der Urlaub
státní svátek = der Feiertag
výpověď = die Kündigung
výkaz hodin = der Stundenzettel
ubytování = die Unterkunft
montážní příplatek = die Auslöse
cestovné = die Fahrtkosten
zdravotní pojištění = die Krankenversicherung
neschopenka = die Krankmeldung
daně = die Steuern
bankovní účet = das Bankkonto
záloha (na mzdu) = der Vorschuss`,
"Nářadí obecně":`
nářadí = das Werkzeug
kladivo = der Hammer
šroubovák = der Schraubendreher
vrtačka = die Bohrmaschine
vrták = der Bohrer
vrtací kladivo = der Bohrhammer
úhlová bruska (flexa) = der Winkelschleifer
pila = die Säge
kleště = die Zange
maticový klíč = der Schraubenschlüssel
francouzský klíč = der Rollgabelschlüssel
svinovací metr = das Maßband
vodováha = die Wasserwaage
tužka = der Bleistift
fix = der Filzstift
šroub = die Schraube
matice = die Mutter
podložka = die Unterlegscheibe
hmoždinka = der Dübel
hřebík = der Nagel
prodlužovačka = das Verlängerungskabel
kabelový buben = die Kabeltrommel
aku baterie = der Akku
nabíječka = das Ladegerät
kufr na nářadí = der Werkzeugkoffer`,
"Bezpečnost a nouze":`
Pozor! = Vorsicht!
nebezpečí = die Gefahr
zákaz vstupu = Zutritt verboten
pracovní úraz = der Arbeitsunfall
první pomoc = die Erste Hilfe
sanitka = der Rettungswagen
nemocnice = das Krankenhaus
lékař = der Arzt
zranění = die Verletzung
krvácet = bluten
zlomenina = der Knochenbruch
popálenina = die Verbrennung
požár = der Brand
nouzový východ = der Notausgang
shromaždiště = der Sammelplatz
školení bezpečnosti = die Sicherheitsunterweisung
nebezpečí pádu = die Absturzgefahr
nebezpečí úrazu proudem = die Stromschlaggefahr`,
"Míry a směry":`
milimetr = der Millimeter
centimetr = der Zentimeter
metr = der Meter
metr čtvereční = der Quadratmeter
kilogram = das Kilogramm
litr = der Liter
délka = die Länge
šířka = die Breite
výška = die Höhe
hloubka = die Tiefe
průměr = der Durchmesser
vodorovně = waagerecht
svisle = senkrecht
rovně = gerade
nahoru = nach oben
dolů = nach unten
vlevo = links
vpravo = rechts`,
"Slovesa do práce":`
pracovat = arbeiten
vrtat = bohren
řezat (pilou) = sägen
řezat (nožem) = schneiden
šroubovat = schrauben
měřit = messen
montovat = montieren
demontovat = abbauen
nosit = tragen
uklízet = aufräumen
kontrolovat = kontrollieren
opravit = reparieren
vyměnit = austauschen
čekat = warten
pomoct = helfen
začít = anfangen
přestat = aufhören`
}},

elektro:{n:"Elektrikář",e:"⚡",d:"Elektroinstalace",t:{
"Rozvaděč a jištění":`
jistič = der Leitungsschutzschalter
proudový chránič = der Fehlerstromschutzschalter
rozvaděč = der Verteilerschrank
pojistková skříň (v bytě) = der Sicherungskasten
pojistka = die Sicherung
hlavní vypínač = der Hauptschalter
zkrat = der Kurzschluss
vybavit (o jističi) = auslösen
DIN lišta = die Hutschiene
přepěťová ochrana = der Überspannungsschutz
stykač = das Schütz
relé = das Relais
časové relé = das Zeitrelais
impulzní relé = der Stromstoßschalter
elektroměr = der Stromzähler
přípojková skříň = der Hausanschlusskasten
ekvipotenciální přípojnice = die Potentialausgleichsschiene
svorkovnice = die Klemmleiste
hřebenová propojka = die Phasenschiene
přetížení = die Überlastung
zapnout = einschalten
vypnout = ausschalten
jistič motoru = der Motorschutzschalter
tlačítko nouzového vypnutí = der Not-Aus-Schalter`,
"Kabely a vodiče":`
kabel = das Kabel
vodič = der Leiter
drát = der Draht
ochranný vodič = der Schutzleiter
nulový vodič = der Neutralleiter
fázový vodič = der Außenleiter
žíla = die Ader
průřez = der Querschnitt
izolace = die Isolierung
lanko = die Litze
dutinka = die Aderendhülse
kabelové oko = der Kabelschuh
kabelový žlab = die Kabelrinne
kabelová lišta = der Kabelkanal
chránička (husí krk) = das Leerrohr
kabelová příchytka = die Kabelschelle
stahovací páska = der Kabelbinder
kabelová vývodka = die Kabelverschraubung
zemní kabel = das Erdkabel
svorka = die Klemme
hnědá = braun
modrá = blau
zelenožlutá = grün-gelb
černá = schwarz
šedá = grau`,
"Elektroinstalace":`
zásuvka = die Steckdose
vypínač = der Lichtschalter
tlačítko = der Taster
schodišťový přepínač = der Wechselschalter
křížový přepínač = der Kreuzschalter
stmívač = der Dimmer
odbočná krabice = die Abzweigdose
krabice pod omítku = die Unterputzdose
pod omítku = unter Putz
na omítku = auf Putz
drážka = der Schlitz
drážkovačka = die Mauernutfräse
svítidlo = die Leuchte
světelný zdroj (žárovka) = das Leuchtmittel
LED pásek = der LED-Streifen
napájecí zdroj = das Netzteil
pohybové čidlo = der Bewegungsmelder
zvonek = die Klingel
domácí telefon = die Gegensprechanlage
datová zásuvka = die Netzwerkdose
přípojka sporáku = der Herdanschluss
třífázová zásuvka = die Starkstromsteckdose
zásuvka do vlhka = die Feuchtraumsteckdose
proudový okruh = der Stromkreis
světelný okruh = der Lichtstromkreis
zásuvkový okruh = der Steckdosenstromkreis
nouzové osvětlení = die Notbeleuchtung
spotřebič = der Verbraucher
výpadek proudu = der Stromausfall
napájení = die Stromversorgung`,
"Fotovoltaika a uzemnění":`
fotovoltaická elektrárna = die Photovoltaikanlage
solární panel = das Solarmodul
střídač = der Wechselrichter
baterie (úložiště) = der Batteriespeicher
nabíječka elektroaut = die Wallbox
hromosvod = der Blitzschutz
uzemnění = die Erdung
zemnič = der Erder
ochranné pospojování = der Potentialausgleich
motor = der Motor
frekvenční měnič = der Frequenzumrichter`,
"Měření a revize":`
napětí = die Spannung
proud = der Strom
odpor = der Widerstand
výkon = die Leistung
frekvence = die Frequenz
střídavý proud = der Wechselstrom
stejnosměrný proud = der Gleichstrom
jednofázový = einphasig
třífázový = dreiphasig
silnoproud = der Starkstrom
slaboproud = der Schwachstrom
zkoušečka napětí = der Spannungsprüfer
multimetr = das Multimeter
klešťový ampérmetr = die Stromzange
měření izolačního odporu = die Isolationsmessung
impedance smyčky = die Schleifenimpedanz
revize = die Prüfung
revizní zpráva = das Prüfprotokoll
bez napětí = spannungsfrei
pod napětím = unter Spannung
zajistit proti zapnutí = gegen Wiedereinschalten sichern
pět bezpečnostních pravidel = die fünf Sicherheitsregeln
zemní spojení = der Erdschluss
poruchový proud = der Fehlerstrom
úraz elektrickým proudem = der Stromschlag`,
"Nářadí a práce":`
odizolovací kleště = die Abisolierzange
odizolovat = abisolieren
krimpovací kleště = die Crimpzange
štípací kleště = der Seitenschneider
kombinačky = die Kombizange
izolovaný šroubovák = der VDE-Schraubendreher
kabelový nůž = das Kabelmesser
protahovací pero = das Einziehband
fázová zkoušečka = der Phasenprüfer
vrták do betonu = der Betonbohrer
vrtací korunka = die Bohrkrone
zapojit = anschließen
odpojit = abklemmen
zatáhnout kabel = das Kabel einziehen
položit kabel = das Kabel verlegen
vyměnit pojistku = die Sicherung wechseln
uvést do provozu = in Betrieb nehmen
zadrátovat rozvaděč = den Schaltschrank verdrahten
popsat = beschriften
schéma zapojení = der Schaltplan
elektrikář = der Elektriker
elektromontér = der Elektroinstallateur`,
"Budovy a systémy":`
rozvodná síť = das Stromnetz
přípojka elektřiny = der Stromanschluss
transformátor = der Transformator
vysoké napětí = die Hochspannung
nízké napětí = die Niederspannung
kabelová trasa = die Kabeltrasse
ochrana před dotykem = der Berührungsschutz
stupeň krytí (IP) = die Schutzart
třída ochrany = die Schutzklasse
vypínací charakteristika = die Auslösecharakteristik
jmenovitý proud = der Nennstrom
spínací hodiny = die Zeitschaltuhr
termostat = der Thermostat
chytrá domácnost = das Smart Home
zabezpečovací systém = die Alarmanlage
kamerový systém = die Videoüberwachung
hlásič kouře = der Rauchmelder`
}},

chlad:{n:"Chlaďař",e:"❄️",d:"Klimatizace a TČ",t:{
"Chladicí okruh":`
chladivo = das Kältemittel
kompresor = der Verdichter
výparník = der Verdampfer
kondenzátor = der Verflüssiger
expanzní ventil = das Expansionsventil
chladicí okruh = der Kältekreislauf
čtyřcestný ventil = das Vierwegeventil
filtrdehydrátor = der Filtertrockner
elektronický expanzní ventil = das elektronische Expansionsventil
kapilára = das Kapillarrohr
průhledítko = das Schauglas
sběrač chladiva = der Kältemittelsammler
odlučovač kapaliny = der Flüssigkeitsabscheider
odlučovač oleje = der Ölabscheider
chladivový olej = das Kältemaschinenöl
ventilátor = der Ventilator
lamely = die Lamellen
výměník tepla = der Wärmetauscher
deskový výměník = der Plattenwärmetauscher
servisní ventil = das Serviceventil
Schraderův ventil = das Schraderventil
presostat = der Druckschalter
vysokotlaký presostat = der Hochdruckschalter
nízkotlaký presostat = der Niederdruckschalter
čidlo teploty = der Temperaturfühler
sací potrubí = die Saugleitung
výtlačné potrubí = die Heißgasleitung
kapalinové potrubí = die Flüssigkeitsleitung
invertorový kompresor = der Inverter-Verdichter`,
"Klimatizace a TČ":`
klimatizace = die Klimaanlage
split klimatizace = das Split-Klimagerät
multisplit = die Multisplit-Anlage
VRF systém = das VRF-System
venkovní jednotka = das Außengerät
vnitřní jednotka = das Innengerät
nástěnná jednotka = das Wandgerät
kazetová jednotka = das Kassettengerät
kanálová jednotka = das Kanalgerät
parapetní jednotka = das Truhengerät
dálkový ovladač = die Fernbedienung
tepelné čerpadlo = die Wärmepumpe
vzduch-voda = Luft-Wasser
země-voda = Sole-Wasser
monoblok = das Monoblock-Gerät
hydrobox = das Hydromodul
akumulační nádrž = der Pufferspeicher
oběhové čerpadlo = die Umwälzpumpe
trojcestný ventil = das Dreiwegeventil
expanzní nádoba = das Ausdehnungsgefäß
nemrznoucí směs = das Frostschutzmittel
zemní vrt = die Erdsonde
plošný kolektor = der Flächenkollektor
chladicí komora = der Kühlraum
mrazicí box = der Tiefkühlraum
chladicí vitrína = die Kühlvitrine
chiller = der Kaltwassersatz
rekuperace = die Wärmerückgewinnung
vzduchotechnika = die Lüftungsanlage
odmrazování = die Abtauung`,
"Montáž":`
měděná trubka = das Kupferrohr
izolace potrubí = die Rohrisolierung
konzola na zeď = die Wandkonsole
podstavec na zem = die Bodenkonsole
antivibrační podložky = die Schwingungsdämpfer
odvod kondenzátu = der Kondensatablauf
čerpadlo kondenzátu = die Kondensatpumpe
spád = das Gefälle
prostup zdí = der Wanddurchbruch
propojovací kabel = das Verbindungskabel
krycí lišta potrubí = die Leitungsabdeckung
lemovat (flérovat) = bördeln
lemovací přípravek = das Bördelgerät
převlečná matice = die Bördelmutter
řezák trubek = der Rohrabschneider
ohýbačka trubek = die Rohrbiegezange
odhrotovač = der Entgrater
rozšiřovák trubek = der Rohraufweiter
tvrdé pájení = das Hartlöten
pájka = das Lot
dusík = der Stickstoff
proplach dusíkem = das Spülen mit Stickstoff
momentový klíč = der Drehmomentschlüssel`,
"Servis a měření":`
tlaková zkouška = die Druckprobe
zkouška těsnosti = die Dichtheitsprüfung
detektor úniku = das Lecksuchgerät
netěsnost = die Undichtigkeit
únik = das Leck
vakuování = das Evakuieren
vývěva = die Vakuumpumpe
vakuometr = das Vakuummeter
servisní manometry = die Monteurhilfe
plnicí hadice = der Füllschlauch
váha na chladivo = die Kältemittelwaage
odsávací stanice = die Absaugstation
láhev na chladivo = die Kältemittelflasche
naplnit = befüllen
doplnit chladivo = Kältemittel nachfüllen
odsát chladivo = Kältemittel absaugen
náplň chladiva = die Füllmenge
přehřátí = die Überhitzung
podchlazení = die Unterkühlung
kondenzační tlak = der Verflüssigungsdruck
vypařovací tlak = der Verdampfungsdruck
tlak = der Druck
teplota = die Temperatur
venkovní teplota = die Außentemperatur
teplota výstupu = die Vorlauftemperatur
teplota zpátečky = die Rücklauftemperatur
ekvitermní křivka = die Heizkurve
chladicí výkon = die Kälteleistung
topný výkon = die Heizleistung
příkon = die Leistungsaufnahme
topný faktor (COP) = die Leistungszahl
filtr = der Filter
čištění filtrů = die Filterreinigung
dezinfekce = die Desinfektion
chybový kód = der Fehlercode
porucha = die Störung
námraza = die Vereisung
hluk = das Geräusch`,
"Závady a předpisy":`
nechladí = kühlt nicht
netopí = heizt nicht
kape voda = es tropft Wasser
kompresor nenaběhne = der Verdichter läuft nicht an
F-plyny = die F-Gase
osvědčení pro F-plyny = der Sachkundenachweis
pravidelná kontrola těsnosti = die Dichtheitskontrolle
ekvivalent CO2 = das CO2-Äquivalent
hořlavé chladivo = das brennbare Kältemittel
propan = das Propan
uvedení do provozu = die Inbetriebnahme
předání zákazníkovi = die Übergabe
údržba = die Wartung
servisní smlouva = der Wartungsvertrag
chlaďař = der Kälteanlagenbauer`,
"Vzduch a větrání":`
vzduchotechnické potrubí = der Luftkanal
vyústka = der Luftauslass
mřížka = das Gitter
přívod vzduchu = die Zuluft
odvod vzduchu = die Abluft
nasávání vzduchu = die Luftansaugung
průtok vzduchu = der Volumenstrom
vzduchotechnická jednotka = das Lüftungsgerät
tepelná zátěž = die Kühllast
vlhkost vzduchu = die Luftfeuchtigkeit
rosný bod = der Taupunkt
chladicí věž = der Kühlturm
topná spirála = der Heizstab
hladina hluku = der Schallpegel
pájecí hořák = der Lötbrenner
kyslík = der Sauerstoff
acetylen = das Acetylen`
}},

voda:{n:"Instalatér",e:"🚿",d:"Voda, topení, odpady",t:{
"Rozvody vody":`
potrubí = die Rohrleitung
trubka = das Rohr
uzavírací kohout = der Absperrhahn
hlavní uzávěr vody = der Hauptabsperrhahn
vodovodní baterie = die Armatur
těsnění = die Dichtung
tvarovka = das Formstück
vodoměr = der Wasserzähler
kulový kohout = der Kugelhahn
zpětný ventil = das Rückschlagventil
redukční ventil = der Druckminderer
filtr vody = der Wasserfilter
studená voda = das Kaltwasser
teplá voda = das Warmwasser
cirkulace = die Zirkulation
plastová trubka = das Kunststoffrohr
vícevrstvá trubka = das Mehrschichtverbundrohr
nerezová trubka = das Edelstahlrohr
ocelová trubka = das Stahlrohr
koleno = der Bogen
T-kus = das T-Stück
redukce = das Reduzierstück
spojka (mufna) = die Muffe
šroubení = die Verschraubung
vnější závit = das Außengewinde
vnitřní závit = das Innengewinde
konopí = der Hanf
těsnicí pasta = die Dichtpaste
teflonová páska = das Teflonband
trubková objímka = die Rohrschelle
izolace potrubí = die Rohrisolierung
vodovodní stoupačka = die Steigleitung
vodovodní přípojka = der Hausanschluss
jmenovitá světlost (DN) = die Nennweite
palec (závit) = das Zoll
hadice = der Schlauch
venkovní ventil = das Außenventil
svěrné šroubení = die Klemmverschraubung
přechodka = das Übergangsstück
zátka = der Stopfen
rozdělovač vody = der Verteiler
ventil pro pračku = das Geräteventil
manometr = das Manometer
teploměr = das Thermometer
výstup topné vody = der Vorlauf
zpátečka = der Rücklauf
dlaždice = die Fliese`,
"Kanalizace":`
odpad = der Abfluss
kanalizace = die Kanalisation
odpadní potrubí = das Abwasserrohr
HT trubka = das HT-Rohr
KG trubka = das KG-Rohr
odpadní stoupačka = die Fallleitung
sifon = der Siphon
zápachová uzávěrka = der Geruchsverschluss
podlahová vpust = der Bodenablauf
sprchový žlab = die Duschrinne
čisticí otvor = die Reinigungsöffnung
odvětrání = die Entlüftung
přečerpávací stanice = die Hebeanlage
zpětná klapka (kanalizace) = die Rückstauklappe
lapač tuku = der Fettabscheider
spád = das Gefälle
ucpaný odpad = der verstopfte Abfluss
pročistit odpad = den Abfluss reinigen
čisticí spirála = die Rohrreinigungsspirale
zvon na odpad = der Pümpel
revizní šachta = der Revisionsschacht
dešťová voda = das Regenwasser
okap = die Dachrinne
dešťový svod = das Fallrohr
septik = die Klärgrube
čistírna odpadních vod = die Kläranlage`,
"Koupelna a kuchyň":`
koupelna = das Badezimmer
umyvadlo = das Waschbecken
směšovací baterie = die Mischbatterie
termostatická baterie = die Thermostatarmatur
sprcha = die Dusche
sprchová vanička = die Duschwanne
sprchová hlavice = der Duschkopf
sprchová hadice = der Brauseschlauch
vana = die Badewanne
záchod = das WC
záchodová mísa = die Toilettenschüssel
závěsné WC = das Wand-WC
podomítkový modul = das Vorwandelement
splachovací tlačítko = die Drückerplatte
splachovací nádržka = der Spülkasten
pisoár = das Urinal
dřez = die Spüle
myčka = die Geschirrspülmaschine
pračka = die Waschmaschine
rohový ventil = das Eckventil
flexi hadička = der Flexschlauch
perlátor = der Perlator
silikon = das Silikon
vodní kámen = der Kalk
změkčovač vody = die Enthärtungsanlage`,
"Topení":`
kotel = der Heizkessel
plynový kotel = die Gastherme
kondenzační kotel = der Brennwertkessel
radiátor = der Heizkörper
termostatická hlavice = der Thermostatkopf
termostatický ventil = das Thermostatventil
odvzdušňovací ventil = das Entlüftungsventil
odvzdušnit = entlüften
podlahové topení = die Fußbodenheizung
rozdělovač topení = der Heizkreisverteiler
oběhové čerpadlo = die Umwälzpumpe
expanzní nádoba = das Ausdehnungsgefäß
pojistný ventil = das Sicherheitsventil
napustit systém = die Anlage befüllen
vypustit = entleeren
vypouštěcí kohout = der KFE-Hahn
tlak v systému = der Anlagendruck
zásobník teplé vody = der Warmwasserspeicher
průtokový ohřívač = der Durchlauferhitzer
hořák = der Brenner
komín = der Schornstein
spaliny = das Abgas
plynové potrubí = die Gasleitung
únik plynu = der Gasaustritt
zápach plynu = der Gasgeruch
solární kolektor = der Solarkollektor
hydraulické vyvážení = der hydraulische Abgleich
legionely = die Legionellen`,
"Nářadí a práce":`
lisovačka = die Pressmaschine
lisovací čelisti = die Pressbacken
lisovat = verpressen
řezák trubek = der Rohrabschneider
závitořezný stroj = die Gewindeschneidmaschine
hasák = die Rohrzange
siko kleště = die Wasserpumpenzange
ohýbačka trubek = das Rohrbiegegerät
pájet = löten
pájet naměkko = weichlöten
kalibrovat = kalibrieren
odhrotovat = entgraten
utěsnit = abdichten
kape to = es tropft
netěsní to = es ist undicht
prasklá trubka = das geplatzte Rohr
škoda způsobená vodou = der Wasserschaden
zamrznout = einfrieren
tlak vody = der Wasserdruck
průtok = der Durchfluss
čerpadlo = die Pumpe
domácí vodárna = das Hauswasserwerk
studna = der Brunnen
kbelík = der Eimer
instalatér = der Installateur
instalatér voda-topení = der Anlagenmechaniker SHK`
}},

sdk:{n:"Sádrokartonář",e:"🧱",d:"Suchá výstavba",t:{
"Desky a profily":`
sádrokartonová deska = die Gipskartonplatte
stěnový profil (CW) = das CW-Profil
obvodový profil (UW) = das UW-Profil
šroub do sádrokartonu = die Schnellbauschraube
tmel = die Spachtelmasse
příčka = die Trennwand
podhled = die abgehängte Decke
minerální vata = die Mineralwolle
impregnovaná deska = die imprägnierte Gipskartonplatte
protipožární deska = die Feuerschutzplatte
sádrovláknitá deska = die Gipsfaserplatte
cementová deska = die Zementbauplatte
OSB deska = die OSB-Platte
tloušťka desky = die Plattenstärke
odřezek = der Verschnitt
podélná hrana = die Längskante
řezaná hrana = die Schnittkante
stropní profil (CD) = das CD-Profil
obvodový stropní profil (UD) = das UD-Profil
zesílený profil (UA) = das UA-Profil
nonius závěs = der Noniusabhänger
přímý závěs = der Direktabhänger
rychlozávěs = der Schnellabhänger
křížová spojka = der Kreuzverbinder
spojka profilů = der Profilverbinder
těsnicí páska = das Dichtungsband
rohový profil = das Kantenschutzprofil
ukončovací profil = das Abschlussprofil
ohýbatelný profil = das biegsame Profil
sádra = der Gips
sádrové jádro = der Gipskern
karton = der Karton`,
"Konstrukce":`
nosný rošt = die Unterkonstruktion
osová vzdálenost = der Achsabstand
kotvení = die Befestigung
hmoždinka = der Dübel
stropní kotva = der Deckennagel
dutinová hmoždinka = der Hohlraumdübel
zárubeň = die Zarge
dveřní otvor = die Türöffnung
okenní otvor = die Fensteröffnung
překlad = der Sturz
výztuha = die Verstärkung
dilatační spára = die Dehnungsfuge
napojení na strop = der Deckenanschluss
napojení na stěnu = der Wandanschluss
kluzné napojení = der Gleitanschluss
vnější roh = die Außenecke
vnitřní roh = die Innenecke
nosnost = die Tragfähigkeit
zatížení = die Belastung
světlá výška = die lichte Höhe
výška místnosti = die Raumhöhe`,
"Stěny, stropy, podkroví":`
předstěna = die Vorsatzschale
instalační předstěna = die Installationswand
kazetový podhled = die Rasterdecke
akustický podhled = die Akustikdecke
vestavba podkroví = der Dachausbau
šikmina = die Dachschräge
obklad (zakrytí) = die Verkleidung
zakrýt potrubí = das Rohr verkleiden
požární ochrana = der Brandschutz
zvuková izolace = der Schallschutz
tepelná izolace = die Wärmedämmung
skelná vata = die Glaswolle
parozábrana = die Dampfbremse
páska na parozábranu = das Dampfbremsband
jednoduché opláštění = die einfache Beplankung
dvojité opláštění = die doppelte Beplankung
opláštit = beplanken
revizní dvířka = die Revisionsklappe
bodovky v podhledu = die Einbaustrahler
výřez = der Ausschnitt
nika = die Nische
oblouk = die Rundung
suchá omítka = der Trockenputz
lepidlo na sádrokarton = der Ansetzbinder
suchá podlaha = der Trockenestrich
vlhká místnost = der Feuchtraum
hydroizolace = die Abdichtung
vlhkost = die Feuchtigkeit
plíseň = der Schimmel`,
"Tmelení a povrch":`
tmelit = spachteln
výztužná páska = der Fugenstreifen
spára = die Fuge
spárovací tmel = der Fugenspachtel
finální tmel = die Feinspachtelmasse
celoplošné tmelení = das Flächenspachteln
stupeň kvality (Q1–Q4) = die Qualitätsstufe
brousit = schleifen
brusná mřížka = das Schleifgitter
bruska na sádrokarton (žirafa) = der Langhalsschleifer
penetrace = die Grundierung
penetrovat = grundieren
malířská páska = das Malerkrepp
hlavička šroubu = der Schraubenkopf
zapustit (šroub) = versenken
prach = der Staub
vysavač = der Staubsauger
špachtle = der Spachtel
hladítko = die Glättkelle
míchadlo = das Rührwerk
nerovnost = die Unebenheit
trhlina = der Riss
montážní pěna = der Montageschaum
akrylový tmel = das Acryl
vysprávka = die Ausbesserung`,
"Nářadí a práce":`
aku šroubovák = der Akkuschrauber
šroubovák se zásobníkem = der Magazinschrauber
odlamovací nůž = das Cuttermesser
hoblík na hrany = der Kantenhobel
pila na sádrokarton = die Gipskartonsäge
vykružovací korunka = die Lochsäge
nůžky na plech = die Blechschere
prosazovací kleště = die Stanzzange
zvedák desek = der Plattenheber
pracovní koza = der Arbeitsbock
pojízdné lešení = das Rollgerüst
křížový laser = der Kreuzlinienlaser
značkovací šňůra = die Schlagschnur
skládací metr = der Zollstock
nastřelovačka = das Bolzensetzgerät
řezat desku = die Platte schneiden
zlomit desku = die Platte brechen
přišroubovat = anschrauben
vyrovnat = ausrichten
zaměřit = aufmessen
izolovat (vatou) = dämmen
výměra = das Aufmaß
přejímka = die Abnahme
reklamace = die Reklamation
sádrokartonář = der Trockenbauer
suchá výstavba = der Trockenbau`,
"Na zakázce":`
půdorys = der Grundriss
řez (výkres) = der Schnitt
detail napojení = das Anschlussdetail
plocha stěny = die Wandfläche
běžný metr = der laufende Meter
spotřeba materiálu = der Materialverbrauch
dodávka materiálu = die Materiallieferung
sklad = das Lager
stavební výtah = der Bauaufzug
vynést desky nahoru = die Platten nach oben tragen
ochrana podlahy = der Bodenschutz
fólie = die Folie
zakrýt fólií = mit Folie abdecken
úklid = die Reinigung
řemeslo (profese) = das Gewerk
koordinace s ostatními profesemi = die Abstimmung mit den anderen Gewerken
termín = der Termin
hotovo do pátku = bis Freitag fertig
úkolová mzda (akord) = der Akkord`
}}
};
const FREE_WORDS = 8;
const TRADES = {};
for (const [k, tr] of Object.entries(RAW_TRADES)) {
  const topics = Object.entries(tr.t).map(([name, block]) => ({
    name,
    w: block.trim().split("\n").map(l => { const i = l.indexOf(" = "); return [l.slice(0, i).trim(), l.slice(i + 3).trim()]; })
  }));
  TRADES[k] = { n: tr.n, e: tr.e, d: tr.d, free: !!tr.free, topics, w: topics.flatMap(t => t.w.map(w => [w[0], w[1], t.name])) };
}

/* Fráze: první kategorie je zdarma, z ostatních první dvě věty. */
const PHRASES = {
"Na stavbě":{free:true,p:[
["Kde mám začít?","Wo soll ich anfangen?"],["Jsem hotový.","Ich bin fertig."],["Můžete to prosím zopakovat?","Können Sie das bitte wiederholen?"],
["Nerozumím.","Das verstehe ich nicht."],["Mluvte prosím pomaleji.","Sprechen Sie bitte langsamer."],["Chybí mi materiál.","Mir fehlt Material."],
["Potřebuji žebřík.","Ich brauche eine Leiter."],["Kdy je padla?","Wann ist Feierabend?"],["Kde je výkres?","Wo ist die Zeichnung?"],
["Můžeš mi pomoct?","Kannst du mir helfen?"],["Co mám dělat teď?","Was soll ich jetzt machen?"],["Kde je toaleta?","Wo ist die Toilette?"],
["Můžete mi to ukázat?","Können Sie mir das zeigen?"],["Ještě nejsem hotový.","Ich bin noch nicht fertig."],["Za deset minut jsem hotový.","In zehn Minuten bin ich fertig."]]},
"U zákazníka":{p:[
["Dobrý den, jdu kvůli opravě.","Guten Tag, ich komme wegen der Reparatur."],["Kde je pojistková skříň?","Wo ist der Sicherungskasten?"],
["Musím vypnout proud.","Ich muss den Strom abschalten."],["Musím zavřít vodu.","Ich muss das Wasser abstellen."],
["Zařízení je netěsné.","Die Anlage ist undicht."],["Oprava potrvá asi dvě hodiny.","Die Reparatur dauert ungefähr zwei Stunden."],
["Zařízení se musí vyměnit.","Das Gerät muss ausgetauscht werden."],["Musím objednat náhradní díl.","Ich muss ein Ersatzteil bestellen."],
["Přijdu zítra znovu.","Ich komme morgen wieder."],["Všechno zase funguje.","Alles funktioniert wieder."],
["Podepište prosím tady.","Bitte unterschreiben Sie hier."],["Můžu si tady zout boty?","Darf ich hier die Schuhe ausziehen?"]]},
"Elektro v praxi":{p:[
["Jistič pořád vypadává.","Der Sicherungsautomat fliegt ständig raus."],["Chránič vybavil.","Der FI-Schalter hat ausgelöst."],
["Okruh je bez napětí.","Der Stromkreis ist spannungsfrei."],["Nezapínat, pracuje se na zařízení!","Nicht einschalten, es wird gearbeitet!"],
["Kde vede kabel?","Wo verläuft das Kabel?"],["Potřebuji kabel tři krát jedna a půl.","Ich brauche Kabel drei mal eins Komma fünf."],
["Musím změřit izolační odpor.","Ich muss den Isolationswiderstand messen."],["Zásuvka nemá ochranný vodič.","Die Steckdose hat keinen Schutzleiter."]]},
"Chlazení v praxi":{p:[
["Klimatizace nechladí.","Die Klimaanlage kühlt nicht."],["V systému chybí chladivo.","Im System fehlt Kältemittel."],
["Udělám tlakovou zkoušku dusíkem.","Ich mache eine Druckprobe mit Stickstoff."],["Teď to vakuuji.","Ich evakuiere jetzt die Anlage."],
["Kde má být venkovní jednotka?","Wo soll das Außengerät hin?"],["Odvod kondenzátu je ucpaný.","Der Kondensatablauf ist verstopft."],
["Filtry je potřeba vyčistit.","Die Filter müssen gereinigt werden."],["Tepelné čerpadlo hlásí chybu.","Die Wärmepumpe zeigt einen Fehler an."]]},
"Voda a topení v praxi":{p:[
["Kde je hlavní uzávěr vody?","Wo ist der Hauptabsperrhahn?"],["Pod umyvadlem to kape.","Unter dem Waschbecken tropft es."],
["Odpad je ucpaný.","Der Abfluss ist verstopft."],["Radiátor je studený.","Der Heizkörper ist kalt."],
["Musím odvzdušnit topení.","Ich muss die Heizung entlüften."],["Tlak v systému je moc nízký.","Der Anlagendruck ist zu niedrig."],
["Cítím plyn!","Ich rieche Gas!"],["Udělám tlakovou zkoušku.","Ich mache eine Druckprobe."]]},
"Sádrokarton v praxi":{p:[
["Jaká je osová vzdálenost profilů?","Wie groß ist der Achsabstand der Profile?"],["Stěna bude dvakrát opláštěná.","Die Wand wird doppelt beplankt."],
["Kam přijdou revizní dvířka?","Wo kommt die Revisionsklappe hin?"],["Spáry jsou natmelené.","Die Fugen sind gespachtelt."],
["Jakou kvalitu povrchu potřebujete?","Welche Qualitätsstufe brauchen Sie?"],["Desky jsou vlhké.","Die Platten sind feucht."],
["Potřebujeme ještě deset desek.","Wir brauchen noch zehn Platten."],["Zítra brousím a penetruji.","Morgen schleife und grundiere ich."]]},
"Pohovor a smlouva":{p:[
["Mám pět let praxe jako elektrikář.","Ich habe fünf Jahre Berufserfahrung als Elektriker."],["Mám řidičák skupiny B.","Ich habe einen Führerschein der Klasse B."],
["Kdy můžu nastoupit?","Wann kann ich anfangen?"],["Jaká je hodinová mzda?","Wie hoch ist der Stundenlohn?"],
["Je v tom i ubytování?","Ist eine Unterkunft dabei?"],["Mám vlastní nářadí.","Ich habe eigenes Werkzeug."],
["Jak dlouhá je zkušební doba?","Wie lange ist die Probezeit?"],["Kolik hodin týdně budu pracovat?","Wie viele Stunden pro Woche arbeite ich?"],
["Platí se přesčasy?","Werden Überstunden bezahlt?"],["Kdy je výplata?","Wann wird der Lohn bezahlt?"]]},
"Telefon a nemoc":{p:[
["Jsem nemocný a dnes nepřijdu.","Ich bin krank und komme heute nicht."],["Mám neschopenku od lékaře.","Ich habe eine Krankmeldung vom Arzt."],
["Přijdu o půl hodiny později.","Ich komme eine halbe Stunde später."],["Mám poruchu na autě.","Ich habe eine Panne mit dem Auto."],
["Můžete mi poslat adresu?","Können Sie mir die Adresse schicken?"],["Zavolám vám zpátky.","Ich rufe Sie zurück."]]},
"Úraz a nouze":{p:[
["Zavolejte sanitku!","Rufen Sie einen Rettungswagen!"],["Zranil jsem se.","Ich habe mich verletzt."],
["Kde je lékárnička?","Wo ist der Verbandskasten?"],["Hoří!","Es brennt!"],
["Kolega spadl ze žebříku.","Der Kollege ist von der Leiter gefallen."],["Dostal jsem ránu proudem.","Ich habe einen Stromschlag bekommen."]]}
};

/* Situace: o = [odpověď, správně (1/0), vysvětlení česky]. Zdarma jen ty s free:true. */
const SCENES = [
{id:"rano",n:"První den na stavbě",e:"🏗️",free:true,steps:[
 {them:"Guten Morgen! Bist du der Neue?",tr:"Dobré ráno! Ty jsi ten nový?",
  o:[["Ja, ich bin der Neue. Ich heiße Petr.",1,"Správně. Na stavbě si většinou tykají (du)."],["Nein, danke.",0,"„Nein, danke“ = Ne, děkuji. Tady nedává smysl."],["Ich habe Hunger.",0,"„Mám hlad.“ To nejspíš ne 🙂"]]},
 {them:"Super. Hast du Schutzhelm und Sicherheitsschuhe dabei?",tr:"Super. Máš s sebou přilbu a pracovní boty?",
  o:[["Ja, alles dabei.",1,"„Ano, všechno mám.“ Krátce a jasně."],["Ich bin müde.",0,"„Jsem unavený.“ Nehodí se."],["Wo ist der Bahnhof?",0,"„Kde je nádraží?“ Mimo téma."]]},
 {them:"Gut. Fang bitte im Keller an, die Kabel liegen schon dort.",tr:"Dobře. Začni prosím ve sklepě, kabely už tam leží.",
  o:[["Alles klar, ich gehe in den Keller.",1,"„Jasně, jdu do sklepa.“ Výborně."],["Können Sie das bitte wiederholen?",1,"Taky správně. Když nerozumíš, vždycky se zeptej."],["Ich habe Feierabend.",0,"„Mám padla.“ První den ráno spíš ne."]]}
]},
{id:"jistic",n:"Vypadává jistič",e:"⚡",steps:[
 {them:"Hallo! Bei uns fliegt dauernd die Sicherung raus.",tr:"Dobrý den! Pořád nám vypadává pojistka.",
  o:[["Wann passiert das genau?",1,"„Kdy přesně se to stává?“ Nejdřív zjisti okolnosti."],["Kaufen Sie ein neues Haus.",0,"„Kupte si nový dům.“ Ne 🙂"],["Ich mag keinen Strom.",0,"Nesmysl."]]},
 {them:"Immer wenn die Waschmaschine läuft.",tr:"Vždycky, když jede pračka.",
  o:[["Ich prüfe zuerst die Waschmaschine und die Steckdose.",1,"„Nejdřív zkontroluju pračku a zásuvku.“ Logický postup."],["Dann waschen Sie nicht mehr.",0,"„Tak už neperte.“ Tohle zákazník neocení."],["Das ist normal.",0,"Opakované vybavení jističe normální není."]]},
 {them:"Und? Was ist los?",tr:"Tak co? Co se děje?",
  o:[["Die Heizung in der Waschmaschine hat einen Erdschluss.",1,"„Topné těleso v pračce má zemní spojení.“ Odborně a jasně."],["Keine Ahnung, tschüss.",0,"„Netuším, čau.“ Ne."],["Der Strom ist blau.",0,"Nesmysl."]]}
]},
{id:"zakaznik",n:"Klimatizace nechladí",e:"❄️",steps:[
 {them:"Hallo! Gut, dass Sie da sind. Die Klimaanlage kühlt nicht mehr.",tr:"Dobrý den! Dobře, že jste tady. Klimatizace přestala chladit.",
  o:[["Seit wann funktioniert sie nicht?",1,"„Od kdy nefunguje?“ Profesionální první otázka."],["Das ist nicht mein Problem.",0,"Takhle u zákazníka určitě ne."],["Ich habe keine Zeit.",0,"„Nemám čas.“ Špatný začátek."]]},
 {them:"Seit gestern. Unter dem Innengerät tropft auch Wasser.",tr:"Od včerejška. Pod vnitřní jednotkou taky kape voda.",
  o:[["Ich prüfe zuerst den Kondensatablauf.",1,"„Nejdřív zkontroluju odvod kondenzátu.“ Přesně tak."],["Ich brauche eine Pause.",0,"Ještě jste nezačal 🙂"],["Das Wasser ist kalt.",0,"Nesouvisí."]]},
 {them:"Und? Was ist das Problem?",tr:"Tak co? V čem je problém?",
  o:[["Die Anlage ist undicht, es fehlt Kältemittel.",1,"„Zařízení je netěsné, chybí chladivo.“ Odborně a srozumitelně."],["Ich weiß nicht, tschüss.",0,"Tohle zákazník neocení."],["Der Kaffee ist gut.",0,"Kafe je dobré, ale klimatizace pořád nechladí."]]}
]},
{id:"umyvadlo",n:"Kape pod umyvadlem",e:"🚿",steps:[
 {them:"Guten Tag! Unter dem Waschbecken ist alles nass.",tr:"Dobrý den! Pod umyvadlem je všechno mokré.",
  o:[["Zuerst stelle ich das Wasser am Eckventil ab.",1,"„Nejdřív zavřu vodu na rohovém ventilu.“ Správně, nejdřív zastavit vodu."],["Haben Sie ein Handtuch?",0,"Ručník je až druhý krok 🙂"],["Das trocknet von allein.",0,"„To samo uschne.“ Ne."]]},
 {them:"Ist es schlimm?",tr:"Je to vážné?",
  o:[["Nein, nur die Dichtung am Siphon ist kaputt.",1,"„Ne, jen je vadné těsnění na sifonu.“ Uklidníš zákazníka."],["Ja, das ganze Haus muss weg.",0,"Přehnané."],["Ich bin Elektriker.",0,"Teď jsi instalatér 🙂"]]},
 {them:"Können Sie das heute reparieren?",tr:"Můžete to opravit ještě dnes?",
  o:[["Ja, ich habe eine neue Dichtung dabei. In zwanzig Minuten ist alles fertig.",1,"„Ano, mám s sebou nové těsnění. Za dvacet minut je hotovo.“"],["Vielleicht nächstes Jahr.",0,"„Možná příští rok.“ Ne."],["Ich rufe die Polizei.",0,"Nesmysl."]]}
]},
{id:"podhled",n:"Přejímka podhledu",e:"🧱",steps:[
 {them:"Ist die Decke im Flur fertig?",tr:"Je podhled na chodbě hotový?",
  o:[["Ja, sie ist fertig gespachtelt und geschliffen.",1,"„Ano, je natmelený a přebroušený.“"],["Die Decke ist blau.",0,"Nesouvisí."],["Ich habe Feierabend.",0,"Odpověz nejdřív na otázku."]]},
 {them:"Hier sehe ich noch einen kleinen Riss.",tr:"Tady ještě vidím malou trhlinu.",
  o:[["Kein Problem, das bessere ich sofort aus.",1,"„Žádný problém, hned to vyspravím.“ Takhle předáš práci bez sporu."],["Das sehen Sie falsch.",0,"Hádat se při přejímce nevyplácí."],["Das ist Kunst.",0,"„To je umění.“ 🙂 Ne."]]},
 {them:"Gut. Wo ist die Revisionsklappe?",tr:"Dobře. Kde jsou revizní dvířka?",
  o:[["Direkt unter dem Lüftungsgerät, wie im Plan.",1,"„Přímo pod vzduchotechnikou, jak je ve výkresu.“"],["Ich weiß nicht.",0,"Při přejímce musíš vědět, co jsi postavil."],["Im Keller.",0,"Podhled je na chodbě, ne ve sklepě."]]}
]},
{id:"nemoc",n:"Telefon: jsem nemocný",e:"📞",steps:[
 {them:"Firma Bauer, guten Morgen!",tr:"Firma Bauer, dobré ráno!",
  o:[["Guten Morgen, hier ist Petr Novák. Ich bin leider krank.",1,"„Dobré ráno, tady Petr Novák. Bohužel jsem nemocný.“ Nejdřív se představ."],["Hallo, was gibt's?",0,"Moc ledabylé, a nepředstavil ses."],["Ich komme nie wieder.",0,"„Už nikdy nepřijdu.“ Ne."]]},
 {them:"Oh, gute Besserung! Waren Sie schon beim Arzt?",tr:"Ou, brzy se uzdravte! Byl jste už u lékaře?",
  o:[["Ja, ich habe eine Krankmeldung für drei Tage.",1,"„Ano, mám neschopenku na tři dny.“ Přesně to firma potřebuje slyšet."],["Nein, ich mag keine Ärzte.",0,"Bez neschopenky můžeš mít problém s výplatou."],["Ich bin im Urlaub.",0,"Dovolená a nemoc jsou dvě různé věci."]]},
 {them:"In Ordnung. Schicken Sie uns bitte die Krankmeldung.",tr:"V pořádku. Pošlete nám prosím neschopenku.",
  o:[["Mache ich, ich schicke sie heute per E-Mail.",1,"„Udělám, pošlu ji dnes e-mailem.“"],["Wozu?",0,"„Proč?“ Firma ji potřebuje kvůli mzdě a pojištění."],["Morgen bin ich wieder gesund.",0,"Neodpovídá na prosbu."]]}
]},
{id:"pohovor",n:"Pohovor do práce",e:"🤝",steps:[
 {them:"Erzählen Sie kurz etwas über sich.",tr:"Řekněte nám krátce něco o sobě.",
  o:[["Ich bin Installateur und habe acht Jahre Berufserfahrung.",1,"Silný začátek: obor a praxe."],["Ich mag Fußball.",0,"Na pohovoru začni prací."],["Ich weiß nicht.",0,"Připrav si 2–3 věty předem."]]},
 {them:"Können Sie auch Wärmepumpen installieren?",tr:"Umíte instalovat i tepelná čerpadla?",
  o:[["Ja, ich habe schon viele Wärmepumpen installiert.",1,"„Ano, už jsem instaloval spoustu TČ.“"],["Nein, nie, niemals.",0,"I kdyby ne, řekni spíš „Ich lerne das gern“ (rád se to naučím)."],["Wo ist die Toilette?",0,"Mimo téma 🙂"]]},
 {them:"Wann können Sie anfangen?",tr:"Kdy můžete nastoupit?",
  o:[["Ab dem ersten März.",1,"„Od prvního března.“ Konkrétní datum = dobrý dojem."],["Gestern.",0,"„Včera.“ To nepůjde."],["Vielleicht nie.",0,"„Možná nikdy.“ Konec pohovoru."]]}
]}
];
