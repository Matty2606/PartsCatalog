-- ============================================
-- Создание представлений
-- ============================================

CREATE VIEW part_summary AS
SELECT
  p.id,
  p.name,
  p.article_number,
  p.price,
  p.quantity,
  c.name AS category_name,
  s.name AS supplier_name
FROM parts p
JOIN categories c ON p.category_id = c.id
JOIN suppliers s ON p.supplier_id = s.id;

CREATE VIEW available_parts AS
SELECT *
FROM parts
WHERE quantity > 0;
