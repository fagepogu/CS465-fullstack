var fs = require('fs');

/* GET contact view */
const contact = (req, res) => {
    res.render('contact', { title: "contact"});
};

module.exports = {
    contact
}