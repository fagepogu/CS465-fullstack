/* GET contact page */
const news = (req, res) => {
  res.render('news', { title: 'Contact - Travlr Getaways' });
};

module.exports = {
  news
};
