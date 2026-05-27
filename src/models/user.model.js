
class UserModel {
    constructor(id, name, email, password) {
        this.id = id;          // String (timestamp único)
        this.name = name;      // String
        this.email = email;    // String
        this.password = password; // String
    }
}

module.exports = UserModel;