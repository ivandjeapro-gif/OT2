/* =====================================================================
 * Aide & raccourcis (01/12) — panneau d'aide contextuelle.
 *
 * Ouvert par l'entrée « Aide & raccourcis » du menu latéral (js/navbar.js, page « aide », profil Géologue et plus).
 * Chargé par js/navbar.js sur toutes les pages : aucune page HTML n'est modifiée. Style : css/aide.css.
 *
 * Trois onglets :
 *   - Sur cette page : guide court de la page ouverte (étapes, à retenir, liens vers les commandes de la page) ;
 *   - Raccourcis     : Échap ferme le panneau ; aucune action métier n'a de raccourci clavier ;
 *   - Assistance     : état RÉEL des liaisons (serveur du dashboard, passerelle, relais Office) et un diagnostic
 *                      à copier, sans jeton, mot de passe, adresse ni position d'engin.
 * Le guide est intégré au script : consultable sans connexion.
 * ===================================================================== */
(function () {
  'use strict';
  if (window.OreAide) return;

  var VERSION = 'V2.0';
  var SITE = 'Lafigué';

  /* ---------------------------------------------------------------- guides par page ---
   * `aussi` : commandes de la page ; `clic` = sélecteur à cliquer, `lien` = page à ouvrir.
   * `profil` = niveau minimal pour voir un lien (viewer < geologue < senor < admin). */
  var GUIDES = {
    home: {
      module: 'Home', contexte: 'Tableau de bord',
      titre: 'Lire le tableau de bord', duree: '3 étapes · environ 1 minute',
      etapes: [
        ['Regarder le bandeau du site', 'Il dit en une phrase si le site fonctionne normalement ou s\'il y a quelque chose à surveiller.'],
        ['Lire les compteurs', 'Engins suivis en direct, alertes à traiter, missions en cours et tonnes du shift.'],
        ['Traiter la file « À traiter maintenant »', 'Les événements les plus urgents sont en tête de liste.'],
      ],
      retenir: 'Les compteurs sont calculés par la passerelle et se mettent à jour tout seuls.',
      aussi: [
        { titre: 'Ouvrir le suivi en direct', sous: 'Carte de la flotte et salle de contrôle', lien: 'live.html' },
        { titre: 'Voir les alertes', sous: 'Événements non vus, par voyage', lien: 'alerts.html', profil: 'geologue' },
      ],
    },
    live: {
      module: 'Live', contexte: 'Tracking & projection',
      titre: 'Modifier la carte', duree: '3 étapes · environ 1 minute',
      etapes: [
        ['Déverrouiller les réglages', 'Dans « Tracking de la flotte », sélectionnez Modifier. La carte reste visible pendant la configuration.'],
        ['Ajuster le fond et les couches', 'Choisissez le fond de carte, les couches GeoTiff, les zones ou les trails à afficher.'],
        ['Confirmer ou annuler', 'Confirmer conserve vos réglages. Annuler rétablit la configuration précédente.'],
      ],
      retenir: 'Les valeurs « Actuel » des KPI sont calculées par la passerelle, pas saisies manuellement.',
      aussi: [
        { titre: 'Ouvrir les KPI & panneaux', sous: 'Accéder aux valeurs Planned et aux seuils', clic: '.lv-onglets [data-onglet="kpi"]' },
        { titre: 'Ouvrir la salle de contrôle', sous: 'Le bouton PRESENTER, en haut de la page', clic: '#btnPresent' },
      ],
    },
    live_viewer: {
      module: 'Live', contexte: 'Tracking & projection',
      titre: 'Suivre la flotte', duree: '3 étapes · environ 1 minute',
      etapes: [
        ['Choisir le périmètre de suivi', 'Type d\'engin, matériau, statut, zone, shift et date de production.'],
        ['Appliquer les filtres', 'Les filtres s\'appliquent ici et à la salle de contrôle. Réinitialiser les remet à zéro.'],
        ['Ouvrir la salle de contrôle', 'Le bouton PRESENTER affiche la carte, les indicateurs et les alertes sur un écran.'],
      ],
      retenir: 'Ce profil consulte : il ne modifie ni la carte ni les réglages.',
      aussi: [
        { titre: 'Ouvrir la salle de contrôle', sous: 'Le bouton PRESENTER, en haut de la page', clic: '#btnPresent' },
      ],
    },
    alerts: {
      module: 'Alerts', contexte: 'Alertes des voyages',
      titre: 'Traiter les alertes', duree: '3 étapes · environ 1 minute',
      etapes: [
        ['Choisir l\'onglet', 'Alertes, Dumping report ou Off-road report.'],
        ['Filtrer', 'Par engin, statut, type d\'événement et période. « Non vues seulement » masque ce qui est déjà traité.'],
        ['Marquer comme vu', 'Chaque alerte se marque vue une à une ; « Tout marquer vu » le fait pour toute la liste.'],
      ],
      retenir: 'Un DT n\'est contrôlé que pendant une mission : hors mission, aucune alerte n\'est levée.',
      aussi: [
        { titre: 'Ouvrir le Dumping report', sous: 'Déversements par voyage, export CSV', clic: '#alertsOnglets [data-onglet="dumping"]' },
        { titre: 'Ouvrir l\'Off-road report', sous: 'Sorties de piste, export CSV', clic: '#alertsOnglets [data-onglet="offroad"]' },
      ],
    },
    inbox: {
      module: 'Inbox', contexte: 'Journal des voyages',
      titre: 'Lire le journal des voyages', duree: '2 étapes · moins d\'une minute',
      etapes: [
        ['Choisir la matière', 'Tous, Ore · Minerai ou Waste · Stérile.'],
        ['Lire les voyages', 'Chaque ligne est un voyage compté par la passerelle, du chargement au déversement.'],
      ],
      retenir: 'Le journal est en lecture seule : un voyage n\'y est jamais saisi à la main.',
      aussi: [
        { titre: 'Voir les alertes', sous: 'Événements non vus, par voyage', lien: 'alerts.html' },
      ],
    },
    senor: {
      module: 'Senor', contexte: 'Géologie & consignes',
      titre: 'Régler les consignes', duree: '3 étapes · quelques minutes',
      etapes: [
        ['Choisir l\'onglet', 'Consignes, Sources & teneurs, Dumping areas, Trails ou Équipes.'],
        ['Modifier puis enregistrer', 'Chaque bloc a son bouton Enregistrer. Annuler rétablit la valeur précédente.'],
        ['Laisser le référentiel partir', 'La passerelle l\'envoie aux tablettes, qui décident l\'affectation avec lui.'],
      ],
      retenir: 'Un seul compte Senor (ou un administrateur) peut modifier ces consignes.',
      aussi: [
        { titre: 'Ouvrir le Dig Plan', sous: 'Blasts, blocs et clôtures', lien: 'digplan.html' },
      ],
    },
    digplan: {
      module: 'Dig Plan', contexte: 'Plans de minage',
      titre: 'Gérer un blast', duree: '3 étapes · quelques minutes',
      etapes: [
        ['Choisir le blast actif', 'Select ouvre la liste des blasts ; Nouveau en importe un.'],
        ['Modifier puis enregistrer', 'Modifier déverrouille la fiche. Enregistrer la conserve, Annuler modif la rétablit.'],
        ['Clore un blast terminé', 'Clore le retire de l\'affectation des tablettes sans le supprimer.'],
      ],
      retenir: 'Un flitch terminé doit être clos : sinon l\'affectation peut retenir un flitch déjà miné.',
      aussi: [
        { titre: 'Ouvrir les consignes Senor', sous: 'Teneurs, dumping areas et trails', lien: 'senor.html', profil: 'senor' },
      ],
    },
    settings: {
      module: 'Settings', contexte: 'Paramètres du poste',
      titre: 'Régler le poste', duree: '3 étapes · quelques minutes',
      etapes: [
        ['Choisir l\'onglet', 'Connexion, Flotte, Tablettes ou GNSS.'],
        ['Modifier les valeurs', 'Chaque section a son propre bouton Enregistrer.'],
        ['Vérifier', '« Tester les liaisons » contrôle Serveur_OT et Serveur_SG depuis la passerelle.'],
      ],
      retenir: 'Les jetons ne sont jamais affichés : seule une empreinte permet de les reconnaître.',
      aussi: [
        { titre: 'Voir la santé de la synchronisation', sous: 'Cohérence du poste et de la base en ligne', lien: 'sync.html' },
      ],
    },
    sync: {
      module: 'Sync', contexte: 'Santé de la synchronisation',
      titre: 'Lire l\'état de la synchronisation', duree: '3 étapes · environ 1 minute',
      etapes: [
        ['Regarder le bandeau', 'Vert : tout est aligné. Jaune : un envoi ou un alignement est en cours. Rouge : une entité est en erreur.'],
        ['Lire le tableau', '« Voir le détail » explique l\'écart d\'une entité entre ce poste et la base en ligne.'],
        ['Actualiser si besoin', '« Actualiser l\'état » relit la base en ligne ; la lecture prend une trentaine de secondes.'],
      ],
      retenir: 'Les actions de secours peuvent remplacer des données : à réserver à une désynchronisation.',
      aussi: [
        { titre: 'Ouvrir les paramètres', sous: 'Connexion, flotte, tablettes et GNSS', lien: 'settings.html' },
      ],
    },
  };

  var RANG = { viewer: 0, geologue: 1, senor: 2, admin: 3 };

  function role() { return document.documentElement.dataset.role || 'viewer'; }

  function pageCourante() {
    var actif = document.querySelector('.sidebar-link.active[data-page]');
    var p = actif ? actif.dataset.page : (/([a-z]+)\.html/.exec(location.pathname) || [])[1];
    return GUIDES[p] ? p : 'home';
  }

  function guide() {
    var p = pageCourante();
    if (p === 'live' && role() === 'viewer') return GUIDES.live_viewer;
    return GUIDES[p];
  }

  /* ---------------------------------------------------------------- outils --- */
  function h(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var ICONE = {
    verrou: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    copier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    coche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };

  function basePasserelle() {
    try { if (window.OTCFG && window.OTCFG.passerelle) return window.OTCFG.passerelle(); } catch (e) { /* repli */ }
    return location.port === '8100' ? location.protocol + '//' + (location.hostname || 'localhost') + ':8101'
                                    : location.origin + '/passerelle';
  }

  function lire(url, ms) {
    var c = new AbortController();
    var t = setTimeout(function () { c.abort(); }, ms || 8000);
    return fetch(url, { cache: 'no-store', signal: c.signal })
      .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function (e) { clearTimeout(t); throw e; });
  }

  /* ---------------------------------------------------------------- état des liaisons (réel) --- */
  var liaisons = {
    cloud: { nom: 'Cloud', etat: 'attente', texte: 'Vérification…' },
    lan: { nom: 'LAN', etat: 'attente', texte: 'Vérification…' },
    office: { nom: 'Office', etat: 'attente', texte: 'Vérification…' },
  };
  var verifieLe = null;

  function verifierLiaisons() {
    var debut = Date.now();
    // Cloud : le serveur du dashboard, par lequel passent le lien en ligne et la base partagée
    var pCloud = lire(location.origin + '/api/health').then(function () {
      liaisons.cloud = { nom: 'Cloud', etat: 'ok', texte: 'Connecté · serveur du dashboard joint en ' + (Date.now() - debut) + ' ms' };
    }).catch(function () {
      liaisons.cloud = { nom: 'Cloud', etat: 'ko', texte: 'Sans réponse · serveur du dashboard injoignable' };
    });
    // LAN : la passerelle du site
    var pLan = lire(basePasserelle() + '/api/health').then(function () {
      liaisons.lan = { nom: 'LAN', etat: 'ok', texte: 'Connecté · passerelle du site' };
    }).catch(function () {
      liaisons.lan = { nom: 'LAN', etat: 'ko', texte: 'Sans réponse · passerelle injoignable' };
    });
    // Office : relais de la passerelle vers la base en ligne (seul l'indicateur « actif » est lu)
    var pOffice = lire(basePasserelle() + '/api/relais').then(function (d) {
      liaisons.office = d && d.office_actif
        ? { nom: 'Office', etat: 'ok', texte: 'Actif · relais vers la base en ligne' }
        : { nom: 'Office', etat: 'ko', texte: 'Coupé · relais vers la base en ligne arrêté' };
    }).catch(function () {
      liaisons.office = { nom: 'Office', etat: 'attente', texte: 'Non vérifié · réservé à un profil connecté' };
    });
    return Promise.all([pCloud, pLan, pOffice]).then(function () { verifieLe = new Date(); });
  }

  function texteDiagnostic() {
    var g = guide();
    var mot = function (l) { return l.etat === 'ok' ? 'OK' : (l.etat === 'ko' ? 'KO' : 'non vérifié'); };
    var d = verifieLe || new Date();
    var deux = function (n) { return (n < 10 ? '0' : '') + n; };
    var horodatage = deux(d.getDate()) + '/' + deux(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' +
                     deux(d.getHours()) + ':' + deux(d.getMinutes()) + ':' + deux(d.getSeconds());
    var libelles = { viewer: 'Viewer', geologue: 'Géologue', senor: 'Senor_Geology', admin: 'Admin' };
    return [
      'Application : OreTracking ' + VERSION,
      'Module : ' + g.module + ' / Site : ' + SITE,
      'Profil : ' + (libelles[role()] || role()),
      'Cloud : ' + mot(liaisons.cloud) + ' / LAN : ' + mot(liaisons.lan) + ' / Office : ' + mot(liaisons.office),
      'Accès : ' + (location.port === '8100' ? 'poste du site' : 'lien en ligne'),
      'Écran : ' + window.innerWidth + ' x ' + window.innerHeight,
      'Horodatage : ' + horodatage,
    ].join('\n');
  }

  /* ---------------------------------------------------------------- rendu --- */
  var panneau = null, voile = null, onglet = 'page', retourFocus = null;

  function voletPage() {
    var g = guide();
    var visibles = (g.aussi || []).filter(function (a) { return (RANG[role()] || 0) >= (RANG[a.profil || 'viewer'] || 0); })
      .filter(function (a) { return a.lien || document.querySelector(a.clic); });
    return '<h2 class="aide-h2">' + h(g.titre) + '</h2>' +
      '<p class="aide-chapo">' + h(g.duree) + '</p><hr class="aide-filet">' +
      '<ol class="aide-etapes">' + g.etapes.map(function (e, i) {
        return '<li><span class="aide-num">0' + (i + 1) + '</span><div><h3>' + h(e[0]) + '</h3><p>' + h(e[1]) + '</p></div></li>';
      }).join('') + '</ol>' +
      '<div class="aide-note"><i aria-hidden="true">ⓘ</i><div><strong>À retenir</strong><p>' + h(g.retenir) + '</p></div></div>' +
      (visibles.length
        ? '<span class="aide-etiquette">Aussi sur cette page</span><div class="aide-liens">' + visibles.map(function (a, i) {
            return '<button type="button" data-aussi="' + i + '"><span><b>' + h(a.titre) + '</b><small>' + h(a.sous) + '</small></span><span class="ch" aria-hidden="true">›</span></button>';
          }).join('') + '</div>'
        : '');
  }

  function voletRaccourcis() {
    return '<h2 class="aide-h2">Les gestes essentiels</h2>' +
      '<p class="aide-chapo">Des raccourcis explicites, sans action irréversible.</p>' +
      '<div class="aide-touche"><kbd>Échap</kbd><div><b>Fermer ce panneau</b><small>Retrouver la page ' + h(guide().module) + ' dans le même état.</small></div></div>' +
      '<h3 class="aide-h3">Pas de raccourci critique</h3>' +
      '<p class="aide-chapo">Les actions métier restent accessibles depuis leurs commandes visibles à l\'écran.</p>' +
      '<ul class="aide-verrous">' +
        ['Supprimer un blast ou une source', 'Marquer une alerte comme vue', 'Confirmer une modification'].map(function (t) {
          return '<li>' + ICONE.verrou + '<span>' + t + '</span></li>';
        }).join('') + '</ul>' +
      '<div class="aide-note bleu"><strong>Une liste volontairement courte.</strong>' +
      '<p>Aucun raccourci ne valide une action à votre place. Les raccourcis métier ne seront affichés ici qu\'une fois disponibles dans l\'application.</p></div>';
  }

  function voletAssistance() {
    var g = guide();
    return '<h2 class="aide-h2">Assistance &amp; diagnostic</h2>' +
      '<p class="aide-chapo">Les informations utiles, sans données sensibles.</p>' +
      '<div class="aide-carte"><b>Ore Tracking ' + VERSION + '</b><span>Module ' + h(g.module) + ' · Site de ' + SITE + '</span></div>' +
      '<span class="aide-etiquette">État des liaisons</span>' +
      '<ul class="aide-liaisons">' + ['cloud', 'lan', 'office'].map(function (k) {
        var l = liaisons[k];
        return '<li class="' + l.etat + '"><b>' + l.nom + '</b><i></i><span>' + h(l.texte) + '</span></li>';
      }).join('') + '</ul>' +
      '<span class="aide-etiquette">Aperçu du diagnostic</span>' +
      '<pre class="aide-diag" id="aideDiag">' + h(texteDiagnostic()) + '</pre>' +
      '<button type="button" class="aide-copier" id="aideCopier">' + ICONE.copier + '<span>Copier le diagnostic</span></button>' +
      '<div class="aide-secret">' + ICONE.verrou + '<span>Aucun jeton, mot de passe, adresse ou position d\'engin n\'est inclus dans ce diagnostic.</span></div>';
  }

  function rendre() {
    if (!panneau) return;
    var g = guide();
    panneau.querySelector('.aide-contexte').textContent = g.module + ' · ' + g.contexte;
    panneau.querySelectorAll('.aide-onglets button').forEach(function (b) {
      b.setAttribute('aria-selected', b.dataset.onglet === onglet ? 'true' : 'false');
    });
    var corps = panneau.querySelector('.aide-corps');
    corps.innerHTML = onglet === 'raccourcis' ? voletRaccourcis() : (onglet === 'assistance' ? voletAssistance() : voletPage());
    corps.scrollTop = 0;
    brancherVolet(corps);
  }

  function brancherVolet(corps) {
    var g = guide();
    var visibles = (g.aussi || []).filter(function (a) { return (RANG[role()] || 0) >= (RANG[a.profil || 'viewer'] || 0); })
      .filter(function (a) { return a.lien || document.querySelector(a.clic); });
    corps.querySelectorAll('[data-aussi]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = visibles[Number(b.dataset.aussi)];
        if (!a) return;
        fermer();
        if (a.lien) { location.href = a.lien; return; }
        var cible = document.querySelector(a.clic);
        if (cible) { cible.scrollIntoView({ block: 'center' }); cible.click(); }
      });
    });
    var copier = corps.querySelector('#aideCopier');
    if (copier) copier.addEventListener('click', function () {
      var texte = texteDiagnostic();
      var fini = function (ok) {
        copier.querySelector('span').textContent = ok ? 'Diagnostic copié' : 'Copie impossible : sélectionnez le texte ci-dessus';
        setTimeout(function () { var s = copier.querySelector('span'); if (s) s.textContent = 'Copier le diagnostic'; }, 2500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texte).then(function () { fini(true); }, function () { fini(false); });
      } else { fini(false); }
    });
  }

  function construire() {
    if (panneau) return;
    if (!document.querySelector('link[data-aide]')) {
      var lien = document.createElement('link');
      lien.rel = 'stylesheet'; lien.href = '../css/aide.css?v=20261201'; lien.dataset.aide = '1';
      document.head.appendChild(lien);
    }
    voile = document.createElement('div');
    voile.className = 'aide-voile'; voile.hidden = true;
    panneau = document.createElement('aside');
    panneau.className = 'aide'; panneau.hidden = true;
    panneau.setAttribute('role', 'dialog'); panneau.setAttribute('aria-modal', 'true'); panneau.setAttribute('aria-labelledby', 'aideTitre');
    panneau.innerHTML =
      '<header class="aide-tete">' +
        '<div class="aide-surtitre">Aide contextuelle</div>' +
        '<h1 class="aide-titre" id="aideTitre">Un coup de main ?</h1>' +
        '<div class="aide-contexte"></div>' +
        '<button type="button" class="aide-fermer" aria-label="Fermer l\'aide">×</button>' +
      '</header>' +
      '<div class="aide-onglets" role="tablist">' +
        '<button type="button" role="tab" data-onglet="page">Sur cette page</button>' +
        '<button type="button" role="tab" data-onglet="raccourcis">Raccourcis</button>' +
        '<button type="button" role="tab" data-onglet="assistance">Assistance</button>' +
      '</div>' +
      '<div class="aide-corps" tabindex="-1"></div>' +
      '<footer class="aide-pied">' +
        '<div class="aide-guide">' + ICONE.coche + '<span><b>Guide intégré</b><small>Consultable sans connexion</small></span></div>' +
        '<button type="button" data-fermer>Fermer l\'aide</button>' +
      '</footer>';
    document.body.appendChild(voile);
    document.body.appendChild(panneau);
    voile.addEventListener('click', fermer);
    panneau.querySelector('.aide-fermer').addEventListener('click', fermer);
    panneau.querySelector('[data-fermer]').addEventListener('click', fermer);
    panneau.querySelectorAll('.aide-onglets button').forEach(function (b) {
      b.addEventListener('click', function () {
        onglet = b.dataset.onglet;
        rendre();
        if (onglet === 'assistance') verifierLiaisons().then(function () { if (estOuvert() && onglet === 'assistance') rendre(); });
      });
    });
    // le focus reste dans le panneau tant qu'il est ouvert
    panneau.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = panneau.querySelectorAll('button:not([disabled]), [href], [tabindex="0"]');
      if (!f.length) return;
      var premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    });
  }

  function estOuvert() { return !!panneau && !panneau.hidden; }

  function ouvrir(quel) {
    construire();
    retourFocus = document.activeElement;
    onglet = quel || 'page';
    voile.hidden = false; panneau.hidden = false;
    rendre();
    // deux images : la transition part de l'état fermé
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      voile.classList.add('ouvert'); panneau.classList.add('ouvert');
      panneau.querySelector('.aide-fermer').focus();
    }); });
    document.querySelectorAll('.sidebar-link[data-page="aide"]').forEach(function (l) { l.classList.add('aide-active'); });
  }

  function fermer() {
    if (!estOuvert()) return;
    voile.classList.remove('ouvert'); panneau.classList.remove('ouvert');
    setTimeout(function () { if (panneau && !panneau.classList.contains('ouvert')) { panneau.hidden = true; voile.hidden = true; } }, 260);
    document.querySelectorAll('.sidebar-link[data-page="aide"]').forEach(function (l) { l.classList.remove('aide-active'); });
    if (retourFocus && retourFocus.focus) { try { retourFocus.focus(); } catch (e) { /* élément retiré */ } }
  }

  // Échap ferme le panneau (seul raccourci clavier de l'aide)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && estOuvert()) { e.stopPropagation(); fermer(); }
  }, true);

  // Entrée « Aide & raccourcis » du menu : ouvre le panneau au lieu de suivre le lien « # ».
  // En capture : avant le gestionnaire du menu (js/app.js), qui refermerait le tiroir sans rien ouvrir.
  document.addEventListener('click', function (e) {
    var l = e.target && e.target.closest ? e.target.closest('.sidebar-link[data-page="aide"]') : null;
    if (!l) return;
    e.preventDefault();
    e.stopPropagation();
    var tiroir = document.getElementById('sidebar'), fond = document.getElementById('sidebarOverlay');
    if (tiroir) tiroir.classList.remove('open');
    if (fond) fond.classList.remove('active');
    if (estOuvert()) fermer(); else ouvrir('page');
  }, true);

  window.OreAide = { ouvrir: ouvrir, fermer: fermer };
})();
