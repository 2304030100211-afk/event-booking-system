const eventAPI = require('./controller/event.controller');
const authMiddleware = require('../../middleware/auth.middleware');

class Route {
    constructor(app) { this.app = app; }

    appRoute() {
        this.app.post("/events", authMiddleware, eventAPI.createEvent);
        this.app.get("/events", authMiddleware, eventAPI.getAllEvents);
        this.app.put("/events/:id", authMiddleware, eventAPI.updateEvent);
        this.app.delete("/events/:id", authMiddleware, eventAPI.deleteEvent);
    }

    includeRoute() { this.appRoute(); }
}
module.exports = Route;