-- ============================================
-- Функции
-- ============================================

CREATE OR REPLACE FUNCTION get_average_part_price()
RETURNS NUMERIC AS $$
BEGIN
  RETURN (SELECT COALESCE(AVG(price), 0) FROM parts);
END;
$$ LANGUAGE plpgsql;
