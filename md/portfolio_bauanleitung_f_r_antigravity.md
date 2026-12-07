# Portfolio-Website Spezifikation (THWS Vermessung & Geoinformatik)

> **Anweisung für die KI (Antigravity):** Erstelle auf Basis dieser Markdown-Datei eine moderne, professionelle Portfolio-Website (als Single-Page-Application / HTML-CSS-JS-Struktur). Das Design soll eine Mischung aus **„Case-Study-Grid“** und **„Split-Screen-Dashboard“** sein 

## 1. Über mich & Profil (Header / Sidebar)

* **Studiengang:** Bachelor of Engineering – Vermessung und Geoinformatik (B.Eng.)

* **Hochschule:** Technische Hochschule Würzburg-Schweinfurt (THWS)

* **Aktueller Stand:** 3. Semester

* **Fokus:** Geodätische Messtechnik, CAD-Planung, Geoinformationssysteme (GIS) & Python-Automatisierung

* **Ziel der Seite:** Bewerbungsportfolio & Studienabgabe zur Demonstration praktischer Projekte und methodischer Fachkompetenzen.

## 2. Fachliche Skills (Basierend auf dem THWS-Modulhandbuch, 1.–3. Semester)

*Diese Kompetenzen sollen übersichtlich (z. B. als filterbare Kategorien oder Kompetenz-Karten) auf der Website dargestellt werden:*

### Geodäsie & Vermessungstechnik

* **Vermessungskunde & Angewandte Vermessung:** Durchführung von Lage- und Höhenmessungen, Tachymetrie, Nivellement, Absteckung und Punktbestimmung im Feld.

* **Geodätische Mess- und Auswertetechniken:** Kalibrierung und Handhabung moderner geodätischer Instrumente (Totalstationen, Nivelliere, GNSS-Empfänger) sowie systematische Messdatenauswertung.

* **Vermessungstechnische Berechnungen:** Koordinatentransformationen, Polygonzugberechnung, Vorwärts-/Rückwärtsschnitt und trigonometrische Höhenbestimmung.

* **Ausgleichungsrechnung:** Fehlerlehre, Varianzfortpflanzung und Ausgleichung überbestimmter geodätischer Netze nach der Methode der kleinsten Quadrate.

### CAD, GIS & Fernerkundung

* **CAD (Vermessungsübungen und CAD I & II):** Erstellung und Bearbeitung technischer Zeichnungen, Lagepläne, Grundrisse und Bestandspläne mit professioneller Layerstruktur und Bemaßung.

* **Geoinformationssysteme (GIS) & Datenbanken:** Erfassung, Verwaltung, Analyse und Visualisierung von Geodaten; Entwurf relationaler Datenbankmodelle (SQL / ER-Modellierung).

* **Photogrammetrie und Fernerkundung:** Grundlagen der Bildmessung, Orientierung von Luftbildern, 3D-Objektrekonstruktion und Auswertung von Fernerkundungsdaten.

### Programmierung & Grundlagenwissenschaften

* **Objektorientierte Programmierung & Angewandte Informatik:** Softwareentwicklung (u. a. Python), Strukturierung von Algorithmen und Automatisierung geodätischer Berechnungen.

* **Mathematik I & II sowie Physik:** Lineare Algebra, Analysis, sphärische Trigonometrie und physikalische Grundlagen der Messtechnik (Wellenausbreitung, Optik).

* **Landmanagement I & Schlüsselqualifikationen:** Grundlagen der Bodenordnung, Katasterwesen sowie wissenschaftliches Arbeiten und Projektmanagement.

## 3. Portfolio-Projekte & Interaktive Funktionen

*Jedes Projekt soll als Karte im Grid erscheinen und beim Anklicken entweder ein Detail-Modal öffnen oder direkt die jeweilige Funktion (PDF-Viewer / Live-Rechner) bereitstellen.*

### Projekt 01: CAD-Konstruktion – Bürogrundriss

* **Kategorie / Tags:** `CAD · Technische Zeichnung · Architekturvermessung`

