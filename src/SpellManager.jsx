import { useState } from "react";

/* ── Inline SVG Icon Components ── */
const Icon = ({ d, size = 20, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
    <path d={d} />
  </svg>
);

const ShieldIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const StarIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const ZapIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const BookIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);
const SparkleIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z"/><path d="M18 14l.7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14z"/>
  </svg>
);
const XIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const PlusIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const EditIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const TrashIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);
const CheckIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const ChevronDownIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const ChevronUpIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15"/>
  </svg>
);
const MoonIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);
const CoffeeIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
  </svg>
);
const ClockIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const MapPinIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const LayersIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
  </svg>
);
const AlertIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);
const InfoIcon = ({ size, color }) => (
  <svg width={size||20} height={size||20} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

/* ── Data ── */
const DEFAULT_SPELLS = [
  /* ── Cantrips ── */
  { id:"1", name:"Schauriger Strahl", school:"Hervorrufung", level:0, castingTime:"Aktion", shortDesc:"Ein Strahl knisternder Energie schießt auf eine Kreatur.", fullDesc:"Ein Strahl knisternder Energie schießt auf eine Kreatur in Reichweite. Führe einen Fernkampf-Zauberangriff gegen das Ziel durch. Bei einem Treffer erleidet das Ziel 1W10 Energieschaden. Der Zauber erzeugt mehr als einen Strahl auf höheren Levels: zwei Strahlen auf Level 5, drei auf Level 11, vier auf Level 17. Jeder Strahl erfordert einen eigenen Angriffswurf.", range:"36 m", duration:"Unmittelbar", components:"V, S", concentration:false, diceFormula:"1W10", diceNote:"Energieschaden pro Strahl", imageUrl:"/images/spells/schauriger-strahl.png", theme:"radial-gradient(ellipse at 30% 50%, #7c3aed 0%, transparent 50%), radial-gradient(ellipse at 70% 40%, #a855f7 0%, transparent 40%), linear-gradient(135deg, #1a0533 0%, #0f0a1a 40%, #1e0a3a 100%)" },
  { id:"2", name:"Magierhand", school:"Beschwörung", level:0, castingTime:"Aktion", shortDesc:"Eine schwebende Geisterhand erscheint und manipuliert Objekte.", fullDesc:"Eine spektrale, schwebende Hand erscheint an einem Punkt deiner Wahl in Reichweite. Die Hand hält 1 Minute an oder bis du sie als Aktion auflöst. Sie verschwindet, wenn sie mehr als 9 m von dir entfernt ist oder du den Zauber erneut wirkst. Du kannst deine Aktion nutzen, um die Hand zu steuern: Objekte manipulieren, unverschlossene Türen/Behälter öffnen, Gegenstände verstauen/hervorholen, Inhalt aus einer Phiole gießen. Max. Tragkraft: 5 kg. Die Hand kann nicht angreifen und keine magischen Gegenstände aktivieren.", range:"9 m", duration:"1 Minute", components:"V, S", concentration:false, diceFormula:"", diceNote:"Utility – kein Schaden", imageUrl:"/images/spells/magierhand.png", theme:"radial-gradient(ellipse at 60% 50%, rgba(56,189,248,0.3) 0%, transparent 60%), radial-gradient(circle at 40% 60%, rgba(99,102,241,0.2) 0%, transparent 50%), linear-gradient(160deg, #0c1220 0%, #0a1628 50%, #111827 100%)" },
  /* ── Level 1 – Vorbereitet ── */
  { id:"3", name:"Rüstung von Agathys", school:"Bannmagie", level:1, castingTime:"Aktion", shortDesc:"Magischer Frost gibt dir temporäre HP und schadet Nahkampfangreifern.", fullDesc:"Schützende magische Kraft umgibt dich als spektraler Frost. Du erhältst 5 temporäre Trefferpunkte für die Dauer (1 Stunde). Wenn eine Kreatur dich mit einem Nahkampfangriff trifft, solange du diese temporären HP hast, erleidet sie 5 Kälteschaden. Auf höheren Stufen: Sowohl die temporären HP als auch der Kälteschaden erhöhen sich um 5 pro Zauberplatz-Stufe über der 1. Keine Konzentration erforderlich!", range:"Selbst", duration:"1 Stunde", components:"V, S, M (Becher Wasser)", concentration:false, diceFormula:"", diceNote:"5 temp. HP + 5 Kälteschaden (Slot 1), +5/+5 pro Slot höher", imageUrl:"/images/spells/ruestung-von-agathys.png", theme:"radial-gradient(ellipse at 50% 80%, rgba(34,211,238,0.4) 0%, transparent 50%), radial-gradient(circle at 20% 20%, rgba(103,232,249,0.2) 0%, transparent 40%), radial-gradient(circle at 80% 30%, rgba(165,243,252,0.15) 0%, transparent 30%), linear-gradient(180deg, #0c2a3a 0%, #0a1929 50%, #061220 100%)" },
  { id:"4", name:"Schild", school:"Bannmagie", level:1, castingTime:"Reaktion", shortDesc:"Reaktion: +5 AC bis zum Start deines nächsten Zuges.", fullDesc:"1 Reaktion – wenn du von einem Angriff getroffen wirst oder Ziel von Magisches Geschoss bist. Eine unsichtbare Barriere aus magischer Kraft erscheint und schützt dich. Bis zum Start deines nächsten Zuges hast du +5 auf deine Rüstungsklasse, einschließlich gegen den auslösenden Angriff. Außerdem erleidest du keinen Schaden durch Magisches Geschoss.", range:"Selbst", duration:"1 Runde", components:"V, S", concentration:false, diceFormula:"", diceNote:"+5 AC (Reaktion)", imageUrl:"/images/spells/schild.png", theme:"radial-gradient(circle at 50% 50%, rgba(251,191,36,0.25) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(251,191,36,0.1) 0%, transparent 70%), conic-gradient(from 0deg at 50% 50%, rgba(251,191,36,0.05) 0%, transparent 10%, rgba(251,191,36,0.05) 20%, transparent 30%, rgba(251,191,36,0.05) 40%, transparent 50%, rgba(251,191,36,0.05) 60%, transparent 70%, rgba(251,191,36,0.05) 80%, transparent 90%), linear-gradient(135deg, #1a1508 0%, #12100a 50%, #1a1508 100%)" },
  { id:"5", name:"Segen", school:"Verzauberung", level:1, castingTime:"Aktion", shortDesc:"Bis zu 3 Kreaturen erhalten +1W4 auf Angriffs- und Rettungswürfe.", fullDesc:"Du segnest bis zu drei Kreaturen deiner Wahl in Reichweite. Immer wenn ein Ziel einen Angriffswurf oder Rettungswurf macht, bevor der Zauber endet, kann es 1W4 werfen und das Ergebnis dazuaddieren. Auf höheren Stufen: +1 zusätzliche Kreatur pro Zauberplatz-Stufe über der 1.", range:"9 m", duration:"Konzentration, bis zu 1 Minute", components:"V, S, M (Weihwasser)", concentration:true, diceFormula:"1W4", diceNote:"Bonus auf Angriff & Rettung", imageUrl:"/images/spells/segen.png", theme:"radial-gradient(ellipse at 50% 30%, rgba(253,224,71,0.3) 0%, transparent 50%), radial-gradient(circle at 30% 70%, rgba(251,191,36,0.15) 0%, transparent 40%), radial-gradient(circle at 70% 60%, rgba(253,224,71,0.1) 0%, transparent 35%), linear-gradient(170deg, #1a1505 0%, #0f0d08 50%, #151005 100%)" },
  { id:"6", name:"Schild des Glaubens", school:"Bannmagie", level:1, castingTime:"Bonusaktion", shortDesc:"Ein schimmerndes Feld gewährt +2 AC.", fullDesc:"Ein schimmerndes Feld erscheint und umgibt eine Kreatur deiner Wahl in Reichweite. Es gewährt für die Dauer einen +2 Bonus auf die Rüstungsklasse.", range:"18 m", duration:"Konzentration, bis zu 10 Minuten", components:"V, S, M (Pergament mit heiligem Text)", concentration:true, diceFormula:"", diceNote:"+2 AC Bonus", imageUrl:"/images/spells/schild-des-glaubens.png", theme:"radial-gradient(ellipse at 50% 60%, rgba(96,165,250,0.25) 0%, transparent 55%), radial-gradient(circle at 50% 40%, rgba(147,197,253,0.15) 0%, transparent 40%), linear-gradient(180deg, #0a1528 0%, #0c1a30 50%, #081320 100%)" },
  { id:"7", name:"Wunden heilen", school:"Hervorrufung", level:1, castingTime:"Aktion", shortDesc:"Heile eine Kreatur die du berührst.", fullDesc:"Eine Kreatur die du berührst erhält Trefferpunkte in Höhe von 1W8 + deinem Zauberwirken-Attributsmodifikator (CHA) zurück. Dieser Zauber hat keine Wirkung auf Untote oder Konstrukte. Auf höheren Stufen: +1W8 Heilung pro Zauberplatz-Stufe über der 1.", range:"Berührung", duration:"Unmittelbar", components:"V, S", concentration:false, diceFormula:"1W8 + CHA", diceNote:"Heilung", imageUrl:"/images/spells/wunden-heilen.png", theme:"radial-gradient(ellipse at 50% 50%, rgba(52,211,153,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 30%, rgba(110,231,183,0.15) 0%, transparent 40%), radial-gradient(circle at 70% 70%, rgba(167,243,208,0.1) 0%, transparent 35%), linear-gradient(150deg, #05150e 0%, #0a1a12 50%, #051510 100%)" },
  { id:"8", name:"Göttliche Niederstreckung", school:"Hervorrufung", level:1, castingTime:"Bonusaktion", shortDesc:"Göttliche Energie verstärkt deinen Nahkampfangriff.", fullDesc:"Wenn du eine Kreatur mit einem Nahkampf-Waffenangriff triffst, kannst du einen Zauberplatz aufwenden, um dem Ziel zusätzlichen Strahlungsschaden zuzufügen. Der zusätzliche Schaden beträgt 2W8 für einen Zauberplatz der 1. Stufe, plus 1W8 für jede höhere Stufe (maximal 5W8). Untote und Unholde erleiden zusätzlich 1W8 Schaden. Kein eigener Zauberplatz nötig zum Wirken – wird beim Treffer als Teil des Angriffs ausgelöst.", range:"Selbst (Nahkampf)", duration:"Unmittelbar", components:"—", concentration:false, diceFormula:"2W8", diceNote:"Strahlungsschaden (Slot 1), +1W8/höheren Slot", imageUrl:"/images/spells/goettliche-niederstreckung.png", theme:"radial-gradient(ellipse at 50% 70%, rgba(251,191,36,0.4) 0%, transparent 45%), radial-gradient(circle at 50% 30%, rgba(245,158,11,0.2) 0%, transparent 50%), radial-gradient(circle at 30% 50%, rgba(253,224,71,0.1) 0%, transparent 30%), linear-gradient(0deg, #1a1200 0%, #0f0a00 40%, #1a1505 100%)" },
  /* ── Eid-Zauber (Schwur der Vergeltung) – immer vorbereitet ── */
  { id:"9", name:"Fluch", school:"Verzauberung", level:1, castingTime:"Aktion", save:"CHA", shortDesc:"Bis zu 3 Gegner ziehen 1W4 von Angriffs- und Rettungswürfen ab.", fullDesc:"Du belegst bis zu 3 Kreaturen in Reichweite, die du sehen kannst. Jedes Ziel muss einen CHA-Rettungswurf gegen deinen Zauber-SC bestehen. Bei Misslingen zieht das Ziel bei jedem Angriffswurf und Rettungswurf 1W4 ab, solange der Zauber wirkt. Eid-Zauber (Schwur der Vergeltung) – immer vorbereitet.", range:"9 m", duration:"Konzentration, bis zu 1 Minute", components:"V, S, M (Bluttropfen)", concentration:true, diceFormula:"1W4", diceNote:"Malus auf Angriff & Rettung (Gegner)", imageUrl:"/images/spells/fluch.png", theme:"radial-gradient(ellipse at 40% 60%, rgba(220,38,38,0.25) 0%, transparent 50%), radial-gradient(circle at 60% 30%, rgba(127,29,29,0.2) 0%, transparent 40%), radial-gradient(circle at 50% 80%, rgba(248,113,113,0.1) 0%, transparent 30%), linear-gradient(160deg, #1a0505 0%, #0f0808 50%, #1a0a0a 100%)" },
  { id:"10", name:"Mal des Jägers", school:"Erkennungsmagie", level:1, castingTime:"Bonusaktion", shortDesc:"Markiere ein Ziel – Bonusschaden bei jedem Treffer.", fullDesc:"Bonusaktion: Du markierst eine Kreatur in Reichweite, die du sehen kannst. Bei jedem Waffentreffer gegen das Ziel verursachst du zusätzlich 1W6 Schaden des Waffentyps. Wenn das Ziel auf 0 HP fällt, kannst du das Mal als Bonusaktion auf ein neues Ziel verschieben (kein neuer Slot nötig). Eid-Zauber (Schwur der Vergeltung) – immer vorbereitet.", range:"27 m", duration:"Konzentration, bis zu 1 Stunde", components:"V", concentration:true, diceFormula:"1W6", diceNote:"Bonusschaden pro Waffentreffer", imageUrl:"/images/spells/mal-des-jaegers.png", theme:"radial-gradient(circle at 70% 40%, rgba(234,88,12,0.3) 0%, transparent 45%), radial-gradient(ellipse at 30% 60%, rgba(251,146,60,0.15) 0%, transparent 50%), radial-gradient(circle at 50% 20%, rgba(249,115,22,0.1) 0%, transparent 35%), linear-gradient(145deg, #1a0f05 0%, #0f0a05 50%, #1a1005 100%)" },
  { id:"11", name:"Befehl", school:"Verzauberung", level:1, castingTime:"Aktion", save:"WIS", shortDesc:"Ein Wort zwingt eine Kreatur zu gehorchen.", fullDesc:"Du sprichst ein Wort als Befehl zu einer Kreatur, die du in Reichweite sehen kannst. Das Ziel muss einen WIS-Rettungswurf bestehen oder in seinem nächsten Zug deinen Befehl ausführen. Der Zauber hat keine Wirkung auf Untote, auf Ziele, die deine Sprache nicht verstehen, oder wenn dein Befehl ihnen direkt schaden würde. Typische Befehle: Nähere dich, Lass fallen, Fliehe, Kriech, Halt. Auf höheren Stufen: +1 Ziel pro Zauberplatz-Stufe über der 1 (Ziele max. 9 m auseinander).", range:"18 m", duration:"1 Runde", components:"V", concentration:false, diceFormula:"", diceNote:"WIS-Rettungswurf gegen SC", imageUrl:"/images/spells/befehl.png", theme:"radial-gradient(ellipse at 50% 40%, rgba(239,68,68,0.25) 0%, transparent 50%), radial-gradient(circle at 30% 70%, rgba(185,28,28,0.15) 0%, transparent 40%), radial-gradient(circle at 70% 50%, rgba(220,38,38,0.1) 0%, transparent 35%), linear-gradient(155deg, #1a0a0a 0%, #120808 50%, #1a0f0a 100%)" },
  /* ── Level 2 ── */
  { id:"12", name:"Hilfe", school:"Bannmagie", level:2, castingTime:"Aktion", shortDesc:"Bis zu 3 Verbündete erhalten +5 max. & aktuelle HP für 8 Stunden.", fullDesc:"Wähle bis zu drei Kreaturen in Reichweite. Für die Dauer erhöht sich der Trefferpunkte-Maximalwert und die aktuellen Trefferpunkte jedes Ziels um 5. Auf höheren Stufen: Der Bonus erhöht sich um weitere 5 TP pro Zauberplatz-Stufe über der 2. (Grad 3 = +10 TP, Grad 4 = +15 TP, …).", range:"9 m", duration:"8 Stunden", components:"V, S, M (weißer Stoffstreifen)", concentration:false, diceFormula:"", diceNote:"+5 max. & aktuelle HP (Slot 2), +5/höheren Slot", imageUrl:"/images/spells/aid.png", theme:"radial-gradient(ellipse at 50% 50%, rgba(253,224,71,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 30%, rgba(251,191,36,0.2) 0%, transparent 45%), radial-gradient(circle at 70% 70%, rgba(245,158,11,0.15) 0%, transparent 40%), linear-gradient(155deg, #1a1505 0%, #0f0d05 50%, #1a1208 100%)" },
  { id:"13", name:"Streitross beschwören", school:"Beschwörung", level:2, castingTime:"Aktion", shortDesc:"Beschwöre ein überirdisches Reittier (Himmlisch, Fee oder Niederhöllisch).", fullDesc:"Du beschwörst ein überirdisches Wesen als loyales Reittier in einem freien Feld in Reichweite (Größe Groß). Wähle bei jedem Wirken den Kreaturentyp – Himmlisch, Fee oder Niederhöllisch – und das Aussehen (Pferd, Kamel, Schattenwolf, Elch …). Im Kampf teilt das Reittier deine Initiative; bist du kampfunfähig, handelt es selbständig zu deinem Schutz. Es verschwindet bei 0 TP, wenn du stirbst oder wenn du den Zauber erneut wirkst. Magische Heilung, die DU erhältst, heilt auch das Reittier. Stets vorbereitet ab Paladin-Stufe 5, 1× pro langer Rast ohne Zauberplatz wirkbar (siehe 'Streitross beschw. (frei)').", range:"9 m", duration:"Augenblicklich (Reittier bleibt bis entlassen / 0 TP / Tod / erneutes Wirken)", components:"V, S", concentration:false, diceFormula:"", diceNote:"Beschwörung — Otherworldly Steed · TP 25 (Rang 2)", imageUrl:"/images/spells/find-steed.png", theme:"radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 40%, rgba(217,119,6,0.2) 0%, transparent 45%), radial-gradient(circle at 70% 50%, rgba(253,224,71,0.15) 0%, transparent 40%), linear-gradient(165deg, #1a1505 0%, #120d08 50%, #1f1408 100%)" },
  { id:"14", name:"Nebelschritt", school:"Beschwörung", level:2, castingTime:"Bonusaktion", shortDesc:"Bonusaktion: Teleportiere dich bis zu 9 m in silbernem Nebel.", fullDesc:"In silbrig schimmernden Nebel gehüllt teleportierst du dich als Bonusaktion bis zu 9 m weit auf ein freies Feld, das du sehen kannst. Du erscheinst am Zielort erneut aus dem Nebel. Ideal zum Entkommen aus Umklammerungen, gefährlichem Gelände oder zum Überwinden von Hindernissen.", range:"Selbst", duration:"Unmittelbar", components:"V", concentration:false, diceFormula:"", diceNote:"Teleport bis 9 m (Bonusaktion)", imageUrl:"/images/spells/nebelschritt.png", theme:"radial-gradient(ellipse at 40% 50%, rgba(148,163,184,0.35) 0%, transparent 55%), radial-gradient(circle at 65% 45%, rgba(203,213,225,0.2) 0%, transparent 45%), radial-gradient(circle at 50% 70%, rgba(226,232,240,0.12) 0%, transparent 40%), linear-gradient(160deg, #10151f 0%, #161b26 50%, #0d1017 100%)" },
  { id:"15", name:"Zone der Wahrheit", school:"Verzauberung", level:2, castingTime:"Aktion", save:"CHA", shortDesc:"Sphäre (4,5 m), in der niemand bewusst lügen kann.", fullDesc:"Du erschaffst eine Sphäre der Wahrheit mit 4,5 m Radius, zentriert auf einen Punkt in Reichweite. Jede Kreatur, die die Sphäre beim Wirken oder beim Betreten zum ersten Mal betritt, muss einen CHA-Rettungswurf bestehen. Bei Misslingen kann die Kreatur keine bewusste Lüge äußern, solange sie in der Sphäre ist. Du weißt, ob ein Ziel den Rettungswurf besteht. Eine betroffene Kreatur ist sich des Effekts bewusst und kann daher ausweichende Antworten geben, muss aber wahrheitsgemäß bleiben.", range:"18 m", duration:"10 Minuten", components:"V, S", concentration:false, diceFormula:"", diceNote:"CHA-Rettungswurf gegen SC", imageUrl:"/images/spells/zone-der-wahrheit.png", theme:"radial-gradient(ellipse at 50% 55%, rgba(96,165,250,0.28) 0%, transparent 55%), radial-gradient(circle at 40% 40%, rgba(147,197,253,0.16) 0%, transparent 45%), radial-gradient(circle at 60% 65%, rgba(191,219,254,0.1) 0%, transparent 40%), linear-gradient(170deg, #0a1220 0%, #0d1830 50%, #08111f 100%)" },
  { id:"16", name:"Schutz vor Gut und Böse", school:"Bannmagie", level:1, castingTime:"Aktion", shortDesc:"Schützt eine berührte Kreatur vor bestimmten Kreaturentypen.", fullDesc:"Bis der Zauber endet, ist eine willige Kreatur, die du berührst, vor bestimmten Kreaturentypen geschützt: Aberrationen, Himmlische, Elementare, Feenwesen, Unholde und Untote. Der Schutz gewährt mehrere Vorteile: Kreaturen dieser Typen haben Nachteil auf Angriffswürfe gegen das Ziel. Das Ziel kann von ihnen nicht bezaubert, verängstigt oder besessen werden. Ist das Ziel bereits bezaubert, verängstigt oder besessen, hat es Vorteil auf jeden neuen Rettungswurf gegen den entsprechenden Effekt.", range:"Berührung", duration:"Konzentration, bis zu 10 Minuten", components:"V, S, M (etwas heiliges Wasser oder Silber- und Eisenpulver)", concentration:true, diceFormula:"", diceNote:"Nachteil für Angreifer bestimmter Typen", imageUrl:"/images/spells/schutz-vor-gut-und-boese.png", theme:"radial-gradient(ellipse at 50% 45%, rgba(250,204,21,0.28) 0%, transparent 55%), radial-gradient(circle at 35% 60%, rgba(226,232,240,0.16) 0%, transparent 45%), radial-gradient(circle at 65% 55%, rgba(253,224,71,0.12) 0%, transparent 40%), linear-gradient(160deg, #14130a 0%, #1a1810 50%, #0f0e08 100%)" },
  { id:"20", name:"Person festhalten", school:"Verzauberung", level:2, castingTime:"Aktion", save:"WIS", shortDesc:"Ein Humanoider wird gelähmt (WIS-Rettungswurf).", fullDesc:"Wähle einen Humanoiden, den du in Reichweite sehen kannst. Das Ziel muss einen WIS-Rettungswurf bestehen, sonst ist es für die Dauer gelähmt. Am Ende jedes seiner Züge darf das Ziel den Rettungswurf wiederholen; bei Erfolg endet der Zauber für dieses Ziel. Gelähmt: kann sich nicht bewegen und nicht sprechen, scheitert automatisch bei STR- und GES-Rettungswürfen, Angriffe gegen es haben Vorteil, und jeder Treffer aus 1,5 m Entfernung ist ein kritischer Treffer. Auf höheren Stufen: +1 Humanoider pro Zauberplatz-Stufe über der 2 (Ziele max. 9 m auseinander). Eid-Zauber (Schwur der Vergeltung) – immer vorbereitet.", range:"18 m", duration:"Konzentration, bis zu 1 Minute", components:"V, S, M (gerades Eisenstück)", concentration:true, diceFormula:"", diceNote:"WIS-Rettungswurf gegen SC – gelähmt", imageUrl:"/images/spells/person-festhalten.png", theme:"radial-gradient(ellipse at 50% 50%, rgba(192,132,252,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 40%, rgba(236,72,153,0.16) 0%, transparent 45%), radial-gradient(circle at 70% 60%, rgba(167,139,250,0.12) 0%, transparent 40%), linear-gradient(160deg, #140a1f 0%, #110c1a 50%, #1a0a1f 100%)" },
  { id:"21", name:"Schwächere Genesung", school:"Bannmagie", level:2, castingTime:"Aktion", shortDesc:"Beende Blind, Taub, Gelähmt oder Vergiftet bei einer berührten Kreatur.", fullDesc:"Du berührst eine Kreatur und beendest einen Zustand deiner Wahl, der auf ihr liegt: Blind, Taub, Gelähmt oder Vergiftet. Keine Konzentration, keine Rettungswürfe – der Zustand endet sofort.", range:"Berührung", duration:"Unmittelbar", components:"V, S", concentration:false, diceFormula:"", diceNote:"Beendet 1 Zustand (Blind/Taub/Gelähmt/Vergiftet)", imageUrl:"/images/spells/schwaechere-genesung.png", theme:"radial-gradient(ellipse at 50% 50%, rgba(45,212,191,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 40%, rgba(226,232,240,0.16) 0%, transparent 45%), radial-gradient(circle at 70% 60%, rgba(94,234,212,0.12) 0%, transparent 40%), linear-gradient(160deg, #061a18 0%, #0a1a1c 50%, #081412 100%)" },
  /* ── Neue Zauber ab Paladin 7 (Preset „Paladin 7 / Hexer 1") ── */
  { id:"17", name:"Erzwungenes Duell", school:"Verzauberung", level:1, castingTime:"Bonusaktion", save:"WIS", shortDesc:"Bonusaktion: Zwinge einen Gegner, sich auf dich zu konzentrieren.", fullDesc:"Bonusaktion. Du forderst eine Kreatur, die du in Reichweite sehen kannst, zum Duell. Das Ziel muss einen WIS-Rettungswurf bestehen. Bei Misslingen hat es für die Dauer Nachteil auf Angriffswürfe gegen andere Kreaturen als dich und kann sich nicht freiwillig auf ein Feld bewegen, das mehr als 9 m von dir entfernt ist. Der Zauber endet, wenn du eine andere Kreatur angreifst, einen Zauber auf einen anderen Feind wirkst, ein Verbündeter dem Ziel Schaden zufügt oder einen schädlichen Zauber darauf wirkt, oder wenn du deinen Zug mehr als 9 m vom Ziel entfernt beendest.", range:"9 m", duration:"Konzentration, bis zu 1 Minute", components:"V", concentration:true, diceFormula:"", diceNote:"WIS-Rettungswurf gegen SC (Bonusaktion)", imageUrl:"/images/spells/erzwungenes-duell.png", theme:"radial-gradient(ellipse at 50% 55%, rgba(244,63,94,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 40%, rgba(251,191,36,0.18) 0%, transparent 45%), radial-gradient(circle at 70% 60%, rgba(190,24,93,0.14) 0%, transparent 40%), linear-gradient(160deg, #1a0810 0%, #140a0f 50%, #1a0c08 100%)" },
  { id:"18", name:"Gebet der Heilung", school:"Bannmagie", level:2, castingTime:"10 Minuten", shortDesc:"10 Min. Gebet: bis zu 5 Kreaturen heilen 2W8 + CHA und erhalten eine kurze Rast.", fullDesc:"Wirkzeit 10 Minuten. Bis zu fünf Kreaturen deiner Wahl, die in Reichweite bleiben, erhalten jeweils Trefferpunkte in Höhe von 2W8 + deinem Zauberwirken-Attributsmodifikator (CHA) zurück. Zusätzlich erhalten sie alle Vorteile einer kurzen Rast. Eine Kreatur kann nicht erneut von diesem Zauber profitieren, bis sie eine lange Rast beendet hat. Auf höheren Stufen: +1W8 Heilung pro Zauberplatz-Stufe über der 2.", range:"9 m", duration:"Unmittelbar", components:"V", concentration:false, diceFormula:"2W8 + CHA", diceNote:"Heilung je Ziel (bis zu 5) + kurze Rast", imageUrl:"/images/spells/gebet-der-heilung.png", theme:"radial-gradient(ellipse at 50% 40%, rgba(253,224,71,0.28) 0%, transparent 55%), radial-gradient(circle at 35% 65%, rgba(52,211,153,0.18) 0%, transparent 45%), radial-gradient(circle at 70% 55%, rgba(167,243,208,0.1) 0%, transparent 40%), linear-gradient(165deg, #0f1508 0%, #0d140f 50%, #141208 100%)" },
  { id:"19", name:"Schützendes Band", school:"Bannmagie", level:2, castingTime:"Aktion", shortDesc:"Verbündeter erhält +1 RK, +1 Rettungswürfe und Resistenz – du teilst den Schaden.", fullDesc:"Du berührst eine willige Kreatur und schaffst eine mystische Verbindung. Solange das Ziel sich innerhalb von 18 m von dir befindet, erhält es +1 auf die Rüstungsklasse und auf Rettungswürfe sowie Resistenz gegen jeglichen Schaden. Jedes Mal, wenn es Schaden erleidet, erleidest du denselben Betrag. Der Zauber endet, wenn du auf 0 TP fällst oder wenn du und das Ziel mehr als 18 m voneinander entfernt seid. Er endet auch, wenn er erneut auf eine der beiden verbundenen Kreaturen gewirkt wird. Du kannst den Zauber als Aktion beenden. Material: zwei Platinringe (je 50 GM), die ihr beide für die Dauer tragt.", range:"Berührung", duration:"1 Stunde", components:"V, S, M (2 Platinringe à 50 GM)", concentration:false, diceFormula:"", diceNote:"+1 RK, +1 Rettung, Resistenz – du nimmst gleichen Schaden", imageUrl:"/images/spells/schuetzendes-band.png", theme:"radial-gradient(ellipse at 50% 50%, rgba(148,163,184,0.3) 0%, transparent 55%), radial-gradient(circle at 30% 45%, rgba(96,165,250,0.2) 0%, transparent 45%), radial-gradient(circle at 70% 55%, rgba(226,232,240,0.12) 0%, transparent 40%), linear-gradient(160deg, #0d1220 0%, #121826 50%, #0a0f1a 100%)" },
];

/* ══════════════════ PRESETS ══════════════════
 * Zwei Charakter-Stände zum Umschalten während der Session (Level-up).
 * spellIds   → welche Zauber aus DEFAULT_SPELLS angezeigt werden
 * specials   → Fähigkeiten/Spezialzauber-Zeilen
 * smite      → stat: Attribut für den Waffenschaden im Smite-Rechner,
 *              curse/mark: ob Hexblade-Fluch und Mal des Jägers als Option erscheinen
 */
const PRESETS = {
  p7: {
    id:"p7", label:"Paladin 7 / Hexer 1", subtitle:"Hexer 1 · Paladin 7 — Zauber-Manager",
    maxHp:110,
    // Gesamtstufe 8 → Übungsbonus +3, CHA 18 (+4) → Zauberangriff +7, SC 15
    stats:{ str:14, dex:10, con:14, int:8, wis:12, cha:18, charismaModifier:4, proficiencyBonus:3, spellAttackBonus:7, spellSaveDC:15 },
    // Paladin 7 = Zauberwirker-Stufe 4 (halbe Paladin-Stufen, aufgerundet – PHB 2024) → 4× Grad 1, 3× Grad 2
    paladinSlots:{ level1:4, level2:3 },
    warlockSlots:1,
    // Hexer: Schauriger Strahl, Magierhand, Schutz vor Gut und Böse, Schild
    // Paladin: Erzwungenes Duell, Wunden heilen, Schild des Glaubens, Hilfe, Gebet der Heilung, Schützendes Band
    // Stets vorbereitet: Göttliche Niederstreckung, Streitross beschwören
    // Eid-Zauber (Schwur der Vergeltung): Fluch, Mal des Jägers, Person festhalten, Nebelschritt
    spellIds:["1","2","16","4","17","7","6","8","9","10","12","18","19","13","20","14"],
    // Waffenschaden mit CHA (Hexwaffe): +1 Waffe, +4 CHA → 1W8 + 5
    smite:{ stat:"cha", curse:true, mark:true, critPrecise:true },
    specials:[
      { id:"s1", name:"Präziser Schlag", subtitle:"Ritter von Solamnia", desc:"Wenn du einen Angriff triffst, kannst du zusätzlich 1W8 Schaden verursachen. Du hast außerdem Vorteil auf Angriffswürfe. Trifft der Angriff nicht, wird keine Aufladung verbraucht (Bonus geht zurück).", maxSlots:2, slots:[true,true], restType:"long", color:"cyan" },
      { id:"s2", name:"Hexblade's Curse", subtitle:"Hexer", desc:"Bonusaktion: Ziel verfluchen (30 ft, sichtbar, 1 Min). Gegen das Ziel: +3 Schaden (Übungsbonus), Crits auf 19–20. Stirbt das Ziel: 5 HP zurück (Hexer-Stufe 1 + CHA-Mod +4).", maxSlots:1, slots:[true], restType:"short", color:"red" },
      { id:"s3", name:"Handauflegen", subtitle:"Paladin", desc:"Aktion · Berührung. HP-Pool = Paladin-Stufe × 5 (Stufe 7 = 35). Beliebige Menge HP heilen, oder 5 Punkte für Krankheit/Gift neutralisieren.", pool:true, maxSlots:35, poolCurrent:35, slots:[], restType:"long", color:"green" },
      { id:"s4", name:"Göttlicher Kanal", subtitle:"Schwur d. Vergeltung", desc:"Schwur der Feindschaft: Bonusaktion, Vorteil auf Angriffe gegen 1 Ziel (1 Min). — Feind bannen: Aktion, 1 Ziel verängstigt & Bewegung 0 (WIS-Rettung).", maxSlots:2, slots:[true,true], restType:"short", color:"amber" },
      { id:"s5", name:"Streitross beschw. (frei)", subtitle:"Paladin Lvl 5 — Treuer Streitross", desc:"Du hast den Zauber 'Streitross beschwören' stets vorbereitet. Du kannst ihn 1× pro langer Rast wirken, OHNE einen Zauberplatz zu verbrauchen. Weitere Wirkungen kosten einen 2.-Grad-Zauberplatz.", maxSlots:1, slots:[true], restType:"long", color:"green" },
      { id:"s6", name:"Niederstreckung (frei)", subtitle:"Paladin Lvl 7", desc:"1× pro langer Rast kannst du 'Göttliche Niederstreckung' wirken, OHNE einen Zauberplatz zu verbrauchen (zählt wie ein Platz des 1. Grades: 2W8 Strahlungsschaden, +1W8 gegen Untote/Unholde). Weitere Niederstreckungen kosten wie gewohnt einen Zauberplatz.", maxSlots:1, slots:[true], restType:"long", color:"amber" },
      { id:"m1", name:"Sap — Langschwert", subtitle:"Waffenmeisterschaft", weapon:{ dice:"1W8", stat:"cha", magic:1 }, desc:"Triffst du eine Kreatur mit dem Langschwert, hat sie Nachteil auf ihren nächsten Angriffswurf bis zum Beginn deines nächsten Zugs. (Treffer reicht — kein Schaden nötig.)", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
      { id:"m2", name:"Umwerfen — Lanze", subtitle:"Waffenmeisterschaft (noch keine Lanze)", weapon:{ dice:"1W10", stat:"str", magic:0, topple:true }, desc:"Lanze: 1W10 Stich, Reichweite 3 m, schwer, zweihändig (einhändig nur beritten). Meisterschaft Umwerfen: Triffst du eine Kreatur, muss sie einen KON-Rettungswurf gegen SC 8 + Übungsbonus + STR-Mod schaffen, sonst liegt sie am Boden (Angriffe im Nahkampf gegen sie mit Vorteil). Werte gelten, sobald du eine Lanze hast – bei einer magischen Lanze den Bonus im Stift-Menü nachtragen.", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
    ],
  },
  p8: {
    id:"p8", label:"Paladin 8 / Hexer 1", subtitle:"Hexer 1 · Paladin 8 — Zauber-Manager",
    maxHp:124,
    // Gesamtstufe 9 → Übungsbonus +4, Attributssteigerung CHA 20 (+5) → Zauberangriff +9, SC 17
    stats:{ str:14, dex:10, con:14, int:8, wis:12, cha:20, charismaModifier:5, proficiencyBonus:4, spellAttackBonus:9, spellSaveDC:17 },
    // Paladin 8 = Zauberwirker-Stufe 4 → 4× Grad 1, 3× Grad 2 (unverändert)
    paladinSlots:{ level1:4, level2:3 },
    warlockSlots:1,
    // Hexer: Schauriger Strahl, Magierhand, Schutz vor Gut und Böse, Schild
    // Paladin: Erzwungenes Duell, Wunden heilen, Schild des Glaubens, Hilfe, Gebet der Heilung, Schützendes Band, Schwächere Genesung
    // Stets vorbereitet: Göttliche Niederstreckung, Streitross beschwören
    // Eid-Zauber (Schwur der Vergeltung): Fluch, Mal des Jägers, Person festhalten, Nebelschritt
    spellIds:["1","2","16","4","17","7","6","8","9","10","12","18","19","21","13","20","14"],
    // Waffenschaden mit CHA (Hexwaffe): +1 Waffe, +4 CHA → 1W8 + 5
    // weaponSelect: im Niederstreckungs-Rechner zwischen den Waffen (Langschwert / Lanze) umschalten
    smite:{ stat:"cha", curse:true, mark:true, critPrecise:true, weaponSelect:true },
    specials:[
      { id:"s1", name:"Präziser Schlag", subtitle:"Ritter von Solamnia", desc:"Wenn du einen Angriff triffst, kannst du zusätzlich 1W8 Schaden verursachen. Du hast außerdem Vorteil auf Angriffswürfe. Trifft der Angriff nicht, wird keine Aufladung verbraucht (Bonus geht zurück).", maxSlots:3, slots:[true,true,true], restType:"long", color:"cyan" },
      { id:"s2", name:"Hexblade's Curse", subtitle:"Hexer", desc:"Bonusaktion: Ziel verfluchen (30 ft, sichtbar, 1 Min). Gegen das Ziel: +4 Schaden (Übungsbonus), Crits auf 19–20. Stirbt das Ziel: 6 HP zurück (Hexer-Stufe 1 + CHA-Mod +5).", maxSlots:1, slots:[true], restType:"short", color:"red" },
      { id:"s3", name:"Handauflegen", subtitle:"Paladin", desc:"Aktion · Berührung. HP-Pool = Paladin-Stufe × 5 (Stufe 8 = 40). Beliebige Menge HP heilen, oder 5 Punkte für Krankheit/Gift neutralisieren.", pool:true, maxSlots:40, poolCurrent:40, slots:[], restType:"long", color:"green" },
      { id:"s4", name:"Göttlicher Kanal", subtitle:"Schwur d. Vergeltung", desc:"Schwur der Feindschaft: Bonusaktion, Vorteil auf Angriffe gegen 1 Ziel (1 Min). — Feind bannen: Aktion, 1 Ziel verängstigt & Bewegung 0 (WIS-Rettung).", maxSlots:2, slots:[true,true], restType:"short", color:"amber" },
      { id:"s5", name:"Streitross beschw. (frei)", subtitle:"Paladin Lvl 5 — Treuer Streitross", desc:"Du hast den Zauber 'Streitross beschwören' stets vorbereitet. Du kannst ihn 1× pro langer Rast wirken, OHNE einen Zauberplatz zu verbrauchen. Weitere Wirkungen kosten einen 2.-Grad-Zauberplatz.", maxSlots:1, slots:[true], restType:"long", color:"green" },
      { id:"s6", name:"Niederstreckung (frei)", subtitle:"Paladin Lvl 7", desc:"1× pro langer Rast kannst du 'Göttliche Niederstreckung' wirken, OHNE einen Zauberplatz zu verbrauchen (zählt wie ein Platz des 1. Grades: 2W8 Strahlungsschaden, +1W8 gegen Untote/Unholde). Weitere Niederstreckungen kosten wie gewohnt einen Zauberplatz.", maxSlots:1, slots:[true], restType:"long", color:"amber" },
      { id:"m1", name:"Sap — Langschwert", subtitle:"Waffenmeisterschaft", weapon:{ dice:"1W8", stat:"cha", magic:1 }, desc:"Triffst du eine Kreatur mit dem Langschwert, hat sie Nachteil auf ihren nächsten Angriffswurf bis zum Beginn deines nächsten Zugs. (Treffer reicht — kein Schaden nötig.)", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
      { id:"m2", name:"Umwerfen — Drachenlanze", subtitle:"Waffenmeisterschaft", weapon:{ dice:"1W10", stat:"cha", magic:3, topple:true, dragon:"3W6" }, desc:"Drachenlanze: gegen Drachen zusätzlich 3W6 Schaden. Lanze: 1W10 Stich, Reichweite 3 m, schwer, zweihändig (einhändig nur beritten). Meisterschaft Umwerfen: Triffst du eine Kreatur, muss sie einen KON-Rettungswurf gegen SC 8 + Übungsbonus + CHA-Mod (Hexwaffe) schaffen, sonst liegt sie am Boden (Angriffe im Nahkampf gegen sie mit Vorteil).", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
    ],
  },
  /* ── Session-Preset: reiner Paladin 8 (Schwur der Vergeltung) – eigener Charakterbogen, unabhängig von den anderen Presets ── */
  pal8: {
    id:"pal8", label:"Paladin 8 (Session)", subtitle:"Paladin 8 · Schwur der Vergeltung — Zauber-Manager",
    maxHp:120,
    // Stufe 8 → Übungsbonus +3, STR 20 (+5), CHA 18 (+4) → Zauberangriff +7, SC 15
    stats:{ str:20, dex:10, con:16, int:8, wis:10, cha:18, charismaModifier:4, proficiencyBonus:3, spellAttackBonus:7, spellSaveDC:15 },
    // Paladin 8 → 4× Grad 1, 3× Grad 2, keine Hexer-Plätze
    paladinSlots:{ level1:4, level2:3 },
    warlockSlots:0,
    // Vorbereitet: Segen, Wunden heilen, Schild des Glaubens, Hilfe, Gebet der Heilung, Schützendes Band, Zone der Wahrheit
    // Stets vorbereitet: Göttliche Niederstreckung, Streitross beschwören
    // Eid-Zauber (Schwur der Vergeltung): Fluch, Mal des Jägers, Person festhalten, Nebelschritt
    spellIds:["5","7","6","8","9","10","12","18","19","15","13","20","14"],
    // Waffenschaden mit STR: +1 Waffe, +5 STR → 1W8 + 6
    // critRoll: Krit = alle Schadenswürfel doppelt würfeln (kein Maximalwert-Bonus) · precise:false = kein Präziser Schlag
    smite:{ stat:"str", curse:false, mark:true, precise:false, critRoll:true },
    specials:[
      { id:"s3", name:"Handauflegen", subtitle:"Paladin", desc:"Bonusaktion · Berührung. HP-Pool = Paladin-Stufe × 5 (Stufe 8 = 40). Beliebige Menge HP heilen, oder 5 Punkte ausgeben, um den Zustand Vergiftet zu entfernen.", pool:true, maxSlots:40, poolCurrent:40, slots:[], restType:"long", color:"green" },
      { id:"s4", name:"Göttlicher Kanal", subtitle:"Schwur d. Vergeltung", desc:"2× pro langer Rast, nach einer kurzen Rast kommt 1 Anwendung zurück. — Schwur der Feindschaft: beim Ausführen der Angriffsaktion, Vorteil auf Angriffe gegen 1 Ziel in 9 m (1 Min); fällt das Ziel auf 0 TP, kannst du den Schwur auf ein anderes Ziel in 9 m übertragen. — Göttliches Gespür: Bonusaktion, 10 Min lang Himmlische, Unholde und Untote in 18 m wahrnehmen.", maxSlots:2, slots:[true,true], restType:"short", color:"amber" },
      { id:"s5", name:"Streitross beschw. (frei)", subtitle:"Paladin Lvl 5 — Treuer Streitross", desc:"Du hast den Zauber 'Streitross beschwören' stets vorbereitet. Du kannst ihn 1× pro langer Rast wirken, OHNE einen Zauberplatz zu verbrauchen. Weitere Wirkungen kosten einen 2.-Grad-Zauberplatz.", maxSlots:1, slots:[true], restType:"long", color:"green" },
      { id:"s6", name:"Niederstreckung (frei)", subtitle:"Paladins Niederstreckung", desc:"1× pro langer Rast kannst du 'Göttliche Niederstreckung' wirken, OHNE einen Zauberplatz zu verbrauchen (zählt wie ein Platz des 1. Grades: 2W8 Strahlungsschaden, +1W8 gegen Untote/Unholde). Weitere Niederstreckungen kosten wie gewohnt einen Zauberplatz.", maxSlots:1, slots:[true], restType:"long", color:"amber" },
      { id:"a1", name:"Aura des Schutzes", subtitle:"Paladin Lvl 6", desc:"Du und Verbündete innerhalb von 3 m erhalten +4 (CHA-Mod) auf alle Rettungswürfe. Die Aura ist inaktiv, solange du kampfunfähig bist.", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
      { id:"a2", name:"Unerbittlicher Rächer", subtitle:"Schwur d. Vergeltung Lvl 7", desc:"Triffst du eine Kreatur mit einem Gelegenheitsangriff, sinkt ihre Bewegungsrate bis zum Ende des aktuellen Zugs auf 0. Als Teil derselben Reaktion kannst du dich bis zur Hälfte deiner Bewegungsrate bewegen, ohne Gelegenheitsangriffe zu provozieren.", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
      { id:"m1", name:"Sap — Langschwert", subtitle:"Waffenmeisterschaft", weapon:{ dice:"1W8", stat:"str", magic:1, versatile:"1W10" }, desc:"Triffst du eine Kreatur mit dem Langschwert, hat sie Nachteil auf ihren nächsten Angriffswurf bis zum Beginn deines nächsten Zugs. (Treffer reicht — kein Schaden nötig.)", infoOnly:true, maxSlots:0, slots:[], restType:"long", color:"cyan" },
    ],
  },
};
// Farbe des Wirkzeit-Badges auf den Zauberkarten
const ctStyle = ct => ct==="Bonusaktion" ? { bg:"rgba(6,78,59,0.85)", fg:"#6ee7b7" } : ct==="Reaktion" ? { bg:"rgba(76,29,149,0.85)", fg:"#c4b5fd" } : ct==="Aktion" ? { bg:"rgba(30,41,59,0.85)", fg:"#e2e8f0" } : { bg:"rgba(120,53,15,0.85)", fg:"#fcd34d" };
const presetSpells = preset => preset.spellIds.map(id => DEFAULT_SPELLS.find(s => s.id === id)).filter(Boolean);
const presetPaladinSlots = preset => ({ level1:Array(preset.paladinSlots.level1).fill(true), level2:Array(preset.paladinSlots.level2).fill(true) });
const cloneSpecials = preset => preset.specials.map(s => ({ ...s, slots:[...s.slots] }));

function evaluateDice(formula, stats) {
  if (!formula || formula === "") return null;
  let r = formula;
  r = r.replace(/CHA/gi, String(stats.charismaModifier || 0));
  r = r.replace(/STR/gi, String(Math.floor(((stats.str||10)-10)/2)));
  r = r.replace(/DEX/gi, String(Math.floor(((stats.dex||10)-10)/2)));
  r = r.replace(/WIS/gi, String(Math.floor(((stats.wis||10)-10)/2)));
  r = r.replace(/INT/gi, String(Math.floor(((stats.int||10)-10)/2)));
  r = r.replace(/CON/gi, String(Math.floor(((stats.con||10)-10)/2)));
  return r;
}

/* ── Göttliche Niederstreckung (Smite) – Waffe + Smite + Optionen kombinieren ── */
// Krit-Hausregel: Die zusätzlichen Krit-Würfel zählen immer als Maximalwert (W8 = 8, W6 = 6).
// Ausnahme: Presets mit smite.critRoll – dort werden beim Krit alle Schadenswürfel doppelt gewürfelt (kein Maximalwert-Bonus).
// Präziser Schlag beim Krit: je Preset (smite.critPrecise) – Paladin 5 = nicht verdoppelt (Hausregel), Paladin 7 = verdoppelt (Regelwerk).
function computeSmite(spell, stats, opts, cfg = { stat:"cha", curse:true, mark:true }, weapon = null) {
  const cha = stats.charismaModifier || 0;
  const strMod = Math.floor(((stats.str || 10) - 10) / 2);
  const prof = stats.proficiencyBonus || 0;
  const weaponDice = 1;          // Langschwert 1W8 (Standard) oder gewählte Waffe (z. B. Lanze 1W10)
  const wm = weapon ? /[Ww]([0-9]+)/.exec(weapon.dice || "") : null;
  const weaponDie = wm ? parseInt(wm[1]) : 8;
  const statKey = weapon ? weapon.stat : (cfg.stat === "str" ? "str" : "cha");
  const weaponStat = statKey === "cha" ? cha : Math.floor(((stats[statKey] || 10) - 10) / 2);   // CHA (Hexblade) oder STR
  const weaponMagic = weapon ? (weapon.magic || 0) : 1;
  const weaponFlat = weaponMagic + weaponStat;    // +Waffenbonus & +Attribut
  if (!cfg.curse) opts = { ...opts, curse:false };        // Option im Preset nicht verfügbar
  if (!cfg.mark) opts = { ...opts, mark:false };
  if (cfg.precise === false) opts = { ...opts, precise:false };
  const m = /([0-9]+)\s*[Ww]8/.exec(spell.diceFormula || "");
  const baseDice = m ? parseInt(m[1]) : 0;
  const smiteDice = baseDice + ((opts.rank || 1) - 1);   // +1W8 pro höherem Rang
  const preciseDice = opts.precise ? 1 : 0;   // Präziser Schlag +1W8
  const undeadDice = opts.undead ? 1 : 0;     // Untot/Unhold +1W8
  const curseFlat = opts.curse ? prof : 0;    // Hexblade-Fluch +Übungsbonus
  const markD6 = opts.mark ? 1 : 0;           // Mal des Jägers +1W6
  const dm = weapon && weapon.dragon && opts.dragon ? /([0-9]+)\s*[Ww]([0-9]+)/.exec(weapon.dragon) : null;
  const dragonDice = dm ? parseInt(dm[1]) : 0, dragonDie = dm ? parseInt(dm[2]) : 6;   // Drachenlanze: +3W6 gegen Drachen
  const otherD = weaponDie === 8 ? 0 : weaponDice;     // Waffenwürfel, die keine W8 sind (Lanze W10)
  const totalD8 = (weaponDie === 8 ? weaponDice : 0) + smiteDice + preciseDice + undeadDice;
  const flat = weaponFlat + curseFlat;
  const critRoll = !!cfg.critRoll;   // Krit: Würfel doppelt würfeln statt Maximalwert-Bonus
  const critBonus = critRoll ? 0 : weaponDie * weaponDice + 8 * (smiteDice + undeadDice + (cfg.critPrecise ? preciseDice : 0)) + 6 * markD6 + dragonDie * dragonDice;
  const d6 = markD6 + (dragonDie === 6 ? dragonDice : 0), dragonOther = dragonDie === 6 ? 0 : dragonDice;
  const diceStr = k => `${otherD ? `${k * otherD}W${weaponDie} + ` : ""}${k * totalD8}W8${d6 ? ` + ${k * d6}W6` : ""}${dragonOther ? ` + ${k * dragonOther}W${dragonDie}` : ""}`;
  const dice = diceStr(1);
  const formula = `${dice} + ${flat}`;
  const critDice = critRoll ? diceStr(2) : dice;
  const critFormula = `${critDice} + ${flat + critBonus}`;
  return { formula, critFormula, dice, critDice, critRoll, flat, critBonus, weaponDice, weaponFlat, weaponStat, weaponDie, weaponMagic, weaponStatLabel: statKey.toUpperCase(), smiteDice, preciseDice, undeadDice, curseFlat, markD6, dragonDice, totalD8 };
}

/* ── Streitross beschwören – Werteblock (Otherworldly Steed) ── */
function SteedBlock({ stats }) {
  const [rank, setRank] = useState(2);
  const hp = 5 + 10 * rank, ac = 10 + rank, atk = stats.spellAttackBonus || 0, dc = stats.spellSaveDC || 0;
  const types = [
    { key:"Himmlisch", icon:"☀", accent:"#fbbf24", dmg:"Strahlung", title:"Heilende Berührung", text:`1 Kreatur in 1,5 m heilt 2W8 + ${rank} TP.` },
    { key:"Fee", icon:"🍃", accent:"#34d399", dmg:"Psychisch", title:"Feenschritt", text:"Reittier UND Reiter teleportieren bis 18 m weit auf ein freies Feld." },
    { key:"Niederhöllisch", icon:"🔥", accent:"#fb7185", dmg:"Nekrotisch", title:"Grässlicher Blick", text:`1 Kreatur in 18 m: WIS-Rettungswurf gegen SC ${dc}, sonst verängstigt bis Ende deines nächsten Zuges.` },
  ];
  const Stat = ({ label, value, sub }) => (
    <div style={{ flex:1, minWidth:70, padding:"10px 6px", borderRadius:10, textAlign:"center", background:"rgba(0,0,0,0.3)", border:"1px solid rgba(251,191,36,0.15)" }}>
      <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:1.5, color:"rgba(251,191,36,0.6)" }}>{label}</div>
      <div style={{ fontSize:22, fontWeight:900, color:"#fde68a", lineHeight:1.2 }}>{value}</div>
      {sub && <div style={{ fontSize:10, color:"#9ca3af" }}>{sub}</div>}
    </div>
  );
  return (
    <div style={{ marginBottom:16, padding:16, borderRadius:12, background:"linear-gradient(135deg, rgba(217,119,6,0.12), rgba(120,53,15,0.08))", border:"1px solid rgba(251,191,36,0.25)" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
        <span style={{ fontSize:11, color:"rgba(251,191,36,0.6)", textTransform:"uppercase", letterSpacing:3 }}>Reittier-Werte</span>
        <div style={{ display:"flex", gap:6 }}>
          {[2,3].map(rk=>(
            <button key={rk} onClick={()=>setRank(rk)} style={{ padding:"6px 12px", borderRadius:8, cursor:"pointer", fontSize:12, fontWeight:700,
              background: rank===rk ? "linear-gradient(135deg,#fbbf24,#d97706)" : "rgba(17,24,39,0.5)", border: rank===rk ? "none" : "1px solid rgba(75,85,99,0.4)", color: rank===rk ? "#1a1205" : "#cbd5e1" }}>Rang {rk}</button>
          ))}
        </div>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:8, flexWrap:"wrap" }}>
        <Stat label="TP" value={hp}/>
        <Stat label="RK" value={ac}/>
        <Stat label="Bewegung" value="18 m" sub="kein Fliegen (ab Rang 4)"/>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap" }}>
        <Stat label="Angriff" value={`+${atk}`} sub="Übernatürlicher Stoß"/>
        <Stat label="Schaden" value={`1W8 + ${rank}`} sub="Typ je Reittier"/>
        <Stat label="Größe" value="Groß" sub="Initiative wie du"/>
      </div>
      <p style={{ fontSize:11, color:"rgba(251,191,36,0.6)", textTransform:"uppercase", letterSpacing:3, marginBottom:8 }}>Bonusaktion je Typ · 1× pro lange Rast</p>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {types.map(t=>(
          <div key={t.key} style={{ padding:"10px 12px", borderRadius:10, background:"rgba(0,0,0,0.3)", border:`1px solid ${t.accent}33`, borderLeft:`3px solid ${t.accent}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:2 }}>
              <span style={{ fontSize:14, fontWeight:700, color:t.accent }}>{t.icon} {t.key}</span>
              <span style={{ fontSize:11, color:"#9ca3af" }}>Schaden: {t.dmg}</span>
            </div>
            <div style={{ fontSize:13, color:"#f3f4f6", fontWeight:600 }}>{t.title}</div>
            <div style={{ fontSize:12, color:"#bcc3cf", lineHeight:1.5 }}>{t.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Gem ── */
function SlotGem({ active, onClick, size = 48, color = "amber" }) {
  const C = { amber:{g:"#fbbf24,#d97706",gl:"rgba(251,191,36,0.5)"}, purple:{g:"#c084fc,#7c3aed",gl:"rgba(168,85,247,0.5)"}, cyan:{g:"#67e8f9,#0891b2",gl:"rgba(34,211,238,0.5)"}, red:{g:"#fda4af,#e11d48",gl:"rgba(251,113,133,0.5)"}, green:{g:"#6ee7b7,#059669",gl:"rgba(52,211,153,0.5)"} };
  const c = C[color]||C.amber;
  return (
    <button onClick={onClick} style={{
      width:size, height:size, minWidth:size, transform:"rotate(45deg)", borderRadius:8, padding:0,
      border: active ? "none" : "1px solid rgba(107,114,128,0.3)",
      background: active ? `linear-gradient(135deg, ${c.g})` : "rgba(31,41,55,0.8)",
      boxShadow: active ? `0 0 16px ${c.gl}` : "none",
      opacity: active ? 1 : 0.35, cursor:"pointer", position:"relative", transition:"all 0.3s", flexShrink:0,
    }}>
      {active && <div style={{ position:"absolute", inset:6, borderRadius:4, background:"rgba(255,255,255,0.2)", animation:"pulse 2s infinite" }}/>}
      {!active && <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", transform:"rotate(-45deg)" }}><XIcon size={size>40?16:12} color="#555"/></div>}
    </button>
  );
}

/* ── Form Field ── */
function FormField({ label, value, onChange, type="text", placeholder="" }) {
  return (
    <div>
      <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>{label}</label>
      <input type={type} value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)}
        style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:14, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6", outline:"none", fontFamily:"inherit" }}
        onFocus={e => e.target.style.borderColor = "rgba(251,191,36,0.5)"}
        onBlur={e => e.target.style.borderColor = "rgba(75,85,99,0.5)"}
      />
    </div>
  );
}

/* ── Spell Form Modal ── */
function SpellFormModal({ spell, onSave, onClose, isEdit }) {
  const [f, setF] = useState({...spell});
  const u = (k,v) => setF(p=>({...p,[k]:v}));

  return (
    <div style={{ position:"fixed", inset:0, zIndex:50, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }} onClick={onClose}>
      <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.75)", backdropFilter:"blur(8px)" }}/>
      <div onClick={e=>e.stopPropagation()} style={{ position:"relative", width:"100%", maxWidth:480, maxHeight:"85vh", overflowY:"auto", WebkitOverflowScrolling:"touch", borderRadius:20, padding:24, background:"linear-gradient(160deg, rgba(20,18,35,0.97), rgba(12,12,22,0.99))", border:"1px solid rgba(251,191,36,0.15)" }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:"#fde68a", marginBottom:16 }}>{isEdit ? "Zauber bearbeiten" : "Neuer Zauber"}</h2>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <FormField label="Name" value={f.name} onChange={v=>u("name",v)}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Schule</label>
              <select value={f.school} onChange={e=>u("school",e.target.value)} style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:14, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6" }}>
                {["Bannmagie","Beschwörung","Erkennungsmagie","Hervorrufung","Illusion","Nekromantie","Transmutation","Verzauberung"].map(s=><option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <FormField label="Level" type="number" value={f.level} onChange={v=>u("level",parseInt(v)||0)}/>
          </div>
          <div>
            <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Wirkzeit</label>
            <select value={f.castingTime||"Aktion"} onChange={e=>u("castingTime",e.target.value)} style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:14, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6" }}>
              {["Aktion","Bonusaktion","Reaktion","1 Minute","10 Minuten","1 Stunde"].map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Rettungswurf (Gegner)</label>
            <select value={f.save||""} onChange={e=>u("save",e.target.value)} style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:14, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6" }}>
              <option value="">Keiner</option>
              {["STR","DEX","CON","INT","WIS","CHA"].map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <FormField label="Kurzbeschreibung" value={f.shortDesc} onChange={v=>u("shortDesc",v)}/>
          <div>
            <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Vollständige Beschreibung</label>
            <textarea value={f.fullDesc} onChange={e=>u("fullDesc",e.target.value)} rows={4}
              style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:14, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6", resize:"none", fontFamily:"inherit" }}/>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <FormField label="Reichweite" value={f.range} onChange={v=>u("range",v)}/>
            <FormField label="Dauer" value={f.duration} onChange={v=>u("duration",v)}/>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <FormField label="Komponenten" value={f.components} onChange={v=>u("components",v)}/>
            <div>
              <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Konzentration</label>
              <button onClick={()=>u("concentration",!f.concentration)} style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:14, fontWeight:600, cursor:"pointer", background:f.concentration?"rgba(127,29,29,0.3)":"rgba(17,24,39,0.6)", border:f.concentration?"1px solid rgba(185,28,28,0.5)":"1px solid rgba(75,85,99,0.5)", color:f.concentration?"#fca5a5":"#9ca3af" }}>{f.concentration?"Ja":"Nein"}</button>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <FormField label="Würfelformel" value={f.diceFormula} onChange={v=>u("diceFormula",v)} placeholder="z.B. 2W8 + CHA"/>
            <FormField label="Würfel-Notiz" value={f.diceNote} onChange={v=>u("diceNote",v)}/>
          </div>

          <FormField label="Bild-URL" value={f.imageUrl} onChange={v=>u("imageUrl",v)} placeholder="https://..."/>
        </div>
        <div style={{ display:"flex", gap:12, marginTop:20 }}>
          <button onClick={onClose} style={{ flex:1, padding:12, borderRadius:12, fontWeight:600, cursor:"pointer", background:"rgba(31,41,55,0.4)", border:"1px solid rgba(75,85,99,0.3)", color:"#9ca3af" }}>Abbrechen</button>
          <button onClick={()=>onSave(f)} style={{ flex:1, padding:12, borderRadius:12, fontWeight:600, cursor:"pointer", background:"linear-gradient(135deg, rgba(251,191,36,0.2), rgba(217,119,6,0.15))", border:"1px solid rgba(251,191,36,0.3)", color:"#fde68a", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}><CheckIcon size={16} color="#fde68a"/> Speichern</button>
        </div>
      </div>
    </div>
  );
}

/* ── Special Edit Modal ── */
function SpecialEditModal({ special, onSave, onClose }) {
  const [f, setF] = useState({...special});
  const u = (k,v) => setF(p=>({...p,[k]:v}));
  return (
    <div style={{ position:"fixed", inset:0, zIndex:50, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }} onClick={onClose}>
      <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.75)", backdropFilter:"blur(8px)" }}/>
      <div onClick={e=>e.stopPropagation()} style={{ position:"relative", width:"100%", maxWidth:400, maxHeight:"85vh", overflowY:"auto", WebkitOverflowScrolling:"touch", borderRadius:20, padding:24, background:"linear-gradient(160deg, rgba(20,18,35,0.97), rgba(12,12,22,0.99))", border:"1px solid rgba(251,191,36,0.15)" }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:"#fde68a", marginBottom:16 }}>Spezialzauber bearbeiten</h2>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <FormField label="Name" value={f.name} onChange={v=>u("name",v)}/>
          <FormField label="Untertitel" value={f.subtitle} onChange={v=>u("subtitle",v)}/>
          <div>
            <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Beschreibung</label>
            <textarea value={f.desc||""} onChange={e=>u("desc",e.target.value)} rows={3}
              style={{ width:"100%", padding:"10px 12px", borderRadius:8, fontSize:13, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6", resize:"none", fontFamily:"inherit" }}/>
          </div>
          <FormField label="Anzahl Plätze" type="number" value={f.maxSlots} onChange={v=>u("maxSlots",Math.max(1,parseInt(v)||1))}/>
          <div>
            <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Rast-Typ</label>
            <div style={{ display:"flex", gap:8 }}>
              {["short","long"].map(rt=>(
                <button key={rt} onClick={()=>u("restType",rt)} style={{ flex:1, padding:10, borderRadius:8, fontSize:13, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6, background:f.restType===rt?(rt==="short"?"rgba(120,53,15,0.3)":"rgba(30,58,138,0.3)"):"rgba(17,24,39,0.6)", border:f.restType===rt?(rt==="short"?"1px solid rgba(180,83,9,0.5)":"1px solid rgba(59,130,246,0.5)"):"1px solid rgba(75,85,99,0.5)", color:f.restType===rt?(rt==="short"?"#fcd34d":"#93c5fd"):"#6b7280" }}>
                  {rt==="short"?<CoffeeIcon size={14}/>:<MoonIcon size={14}/>}
                  {rt==="short"?" Kurze Rast":" Lange Rast"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ display:"block", fontSize:12, color:"#9ca3af", marginBottom:4 }}>Farbe</label>
            <div style={{ display:"flex", gap:8 }}>
              {["cyan","red","green","amber","purple"].map(c=>(
                <button key={c} onClick={()=>u("color",c)} style={{ width:40, height:40, borderRadius:8, cursor:"pointer", border:"none", outline:f.color===c?"2px solid white":"2px solid rgba(75,85,99,0.5)", outlineOffset:2, opacity:f.color===c?1:0.5, transition:"all 0.2s", background:`linear-gradient(135deg, ${c==="cyan"?"#22d3ee,#0891b2":c==="red"?"#fb7185,#e11d48":c==="green"?"#34d399,#059669":c==="amber"?"#fbbf24,#d97706":"#a78bfa,#7c3aed"})` }}/>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:12, marginTop:20 }}>
          <button onClick={onClose} style={{ flex:1, padding:12, borderRadius:12, fontWeight:600, cursor:"pointer", background:"rgba(31,41,55,0.4)", border:"1px solid rgba(75,85,99,0.3)", color:"#9ca3af" }}>Abbrechen</button>
          <button onClick={()=>onSave(f)} style={{ flex:1, padding:12, borderRadius:12, fontWeight:600, cursor:"pointer", background:"linear-gradient(135deg, rgba(251,191,36,0.2), rgba(217,119,6,0.15))", border:"1px solid rgba(251,191,36,0.3)", color:"#fde68a", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}><CheckIcon size={16} color="#fde68a"/> Speichern</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════ MAIN APP ══════════════════ */
export default function SpellManager() {
  const [stats, setStats] = useState({ str:14, dex:10, con:14, int:8, wis:12, cha:18, proficiencyBonus:3, spellAttackBonus:7, spellSaveDC:15, charismaModifier:4 });
  const [statsOpen, setStatsOpen] = useState(false);
  const [presetId, setPresetId] = useState("p7");
  const preset = PRESETS[presetId];
  const [spells, setSpells] = useState(() => presetSpells(PRESETS.p7));
  const [selectedSpell, setSelectedSpell] = useState(null);
  const [smiteOptions, setSmiteOptions] = useState({ precise:false, undead:false, curse:false, mark:false, dragon:false, crit:false, rank:1 });
  const [smiteWeaponId, setSmiteWeaponId] = useState(null);   // gewählte Waffe im Niederstreckungs-Rechner (Presets mit smite.weaponSelect)
  const [dragonWeapons, setDragonWeapons] = useState({});     // "Ziel ist Drache" je Waffe in der Fähigkeiten-Liste (Drachenlanze)
  const [critWeapons, setCritWeapons] = useState({});         // Krit-Anzeige je Waffe in der Fähigkeiten-Liste
  const [editingSpell, setEditingSpell] = useState(null);
  const [showSpellForm, setShowSpellForm] = useState(false);
  const [paladinSlots, setPaladinSlots] = useState(() => presetPaladinSlots(PRESETS.p7));
  const [warlockSlots, setWarlockSlots] = useState(() => Array(PRESETS.p7.warlockSlots).fill(true));
  const [specials, setSpecials] = useState(() => cloneSpecials(PRESETS.p7));
  const [editingSpecial, setEditingSpecial] = useState(null);
  const [filterLevel, setFilterLevel] = useState("all");
  const [expandedSpecial, setExpandedSpecial] = useState(null);
  const [hp, setHp] = useState(PRESETS.p7.maxHp);
  const [maxHp, setMaxHp] = useState(PRESETS.p7.maxHp);
  const [hpDelta, setHpDelta] = useState("");
  const applyHpDelta = sign => { const n = parseInt(hpDelta, 10); if (isNaN(n) || n <= 0) return; setHp(p => Math.max(0, Math.min(maxHp, p + sign * n))); };

  /* Preset wechseln (z. B. Level-up mitten in der Session):
   * – verbrauchte Zauberplätze/Fähigkeiten bleiben verbraucht, neue Plätze kommen voll dazu
   * – HP steigen um die Differenz der Max-HP (bzw. werden beim Zurückschalten gekappt)
   * – Handauflegen-Pool wächst um die Differenz
   * – selbst bearbeitete Zauber bleiben erhalten, nicht mehr vorhandene verschwinden */
  const switchPreset = id => {
    if (id === presetId || !PRESETS[id]) return;
    const next = PRESETS[id];
    const merge = (oldArr, n) => Array.from({ length:n }, (_, i) => oldArr[i] ?? true);
    setPaladinSlots(p => ({ level1:merge(p.level1, next.paladinSlots.level1), level2:merge(p.level2, next.paladinSlots.level2) }));
    setWarlockSlots(p => merge(p, next.warlockSlots));
    setSpecials(old => cloneSpecials(next).map(s => {
      const o = old.find(x => x.id === s.id);
      if (!o) return s;
      return { ...s, slots:merge(o.slots, s.maxSlots), poolCurrent:s.pool ? Math.max(0, Math.min(s.maxSlots, (o.poolCurrent ?? o.maxSlots) + (s.maxSlots - o.maxSlots))) : s.poolCurrent };
    }));
    setSpells(old => next.spellIds.map(sid => old.find(s => s.id === sid) || DEFAULT_SPELLS.find(s => s.id === sid)).filter(Boolean));
    const diff = next.maxHp - maxHp;
    setMaxHp(next.maxHp);
    setHp(p => Math.max(0, Math.min(next.maxHp, p + Math.max(0, diff))));
    if (next.stats) setStats(p => ({ ...p, ...next.stats }));
    setSelectedSpell(null); setExpandedSpecial(null); setFilterLevel("all");
    setPresetId(id);
  };

  const togglePSlot = (lv, i) => setPaladinSlots(p => { const k="level"+lv, a=[...p[k]]; a[i]=!a[i]; return {...p,[k]:a}; });
  const toggleWSlot = i => setWarlockSlots(p => { const a=[...p]; a[i]=!a[i]; return a; });
  const toggleSSlot = (sid,i) => setSpecials(p => p.map(s => s.id!==sid?s:{...s,slots:s.slots.map((v,j)=>j===i?!v:v)}));
  const setPoolValue = (sid,v) => setSpecials(p => p.map(s => s.id!==sid?s:{...s,poolCurrent:Math.max(0,Math.min(s.maxSlots,v))}));

  const shortRest = () => { setWarlockSlots(p=>p.map(()=>true)); setSpecials(p=>p.map(s=>s.restType==="short"?{...s,slots:s.slots.map(()=>true),poolCurrent:s.pool?s.maxSlots:s.poolCurrent}:s)); };
  const longRest = () => { setPaladinSlots(presetPaladinSlots(preset)); setWarlockSlots(p=>p.map(()=>true)); setSpecials(p=>p.map(s=>({...s,slots:s.slots.map(()=>true),poolCurrent:s.pool?s.maxSlots:s.poolCurrent}))); };

  const saveSpell = sp => {
    if (sp.id && spells.find(s=>s.id===sp.id)) setSpells(p=>p.map(s=>s.id===sp.id?sp:s));
    else setSpells(p=>[...p,{...sp,id:Date.now().toString()}]);
    setShowSpellForm(false); setEditingSpell(null);
  };
  const deleteSpell = id => { setSpells(p=>p.filter(s=>s.id!==id)); setSelectedSpell(null); };
  const saveSpecial = sp => { setSpecials(p=>p.map(s=>s.id!==sp.id?s:{...sp,slots:sp.pool?[]:Array(sp.maxSlots).fill(true),poolCurrent:sp.pool?Math.min(sp.poolCurrent??sp.maxSlots,sp.maxSlots):(sp.poolCurrent||0)})); setEditingSpecial(null); };

  const filtered = filterLevel==="all" ? spells : spells.filter(s=>s.level===parseInt(filterLevel));
  const empty = { id:"", name:"", school:"Hervorrufung", level:0, castingTime:"Aktion", save:"", shortDesc:"", fullDesc:"", range:"", duration:"", components:"", concentration:false, diceFormula:"", diceNote:"", imageUrl:"", theme:"" };

  return (
    <div style={{ minHeight:"100vh", color:"#f3f4f6", position:"relative", background:"linear-gradient(160deg, #0a0a12, #12101f 30%, #0d1117 60%, #0a0a12)", fontFamily:"'Segoe UI', system-ui, sans-serif", overflowY:"auto", WebkitOverflowScrolling:"touch" }}>
      <style>{`
        @keyframes pulse{0%,100%{opacity:.4}50%{opacity:.8}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .chov:hover{transform:scale(1.02)}.chov{transition:transform .3s}
        *{box-sizing:border-box;margin:0}
        html,body{overflow:auto;height:100%;-webkit-overflow-scrolling:touch}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(251,191,36,.2);border-radius:3px}
      `}</style>

      {/* BG glow */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:380, height:380, borderRadius:"50%", opacity:.08, filter:"blur(60px)", background:"radial-gradient(circle,#d4a024,transparent 70%)", top:-100, right:-100 }}/>
        <div style={{ position:"absolute", width:280, height:280, borderRadius:"50%", opacity:.06, filter:"blur(60px)", background:"radial-gradient(circle,#7c3aed,transparent 70%)", bottom:"10%", left:-80 }}/>
      </div>

      <div style={{ position:"relative", zIndex:10, maxWidth:960, margin:"0 auto", padding:"0 16px 180px" }}>

        {/* ═══ HEADER ═══ */}
        <header style={{ paddingTop:24, paddingBottom:16, textAlign:"center" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, marginBottom:4 }}>
            <SparkleIcon size={26} color="#fbbf24"/>
            <h1 style={{ fontSize:30, fontWeight:800, letterSpacing:4, background:"linear-gradient(135deg,#fbbf24,#f59e0b 40%,#d97706)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>GRIMOIRE</h1>
            <SparkleIcon size={26} color="#fbbf24"/>
          </div>
          <p style={{ color:"#6b7280", fontSize:13, letterSpacing:3, textTransform:"uppercase" }}>{preset.subtitle}</p>
          {/* ── Preset-Umschalter (Level-up während der Session) ── */}
          <div style={{ display:"inline-flex", gap:4, marginTop:12, padding:4, borderRadius:12, background:"rgba(15,15,30,0.7)", border:"1px solid rgba(251,191,36,0.15)" }}>
            {Object.values(PRESETS).map(p=>(
              <button key={p.id} onClick={()=>switchPreset(p.id)} style={{ padding:"8px 16px", borderRadius:9, fontSize:13, fontWeight:700, cursor:"pointer", letterSpacing:0.5, transition:"all .2s",
                background: presetId===p.id ? "linear-gradient(135deg,#fbbf24,#d97706)" : "transparent",
                border: "none", color: presetId===p.id ? "#1a1205" : "#9ca3af" }}>
                {p.label}
              </button>
            ))}
          </div>
        </header>

        {/* ═══ STATS ═══ */}
        <section style={{ marginBottom:24 }}>
          <button onClick={()=>setStatsOpen(!statsOpen)} style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 20px", borderRadius:12, cursor:"pointer", background:"rgba(251,191,36,0.06)", border:"1px solid rgba(251,191,36,0.15)", color:"inherit" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <ShieldIcon size={20} color="#fbbf24"/>
              <span style={{ fontWeight:600, color:"#fde68a", letterSpacing:1 }}>Charakter-Werte</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <span style={{ fontSize:12, color:"#9ca3af" }}>CHA {stats.cha} · SC {stats.spellSaveDC} · +{stats.spellAttackBonus}</span>
              {statsOpen ? <ChevronUpIcon size={20} color="#fbbf24"/> : <ChevronDownIcon size={20} color="#fbbf24"/>}
            </div>
          </button>
          {statsOpen && (
            <div style={{ marginTop:8, padding:20, borderRadius:16, background:"rgba(15,15,30,0.7)", border:"1px solid rgba(251,191,36,0.1)", backdropFilter:"blur(16px)", animation:"fadeIn .3s" }}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:12, marginBottom:16 }}>
                {["str","dex","con","int","wis","cha"].map(a=>(
                  <div key={a} style={{ textAlign:"center" }}>
                    <label style={{ display:"block", fontSize:11, textTransform:"uppercase", letterSpacing:2, color:"rgba(251,191,36,0.6)", marginBottom:4 }}>{a}</label>
                    <input type="number" value={stats[a]} onChange={e=>setStats(p=>({...p,[a]:parseInt(e.target.value)||0}))}
                      style={{ width:"100%", textAlign:"center", fontSize:18, fontWeight:700, padding:"8px 4px", borderRadius:8, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6", outline:"none" }}/>
                    <span style={{ fontSize:11, color:"#6b7280", marginTop:4, display:"block" }}>{"Mod: "+(Math.floor((stats[a]-10)/2)>=0?"+":"")+Math.floor((stats[a]-10)/2)}</span>
                  </div>
                ))}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                {[{k:"proficiencyBonus",l:"Übungsbonus",p:"+"},{k:"spellAttackBonus",l:"Zauberangriff",p:"+"},{k:"spellSaveDC",l:"Zauber-SC",p:""},{k:"charismaModifier",l:"CHA Mod",p:"+"}].map(({k,l,p})=>(
                  <div key={k}>
                    <label style={{ display:"block", fontSize:11, color:"#9ca3af", marginBottom:4 }}>{l}</label>
                    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                      {p&&<span style={{ color:"#fbbf24", fontWeight:700 }}>{p}</span>}
                      <input type="number" value={stats[k]} onChange={e=>setStats(pr=>({...pr,[k]:parseInt(e.target.value)||0}))}
                        style={{ width:"100%", textAlign:"center", fontSize:18, fontWeight:700, padding:"8px 4px", borderRadius:8, background:"rgba(17,24,39,0.6)", border:"1px solid rgba(75,85,99,0.5)", color:"#f3f4f6", outline:"none" }}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ═══ ALL SLOTS (Zauberplätze + Spezialzauber) ═══ */}
        <section style={{ marginBottom:24 }}>
          <div style={{ padding:20, borderRadius:16, background:"rgba(15,15,30,0.5)", border:"1px solid rgba(251,191,36,0.08)", backdropFilter:"blur(16px)" }}>
            <h2 style={{ display:"flex", alignItems:"center", gap:8, color:"#fcd34d", fontWeight:600, marginBottom:16, fontSize:16, letterSpacing:1 }}>
              <StarIcon size={18} color="#fcd34d"/> Zauberplätze & Fähigkeiten
            </h2>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {/* Paladin & Warlock Spell Slots + HP Box nebeneinander */}
              <div style={{ display:"flex", gap:16, alignItems:"center" }}>
                <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14 }}>
                  {[{label:"Paladin Level 1",slots:paladinSlots.level1,toggle:(i)=>togglePSlot(1,i),color:"amber"},
                    {label:"Paladin Level 2",slots:paladinSlots.level2,toggle:(i)=>togglePSlot(2,i),color:"amber"},
                    {label:"Hexer Pact L1",slots:warlockSlots,toggle:toggleWSlot,color:"purple",note:"(kurze Rast)"}
                  ].filter(r=>r.slots.length>0).map(({label,slots,toggle,color,note})=>(
                    <div key={label} style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
                      <span style={{ fontSize:14, color:"#d1d5db", width:200, flexShrink:0 }}>
                        <span style={{ color:color==="purple"?"#c084fc":"#fbbf24", fontWeight:700 }}>{label.split(" ")[0]}</span>
                        {" "+label.split(" ").slice(1).join(" ")}
                        {note && <span style={{ fontSize:11, color:"rgba(168,85,247,0.5)", marginLeft:4 }}>{note}</span>}
                      </span>
                      <div style={{ display:"flex", gap:12 }}>
                        {slots.map((a,i)=><SlotGem key={i} active={a} onClick={()=>toggle(i)} color={color}/>)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ── HP Box + HP ± Box (gleich hoch) ── */}
                <div style={{ display:"flex", gap:10, alignItems:"stretch", flexShrink:0 }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, padding:"12px 22px", borderRadius:14, background:"rgba(52,211,153,0.07)", border:"1px solid rgba(52,211,153,0.25)", flexShrink:0 }}>
                  <span style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2, color:"rgba(52,211,153,0.8)", fontWeight:700 }}>HP</span>
                  <button onClick={()=>setHp(p=>Math.min(p+1,maxHp))} style={{ width:44, height:36, borderRadius:8, border:"1px solid rgba(52,211,153,0.3)", background:"rgba(52,211,153,0.1)", color:"#6ee7b7", fontSize:18, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>▲</button>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:40, fontWeight:900, color: hp<=Math.floor(maxHp*0.25)?"#f87171":hp<=Math.floor(maxHp*0.5)?"#fbbf24":"#d1fae5", lineHeight:1 }}>{hp}</div>
                    <div style={{ fontSize:10, color:"rgba(52,211,153,0.45)", marginTop:2 }}>/ <span style={{ cursor:"pointer", textDecoration:"underline dotted" }} onClick={()=>{ const v=parseInt(window.prompt("Max HP:",maxHp)); if(!isNaN(v)&&v>0){setMaxHp(v);} }}>{maxHp}</span></div>
                  </div>
                  <button onClick={()=>setHp(p=>Math.max(p-1,0))} style={{ width:44, height:36, borderRadius:8, border:"1px solid rgba(52,211,153,0.3)", background:"rgba(52,211,153,0.1)", color:"#6ee7b7", fontSize:18, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>▼</button>
                </div>

                {/* ── HP ± Box: Zahl eintragen, dann + (heilen) oder − (Schaden) ── */}
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"space-between", gap:5, padding:"12px 22px", borderRadius:14, background:"rgba(52,211,153,0.07)", border:"1px solid rgba(52,211,153,0.25)", flexShrink:0 }}>
                  <span style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2, color:"rgba(52,211,153,0.8)", fontWeight:700 }}>±</span>
                  <button onClick={()=>applyHpDelta(1)} title="Heilen" style={{ width:44, height:36, borderRadius:8, border:"1px solid rgba(52,211,153,0.3)", background:"rgba(52,211,153,0.1)", color:"#6ee7b7", fontSize:22, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>+</button>
                  <input type="number" inputMode="numeric" min="0" value={hpDelta} onChange={e=>setHpDelta(e.target.value)} onFocus={e=>e.target.select()}
                    onKeyDown={e=>{ if(e.key==="Enter") applyHpDelta(-1); }} placeholder="0"
                    style={{ width:56, height:46, textAlign:"center", fontSize:22, fontWeight:900, color:"#d1fae5", background:"rgba(0,0,0,0.3)", border:"1px solid rgba(52,211,153,0.3)", borderRadius:8, outline:"none" }}/>
                  <button onClick={()=>applyHpDelta(-1)} title="Schaden" style={{ width:44, height:36, borderRadius:8, border:"1px solid rgba(248,113,113,0.35)", background:"rgba(248,113,113,0.1)", color:"#fca5a5", fontSize:22, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>−</button>
                </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height:1, background:"rgba(251,191,36,0.08)", margin:"4px 0" }}/>

              {/* Special Abilities as slot rows */}
              {specials.map(sp=>{
                const isOpen = expandedSpecial === sp.id;
                const colorMap = {cyan:"#22d3ee",red:"#fb7185",green:"#34d399",amber:"#fbbf24",purple:"#c084fc"};
                const accent = colorMap[sp.color]||"#fbbf24";
                return (
                  <div key={sp.id}>
                    <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, width:200, flexShrink:0 }}>
                        <span style={{ fontSize:14, color:"#d1d5db" }}>
                          <span style={{ color:accent, fontWeight:700 }}>{sp.name}</span>
                        </span>
                        {/* Info button */}
                        {sp.desc && <button onClick={()=>setExpandedSpecial(isOpen?null:sp.id)} style={{ padding:6, borderRadius:8, background:isOpen?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.05)", border:"1px solid "+(isOpen?"rgba(255,255,255,0.2)":"transparent"), cursor:"pointer", transition:"all 0.2s", display:"flex", alignItems:"center" }}>
                          <InfoIcon size={16} color={accent}/>
                        </button>}
                        {/* Edit button */}
                        <button onClick={()=>setEditingSpecial(sp)} style={{ padding:6, borderRadius:8, background:"rgba(255,255,255,0.05)", border:"none", cursor:"pointer", opacity:0.5, transition:"all 0.2s", display:"flex", alignItems:"center" }}>
                          <EditIcon size={14} color="#9ca3af"/>
                        </button>
                      </div>
                      <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                        {sp.infoOnly && sp.weapon ? (()=>{
                          const w = sp.weapon, mod = w.stat==="cha" ? (stats.charismaModifier||0) : Math.floor(((stats[w.stat]||10)-10)/2);
                          const hit = (stats.proficiencyBonus||0) + mod + (w.magic||0), dmg = mod + (w.magic||0);
                          const f = n => (n>=0?"+":"")+n;
                          const crit = !!critWeapons[sp.id], critRoll = !!preset.smite.critRoll;
                          // Krit ohne Smite: Hausregel = Zusatzwürfel zählt als Maximalwert · critRoll-Presets = Würfel doppelt würfeln
                          const dragon = !!(w.dragon && dragonWeapons[sp.id]);
                          const dr = dragon ? /([0-9]+)\s*[Ww]([0-9]+)/.exec(w.dragon) : null, drN = dr ? parseInt(dr[1]) : 0, drDie = dr ? parseInt(dr[2]) : 0;
                          const dmgText = d => { const m = /([0-9]+)\s*[Ww]([0-9]+)/.exec(d); if (!m) return `${d} ${f(dmg)}`; const n = parseInt(m[1]), die = parseInt(m[2]), k = crit && critRoll ? 2 : 1;
                            return `${k*n}W${die}${drN ? ` + ${k*drN}W${drDie}` : ""} ${f(dmg + (crit && !critRoll ? n*die + drN*drDie : 0))}`; };
                          return (
                            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                              <span style={{ fontSize:12, padding:"4px 10px", borderRadius:10, background:"rgba(251,191,36,0.1)", border:"1px solid rgba(251,191,36,0.3)", color:"#fde68a", fontWeight:700 }}>Treffen {f(hit)}</span>
                              <span style={{ fontSize:12, padding:"4px 10px", borderRadius:10, background:"rgba(248,113,113,0.1)", border:"1px solid rgba(248,113,113,0.3)", color:"#fca5a5", fontWeight:700 }}>{crit ? "Krit: " : ""}{dmgText(w.dice)}{w.versatile ? ` · beidh. ${dmgText(w.versatile)}` : ""}</span>
                              {w.dragon && <button onClick={()=>setDragonWeapons(p=>({...p,[sp.id]:!p[sp.id]}))} title={`Ziel ist ein Drache: +${w.dragon} Schaden`} style={{ fontSize:12, padding:"4px 10px", borderRadius:10, cursor:"pointer", fontWeight:700,
                                background: dragon ? "linear-gradient(135deg,#34d399,#047857)" : "rgba(17,24,39,0.5)", border: dragon ? "1px solid transparent" : "1px solid rgba(75,85,99,0.5)", color: dragon ? "#fff" : "#cbd5e1" }}>🐉 Drache</button>}
                              <button onClick={()=>setCritWeapons(p=>({...p,[sp.id]:!p[sp.id]}))} title="Schaden bei kritischem Treffer (ohne Niederstreckung)" style={{ fontSize:12, padding:"4px 10px", borderRadius:10, cursor:"pointer", fontWeight:700,
                                background: crit ? "linear-gradient(135deg,#f87171,#b91c1c)" : "rgba(17,24,39,0.5)", border: crit ? "1px solid transparent" : "1px solid rgba(75,85,99,0.5)", color: crit ? "#fff" : "#cbd5e1" }}>⚡ Krit</button>
                              <span style={{ fontSize:10, alignSelf:"center", color:"#6b7280" }}>({w.stat.toUpperCase()}{w.magic?` · +${w.magic} Waffe`:""})</span>
                              {w.topple && <span style={{ fontSize:12, padding:"4px 10px", borderRadius:10, background:"rgba(192,132,252,0.1)", border:"1px solid rgba(192,132,252,0.3)", color:"#d8b4fe", fontWeight:700 }}>Umwerfen: KON SC {8 + (stats.proficiencyBonus||0) + mod}</span>}
                            </div>
                          );
                        })() : sp.infoOnly ? (
                          <span style={{ fontSize:11, padding:"4px 10px", borderRadius:10, background:"rgba(34,211,238,0.08)", border:"1px solid rgba(34,211,238,0.25)", color:"#67e8f9", fontWeight:600, letterSpacing:1, textTransform:"uppercase" }}>Passiv</span>
                        ) : sp.pool ? (
                          <div style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 10px", borderRadius:10, background:`rgba(52,211,153,0.07)`, border:`1px solid ${accent}55` }}>
                            <button onClick={()=>setPoolValue(sp.id,(sp.poolCurrent||0)-1)} style={{ width:28, height:28, borderRadius:6, border:`1px solid ${accent}55`, background:`${accent}1a`, color:accent, fontSize:16, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", lineHeight:1 }}>−</button>
                            <div style={{ display:"flex", alignItems:"baseline", gap:3 }}>
                              <input type="number" value={sp.poolCurrent??0} onChange={e=>setPoolValue(sp.id,parseInt(e.target.value)||0)}
                                style={{ width:56, fontSize:20, fontWeight:800, color: (sp.poolCurrent||0)<=Math.floor(sp.maxSlots*0.25)?"#f87171":(sp.poolCurrent||0)<=Math.floor(sp.maxSlots*0.5)?"#fbbf24":accent, background:"transparent", border:"none", textAlign:"center", outline:"none", MozAppearance:"textfield", padding:0 }}/>
                              <span style={{ fontSize:12, color:"#6b7280" }}>/ {sp.maxSlots}</span>
                            </div>
                            <button onClick={()=>setPoolValue(sp.id,(sp.poolCurrent||0)+1)} style={{ width:28, height:28, borderRadius:6, border:`1px solid ${accent}55`, background:`${accent}1a`, color:accent, fontSize:16, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", lineHeight:1 }}>+</button>
                          </div>
                        ) : (
                          sp.slots.map((a,i)=><SlotGem key={i} active={a} onClick={()=>toggleSSlot(sp.id,i)} size={40} color={sp.color}/>)
                        )}
                      </div>
                      {!sp.infoOnly && (<span style={{ display:"inline-flex", alignItems:"center", gap:4, fontSize:10, padding:"2px 7px", borderRadius:10, background:sp.restType==="short"?"rgba(120,53,15,0.3)":"rgba(30,58,138,0.3)", color:sp.restType==="short"?"#fcd34d":"#93c5fd", marginLeft:4 }}>
                        {sp.restType==="short"?<CoffeeIcon size={9}/>:<MoonIcon size={9}/>}
                        {sp.restType==="short"?" Kurz":" Lang"}
                      </span>)}
                    </div>
                    {/* Expandable description */}
                    {isOpen && sp.desc && (
                      <div style={{ marginTop:8, marginLeft:4, padding:"10px 14px", borderRadius:10, fontSize:12, color:"#bcc3cf", lineHeight:1.6, background:"rgba(255,255,255,0.03)", border:`1px solid rgba(255,255,255,0.05)`, borderLeft:`3px solid ${accent}`, animation:"fadeIn .2s" }}>
                        {sp.desc}
                        <button onClick={()=>setExpandedSpecial(null)} style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:4, marginTop:10, width:"100%", padding:8, borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", color:"#9ca3af" }}>
                          <XIcon size={12} color="#9ca3af"/> Schließen
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══ SPELL LIBRARY ═══ */}
        <section style={{ marginBottom:24 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16, flexWrap:"wrap", gap:8 }}>
            <h2 style={{ display:"flex", alignItems:"center", gap:8, color:"#fcd34d", fontWeight:600, fontSize:16, letterSpacing:1 }}>
              <BookIcon size={18} color="#fcd34d"/> Zauber-Bibliothek
            </h2>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ display:"flex", gap:4 }}>
                {["all","0","1","2"].map(l=>(
                  <button key={l} onClick={()=>setFilterLevel(l)} style={{ padding:"6px 12px", fontSize:12, fontWeight:600, borderRadius:8, cursor:"pointer", background:filterLevel===l?"rgba(251,191,36,0.2)":"rgba(31,41,55,0.4)", border:filterLevel===l?"1px solid rgba(251,191,36,0.3)":"1px solid rgba(75,85,99,0.3)", color:filterLevel===l?"#fcd34d":"#6b7280" }}>
                    {l==="all"?"Alle":l==="0"?"Cantrip":"Lvl "+l}
                  </button>
                ))}
              </div>
              <button onClick={()=>{setEditingSpell({...empty});setShowSpellForm(true);}} style={{ display:"flex", alignItems:"center", gap:4, padding:"6px 12px", fontSize:12, fontWeight:600, borderRadius:8, cursor:"pointer", background:"rgba(251,191,36,0.2)", border:"1px solid rgba(251,191,36,0.3)", color:"#fcd34d" }}>
                <PlusIcon size={14} color="#fcd34d"/> Neu
              </button>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {filtered.map(sp=>{
              const lc = sp.level===0?"107,114,128":sp.level===1?"251,191,36":"168,85,247";
              const dv = evaluateDice(sp.diceFormula, stats);
              return (
                <button key={sp.id} onClick={()=>{setSmiteOptions({precise:false,undead:false,curse:false,mark:false,dragon:false,crit:false,rank:1});setSelectedSpell(sp);}} className="chov"
                  style={{ textAlign:"left", borderRadius:16, overflow:"hidden", cursor:"pointer", background:"rgba(15,15,30,0.5)", border:"1px solid rgba(251,191,36,0.08)", padding:0, color:"inherit" }}>
                  <div style={{ height:120, width:"100%", display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden", background:sp.imageUrl?`url(${sp.imageUrl}) center/cover`:sp.theme||`linear-gradient(135deg, rgba(${lc},0.15), rgba(10,10,18,0.8))` }}>
                    {!sp.imageUrl && !sp.theme && <SparkleIcon size={36} color="rgba(107,114,128,0.3)"/>}
                    <div style={{ position:"absolute", top:8, right:8, display:"flex", gap:4 }}>
                      <span style={{ padding:"2px 8px", borderRadius:12, fontSize:11, fontWeight:700, background:sp.level===0?"rgba(75,85,99,0.8)":sp.level===1?"rgba(120,53,15,0.8)":"rgba(88,28,135,0.8)", color:sp.level===0?"#d1d5db":sp.level===1?"#fcd34d":"#d8b4fe" }}>
                        {sp.level===0?"Cantrip":"Lvl "+sp.level}
                      </span>
                      {sp.concentration && <span style={{ padding:"2px 8px", borderRadius:12, fontSize:11, fontWeight:700, background:"rgba(127,29,29,0.7)", color:"#fca5a5" }}>K</span>}
                    </div>
                    {sp.castingTime && <span style={{ position:"absolute", bottom:8, right:8, padding:"2px 8px", borderRadius:12, fontSize:11, fontWeight:700, letterSpacing:0.5, background:ctStyle(sp.castingTime).bg, color:ctStyle(sp.castingTime).fg, border:`1px solid ${ctStyle(sp.castingTime).fg}55` }}>{sp.castingTime}</span>}
                  </div>
                  <div style={{ padding:16 }}>
                    <h3 style={{ fontWeight:700, color:"#f3f4f6", fontSize:16, marginBottom:2 }}>{sp.name}</h3>
                    <p style={{ fontSize:11, color:"rgba(245,158,11,0.5)", textTransform:"uppercase", letterSpacing:2, marginBottom:8 }}>{sp.school}</p>
                    <p style={{ fontSize:13, color:"#9ca3af", lineHeight:1.5, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{sp.shortDesc}</p>
                    {dv && <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:8 }}>
                      <ZapIcon size={14} color="#fbbf24"/><span style={{ fontSize:12, fontWeight:700, color:"#fcd34d" }}>{dv}</span><span style={{ fontSize:11, color:"#6b7280" }}>{sp.diceNote}</span>
                    </div>}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* ═══ REST BUTTONS ═══ */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:40 }}>
        <div style={{ maxWidth:960, margin:"0 auto", padding:"16px 16px 20px", display:"flex", gap:12, background:"linear-gradient(to top, rgba(10,10,18,0.98) 60%, transparent)" }}>
          <button onClick={shortRest} className="chov" style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:8, padding:16, borderRadius:12, fontWeight:700, fontSize:16, cursor:"pointer", background:"linear-gradient(135deg, rgba(251,191,36,0.12), rgba(217,119,6,0.08))", border:"1px solid rgba(251,191,36,0.25)", color:"#fde68a" }}>
            <CoffeeIcon size={22} color="#fbbf24"/> Kurze Rast
          </button>
          <button onClick={longRest} className="chov" style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:8, padding:16, borderRadius:12, fontWeight:700, fontSize:16, cursor:"pointer", background:"linear-gradient(135deg, rgba(59,130,246,0.12), rgba(37,99,235,0.08))", border:"1px solid rgba(59,130,246,0.25)", color:"#bfdbfe" }}>
            <MoonIcon size={22} color="#60a5fa"/> Lange Rast
          </button>
        </div>
      </div>

      {/* ═══ DETAIL MODAL ═══ */}
      {selectedSpell && (
        <div style={{ position:"fixed", inset:0, zIndex:50, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }} onClick={()=>setSelectedSpell(null)}>
          <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.75)", backdropFilter:"blur(8px)" }}/>
          <div onClick={e=>e.stopPropagation()} style={{ position:"relative", width:"100%", maxWidth:480, maxHeight:"85vh", overflowY:"auto", WebkitOverflowScrolling:"touch", borderRadius:20, padding:24, animation:"fadeIn .3s", background:"linear-gradient(160deg, rgba(20,18,35,0.97), rgba(12,12,22,0.99))", border:"1px solid rgba(251,191,36,0.15)", boxShadow:"0 0 60px rgba(251,191,36,0.08)" }}>
            {/* Top close button - large touch target */}
            <button onClick={()=>setSelectedSpell(null)} style={{ position:"absolute", top:12, right:12, padding:"8px 14px", borderRadius:10, background:"rgba(31,41,55,0.8)", border:"1px solid rgba(75,85,99,0.4)", cursor:"pointer", display:"flex", alignItems:"center", gap:6, zIndex:2 }}>
              <XIcon size={16} color="#d1d5db"/>
              <span style={{ fontSize:13, fontWeight:600, color:"#d1d5db" }}>Zurück</span>
            </button>

            {(selectedSpell.imageUrl || selectedSpell.theme) && <div style={{ width:"100%", height:160, borderRadius:12, marginBottom:16, background:selectedSpell.imageUrl?`url(${selectedSpell.imageUrl}) center/cover`:selectedSpell.theme }}/>}

            <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:16, marginTop: (selectedSpell.imageUrl||selectedSpell.theme) ? 0 : 36 }}>
              <div style={{ flex:1 }}>
                <h2 style={{ fontSize:24, fontWeight:700, color:"#fde68a" }}>{selectedSpell.name}</h2>
                <p style={{ fontSize:13, color:"rgba(245,158,11,0.5)", textTransform:"uppercase", letterSpacing:2, marginTop:4 }}>{selectedSpell.school+" · "+(selectedSpell.level===0?"Cantrip":"Level "+selectedSpell.level)}</p>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button onClick={()=>{setEditingSpell({...selectedSpell});setShowSpellForm(true);setSelectedSpell(null);}} style={{ padding:10, borderRadius:8, background:"rgba(120,53,15,0.3)", border:"none", cursor:"pointer" }}><EditIcon size={18} color="#fbbf24"/></button>
                <button onClick={()=>deleteSpell(selectedSpell.id)} style={{ padding:10, borderRadius:8, background:"rgba(127,29,29,0.3)", border:"none", cursor:"pointer" }}><TrashIcon size={18} color="#f87171"/></button>
              </div>
            </div>

            {(()=>{const dv=evaluateDice(selectedSpell.diceFormula,stats); if(!dv) return null; return (
              <div style={{ marginBottom:16, padding:16, borderRadius:12, textAlign:"center", background:"linear-gradient(135deg, rgba(251,191,36,0.1), rgba(217,119,6,0.06))", border:"1px solid rgba(251,191,36,0.2)" }}>
                <p style={{ fontSize:11, color:"rgba(251,191,36,0.5)", textTransform:"uppercase", letterSpacing:3, marginBottom:4 }}>Würfel</p>
                <p style={{ fontSize:32, fontWeight:900, color:"#fcd34d", marginBottom:4 }}>{dv}</p>
                <p style={{ fontSize:13, color:"#9ca3af" }}>{selectedSpell.diceNote}</p>
              </div>
            );})()}

            {selectedSpell.name && selectedSpell.name.includes("Streitross") && <SteedBlock stats={stats}/>}

            {selectedSpell.name && selectedSpell.name.includes("Niederstreck") && (()=>{
              const smiteWeapons = preset.smite.weaponSelect ? specials.filter(x => x.weapon).map(x => ({ id:x.id, name:x.name.split(" — ").pop(), ...x.weapon })) : [];
              const smiteWeapon = smiteWeapons.find(w => w.id === smiteWeaponId) || smiteWeapons[0] || null;
              const s = computeSmite(selectedSpell, stats, smiteOptions, preset.smite, smiteWeapon);
              const weaponName = smiteWeapon ? smiteWeapon.name : "Langschwert";
              const Row = ({label, value, dim}) => (
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"4px 0", opacity: dim?0.5:1 }}>
                  <span style={{ fontSize:13, color:"#cbd5e1" }}>{label}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:"#fcd34d" }}>{value}</span>
                </div>
              );
              const Check = ({on, onClick, label, hint}) => (
                <button onClick={onClick} style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"10px 12px", borderRadius:10, cursor:"pointer", textAlign:"left",
                  background: on ? "rgba(251,191,36,0.12)" : "rgba(17,24,39,0.5)",
                  border: on ? "1px solid rgba(251,191,36,0.4)" : "1px solid rgba(75,85,99,0.4)", color:"inherit" }}>
                  <span style={{ width:22, height:22, minWidth:22, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center",
                    background: on ? "linear-gradient(135deg,#fbbf24,#d97706)" : "transparent",
                    border: on ? "none" : "1px solid rgba(107,114,128,0.6)" }}>
                    {on && <CheckIcon size={15} color="#1a1205"/>}
                  </span>
                  <span style={{ flex:1 }}>
                    <span style={{ display:"block", fontSize:14, fontWeight:600, color:"#f3f4f6" }}>{label}</span>
                    <span style={{ display:"block", fontSize:11, color:"#9ca3af" }}>{hint}</span>
                  </span>
                </button>
              );
              return (
                <div style={{ marginBottom:16, padding:16, borderRadius:12, background:"linear-gradient(135deg, rgba(217,119,6,0.12), rgba(120,53,15,0.08))", border:"1px solid rgba(251,191,36,0.25)" }}>
                  <p style={{ fontSize:11, color:"rgba(251,191,36,0.6)", textTransform:"uppercase", letterSpacing:3, marginBottom:6, textAlign:"center" }}>{smiteOptions.crit ? "Gesamtschaden bei Krit" : "Gesamtschaden bei Treffer"}</p>
                  <p style={{ fontSize:36, fontWeight:900, color: smiteOptions.crit ? "#fca5a5" : "#fde68a", textAlign:"center", marginBottom: smiteOptions.crit ? 4 : 12 }}>{smiteOptions.crit ? s.critFormula : s.formula}</p>
                  {smiteOptions.crit && s.critRoll && (
                    <p style={{ fontSize:13, color:"#fecaca", textAlign:"center", marginBottom:12 }}>Alle Würfel doppelt würfeln: <b>{s.critDice}</b> · dann <b>+{s.flat}</b> dazu</p>
                  )}
                  {smiteOptions.crit && !s.critRoll && (
                    <p style={{ fontSize:13, color:"#fecaca", textAlign:"center", marginBottom:12 }}>Würfeln: <b>{s.dice}</b> · dann <b>+{s.flat + s.critBonus}</b> dazu (davon +{s.critBonus} Krit-Bonus)</p>
                  )}
                  {smiteWeapons.length > 1 && (
                    <div style={{ display:"flex", gap:8, marginBottom:8 }}>
                      {smiteWeapons.map(w=>{ const on = smiteWeapon.id===w.id; return (
                        <button key={w.id} onClick={()=>setSmiteWeaponId(w.id)} style={{ flex:1, padding:"10px 12px", borderRadius:10, cursor:"pointer", fontSize:14, fontWeight:700,
                          background: on ? "linear-gradient(135deg,#67e8f9,#0891b2)" : "rgba(17,24,39,0.5)",
                          border: on ? "none" : "1px solid rgba(75,85,99,0.4)",
                          color: on ? "#06202a" : "#cbd5e1" }}>
                          {w.name} ({w.dice})
                        </button>
                      ); })}
                    </div>
                  )}
                  <div style={{ display:"flex", gap:8, marginBottom:8 }}>
                    {[1,2].map(rk=>(
                      <button key={rk} onClick={()=>setSmiteOptions(p=>({...p,rank:rk}))} style={{ flex:1, padding:"10px 12px", borderRadius:10, cursor:"pointer", fontSize:14, fontWeight:700,
                        background: smiteOptions.rank===rk ? "linear-gradient(135deg,#fbbf24,#d97706)" : "rgba(17,24,39,0.5)",
                        border: smiteOptions.rank===rk ? "none" : "1px solid rgba(75,85,99,0.4)",
                        color: smiteOptions.rank===rk ? "#1a1205" : "#cbd5e1" }}>
                        Rang {rk}
                      </button>
                    ))}
                  </div>
                  <div style={{ display:"flex", gap:8, marginBottom:12 }}>
                    {[{v:false,l:"Normal"},{v:true,l:"⚡ Krit"}].map(({v,l})=>(
                      <button key={l} onClick={()=>setSmiteOptions(p=>({...p,crit:v}))} style={{ flex:1, padding:"10px 12px", borderRadius:10, cursor:"pointer", fontSize:14, fontWeight:700,
                        background: smiteOptions.crit===v ? (v ? "linear-gradient(135deg,#f87171,#b91c1c)" : "linear-gradient(135deg,#e5e7eb,#9ca3af)") : "rgba(17,24,39,0.5)",
                        border: smiteOptions.crit===v ? "none" : "1px solid rgba(75,85,99,0.4)",
                        color: smiteOptions.crit===v ? (v ? "#fff" : "#111827") : "#cbd5e1" }}>
                        {l}
                      </button>
                    ))}
                  </div>
                  <div style={{ padding:"8px 12px", borderRadius:8, background:"rgba(0,0,0,0.25)", marginBottom:12 }}>
                    <Row label={`${weaponName} (1W${s.weaponDie}${s.weaponMagic ? ` +${s.weaponMagic}` : ""} +${s.weaponStatLabel})`} value={`1W${s.weaponDie} + ${s.weaponFlat}`}/>
                    <Row label={`Göttliche Niederstreckung (Rang ${smiteOptions.rank})`} value={`${s.smiteDice}W8`}/>
                    {preset.smite.precise !== false && <Row label="Präziser Schlag" value="+1W8" dim={!smiteOptions.precise}/>}
                    {preset.smite.curse && <Row label="Hexblade-Fluch" value={`+${stats.proficiencyBonus||0}`} dim={!smiteOptions.curse}/>}
                    {preset.smite.mark && <Row label="Mal des Jägers" value="+1W6" dim={!smiteOptions.mark}/>}
                    <Row label="Untot / Unhold" value="+1W8" dim={!smiteOptions.undead}/>
                    {smiteWeapon && smiteWeapon.dragon && <Row label={`Drache (${weaponName})`} value={`+${smiteWeapon.dragon}`} dim={!smiteOptions.dragon}/>}
                    {smiteOptions.crit && (s.critRoll ? <Row label="Krit (alle Würfel doppelt)" value={`+${s.dice}`}/> : <Row label="Krit-Bonus (max. Zusatzwürfel)" value={`+${s.critBonus}`}/>)}
                    <div style={{ height:1, background:"rgba(251,191,36,0.25)", margin:"6px 0" }}/>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"4px 0" }}>
                      <span style={{ fontSize:14, fontWeight:700, color:"#fde68a" }}>Gesamt würfeln</span>
                      <span style={{ fontSize:18, fontWeight:900, color: smiteOptions.crit ? "#fca5a5" : "#fde68a" }}>{smiteOptions.crit ? s.critFormula : s.formula}</span>
                    </div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                    {preset.smite.precise !== false && <Check on={smiteOptions.precise} onClick={()=>setSmiteOptions(p=>({...p,precise:!p.precise}))}
                      label="Präziser Schlag" hint="+1W8 Schaden (Ritter von Solamnia)"/>}
                    {preset.smite.curse && <Check on={smiteOptions.curse} onClick={()=>setSmiteOptions(p=>({...p,curse:!p.curse}))}
                      label="Hexblade-Fluch" hint={`+${stats.proficiencyBonus||0} Schaden (Übungsbonus), Krit auf 19–20`}/>}
                    {preset.smite.mark && <Check on={smiteOptions.mark} onClick={()=>setSmiteOptions(p=>({...p,mark:!p.mark}))}
                      label="Mal des Jägers" hint="+1W6 Schaden pro Waffentreffer"/>}
                    <Check on={smiteOptions.undead} onClick={()=>setSmiteOptions(p=>({...p,undead:!p.undead}))}
                      label="Ziel ist Untot / Unhold" hint="+1W8 Strahlungsschaden"/>
                    {smiteWeapon && smiteWeapon.dragon && <Check on={smiteOptions.dragon} onClick={()=>setSmiteOptions(p=>({...p,dragon:!p.dragon}))}
                      label="Ziel ist ein Drache" hint={`+${smiteWeapon.dragon} Schaden (${weaponName})`}/>}
                  </div>
                </div>
              );
            })()}

            <p style={{ color:"#d1d5db", lineHeight:1.7, marginBottom:16, fontSize:14 }}>{selectedSpell.fullDesc}</p>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
              {[{i:<ZapIcon size={14} color="#6b7280"/>,l:"Wirkzeit",v:selectedSpell.castingTime},{i:<MapPinIcon size={14} color="#6b7280"/>,l:"Reichweite",v:selectedSpell.range},{i:<ClockIcon size={14} color="#6b7280"/>,l:"Dauer",v:selectedSpell.duration},{i:<LayersIcon size={14} color="#6b7280"/>,l:"Komponenten",v:selectedSpell.components},{i:<AlertIcon size={14} color="#6b7280"/>,l:"Konzentration",v:selectedSpell.concentration?"Ja":"Nein"},...(selectedSpell.save?[{i:<ShieldIcon size={14} color="#fbbf24"/>,l:"Rettungswurf",v:`${selectedSpell.save} gegen SC ${stats.spellSaveDC}`,hl:true}]:[])].map(({i,l,v,hl})=>(
                <div key={l} style={{ padding:12, borderRadius:8, background:hl?"rgba(251,191,36,0.1)":"rgba(255,255,255,0.03)", border:hl?"1px solid rgba(251,191,36,0.35)":"1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>{i}<span style={{ fontSize:11, color:hl?"#fbbf24":"#6b7280" }}>{l}</span></div>
                  <span style={{ color:hl?"#fde68a":"#e5e7eb", fontWeight:hl?800:500, fontSize:hl?16:14 }}>{v||"—"}</span>
                </div>
              ))}
            </div>

            {/* Bottom close button - big touch target */}
            <button onClick={()=>setSelectedSpell(null)} style={{ width:"100%", padding:14, borderRadius:12, fontWeight:600, fontSize:15, cursor:"pointer", background:"rgba(31,41,55,0.5)", border:"1px solid rgba(75,85,99,0.3)", color:"#d1d5db", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
              <XIcon size={16} color="#d1d5db"/> Schließen
            </button>
          </div>
        </div>
      )}

      {showSpellForm && editingSpell && <SpellFormModal spell={editingSpell} isEdit={!!spells.find(s=>s.id===editingSpell.id)} onSave={saveSpell} onClose={()=>{setShowSpellForm(false);setEditingSpell(null);}}/>}
      {editingSpecial && <SpecialEditModal special={editingSpecial} onSave={saveSpecial} onClose={()=>setEditingSpecial(null)}/>}
    </div>
  );
}
