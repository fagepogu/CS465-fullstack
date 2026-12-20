/* GET contact page */
const about = (req, res) => {
  res.render('about', { title: 'About - Travlr Getaways' });
};

module.exports = {
  about
};
