// Шаг 2. Составьте запросы и найдите ответы на следующие вопросы (в домашней работе требуется как текст запроса, так и результат его исполнения). Рекомендуется использовать консольный клиент.

use('sample_airbnb');

// Найти количество объектов, находящихся в Лондоне.
db.listingsAndReviews.countDocuments({ 'address.market': 'London' }); // 0

// Найти количество объектов с ценой выше $200.
db.listingsAndReviews.countDocuments({ price: { $gt: 200 } }); // 1842

// Найти объект с минимальной ценой.
db.listingsAndReviews.find().sort({ price: 1 }).limit(1); //  _id: '114415170'

// Найти город с максимальным количеством объектов.
db.listingsAndReviews.aggregate([
  { $group: { _id: '$address.market', count: { $sum: 1 } } },
  { $sort: { count: -1 } },
  { $limit: 1 },
]);
// [ { _id: 'Istanbul', count: 660 } ]

// Найти объект с наибольшим количеством отзывов и вывести его название и количество отзывов.
db.listingsAndReviews.aggregate([
  { $sort: { number_of_reviews: -1 } },
  { $limit: 1 },
  { $project: { _id: 0, name: 1, number_of_reviews: 1 } },
]);

// [ { name: '#Private Studio - Waikiki Dream', number_of_reviews: 533 } ]
