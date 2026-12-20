var fs = require('fs');
var news = JSON.parse(fs.readFileSync('./data/news.json', 'utf8'));

/* GET news view */
const newsView = (req, res) => {
    res.render('news', { title: "News", news });
};

module.exports = {
    newsView
};