-- ============================================
-- Триггеры
-- ============================================

CREATE OR REPLACE FUNCTION log_price_change()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.price <> OLD.price THEN
    INSERT INTO price_changes (part_id, user_id, old_price, new_price, changed_at)
    VALUES (OLD.id, COALESCE(NULL, 0), OLD.price, NEW.price, NOW());
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER part_price_change_trigger
AFTER UPDATE ON parts
FOR EACH ROW
WHEN (OLD.price IS DISTINCT FROM NEW.price)
EXECUTE FUNCTION log_price_change();
