const userSchema = require('./user.schema');

class UserModel {
    createUser(data) {
        return new Promise(async (resolve, reject) => {
            try {
                const existing = await userSchema.findOne({ email: data.email });
                if (existing) return reject({ status: 400, message: "Email already exists" });
                const user = new userSchema(data);
                resolve(await user.save());
            } catch (error) { reject(error); }
        });
    }

    findByEmail(email) {
        return new Promise(async (resolve, reject) => {
            try {
                resolve(await userSchema.findOne({ email, is_deleted: false }));
            } catch (error) { reject(error); }
        });
    }

    updateToken(id, token) {
        return new Promise(async (resolve, reject) => {
            try {
                resolve(await userSchema.updateOne({ _id: id }, { $set: { token } }));
            } catch (error) { reject(error); }
        });
    }
}
module.exports = new UserModel();