* **Kurzbeschreibung:** Selbstständig konstruierter, maßstabsgetreuer Grundriss eines Bürokomplexes inklusive Raumaufteilung, Bemaßung, Schraffuren und normgerechter Layer-Struktur.

* **Technische Umsetzung:**

  * Saubere Trennung von Wänden, Türen, Fenstern, Möblierung und Bemaßungslayern.

  * Export als druckfertiges Planlayout im PDF-Format.

* **Interaktive Funktion auf der Webseite:**

  * **PDF-Viewer-Integration:** Ein Button *„PDF-Plan ansehen“* öffnet die Datei `assets/buero-grundriss.pdf` direkt in einem eingebetteten `<iframe`>-Modal auf der Webseite (plus Download-Button).

### Projekt 02: Trigonometrische Höhenbestimmung (Python-Skript & Live-Rechner)

* **Kategorie / Tags:** `Python · Vermessungstechnische Berechnungen · Automatisierung`

* **Kurzbeschreibung:** Ein selbst entwickeltes Python-Skript zur präzisen Berechnung von Höhenunterschieden aus Schrägstrecken und Zenitwinkeln – inklusive Berücksichtigung von Instrumenten- und Zielhöhe sowie Erdkrümmung/Refraktion.

* **Technische Umsetzung:**

  * Automatisierte Berechnung des Höhenunterschieds $\Delta h$ nach der geodätischen Formel:
    

    $$
    \Delta h = S \cdot \cos(z) + i - t + \frac{1 - k}{2R} \cdot (S \cdot \sin(z))^2
    $$

  * *(Parameter:* $S$ *= Schrägstrecke,* $z$ *= Zenitwinkel in Gon,* $i$ *= Instrumentenhöhe,* $t$ *= Zielhöhe,* $k$ *= Refraktionskoeffizient,* $R$ *= Erdradius).*

* **Interaktive Funktion auf der Webseite:**

  * **Interaktiver Web-Rechner (Portierung des Python-Skripts):** Besucher können direkt auf der Website eigene Werte ($S$, $z$ in Gon, $i$, $t$, optional Erdkrümmung aktivieren/deaktivieren) eingeben und das Ergebnis live berechnen lassen.

  * **Quellcode-Ansicht:** Ein umschaltbarer Tab zeigt den originalen Python-Code mit Syntax-Highlighting und Download-Möglichkeit (`hoehenbestimmung.py`).

### Projekt 03: Bestandsaufnahme des Ringparks in CAD

* **Kategorie / Tags:** `CAD · Feldvermessung · Bestandsplan · THWS`

* **Kurzbeschreibung:** Vermessungstechnische Bestandsaufnahme eines Teilbereichs des Würzburger Ringparks – von der praktischen Datenerfassung im Gelände bis zur kartografischen Ausarbeitung in CAD.

* **Technische Umsetzung:**

  * Tachymetrische Aufnahme von Wegen, Vegetation (Bäumen), Böschungen und Stadtmobiliar im Rahmen der Vermessungsübungen an der THWS.

  * Datenübertragung, Punktcodierung und Ausarbeitung zu einem topografischen Bestandsplan mit korrekter Signaturen- und Höhenpunktdarstellung.

* **Interaktive Funktion auf der Webseite:**

  * **PDF-Viewer & Detailansicht:** Button *„Bestandsplan öffnen“* lädt `assets/ringpark-bestand.pdf` direkt in einer Vorschau (mit Zoom-Möglichkeit und Download-Link).

## 

## 5. Design- & UX-Vorgaben für Antigravity

1. 

2. **Interaktivität:**

   * Alle PDFs öffnen sich in einem sauberen **Modal-Fenster** (damit der Besucher die Seite nicht verlässt) und bieten zusätzlich einen „In neuem Tab öffnen / Download“-Button.

   * Der **Trigonometrische Höhenrechner** soll vorausgefüllte Beispielwerte enthalten, sodass man sofort auf *„Berechnen“* klicken kann, um ein Ergebnis zu sehen.

   * 

3. **Responsivität:** Optimiert für Desktop (Recruiter/Dozenten am PC) und Smartphone.

```


```