const eventModel = require('../model/event.model');

class EventController {
    async createEvent(req, res) {
        try {
            const { name, date, capacity } = req.body;
            if (!name || !date || !capacity)
                return res.status(400).json({ message: "All fields required" });

            const event = await eventModel.createEvent({ name, date, capacity });
            res.status(201).json({ message: "Event created", result: event });
        } catch (error) {
            res.status(500).json({ message: "Something went wrong" });
        }
    }

    async getAllEvents(req, res) {
        try {
            const events = await eventModel.getAllEvents(req.query);
            res.status(200).json({ message: "Events list", result: events });
        } catch (error) {
            res.status(500).json({ message: "Something went wrong" });
        }
    }

    async updateEvent(req, res) {
        try {
            const result = await eventModel.updateEvent(req.params.id, req.body);
            if (!result) return res.status(404).json({ message: "Event not found" });
            res.status(200).json({ message: "Event updated", result });
        } catch (error) {
            res.status(500).json({ message: "Something went wrong" });
        }
    }

    async deleteEvent(req, res) {
        try {
            await eventModel.deleteEvent(req.params.id);
            res.status(200).json({ message: "Event deleted" });
        } catch (error) {
            res.status(500).json({ message: "Something went wrong" });
        }
    }
}
module.exports = new EventController();