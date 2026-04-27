# MappaBack — Frontend

Applicazione web in Next.js per la visualizzazione geografica dei comuni della provincia di Trapani e la gestione degli operatori sanitari.

## Stack

- **Next.js 16** (App Router)
- **React-Leaflet v5** per la mappa interattiva
- **Tailwind CSS v4**
- **SWR** per il fetching dei dati
- **Turf.js** per operazioni geometriche
- **JWT** salvato in localStorage + cookie per autenticazione

## Prerequisiti

- Node.js 18+
- pnpm
- Backend MappaBack in esecuzione

## Installazione

```bash
pnpm install
cp .env.example .env.local
# Modifica .env.local con l'URL del backend
```

## Variabili d'ambiente

| Variabile | Descrizione |
|-----------|-------------|
| `NEXT_PUBLIC_API_URL` | URL del backend NestJS, es. `http://localhost:3000` |

## Avvio

```bash
# Sviluppo
pnpm dev

# Produzione
pnpm build
pnpm start
```

## Funzionalità

- **Mappa** (`/`) — visualizzazione comuni colorati per distretto sanitario, tooltip con nome comune al passaggio del mouse, selezione con dettaglio operatori assegnati
- **Operatori** (`/operatori`) — tabella con ricerca, aggiunta, modifica ed eliminazione operatori; gestione categorie
- **Login** (`/login`) — autenticazione con JWT; tutte le route sono protette e richiedono il login

## Distretti sanitari

I comuni sono colorati in base al distretto di appartenenza:

| Distretto | Colore |
|-----------|--------|
| 50 – Trapani | Rosso |
| 51 – Marsala | Verde |
| 52 – Mazara del Vallo | Viola |
| 53 – Pantelleria | Ambra |
| 54 – Castelvetrano | Ciano |
| 55 – Alcamo | Rosa |
