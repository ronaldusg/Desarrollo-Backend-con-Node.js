import http from 'node:http';
import {PORT, ROOMS_FILE, RES_FILE} from './src/config.js';
import { ensureFile } from './src/utils.js';
import { router } from './src/router.js';
import { send } from './src/utils.js';

(async () => {
    await ensureFile(
        ROOMS_FILE,
        [
            { "id": "r-101", "name": "Sala Azul", "capacity": 6 },
            { "id": "r-102", "name": "Sala Verde", "capacity": 10 },
            { "id": "r-201", "name": "Sala Naranja", "capacity": 4 }
        ]
    );
     await ensureFile(RES_FILE, []);

     http.createServer(async (req, res) => {
        try {
            await router(req, res);
        } catch (err) {
            console.log(err);
            send(res, 500, { "content-type": 'application/json' }); 
        }
    }).listen(PORT, () => {
        console.log(`Listening http://localhost:${PORT}`);
        console.log("Para salir pulsa control C");
    });
})();
