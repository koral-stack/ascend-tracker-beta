# id | display | distinct screen intention (DE); all data routes covered.
GROUPS={
'01 · Einstieg & Plan':[
('welcomeRC2','Home Hub','Eigenständiger Einstieg; Today ist der klare Primärweg, Train/Progress/Recover bleiben drei kurze Wege.'),
('today','Today','Tagesaufgabe zuerst, Kalender und echtes Readiness-Feedback darunter; keine dekorative Session-Beschriftung.'),
('library','Plan','Wochenkontext, persönliche Übungen, Suche und Farbkategorien; Auswahl funktioniert nach Kategorie und Text.'),
('planner','Weekly planner','Wochentage in einer editierbaren Liste; Sessionfarben am echten gewählten Workout, keine Farbcodierung für unbekannte Aktivitäten.'),
('weeksummary','Weekly summary','Ist-Werte und geplante Woche unterscheiden; Vergleich ohne vermeintlich verpasste Ziele.'),
('libstrength','Strength library','Vier Module als eine Pink-Familie; Namen, Dauer und Bewegungsanzahl bleiben unterscheidbar.'),
('libathletic','Athletic library','Beide Athletic-Module in Silk Pink; gleiche Hierarchie wie die anderen Kategorien.'),
('libcombat','Combat library','Berry Pink als Identität; Einzelsession steht im Fokus.'),
('librestore','Mobility & Core library','Zwei differenzierbare Matcha-Töne mit ausgeschriebener Kategorie.'),
('restorelib3','Recovery library','Direkter Zugriff zu Recovery-Modulen; bewusste Wiederverwendung des Kategorien-Layouts.'),
('personalWorkouts41','Personal workouts','Eigene Vorlagen getrennt vom Masterplan; Erstellen als Hauptaktion.'),
('workoutBuilder41','Workout builder','Geordnete Eingabefelder je Übung mit Ziel, Sätzen und Pause; nichts automatisch speichern.')
],
'02 · Exercise & Training':[
('exerciseLibrary33','Exercise Library','Kleine bewegungsspezifische Schemas in jeder Zeile, Name/Ausrüstung gut scanbar; Suche und Filter bleiben.'),
('exerciseGuide33','Exercise profile · Bird Dog','Beschriftete Phasen, genauer schriftlicher Ablauf, Form-Check, Fehler; externe Quellen als Referenz, keine KI-Formgarantie.'),
('exerciseGuide33:swing','Exercise profile · KB Swing','Variante eindeutig benennen; vorhandener externer Videolink getrennt von schematischer Grafik.'),
('customExercise33','Add exercise','Persönliche Bewegungen sauber von redaktionellen Anleitungen abgrenzen.'),
('train','Train · empty','Ohne aktive Einheit keine leeren Eingabemasken; primär Plan öffnen oder Aktivität nachtragen.'),
('live','Live workout','Übungsname, Vorleistung, tatsächliche Satzwerte und feste Log-Aktion priorisieren.'),
('live:focus','Live · Focus','Sekundäre Informationen reduzieren; tatsächliche Daten und Bedienelemente bleiben.'),
('live:timer','Live · timer','Timer bleibt getrennt; CTA und Timer überlappen nicht.'),
('swap33','Exercise swap','Alternativen und konkrete Zielparameter getrennt auswählen; bereits geloggte Sätze bleiben erhalten.'),
('finish','Finish workout','Session-Auswertung und tatsächliche Angaben bestätigen, bevor sie gespeichert werden.'),
],
'03 · Workout previews':[
('preview:'+k,n,'Einrichten von Zeit, Modus und Impact; Übungsminiaturen, Satzschema und geschätzte Dauer. Kategorie '+c+'.')
for k,n,c in [('foundation','FOUNDATION','Strength'),('ascent','ASCENT','Strength'),('sculpt','SCULPT','Strength'),('elevate','ELEVATE','Strength'),('ignition','IGNITION','Athletic'),('momentum','MOMENTUM','Athletic'),('strike','STRIKE','Combat'),('restore-a','RESTORE A','Mobility'),('restore-b','RESTORE B','Mobility'),('restore-c','RESTORE C','Mobility'),('home-core','HOME CORE','Core')]
],
'04 · Journal & Recovery':[
('history','Training journal','Tatsächliche Workouts mit vollflächig dezent getönter Karte, Kategorie-Chip und Dauer/RPE/Load.'),
('journal4','Session details','Farbidentität aus dem tatsächlichen Record; einzelne Satzdaten, Bearbeiten und Klassifizierung.'),
('journal4:run','Run details','Matcha für Running; Distanz/Tempo getrennt von Satzmetriken.'),
('journal4:community','Community details','Farbe aus der aufgezeichneten Kategorie, nicht aus Community als Schlagwort; ursprüngliche Stationen bleiben.'),
('edit-session','Edit session','Bestehende Logdaten sichtbar bearbeiten; Änderung klar bestätigen.'),
('edit-run','Edit run','Laufdaten und Datum unabhängig editierbar, keine automatische Änderung anderer Records.'),
('edit-community','Edit community','Vorhandene Aktivität nachtragen/ändern; keine falsche Zuordnung zur geplanten Session.'),
('run','Log run','Distanz und Dauer zuerst; optionale Angaben bleiben optional.'),
('community','Community log · details','Kategorie und tatsächliche Belastung erfassen, Ersatz statt Doppelzählung.'),
('community:stations','Community log · stations','Einzelstationen in geordneten Feldern erfassen.'),
('community:review','Community log · review','Vor dem Speichern die realen Angaben und eventuellen Ersatz prüfen.'),
('restore','Recover','Readiness sichtbar, Mobility und Core mit eigenen Varianten, Recovery-Details sekundär.'),
('checkin','Daily check-in','Selbstauskunft ohne erfundene Werte; optionales Feedback und Beschwerden getrennt.'),
('recovery3','Recovery trends','Datierten Verlauf zeigen; fehlende Werte bleiben fehlend.')
],
'05 · Performance':[
('progress','Progress','Strength und Skills in Pink, Running Matcha, aggregierte Metriken neutral; echte Kennzahlen statt Dekoration.'),
('strength3','Strength analytics','Vergleichbare Sätze und Geräte-Kontext; Verlauf statt beliebiger PR-Erzeugung.'),
('skills3','Calisthenics','Skill-Übersicht und tatsächliche Versuche; kein automatisches Mastery.'),
('running3','Running analytics','Distanz, Dauer und Pace; getrennte Ausdauerfarbe.'),
('workload3','Workload','Zeitraum und Kennzahl direkt umschaltbar; Gesamtlast neutral.'),
('breakdown3','Weekly breakdown','Kennzahlen und Kategorien je Woche; fehlende RPE nicht als Null interpretieren.'),
('bodyweight3','Bodyweight trend','Nur dokumentierte Messpunkte; neutraler, wertungsfreier Verlauf.'),
('reviews3','Performance reviews','Wochen- und Saison-Zusammenfassung; klare Trennung der Zeiträume.'),
('baseline3','Athlete baseline','Referenzwerte getrennt vom tatsächlichen Log; keine PR-Gleichsetzung.'),
('skills','Skill tree','Fortschritt nach Bewegungsfamilien; klar unterscheidbare Zustände.'),
('skillattempt4','Skill attempt','Konkrete Skill-Variante und Metrik; tatsächlich gemessene Leistung eintragen.'),
('roadmap4','Skill roadmap','Originale Skill-Roadmap, Fokus auf Wiederfinden statt künstlicher Freischaltung.')
],
'06 · Skill pathways':[
('branch4_'+k,k.title(),'Eigener Skill-Zweig: Status pro Bewegung aktualisieren, mit identischem Muster und Zurück zur Gesamt-Roadmap.')
for k in ['PULL','PUSH','HANDSTAND','CORE','FRONT LEVER','BACK LEVER','PLANCHE','LOWER','HUMAN FLAG']
],
'07 · Journey & Milestones':[
('journeyRC2','Athlete Journey','Saisonphase als Hero, 12 Kalenderwochen, tatsächliche Aktivität und Skill-Pfade; Medaillen sichtbar nebeneinander.'),
('milestones4','Milestones · collection','Erreichte Medaillen mit Materialtiefe; verschlossene Ziele ruhig, klare Kriterien und Datum soweit bekannt.'),
('achievementReveal36','Achievement reveal','Einzelnes grosses Medaillon und Grund der Anerkennung; keine erzwungene Animation oder Trainingstargets.'),
('achievementPrefs36','Achievement preferences','Sound/Vibration getrennt und optional; keine Störung beim Tracking.'),
('seasonReflection36','Season reflection','Reflexion statt Pflichtziel; vorgesehenes Zeitfenster klar anzeigen.')
],
'08 · Account & System':[
('more','Settings hub','Systemfunktionen getrennt von Training, klare Untergruppen und Home-Zugang.'),
('settings3','Preferences','Training, Audio, Saison und Darstellung als kurze Pfade.'),
('appearance4','Appearance','Theme-Wechsel und sechs verbindliche Farbfamilien; Light- und Dark-Tokens.'),
('workoutprefs3','Workout preferences','Verhalten des Trackers mit eindeutig benannten Optionen, keine Farbwirkung auf Werte.'),
('audio3','Audio & Voice','Regler und Testfunktion ohne Einfluss auf Trainingsdaten.'),
('season3','Season & targets','Saisondatum und persönliche Ziele bewusst bearbeiten.'),
('equipment4','Equipment profiles','Geräte, Widerstandsbänder und Konventionen zur vergleichbaren Protokollierung.'),
('profile3','Athlete profile','Referenzdaten, Ziele und Körpergewicht getrennt gruppiert.'),
('backup3','Data & Backup','Datenexport und -import ausdrücklich, keine Cloud-Synchronisierung suggerieren.'),
('coach35','AI Coach','Coach-Snapshot und übernommene Empfehlungen; nur lokale Daten.'),
('manual-plan35','Manual plan changes','Vorschau manueller Anpassungen; Masterplan bleibt unverändert.'),
],
'09 · Help & information':[
('guide3','Training guide','Grundsätze und Trainingsstruktur lesbar gegliedert, keine Ablenkung vom Training.'),
('about3','About ASCEND','Version, Installation, Datenschutz und rechtliche Infos.'),
('install3','Installation & offline','Offline-Funktion und Installation, keine irreführende Cloud-Anzeige.'),
('privacy3','Privacy & data','Lokale Speicherung verständlich darstellen; keine versteckte Datenübertragung.'),
('legal3','Legal notice','Platzhalter kenntlich lassen; keine erfundenen Publisher-Daten.'),
('credits3','Changelog & licences','Versionshistorie und Medienherkunft transparent; Lizenzen unverändert erhalten.')
]}

