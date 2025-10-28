import { CONFIG } from "./config/index.js";
import { connectDB } from "./config/db.js";
import app from "./app.js";

const start = async () => {
    await connectDB();
    app.listen(CONFIG.PORT, () => {
        console.log(` Servidor en http://localhost:${CONFIG.PORT}`);
    });
};

start();
