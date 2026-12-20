async function travel(req, res, next) {
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const maxPrice = typeof req.query.maxPrice === 'string' ? req.query.maxPrice : '';
  const ceiling = maxPrice && Number.isFinite(Number(maxPrice)) ? Number(maxPrice) : Infinity;
  try {
    const response = await fetch('http://127.0.0.1:' + req.socket.localPort + '/api/trips');
    if (!response.ok) throw new Error('Trips are unavailable.');
    const trips = (await response.json()).filter(trip => {
      const location = (trip.name + ' ' + trip.resort).toLowerCase();
      return location.includes(search.toLowerCase()) &&
        Number(String(trip.perPerson).replace(/[$,]/g, '')) <= ceiling;
    });
    return res.render('travel', { title: 'Travel', trips, search, maxPrice });
  } catch (error) {
    return next(error);
  }
}

module.exports = { travel };
