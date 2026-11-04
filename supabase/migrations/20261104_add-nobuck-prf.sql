insert into public.products (
  slug, category_id, name, brand, description, features, size_hint, stock_quantity, active, source
)
select
  'nobuck-prf', category.id, 'Nobuck PRF', 'Linha CR',
  'Bota de segurança em nobuck caramelo, com cano acolchoado, cadarço e solado tratorado.',
  '["Couro nobuck","Cano acolchoado","Solado tratorado"]'::jsonb,
  'Numeração', 0, true, 'site'
from public.categories category
where category.slug = 'calcados'
on conflict (slug) do update set
  category_id = excluded.category_id,
  name = excluded.name,
  brand = excluded.brand,
  description = excluded.description,
  features = excluded.features,
  size_hint = excluded.size_hint,
  active = excluded.active,
  updated_at = now();

insert into public.product_images (product_id, path, alt_text, sort_order)
select id, '/images/catalog/nobuck-prf.png', 'Nobuck PRF', 0
from public.products
where slug = 'nobuck-prf'
on conflict (product_id, path) do update set
  alt_text = excluded.alt_text,
  sort_order = excluded.sort_order;
