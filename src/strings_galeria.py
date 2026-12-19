# -*- coding: utf-8 -*-
"""Cards da galeria de obras (fotos e vídeos de "CARDs Inserts"), nas 5 línguas.

Cada obra liga-se a uma das 7 áreas de competência (índice 1–7, pela ordem de skills em strings_v6.py):
  1 Tubagem industrial · 2 Materiais especiais · 3 Soldadura qualificada · 4 Pré-fabrico de tubagem
  5 Caldeiraria · 6 Estruturas metálicas · 7 Montagem industrial
Área 0 = secção "Outras soluções industriais" (mostruário) · Área -1 = guardada, não aparece no site.
Para mudar a área de uma obra, troque o número e corra o build de novo.
Os ficheiros estão em assets/obras/<slug>/ e a lista em assets/obras/manifest.json.
"""

# (slug, área 1–7, {língua: (título, local)})  — local vazio = não aparece; None = usa o nome da área
OBRAS = [
    # Galerias das áreas de competência (pasta 04 das alterações do cliente). Título = nome da área (None).
    ('comp-tubagem', 1, None),
    ('comp-materiais', 2, None),
    ('comp-soldadura', 3, None),
    ('comp-prefabrico', 4, None),
    ('comp-caldeiraria', 5, None),
    ('comp-estruturas', 6, None),
    ('comp-montagem', 7, None),
    ('refinaria-oleo', -1, {
        'pt': ('Refinaria de óleo animal', ''),
        'en': ('Animal oil refinery', ''),
        'es': ('Refinería de aceite animal', ''),
        'it': ('Raffineria di olio animale', ''),
        'fr': ('Raffinerie d’huile animale', ''),
    }),
    ('lacteo-catalunha', -1, {
        'pt': ('Matriz de válvulas para a indústria láctea', 'Catalunha, Espanha'),
        'en': ('Valve matrix for a dairy plant', 'Catalonia, Spain'),
        'es': ('Matriz de válvulas para la industria láctea', 'Cataluña, España'),
        'it': ('Matrice valvole per un caseificio', 'Catalogna, Spagna'),
        'fr': ('Matrice de vannes pour une laiterie', 'Catalogne, Espagne'),
    }),
    ('lacteo-galicia', -1, {
        'pt': ('Linhas de processo para fábrica de lacticínios', 'Galiza, Espanha'),
        'en': ('Process lines for a dairy plant', 'Galicia, Spain'),
        'es': ('Líneas de proceso para una planta láctea', 'Galicia, España'),
        'it': ('Linee di processo per un caseificio', 'Galizia, Spagna'),
        'fr': ('Lignes de process pour une laiterie', 'Galice, Espagne'),
    }),
    ('materiais-especiais', -1, {
        'pt': ('Materiais especiais P11 e P91', ''),
        'en': ('Special materials P11 and P91', ''),
        'es': ('Materiales especiales P11 y P91', ''),
        'it': ('Materiali speciali P11 e P91', ''),
        'fr': ('Matériaux spéciaux P11 et P91', ''),
    }),
    ('alta-pressao-italia', -1, {
        'pt': ('Tubagem de alta pressão', 'Itália'),
        'en': ('High-pressure piping', 'Italy'),
        'es': ('Tubería de alta presión', 'Italia'),
        'it': ('Tubazioni ad alta pressione', 'Italia'),
        'fr': ('Tuyauterie haute pression', 'Italie'),
    }),
    ('skid-glicol', -1, {
        'pt': ('Skid e linhas de glicol', 'França'),
        'en': ('Glycol skid and lines', 'France'),
        'es': ('Skid y líneas de glicol', 'Francia'),
        'it': ('Skid e linee di glicole', 'Francia'),
        'fr': ('Skid et lignes de glycol', 'France'),
    }),
    ('filtros-aspiracao', -1, {
        'pt': ('Tubagens de filtros de aspiração', 'Unidade zootécnica'),
        'en': ('Suction filter piping', 'Livestock by-products plant'),
        'es': ('Tuberías de filtros de aspiración', 'Planta zootécnica'),
        'it': ('Tubazioni per filtri di aspirazione', 'Impianto zootecnico'),
        'fr': ('Tuyauteries de filtres d’aspiration', 'Unité zootechnique'),
    }),
    ('tanque-cervejaria', -1, {
        'pt': ('Tanque para cervejaria', ''),
        'en': ('Brewery tank', ''),
        'es': ('Tanque para cervecería', ''),
        'it': ('Serbatoio per birrificio', ''),
        'fr': ('Cuve pour brasserie', ''),
    }),
    ('barreiras-arcelor', 0, {
        'pt': ('Barreiras de segurança em linha de produção', 'ArcelorMittal · Navarra, Espanha'),
        'en': ('Safety barriers on a production line', 'ArcelorMittal · Navarre, Spain'),
        'es': ('Barreras de seguridad en línea de producción', 'ArcelorMittal · Navarra, España'),
        'it': ('Barriere di sicurezza su linea di produzione', 'ArcelorMittal · Navarra, Spagna'),
        'fr': ('Barrières de sécurité sur ligne de production', 'ArcelorMittal · Navarre, Espagne'),
    }),
    ('combate-incendios', 0, {
        'pt': ('Unidade de combate a incêndios', ''),
        'en': ('Fire-fighting unit', ''),
        'es': ('Unidad contra incendios', ''),
        'it': ('Unità antincendio', ''),
        'fr': ('Unité de lutte contre l’incendie', ''),
    }),
    ('refrigeracao', 0, {
        'pt': ('Unidade de refrigeração industrial', ''),
        'en': ('Industrial refrigeration unit', ''),
        'es': ('Unidad de refrigeración industrial', ''),
        'it': ('Unità di refrigerazione industriale', ''),
        'fr': ('Unité de réfrigération industrielle', ''),
    }),
]

