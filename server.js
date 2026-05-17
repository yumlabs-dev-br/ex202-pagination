const express = require('express');
const app = express();

// 500 produtos simulados
const products = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `Produto ${i + 1}`,
  price: ((i + 1) * 9.99).toFixed(2),
  category: ['A', 'B', 'C'][i % 3],
}));

// BUG: retorna todos os 500 registros sem paginação
// Implementar paginação com query params: ?page=1&limit=20
// Resposta deve incluir: { data, page, limit, total, totalPages }
app.get('/products', (req, res) => {
  res.json(products); // retorna todos — problemático em produção
});

app.listen(3000);
