-- ============================================================
--  Dev4Gaming — 3 juegos de ejemplo adicionales (aplicada 2026-12-01)
--  Ficticios, igual que Void Runner / Shadow Forge / Pixel Siege:
--  sin dueño (owner_id NULL), listados y sin builds ("Build próximamente").
--  Idempotente: no duplica si ya existe un juego con el mismo título.
-- ============================================================
INSERT INTO public.games
  (title, description, genre, developer_name, status, cover_url, platform, download_size, version)
SELECT v.* FROM (VALUES
  ('Frostbound',
   'Supervivencia en una tundra congelada: administra calor, comida y refugio mientras la tormenta avanza cada noche.',
   'Supervivencia', 'Polar Pixel', 'beta', '/covers/frostbound.svg', 'Windows · Linux', '340 MB', 'v0.2.0 beta'),
  ('Neon Drift',
   'Carreras arcade en una ciudad synthwave: encadena derrapes para cargar el turbo y abre atajos en cada vuelta.',
   'Carreras', 'Overclock Studio', 'beta', '/covers/neon-drift.svg', 'Windows · Android', '410 MB', 'v0.5.3 beta'),
  ('Echo Hollow',
   'Metroidvania en una caverna sin luz: tu linterna emite ecos que revelan el mapa y despiertan a lo que vive en él.',
   'Metroidvania', 'Lantern Bit', 'beta', '/covers/echo-hollow.svg', 'Windows · macOS', '220 MB', 'v0.1.8 beta')
) AS v(title, description, genre, developer_name, status, cover_url, platform, download_size, version)
WHERE NOT EXISTS (SELECT 1 FROM public.games g WHERE g.title = v.title);
