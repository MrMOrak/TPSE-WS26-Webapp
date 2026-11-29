# Dashboard template

## Usage

# Frontend – Komponenten und MUI-Template

## 1. Ziel und Grundidee

Für die Entwicklung des Frontends verwenden wir ein MUI-Dashboard-Template als Ausgangspunkt.

Das Template stellt uns bereits verschiedene UI-Komponenten, Layouts und Design-Elemente zur Verfügung. Diese können wir als Grundlage für unsere eigene Anwendung, den Research Hub, verwenden.#

Wir unterscheiden dabei zwischen:

- **MUI-Template:** Ursprüngliche Komponenten, die als Vorlage und Referenz dienen.
- **Eigene Komponenten:** Komponenten, die wir für den Research Hub übernehmen, anpassen oder neu entwickeln.
- **Tests:** Zu jeder eigenen Komponente werden passende Tests erstellt.

Ziel ist es, eine übersichtliche und wartbare Komponentenstruktur aufzubauen, die unabhängig vom ursprünglichen Template funktioniert.

## 2. Ordnerstruktur

Die geplante Struktur des Frontends sieht folgendermaßen aus:

```text
WebApp/
│
├── app/
│   ├── components/
│   │   ├── Navigationbar/
│   │   │   ├── Navigationbar.tsx
│   │   │   └── Navigationbar.test.tsx
│   │   │
│   │   ├── Searchbar/
│   │   │   ├── Searchbar.tsx
│   │   │   └── Searchbar.test.tsx
│   │   │
│   │   └── ...
│   │
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── dashboard/                  # Ursprüngliches MUI-Template
│   ├── components/
│   ├── internals/
│   ├── theme/
│   └── Dashboard.tsx
│
├── shared-theme/               # Gemeinsame Theme-Konfiguration
│
├── public/
│
├── package.json
├── package-lock.json
├── vitest.config.ts
└── vitest.setup.ts
```

### Aufgaben der Ordner

| Ordner | Zweck |
|---|---|
| `app/` | Next.js-Anwendungsstruktur und Seiten |
| `app/components/` | Eigene, tatsächlich verwendete Komponenten |
| `dashboard/` | Ursprüngliche Komponenten des MUI-Templates |
| `shared-theme/` | Gemeinsame Theme- und Design-Konfiguration |
| `public/` | Statische Dateien wie Bilder und Icons |

Die Struktur kann im Laufe der Entwicklung erweitert werden.

## 3. Vorgehensweise bei der Verwendung von Template-Komponenten

Wenn wir eine Komponente aus dem MUI-Template für den Research Hub benötigen, gehen wir folgendermaßen vor:

1. **Passende Komponente suchen**

   Zunächst prüfen wir, ob das MUI-Template bereits eine Komponente enthält, die unseren Anforderungen entspricht.

2. **Komponente übernehmen**

   Wir übernehmen die benötigte Komponente in einen eigenen Ordner unter `app/components/`.

3. **Anforderungen anpassen**

   Wir passen die Komponente an das Design und die funktionalen Anforderungen des Research Hubs an.

   Dazu gehören beispielsweise:
   - Anpassung von Texten und Beschriftungen
   - Verwendung unserer eigenen Daten
   - Anpassung des Layouts
   - Integration der benötigten Funktionen

4. **Tests erstellen**

   Für jede eigene Komponente wird eine passende Testdatei angelegt.

5. **In die Anwendung integrieren**

   Die Komponente wird anschließend in die entsprechende Seite oder übergeordnete Komponente eingebunden.

### Beispiel

Wir möchten die Suchfunktion des MUI-Templates für die Dateisuche verwenden.

Aus der ursprünglichen Vorlage übernehmen wir die benötigte Komponente und entwickeln daraus unsere eigene `Searchbar`.

Die Struktur sieht anschließend so aus:

```text
app/
└── components/
    └── Searchbar/
        ├── Searchbar.tsx
        └── Searchbar.test.tsx
```

**Wichtig:** Wir übernehmen nur die Komponenten, die wir tatsächlich benötigen. Nicht verwendete Template-Komponenten bleiben zunächst im ursprünglichen Template-Ordner.

## 4. Tests für eigene Komponenten

Für das Testen verwenden wir **Vitest** und **React Testing Library**.

Jede eigene Komponente erhält eine passende Testdatei. Diese liegt direkt neben der Komponente und trägt den Namen der Komponente mit dem Zusatz `.test.tsx`.

Beispiel:

```text
Searchbar/
├── Searchbar.tsx
└── Searchbar.test.tsx
```

### Was sollte getestet werden?

Je nach Funktion der Komponente prüfen wir beispielsweise:

- Wird die Komponente korrekt dargestellt?
- Werden die erwarteten Inhalte angezeigt?
- Funktionieren Buttons und Eingabefelder?
- Werden die richtigen Aktionen ausgeführt?
- Werden unterschiedliche Zustände korrekt dargestellt?

Nicht jede rein visuelle Unterkomponente benötigt zwingend einen eigenen Test. Der Schwerpunkt liegt auf den wichtigen Funktionen und dem Verhalten der Anwendung.

### Beispiel für einen einfachen Test

```tsx
import { render, screen } from '@testing-library/react';
import { Searchbar } from './Searchbar';

describe('Searchbar', () => {
  it('zeigt das Suchfeld an', () => {
    render(<Searchbar />);

    expect(
      screen.getByPlaceholderText('Suchen...')
    ).toBeInTheDocument();
  });
});
```

Das Beispiel dient als Orientierung. Die konkreten Tests richten sich nach der jeweiligen Komponente.


## 5. Geplante Entfernung des ursprünglichen Templates

Das ursprüngliche MUI-Template bleibt während der Entwicklung zunächst im Projekt erhalten.

Es dient als Referenz und ermöglicht uns, bei Bedarf weitere Komponenten oder Design-Elemente zu übernehmen.

Vor dem Projektabschluss soll der ursprüngliche Ordner `dashboard/` entfernt werden.

Dafür müssen folgende Voraussetzungen erfüllt sein:

- Alle benötigten Komponenten wurden übernommen oder eigenständig implementiert.
- Es bestehen keine aktiven Imports aus `dashboard/` mehr.
- Benötigte Styles, Theme-Konfigurationen und Hilfsfunktionen sind weiterhin verfügbar.
- Die Anwendung funktioniert auch ohne den ursprünglichen Template-Ordner.

Nach dem Entfernen führen wir erneut folgende Prüfungen aus:

```powershell
npm run lint
npm run test
npm run test:coverage
npm run build
```

Die Entfernung des Templates wird in einem eigenen Git-Commit dokumentiert.
