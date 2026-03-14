const userAPI = require('./controller/user.controller');

class Route {
    constructor(app) { this.app = app; }

    appRoute() {
        this.app.post("/register", userAPI.register);
        this.app.post("/login", userAPI.login);
    }

    includeRoute() { this.appRoute(); }
}
module.exports = Route;