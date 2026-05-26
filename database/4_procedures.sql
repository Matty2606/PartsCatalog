-- ============================================
-- Процедуры
-- ============================================

CREATE OR REPLACE PROCEDURE create_part(
  p_name TEXT,
  p_article_number TEXT,
  p_description TEXT,
  p_price NUMERIC,
  p_quantity INT,
  p_supplier_id INT,
  p_category_id INT
)
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO parts (name, article_number, description, price, quantity, supplier_id, category_id)
  VALUES (p_name, p_article_number, p_description, p_price, p_quantity, p_supplier_id, p_category_id);
END;
$$;
