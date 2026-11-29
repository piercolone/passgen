# PassGen — password per dominio

PWA statica: password master + dominio (+ username, contatore) → password deterministica.
PBKDF2-SHA256 600.000 iterazioni + HMAC-SHA256, tutto nel browser, nessun dato inviato.

Algoritmo **v1**: non modificare `generate()`, `domain()` o il salt `dpg-v1|…`, altrimenti cambiano tutte le password.

Valori di controllo (master `test`, contatore 1, 20 caratteri, tutte le classi):
- `amazon.it` → `_eCi_5H$Vso5xeRzXVLT`
