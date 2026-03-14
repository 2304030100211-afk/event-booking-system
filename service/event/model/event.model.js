const eventSchema = require('./event.schema');

class EventModel {
    createEvent(data) {
        return new Promise(async (resolve, reject) => {
            try {
                data.availableSeats = data.capacity;
                const event = new eventSchema(data);
                resolve(await event.save());
            } catch (error) { reject(error); }
        });
    }

    getAllEvents(query) {
        return new Promise(async (resolve, reject) => {
            try {
                const { start, end, page = 1, limit = 10 } = query;
                let filter = { is_deleted: false };

                // Date range filter
                if (start && end) {
                    filter.date = { $gte: new Date(start), $lte: new Date(end) };
                }

                const skip = (page - 1) * limit;
                const events = await eventSchema.find(filter)
                    .skip(skip)
                    .limit(parseInt(limit));
                resolve(events);
            } catch (error) { reject(error); }
        });
    }

    updateEvent(id, data) {
        return new Promise(async (resolve, reject) => {
            try {
                resolve(await eventSchema.findByIdAndUpdate(
                    id, { $set: data }, { new: true }
                ));
            } catch (error) { reject(error); }
        });
    }

    deleteEvent(id) {
        return new Promise(async (resolve, reject) => {
            try {
                resolve(await eventSchema.updateOne(
                    { _id: id }, { $set: { is_deleted: true } }
                ));
            } catch (error) { reject(error); }
        });
    }
}
module.exports = new EventModel();