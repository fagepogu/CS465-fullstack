var fs = require('fs');

/* GET users view */
const users = (req, res) => {
    res.render('users', { title: "users"});
};

module.exports = {
    users
}