# R2 scope: carry over accepted screens, add new interactive states and only revised notes.
GROUPS['01 · Einstieg & Plan'] += [('workoutBuilder41:picker','Movement picker','Durchsuchbare Bildliste im Sheet; die bisherige Eingabe bleibt erhalten.')]
GROUPS['02 · Exercise & Training'] += [('exerciseLibrary33:muscles','Muscle map','Vorder- und Rückansicht mit Mehrfachauswahl und standardisierten Muskelgruppen. Anatomische Orientierung, keine medizinische Grafik.'),('live:video','Live · technique video','Video-Hilfe bei vorhandener Referenz, ohne den laufenden Satz zu verlassen.')]
GROUPS['03 · Workout previews'] += [('preview:'+k,n,'Separate sanfte optionale Recovery-Routine, nicht automatisch eingeplant.') for k,n in [('recovery-downshift','DOWNSHIFT'),('recovery-desk-reset','DESK RESET'),('recovery-leg-reset','LEG RESET')]]
R2_NOTES={
 'weeksummary':'Farbcodierte Aktivitätsminuten pro Tag und tatsächlicher Trainingsmix.',
 'libstrength':'Kurzer Kategorietext: Kraft und Progression.',
 'libathletic':'Kurzer Kategorietext: Speed, Power, Koordination.',
 'libcombat':'Kurzer Kategorietext: Technik, Footwork, Kondition.',
 'librestore':'Eindeutige Untertitel für die drei unveränderten Restore-Programme; kurze Beschreibung.',
 'restorelib3':'Drei eigenständige sanfte Routinen für Atmung, Schreibtisch und Beine; nicht zusätzlich verpflichtend.',
 'personalWorkouts41':'Kategorie und Planerzuordnung, mit Bestätigung bei Ersatz eines Tagesplans.',
 'workoutBuilder41':'Bewegungsauswahl mit Bild und Suche, Textliste bleibt optional.',
 'exerciseLibrary33':'Muskelgruppen per Körperkarte und Mehrfachauswahl, case-insensitive Filterung.',
 'exerciseGuide33':'Video zuerst: HSS Bird Dog, mit konkreten schriftlichen Formhinweisen; Quelle statt redundanter History.',
 'exerciseGuide33:swing':'Video zuerst: StrongFirst Swing Basics; konkrete Formhinweise, keine Piktogramme im Profil.',
 'live':'Aufklappbare Technik-Hilfe, redundanter Bestätigungstext entfernt.',
 'edit-run':'Pace wird aus Distanz und Zeit berechnet; Strava-Verbindung als nicht verbunden markiert.',
 'run':'Live berechnete Pace; Verbindungsentwurf mit Strava und NRC, keine simulierte Synchronisierung.',
 'checkin':'Eingabe getrennt von Verlauf; eigener Recovery Tracker als Link.',
 'recovery3':'14-Tage Habit-Ansicht und datierte Verlaufswerte, ohne Streak-Druck.',
 'strength3':'Notwendige Daten und Vergleichbarkeit behalten, Methodenhinweise zusammenfalten.',
 'skills3':'Organischer Skill-Garten wächst ausschließlich mit bestätigten Skills.',
 'running3':'Zeitraumauswahl, Distanz, gewichtete Durchschnittspace, Wochenbalken und Laufliste, ohne erfundene GPS-Splits.',
 'reviews3':'Visuelle Wochen- und Saison-Karten inklusive Trainingsrhythmus und Mix.',
 'skills':'Wachsender Garten und kompakte Skill-Pfade.',
 'skillattempt4':'Texte reduziert; gemessene Leistung bleibt erforderlich.',
 'roadmap4':'Mobile Pfadübersicht, kompakte visuelle Karten statt Textwänden.',
 'guide3':'Als nachrangige Hilfe unter About erhalten, nicht im Settings-Hub.',
 'install3':'Unter Hilfe in About erreichbar, damit Offline-Installation supportbar bleibt.',
 'credits3':'Unter Version & Lizenzen in About; Attribution bleibt erhalten.'
}
for g,items in GROUPS.items():
 GROUPS[g]=[(k,n,R2_NOTES.get(k,'Bewegungsspezifische vorhandene Miniaturen, sonst gekennzeichnetes Pfad-Symbol. Status bleibt manuell.' if k.startswith('branch4_') else d)) for k,n,d in items]

