-- Correct current catalog labels and use the reviewed product photos.
update public.products
set name = case slug
  when 'sapato-ocupacional-branco' then 'Calçado softwork em EVA'
  when 'sapato-seguranca-preto' then 'Sapato de couro Marluvas com proteção de bico em PVC'
  else name
end,
updated_at = now()
where slug in ('sapato-ocupacional-branco', 'sapato-seguranca-preto');

update public.product_images
set path = case product_id
  when (select id from public.products where slug = 'luva-raspa-solda-volk') then '/images/catalog/r-luva-raspa-solda-volk.png'
  when (select id from public.products where slug = 'oculos-sobrepor-incolor') then '/images/catalog/r-oculos-sobrepor-incolor-v2.png'
  when (select id from public.products where slug = 'oculos-macariqueiro-kalipso') then '/images/catalog/r-oculos-macariqueiro-kalipso.png'
  else path
end
where product_id in (
  select id from public.products
  where slug in ('luva-raspa-solda-volk', 'oculos-sobrepor-incolor', 'oculos-macariqueiro-kalipso')
);
