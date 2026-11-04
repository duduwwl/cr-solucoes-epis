alter table public.products
  add column if not exists stock_quantity integer not null default 0 check (stock_quantity >= 0);

create table if not exists public.site_settings (
  key text primary key check (key ~ '^[a-zA-Z0-9_.-]+$'),
  value text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
revoke all on table public.site_settings from anon, authenticated;

insert into public.site_settings (key, value) values
  ('heroKicker', 'CR Soluções em EPIs · Lavras, MG'),
  ('heroTitle', 'Proteção para trabalho sério.'),
  ('heroDescription', 'EPIs para obra, indústria e equipes. Conte sua atividade; a CR indica o equipamento, confirma o CA e prepara o orçamento.'),
  ('primaryColor', '#f6a000')
on conflict (key) do nothing;

update public.products set name = 'Bota Nobuck PRF' where slug = 'bota-gogowear-caramelo';
update public.products set name = 'Coturno de Segurança Latego Preto' where slug = 'botina-seguranca-escura';
update public.products set name = 'Bota Crazy Horse Café' where slug = 'bota-seguranca-marrom';
update public.products set name = 'Bota Emborrachado Cinza/Laranja' where slug = 'bota-seguranca-cinza';
update public.products set name = 'Bota Emborrachado Marrom' where slug = 'bota-gogowear-trilha';
update public.products set name = 'Coturno de Segurança Nobuck Café' where slug = 'botina-gogowear-tabaco';
update public.products set name = 'Coturno Emborrachado Marrom' where slug = 'botina-gogowear-cafe';
update public.products set name = 'Bota Couro Relax' where slug = 'bota-gogowear-grafite';
update public.products set active = false, updated_at = now() where slug = 'botina-ecosafety';

update public.product_images image
set path = case product.slug
  when 'bota-gogowear-caramelo' then '/images/catalog/bota-nobuck-prf.png'
  when 'botina-seguranca-escura' then '/images/catalog/coturno-latego-preto.png'
end, alt_text = product.name
from public.products product
where image.product_id = product.id and product.slug in ('bota-gogowear-caramelo', 'botina-seguranca-escura');

insert into public.products (slug, category_id, name, brand, description, features, size_hint, stock_quantity, source)
select item.slug, category.id, item.name, 'Linha CR', item.description, item.features::jsonb, 'Numeração', 0, 'admin'
from (
  values
    ('botina-elastica-cinza', 'Botina elástica cinza', 'Botina de segurança em couro cinza com elástico lateral e solado de borracha.', '["Elástico lateral", "Solado aderente", "Uso profissional"]'),
    ('sapato-ocupacional-branco', 'Calçado softwork em EVA', 'Calçado ocupacional fechado, leve e lavável, indicado para ambientes profissionais.', '["Fechado", "Lavável", "Solado antiderrapante"]'),
    ('sapato-seguranca-preto', 'Sapato de couro Marluvas com proteção de bico em PVC', 'Sapato de segurança preto com elástico lateral e solado resistente para uso diário.', '["Elástico lateral", "Solado resistente", "Uso profissional"]')
) as item(slug, name, description, features)
cross join (select id from public.categories where slug = 'calcados') category
on conflict (slug) do update set name = excluded.name, description = excluded.description, features = excluded.features, updated_at = now();

update public.product_images image
set path = case product.slug
  when 'botina-elastica-cinza' then '/images/catalog/botina-elastica-cinza.png'
  when 'sapato-ocupacional-branco' then '/images/catalog/sapato-ocupacional-branco.png'
  when 'sapato-seguranca-preto' then '/images/catalog/sapato-seguranca-preto.png'
end, alt_text = product.name
from public.products product
where image.product_id = product.id and product.slug in ('botina-elastica-cinza', 'sapato-ocupacional-branco', 'sapato-seguranca-preto');

insert into public.product_images (product_id, path, alt_text, sort_order)
select id, case slug
  when 'botina-elastica-cinza' then '/images/catalog/botina-elastica-cinza.png'
  when 'sapato-ocupacional-branco' then '/images/catalog/sapato-ocupacional-branco.png'
  when 'sapato-seguranca-preto' then '/images/catalog/sapato-seguranca-preto.png'
end, name, 0
from public.products product
where slug in ('botina-elastica-cinza', 'sapato-ocupacional-branco', 'sapato-seguranca-preto')
  and not exists (select 1 from public.product_images image where image.product_id = product.id);
