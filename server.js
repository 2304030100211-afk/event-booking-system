const express = require('express');
const cors = require('cors');
const db = require('./config/db');

class Server {
    constructor() {
        this.app = express();
        this.app.use(express.json());
        this.app.use(cors());
    }

    includeRoutes() {
        const UserRoute = require('./service/user/route');
        const EventRoute = require('./service/event/route');
        new UserRoute(this.app).includeRoute();
        new EventRoute(this.app).includeRoute();
    }

    async startServer() {
        await db();
        this.includeRoutes();
        const port = process.env.PORT || 3000;
        this.app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    }
}
module.exports = new Server();