GROUPS['05 · Performance'] += [('skills:seed','Skill garden · Seedling','Startzustand ohne bestätigte Skills; kleine Pflanze ohne Streak.'),('skills:canopy','Skill garden · Canopy','Grosser Baum bei vielen bestätigten Skills; exemplarischer, fiktiver Zustand.')]
R3_NOTES={
 'exerciseLibrary33:muscles':'Anatomisch proportionierte weibliche Vorder- und Rückansicht, interaktive Muskelregionen mit Matcha/Pink. Mehrfachauswahl bleibt erhalten. MIT-Körpergrafik.',
 'skills:canopy':'Asymmetrischer, organisch verzweigter Baum mit holzigem Stamm, feinen Matcha-Blattgruppen und auf tatsächlich bestätigten Skills basierender Krone. Seedling und Sprout bleiben unverändert.'
}
for g,items in GROUPS.items():
 GROUPS[g]=[(k,n,R3_NOTES.get(k,'Eigene bewegungsspezifische Illustrationen und eigener Technikaufruf pro Skill. Die externen Video-/Demonstrationsreferenzen öffnen die Originalquelle; Status bleibt manuell. Illustration dient der Orientierung, nicht der Formanleitung.' if k.startswith('branch4_') else d)) for k,n,d in items]
GROUPS['06 · Skill pathways'] += [
 ('branch4_PULL:technique','Pull · technique detail','Beispiel für das neue Detail-Sheet: individuelle Illustration, passende Originalreferenz und klare Trennung von Orientierung und Technik.'),
 ('branch4_FRONT LEVER:technique','Front Lever · technique detail','Beispiel einer fortgeschrittenen Bewegung: Originalquelle online öffnen, individuelle Freigabe und Technikprüfung bleiben erforderlich.')
]