UI = {
    'pt': dict(oe='Mostruário', oh='Outras soluções industriais', op='Unidades completas e instalações especiais executadas pelas nossas equipas.', h='Obras em imagens', p='Fotografias e vídeos das nossas equipas em obra, organizados por área de competência.',
               all='Todas', photos=('foto', 'fotos'), videos=('vídeo', 'vídeos'), open='Ver fotos e vídeos de',
               see='Ver obras', prev='Anterior', next='Seguinte', close='Fechar', of='de', area='Área'),
    'en': dict(oe='Showcase', oh='Other industrial solutions', op='Complete units and special installations delivered by our teams.', h='Projects in pictures', p='Photos and videos of our crews on site, grouped by area of expertise.',
               all='All', photos=('photo', 'photos'), videos=('video', 'videos'), open='See photos and videos of',
               see='See projects', prev='Previous', next='Next', close='Close', of='of', area='Area'),
    'es': dict(oe='Muestrario', oh='Otras soluciones industriales', op='Unidades completas e instalaciones especiales ejecutadas por nuestros equipos.', h='Obras en imágenes', p='Fotos y vídeos de nuestros equipos en obra, organizados por área de competencia.',
               all='Todas', photos=('foto', 'fotos'), videos=('vídeo', 'vídeos'), open='Ver fotos y vídeos de',
               see='Ver obras', prev='Anterior', next='Siguiente', close='Cerrar', of='de', area='Área'),
    'it': dict(oe='Vetrina', oh='Altre soluzioni industriali', op='Unità complete e installazioni speciali realizzate dalle nostre squadre.', h='Cantieri in immagini', p='Foto e video delle nostre squadre in cantiere, ordinati per area di competenza.',
               all='Tutti', photos=('foto', 'foto'), videos=('video', 'video'), open='Vedi foto e video di',
               see='Vedi i cantieri', prev='Precedente', next='Successivo', close='Chiudi', of='di', area='Area'),
    'fr': dict(oe='Vitrine', oh='Autres solutions industrielles', op='Unités complètes et installations spéciales réalisées par nos équipes.', h='Chantiers en images', p='Photos et vidéos de nos équipes sur chantier, classées par domaine de compétence.',
               all='Tous', photos=('photo', 'photos'), videos=('vidéo', 'vidéos'), open='Voir les photos et vidéos de',
               see='Voir les chantiers', prev='Précédent', next='Suivant', close='Fermer', of='sur', area='Domaine'),
}
