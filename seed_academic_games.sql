-- ============================================================
--  Dev4Gaming — Juegos reales de Sayola (proyectos académicos)
--  Estado: NO aplicada. Revisa los TODO y ejecútala en
--  Supabase > SQL Editor (o pídele a Claude que la aplique).
--  Se agregan JUNTO a los juegos de ejemplo (no los toca).
--  Idempotente: no duplica si ya existe un juego con el mismo título.
--
--  Fuentes (repos de GitHub):
--    Server Flow 2D  → github.com/SaidSar/server-flow-2d   (README y docs/CONTEXTO.md)
--    BlackPoint      → github.com/SaidSar/BlackPointGame   (project.godot, escenas)
--    Schizophrenia   → github.com/Divinepath6/Juego_terror (descripción del repo, escenas)
--  Kitty Beach Volleyball NO se incluye: su GDD lo describe como proyecto
--  personal de regalo y el repo es privado.
--
--  Antes de publicar: confirma derechos del equipo, licencias de assets
--  de terceros y permiso de tus compañeros.
-- ============================================================

-- owner_id: correo con el que te registraste en Dev4Gaming (verificado como
-- dev) para poder subir builds desde /dev/dashboard. Si lo dejas con TODO,
-- el juego entra sin dueño y visible; asígnalo después (ver CLAUDE.md §4).
-- Ojo: con dueño, el trigger games_before_insert lo crea OCULTO hasta que
-- tenga al menos un build publicado.

INSERT INTO public.games
  (title, description, genre, developer_name, status, cover_url, platform, version, is_academic, credits, owner_id)
SELECT v.title, v.description, v.genre, v.developer_name, 'beta', v.cover_url, v.platform, v.version, true, v.credits,
       (SELECT id FROM auth.users WHERE email = 'TODO-tu-correo@ejemplo.com')
FROM (VALUES
  ('Server Flow 2D',
   'Simulador tycoon 2D educativo: eres el SysAdmin de una startup y mantienes sus servidores en pie mientras crece de garage a data center. Cada oleada termina con un post-mortem que explica el cuello de botella (CPU, RAM, red, base de datos, DDoS).',
   'Simulación',
   'NEXUS CODE',
   '/covers/server-flow-2d.svg',
   'Windows · Android',
   'v1.0.0',
   'Jesús Cervantes López, Lucio Adrián Martínez Pérez, Said Eduardo Sarmiento Santillanes, Carlos David Ponce Gamboa — NEXUS CODE, UAdeO'),
  ('BlackPoint',
   'TODO revisar: acción 2D en catacumbas. Elige arquero, mago o guerrero cuerpo a cuerpo y abre paso entre bombarderos, arqueros y enemigos melee hasta el punto final.',
   'Acción',
   'TODO nombre del equipo',
   '/covers/blackpoint.svg',
   'Windows',
   'TODO versión',
   'TODO créditos: Said Eduardo Sarmiento Santillanes (@SaidSar), @Divinepath6 — TODO materia, UAdeO'),
  ('Schizophrenia',
   'TODO revisar: terror en primera persona dentro de una escuela. Busca llaves, abre puertas y evita a una criatura que patrulla, te busca y te persigue.',
   'Terror',
   'TODO nombre del equipo',
   '/covers/schizophrenia.svg',
   'Android',
   'TODO versión',
   'TODO créditos: Said Eduardo Sarmiento Santillanes (@SaidSar), @Divinepath6 — TODO materia, UAdeO')
) AS v(title, description, genre, developer_name, cover_url, platform, version, credits)
WHERE NOT EXISTS (SELECT 1 FROM public.games g WHERE g.title = v.title);

-- ─── Builds (opcional) ──────────────────────────────────────
-- Lo normal es subirlos desde /dev/dashboard. El APK de Server Flow 2D
-- pesa ~75 MB (más que el límite de 50 MB del plan Free), así que va como
-- enlace externo: publica un Release en GitHub y registra su URL.
--
-- INSERT INTO public.builds (game_id, version, platform, storage_provider,
--                            file_path, size_bytes, changelog, test_focus, status)
-- VALUES (
--   (SELECT id FROM public.games WHERE title = 'Server Flow 2D'),
--   '1.0.0', 'android', 'external',
--   'https://github.com/SaidSar/server-flow-2d/releases/download/TODO-tag/ServerFlow2D.apk',
--   75031503,
--   'Versión 1.0.0: tres etapas (garage, oficina, data center) y tienda de decoración.',
--   '¿Se entiende el post-mortem de cada oleada? ¿La etapa 1 se siente justa?',
--   'published'
-- );
