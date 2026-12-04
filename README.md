# PassGen — password per dominio

PWA statica: password master + dominio (+ username, contatore) → password deterministica.
PBKDF2-SHA256 600.000 iterazioni + HMAC-SHA256, tutto nel browser, nessun dato inviato.
App: https://piercolone.github.io/passgen/

## Algoritmo v1 (non modificare)
`generate()`, il salt `dpg-v1|dominio|username|contatore` e le classi di caratteri restano fissi:
cambiarli cambia tutte le password.

Valori di controllo (contatore 1, 20 caratteri, tutte le classi):
| master | sito | username | contatore | password |
|---|---|---|---|---|
| `test` | `amazon.it` | — | 1 | `_eCi_5H$Vso5xeRzXVLT` |
| `test` | `amazon.it` | `mario@x.it` | 3 | `h@4Os1NuZYcpDedvyKY#` |
| `test` | `amazon.it` | `anna@x.it` | 1 | `%Z3?rnGL$@4P%k1GFN&3` |

Impronta della master `test`: `66EMQ-E0AC5`.

## Dominio
Analisi con `URL` e riduzione al dominio registrabile secondo la Public Suffix List
(sezioni ICANN e PRIVATE, domini internazionali in punycode). Aggiornare la lista:

```
git clone --depth 1 https://github.com/publicsuffix/list /tmp/psl
node tools/build-psl.mjs /tmp/psl/public_suffix_list.dat AAAA-MM-GG
```
poi incrementare `CACHE` in `sw.js`. Un aggiornamento della lista può cambiare il dominio
(e quindi la password) solo per siti ospitati su suffissi appena aggiunti.

## Profili
Salvati in `localStorage` con chiave `dominio|username|modalità` (r = registrabile, h = host completo):
solo contatore, lunghezza e classi. Mai password né master.
