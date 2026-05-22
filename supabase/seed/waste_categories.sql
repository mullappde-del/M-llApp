-- Germany default categories (setup.md §6)
INSERT INTO public.waste_categories (slug, name, german_name, color, bin_hint, description, sort_order) VALUES
  ('paper', 'Paper / cardboard', 'Papier / Pappe', '#0066CC', 'Blue bin', 'Clean paper and cardboard.', 1),
  ('packaging', 'Packaging', 'Verpackung / Gelber Sack', '#FFCC00', 'Yellow bin / bag', 'Plastic, metal, composite packaging.', 2),
  ('organic', 'Organic waste', 'Bioabfall', '#8B4513', 'Brown / green bin', 'Food scraps and garden waste.', 3),
  ('residual', 'Residual waste', 'Restmüll', '#333333', 'Black / grey bin', 'Non-recyclable waste.', 4),
  ('glass', 'Glass', 'Glascontainer', '#90EE90', 'Glass container', 'Glass bottles and jars by color locally.', 5),
  ('battery', 'Batteries', 'Batterien', '#FF6600', 'Collection point', 'Never in household waste.', 6),
  ('electronics', 'Electronics', 'Elektroschrott', '#9932CC', 'Recycling center', 'WEEE collection.', 7),
  ('hazardous', 'Hazardous waste', 'Sondermüll', '#CC0000', 'Special collection', 'Chemicals, paint, etc.', 8),
  ('special', 'Special collection', 'Sammelstelle', '#666666', 'Drop-off point', 'Bulky items, toys – varies by municipality.', 9)
ON CONFLICT (slug) DO NOTHING;
