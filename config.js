// ===== RÉGLAGES DE L'ATELIER – le seul fichier à modifier =====
window.HRCC_CONFIG = {
  // Adresse de l'application Google Apps Script (voir INSTALLATION.md, étape 2).
  // Laissez '' tant qu'elle n'est pas prête : les groupes enverront alors leur code par WhatsApp.
  sheetUrl: 'https://script.google.com/macros/s/AKfycbzBBa8ig5lAp9yxx0dMrvh1cj90SR3pMlNtKXDPYLYXKqFQHOCnsFOrsgswyJB7o9Vw/exec',

  // Nom de la session en cours (sert à trier les résultats dans l'espace admin).
  session: 'Session 1',

  // Cas pratique
  entreprise: 'Entreprise (cas pratique)',
  entrepriseAr: 'المؤسسة (حالة تطبيقية)',
  effectif: 381,
  budget: 6000000,      // en DA
  nbGroupes: 6,
  heureLimite: '',      // ex. '16:30' – vide = pas de note de temps automatique

  // Numéro WhatsApp du formateur (secours si l'envoi automatique échoue)
  whatsapp: '213661377827'
};
