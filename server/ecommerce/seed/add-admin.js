var User = require('../models/User');
var mongoose = require('mongoose');
const mongoConfig = require('../configs/mongo-config')

mongoose.connect(mongoConfig, { useNewUrlParser: true, useCreateIndex: true, });

var newUser = new User({
    fullname: 'Admin User',
    email: 'admin@admin.com',
    password: 'admin',
    admin: 'true'
});

User.getUserByEmail(newUser.email, function (err, user) {
    if (err) {
        console.error(err);
        mongoose.disconnect();
        return;
    }
    if (user) {
        console.log("User with this email already exists.");
        if (user.admin !== 'true') {
            user.admin = 'true';
            user.save(function (err) {
                if (err) console.error(err);
                else console.log("Existing user updated to Admin.");
                mongoose.disconnect();
            });
        } else {
            console.log("User is already an Admin.");
            mongoose.disconnect();
        }
    } else {
        User.createUser(newUser, function (err, user) {
            if (err) console.error(err);
            else console.log("Admin user created successfully:", user);
            mongoose.disconnect();
        });
    }
});
