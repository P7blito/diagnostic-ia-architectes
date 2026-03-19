import { useState, useRef } from "react";

// --- GOOGLE SHEETS CONFIGURATION ---
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzmdZTostE-laHp4TLh9-yHikPWyhLYvqPHFysSIw1medJgjboEZnrPjR4QcKo-uL2YBw/exec";

const BRAND = {
  bg: "#FAFAF8",
  card: "#FFFFFF",
  accent: "#C2785C",
  accentDim: "#C2785C22",
  accentHover: "#A8614A",
  slate: "#334155",
  text: "#1E293B",
  text2: "#475569",
  text3: "#94A3B8",
  border: "#E2E8F0",
  borderDark: "#CBD5E1",
  serif: "'Libre Baskerville', Georgia, serif",
  sans: "'DM Sans', system-ui, sans-serif",
  mono: "'DM Mono', Menlo, monospace",
  scaleColors: ["#94A3B8", "#F59E0B", "#F97316", "#EF4444", "#B91C1C"],
};

// ─────────────────────────────────────────────
// DATA: 5 SECTIONS DU QUESTIONNAIRE
// ─────────────────────────────────────────────

const SECTIONS = [
  {
    id: "usages",
    title: "Usages de l'IA",
    num: "01",
    color: BRAND.slate,
    description: "Comment utilisez-vous les outils d'IA dans votre agence ?",
    groups: [
      {
        title: "Génération de texte",
        questions: [
          {
            id: "txt_admin", text: "Assistance administrative pour la rédaction de :", type: "checkbox",
            options: [
              { label: "Courriers", value: "courriers", level: 1 },
              { label: "Courriels", value: "courriels", level: 1 },
              { label: "Formulaires administratifs", value: "formulaires", level: 1 },
              { label: "Comptes-rendus", value: "comptes_rendus", level: 1 },
              { label: "Documents de présentation", value: "docs_presentation", level: 2 },
              { label: "Réponses aux appels d'offres", value: "appels_offres", level: 3 },
            ],
            noneOption: "Je n'utilise pas l'IA pour générer du texte",
          },
          {
            id: "txt_juridique", text: "Assistance juridique :", type: "checkbox",
            options: [
              { label: "Recherches uniquement", value: "recherches", level: 1 },
              { label: "Rédaction de textes et courriers", value: "redaction", level: 2 },
            ],
            noneOption: "Je n'utilise pas l'IA en assistance juridique",
          },
          {
            id: "txt_technique", text: "Assistance technique :", type: "checkbox",
            options: [
              { label: "Recherches uniquement", value: "recherches", level: 1 },
              { label: "Rédaction de descriptifs de travaux", value: "descriptifs", level: 2 },
            ],
            noneOption: "Je n'utilise pas l'IA comme assistant technique",
          },
        ],
      },
      {
        title: "Génération de tableaux",
        questions: [
          {
            id: "tab_technique", text: "Assistance technique pour la réalisation de :", type: "checkbox",
            options: [
              { label: "Bordereaux quantitatifs", value: "bordereaux", level: 2 },
              { label: "Bases de données de prix", value: "bdd_prix", level: 2 },
              { label: "Maquette BIM", value: "bim", level: 3 },
            ],
            noneOption: "Je n'utilise pas l'IA pour générer des tableaux",
          },
          {
            id: "tab_estimations", text: "Estimations de travaux :", type: "checkbox",
            options: [
              { label: "Synthèse à partir d'une maquette BIM", value: "synthese_bim", level: 3 },
              { label: "Comparatifs de coûts", value: "comparatifs", level: 2 },
            ],
            noneOption: "Je n'utilise pas l'IA pour les estimations",
          },
        ],
      },
      {
        title: "Génération d'images",
        questions: [
          {
            id: "img_amelioration", text: "Amélioration d'une image :", type: "checkbox",
            options: [
              { label: "Retouches photos", value: "retouches", level: 1 },
              { label: "Amélioration des rendus, visages, etc.", value: "rendus", level: 1 },
            ],
            noneOption: "Je n'utilise pas l'IA pour retoucher les images",
          },
          {
            id: "img_generation", text: "Génération d'une image :", type: "checkbox",
            options: [
              { label: "À partir d'un prompt", value: "prompt", level: 2 },
              { label: "À partir d'une maquette numérique", value: "maquette", level: 3 },
              { label: "À partir d'une photo (insertion site)", value: "photo_site", level: 2 },
              { label: "Recherches stylistiques", value: "recherches_stylistiques", level: 2 },
            ],
            noneOption: "Je n'utilise pas l'IA pour générer des images",
          },
        ],
      },
      {
        title: "Aide à la décision",
        questions: [
          {
            id: "decision", text: "Utilisation de l'IA comme aide à la décision :", type: "checkbox",
            options: [
              { label: "Modèles prédictifs et décisionnels", value: "predictif", level: 3 },
              { label: "Soumettre solutions à un assistant IA", value: "soumettre", level: 2 },
              { label: "Comparer scénarii ou programmes", value: "comparer_scenarii", level: 3 },
              { label: "Comparer images ou rendus", value: "comparer_images", level: 2 },
            ],
            noneOption: "Je n'utilise pas l'IA comme aide à la décision",
          },
        ],
      },
      {
        title: "Projet architectural",
        questions: [
          {
            id: "archi_capacites", text: "Études de capacités à partir d'un outil IA :", type: "checkbox",
            options: [
              { label: "Synthèse contraintes urbanistiques et environnementales", value: "contraintes", level: 3 },
              { label: "Mise en volume du programme", value: "volume", level: 3 },
              { label: "Optimisation des capacités d'un terrain", value: "optimisation", level: 3 },
            ],
            noneOption: "Je n'utilise pas l'IA pour les études de capacité",
          },
          {
            id: "archi_predim", text: "Études de prédimensionnement :", type: "checkbox",
            options: [
              { label: "Simulation thermique du projet", value: "thermique", level: 3 },
              { label: "Schéma structurel", value: "structurel", level: 3 },
            ],
            noneOption: "Je n'utilise pas l'IA pour le prédimensionnement",
          },
        ],
      },
    ],
  },
  {
    id: "gouvernance",
    title: "Gouvernance & Protection",
    num: "02",
    color: BRAND.slate,
    description: "Quels outils de régulation ou de protection avez-vous mis en place ?",
    groups: [
      {
        title: "Outils de régulation",
        questions: [
          {
            id: "gov_regulation", text: "Outils de régulation et optimisation des assistants d'IA :", type: "checkbox",
            options: [
              { label: "Règlement intérieur des outils IA autorisés/non autorisés", value: "reglement", points: 2 },
              { label: "Bibliothèques de prompts personnalisés", value: "prompts", points: 2 },
              { label: "Charte informatique avec règles d'usage de l'IA", value: "charte", points: 2 },
              { label: "Utilisation d'IA \"on the edge\" (spécialisés, internes)", value: "edge", points: 2 },
            ],
            noneOption: "Je n'ai mis aucun outil de régulation en place",
          },
        ],
      },
      {
        title: "Protection des données",
        questions: [
          {
            id: "gov_protection", text: "Moyens de protection de vos données :", type: "checkbox",
            options: [
              { label: "Réglages des outils IA du cloud", value: "cloud", points: 2 },
              { label: "Utilisation d'IA européennes pour le stockage", value: "eu", points: 2 },
              { label: "Utilisation d'IA on the edge avec données internes", value: "edge", points: 2 },
            ],
            noneOption: "Je n'ai mis aucun moyen de protection en place",
          },
          { id: "gov_etat_lieux", text: "Avez-vous effectué un état des lieux des données sensibles ?", type: "yesno", yesPoints: 3, noPoints: 0 },
        ],
      },
      {
        title: "Protection des droits d'auteur",
        questions: [
          { id: "gov_cloud_public", text: "Utilisez-vous des images/textes trouvés sur le cloud public ?", type: "yesno", yesPoints: 0, noPoints: 2 },
          { id: "gov_verification", text: "Vérifiez-vous les sources des textes et images générées par IA ?", type: "yesno", yesPoints: 2, noPoints: 0 },
          { id: "gov_cryptage_images", text: "Avez-vous des modes de cryptage de vos images ?", type: "yesno", yesPoints: 2, noPoints: 0 },
          { id: "gov_cryptage_textes", text: "Avez-vous des modes de cryptage de vos textes ?", type: "yesno", yesPoints: 2, noPoints: 0 },
        ],
      },
      {
        title: "Organisation interne",
        questions: [
          {
            id: "gov_frequence", text: "Fréquence d'utilisation des outils d'IA :", type: "radio",
            options: [
              { label: "Usage permanent", value: "permanent", points: 1 },
              { label: "Usage occasionnel", value: "occasionnel", points: 1 },
              { label: "Usage restreint selon règlement intérieur", value: "restreint", points: 3 },
            ],
          },
          { id: "gov_formation", text: "Avez-vous suivi des formations à l'utilisation des IA ?", type: "yesno", yesPoints: 3, noPoints: 0 },
          { id: "gov_referent", text: "Y a-t-il un référent ou comité IA dans votre agence ?", type: "yesno", yesPoints: 3, noPoints: 0 },
          { id: "gov_accompagnement", text: "Y a-t-il un accompagnement des membres de l'équipe ?", type: "yesno", yesPoints: 2, noPoints: 0 },
        ],
      },
    ],
  },
  {
    id: "avantages",
    title: "Lucidité sur les avantages",
    num: "03",
    color: BRAND.slate,
    description: "Quels avantages voyez-vous dans l'utilisation de l'IA ?",
    groups: [
      {
        title: "Efficacité",
        questions: [
          { id: "av_gain_temps", text: "L'IA apporte un gain de temps dans les tâches répétitives :", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "av_meilleurs_resultats", text: "L'IA apporte de meilleurs résultats avec les outils numériques :", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "av_limite_erreurs", text: "L'IA limite les erreurs :", type: "yesno", yesPoints: 1, noPoints: 0 },
        ],
      },
      {
        title: "Nouvelles compétences",
        questions: [
          { id: "av_competences", text: "Les outils d'IA permettent de développer de nouvelles compétences ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          {
            id: "av_metiers", text: "De nouveaux métiers sont-ils créés avec l'IA ?", type: "checkbox",
            options: [
              { label: "Rédacteurs de prompts", value: "prompts", points: 1 },
              { label: "Management BIM augmenté", value: "bim", points: 1 },
              { label: "Programmateur d'outils spécifiques IA", value: "programmateur", points: 1 },
              { label: "Juristes spécialisés en IA", value: "juristes", points: 1 },
              { label: "Sous-traitance de services IA", value: "soustraitance", points: 1 },
            ],
          },
        ],
      },
      {
        title: "Droits d'auteur — Questions clés",
        isPiege: true,
        questions: [
          { id: "av_images_droit", text: "Les images générées par IA sont-elles libres de droit ?", type: "yesno", yesPoints: -1, noPoints: 2, isPiege: true },
          { id: "av_textes_droit", text: "Les textes générés par IA sont-ils libres de droit ?", type: "yesno", yesPoints: -1, noPoints: 2, isPiege: true },
        ],
      },
      {
        title: "Concentration sur l'essentiel",
        questions: [
          { id: "av_taches_rapides", text: "Les tâches répétitives sont exécutées plus rapidement ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "av_relations_client", text: "L'IA libérera du temps pour les relations client ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "av_suivi_travaux", text: "L'IA apportera un gain de temps pour le suivi des travaux ?", type: "yesno", yesPoints: 1, noPoints: 0 },
        ],
      },
    ],
  },
  {
    id: "risques",
    title: "Conscience des risques",
    num: "04",
    color: BRAND.slate,
    description: "Comment évaluez-vous les risques liés à l'IA ?",
    groups: [
      {
        title: "Protection des données",
        questions: [
          { id: "rq_intrusion", text: "Risques d'intrusion de l'IA et accès aux données internes", type: "scale5" },
          { id: "rq_fuites", text: "Fuites de vos données vers un stockage externe", type: "scale5" },
          { id: "rq_transparence", text: "Manque de transparence sur le sourcing des données", type: "scale5" },
          { id: "rq_shadow", text: "Utilisation non contrôlée des outils IA (shadow IA)", type: "scale5" },
        ],
      },
      {
        title: "Droits d'auteur",
        questions: [
          { id: "rq_productions", text: "Utilisation non-maîtrisée des productions de l'agence", type: "scale5" },
          { id: "rq_propriete", text: "Atteinte à la propriété intellectuelle", type: "scale5" },
        ],
      },
      {
        title: "Responsabilité professionnelle",
        questions: [
          { id: "rq_responsabilite", text: "Étendue de la responsabilité aux productions IA", type: "scale5" },
          { id: "rq_deresponsabilisation", text: "Déresponsabilisation des partenaires (MOA, BET)", type: "scale5" },
          { id: "rq_deshumanisation", text: "Déshumanisation des prises de décision", type: "scale5" },
        ],
      },
      {
        title: "Déculturation",
        questions: [
          { id: "rq_uniformisation", text: "Uniformisation des idées et des projets", type: "scale5" },
          { id: "rq_repetition", text: "Tendance à la répétition plutôt qu'à la création", type: "scale5" },
          { id: "rq_automatisation", text: "Automatisation de la conception architecturale", type: "scale5" },
          { id: "rq_perte_controle", text: "Perte de contrôle du processus de création", type: "scale5" },
        ],
      },
      {
        title: "Dévalorisation des métiers",
        questions: [
          { id: "rq_honoraires", text: "Réduction des honoraires (gain de temps supposé)", type: "scale5" },
          { id: "rq_dependance", text: "Dépendance vis-à-vis des outils d'IA", type: "scale5" },
          { id: "rq_devalorisation", text: "Dévalorisation de la conception au profit de l'IA", type: "scale5" },
          { id: "rq_soumission", text: "Soumission de la conception à un résultat prédéfini", type: "scale5" },
        ],
      },
      {
        title: "Biais technologiques",
        questions: [
          { id: "rq_hallucinations", text: "Hallucinations des outils d'IA (erreurs texte)", type: "scale5" },
          { id: "rq_aberrations", text: "Aberrations des images générées", type: "scale5" },
          { id: "rq_discrimination", text: "Discrimination dans les prises de décision", type: "scale5" },
          { id: "rq_enfermement", text: "Enfermement dans des prompts prédéfinis", type: "scale5" },
        ],
      },
      {
        title: "Impacts environnementaux",
        questions: [
          { id: "rq_env_prompts", text: "Coûts environnementaux des prompts", type: "scale5" },
          { id: "rq_env_energie", text: "Impacts sur les ressources en énergie", type: "scale5" },
          { id: "rq_env_eau", text: "Impacts sur les ressources en eau", type: "scale5" },
          { id: "rq_env_ressources", text: "Exploitation des ressources naturelles", type: "scale5" },
        ],
      },
      {
        title: "Risques stratégiques",
        questions: [
          { id: "rq_fuites_ue", text: "Fuites massives de données hors UE", type: "scale5" },
          { id: "rq_non_maitrise", text: "Non-maîtrise des données personnelles/pro", type: "scale5" },
          { id: "rq_monopoles", text: "Dépendance vis-à-vis des grands opérateurs IA", type: "scale5" },
          { id: "rq_domination", text: "Domination par l'outil IA", type: "scale5" },
          { id: "rq_fournisseurs", text: "Dépendance fournisseurs énergie/matériel", type: "scale5" },
        ],
      },
    ],
  },
  {
    id: "charte",
    title: "Vision stratégique & Charte",
    num: "05",
    color: BRAND.slate,
    description: "Comment souhaitez-vous cadrer l'utilisation de l'IA ?",
    groups: [
      {
        title: "Choix des tâches IA",
        questions: [
          { id: "ch_textes_admin", text: "Utiliser l'IA pour les textes administratifs ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_redaction", text: "Pour la rédaction de documents divers ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_images", text: "Pour la génération d'images ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_decision", text: "Pour l'aide à la décision ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_interdiction", text: "Interdiction complète des outils d'IA ?", type: "yesno", yesPoints: -2, noPoints: 1 },
        ],
      },
      {
        title: "Choix des outils",
        questions: [
          { id: "ch_liberte_tous", text: "Libertés d'utilisation pour tous les membres ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_restriction", text: "Restriction par personne ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_cloud", text: "Outils externes uniquement (cloud) ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_edge", text: "Outils internes uniquement (on the edge) ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_mixte", text: "Outils internes ET externes selon spécialités ?", type: "yesno", yesPoints: 2, noPoints: 0 },
        ],
      },
      {
        title: "Respect de la création",
        questions: [
          { id: "ch_limiter_ia", text: "Limiter l'IA à l'aide à la conception sans générer ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_traditionnel", text: "Garder une place pour le dessin et la maquette ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_filigrane", text: "Filigrane/watermark contre le pillage ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_signature", text: "L'architecte signe ce qu'il a conçu ?", type: "yesno", yesPoints: 1, noPoints: 0 },
        ],
      },
      {
        title: "Protection & Formation",
        questions: [
          { id: "ch_stockage", text: "Données stockées en sécurité et confidentialité ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_propriete", text: "Données = propriété de l'agence ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_formation", text: "Formations IA pour toute l'équipe ?", type: "yesno", yesPoints: 3, noPoints: 0 },
          { id: "ch_comite_unsfa", text: "Comité de suivi IA au sein de l'UNSFA ?", type: "yesno", yesPoints: 2, noPoints: 0 },
        ],
      },
      {
        title: "Publicité de la charte",
        questions: [
          { id: "ch_publique", text: "Charte rendue publique ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_appels_offres", text: "Disponible sur demande / appels d'offres ?", type: "yesno", yesPoints: 1, noPoints: 0 },
          { id: "ch_contrat", text: "Annexée au contrat de travail ?", type: "yesno", yesPoints: 1, noPoints: 0 },
        ],
      },
    ],
  },
];

// ─────────────────────────────────────────────
// SCORING ENGINE
// ─────────────────────────────────────────────

const WEIGHTS = { usages: 0.3, gouvernance: 0.25, avantages: 0.1, risques: 0.2, charte: 0.15 };

function computeAxisScore(section, answers) {
  if (section.id === "usages") return computeUsagesScore(section, answers);
  if (section.id === "risques") return computeRisquesScore(section, answers);
  return computeGenericScore(section, answers);
}

function computeUsagesScore(section, answers) {
  let total = 0, max = 0;
  section.groups.forEach((g) =>
    g.questions.forEach((q) => {
      const maxQ = q.options.reduce((a, o) => a + (o.level || 0), 0);
      max += maxQ;
      const ans = answers[q.id];
      if (ans === "_none" || !ans) return;
      if (Array.isArray(ans)) {
        ans.forEach((v) => {
          const opt = q.options.find((o) => o.value === v);
          if (opt) total += opt.level || 0;
        });
      }
    })
  );
  return max > 0 ? Math.round((total / max) * 100) : 0;
}

function computeRisquesScore(section, answers) {
  let total = 0, count = 0;
  section.groups.forEach((g) =>
    g.questions.forEach((q) => {
      if (q.type === "scale5" && answers[q.id] !== undefined) {
        total += answers[q.id];
        count++;
      }
    })
  );
  return count > 0 ? Math.round((total / (count * 4)) * 100) : 0;
}

function computeGenericScore(section, answers) {
  let total = 0, max = 0;
  section.groups.forEach((g) =>
    g.questions.forEach((q) => {
      if (q.type === "yesno") {
        const yP = q.yesPoints ?? 1, nP = q.noPoints ?? 0;
        const maxP = Math.max(yP, nP);
        if (maxP > 0) max += maxP;
        const ans = answers[q.id];
        if (ans === true) total += yP;
        else if (ans === false) total += nP;
      } else if (q.type === "checkbox" && q.options) {
        const maxQ = q.options.reduce((a, o) => a + (o.points || 1), 0);
        max += maxQ;
        const ans = answers[q.id];
        if (Array.isArray(ans)) {
          ans.forEach((v) => {
            const opt = q.options.find((o) => o.value === v);
            if (opt) total += opt.points || 1;
          });
        }
      } else if (q.type === "radio" && q.options) {
        const maxQ = Math.max(...q.options.map((o) => o.points || 0));
        max += maxQ;
        const ans = answers[q.id];
        if (ans) {
          const opt = q.options.find((o) => o.value === ans);
          if (opt) total += opt.points || 0;
        }
      }
    })
  );
  return max > 0 ? Math.round(Math.max(0, total) / max * 100) : 0;
}

function getLevel(pct) {
  if (pct >= 80) return { label: "Leader", color: BRAND.accent, desc: "IA intégrée, gouvernance mature, charte active" };
  if (pct >= 60) return { label: "Stratège", color: BRAND.slate, desc: "Usages avancés, gouvernance structurée" };
  if (pct >= 40) return { label: "Praticien", color: BRAND.text2, desc: "Usages diversifiés, début de gouvernance" };
  if (pct >= 20) return { label: "Adoptant", color: BRAND.text2, desc: "Quelques usages basiques" };
  return { label: "Explorateur", color: BRAND.text3, desc: "Peu ou pas d'usages IA" };
}

function getRecommendations(scores) {
  const recs = [];
  if (scores.usages > 60 && scores.gouvernance < 30)
    recs.push({ priority: "urgent", text: "Vous utilisez activement l'IA mais sans cadre de gouvernance. Risque de shadow IA. Priorité : mettre en place un règlement intérieur IA." });
  if (scores.usages < 20 && scores.charte > 50)
    recs.push({ priority: "action", text: "Vous avez une vision stratégique mais peu d'usages concrets. Commencez par des quick wins : assistance administrative et retouches photos." });
  if (scores.risques < 25)
    recs.push({ priority: "urgent", text: "Votre conscience des risques est limitée. Formation recommandée sur les enjeux juridiques (RGPD, AI Act) et la propriété intellectuelle." });
  if (scores.gouvernance > 60 && scores.usages < 30)
    recs.push({ priority: "action", text: "Cadre solide mais sous-utilisation de l'IA. Explorez les usages techniques : descriptifs, bordereaux, recherches stylistiques." });
  if (scores.risques > 75 && scores.usages < 20)
    recs.push({ priority: "info", text: "Votre prudence est compréhensible. Commencez par des usages à faible risque (assistance administrative) pour apprivoiser l'outil." });
  if (scores.usages < 30)
    recs.push({ priority: "action", text: "Quick wins : commencez par les courriels, comptes-rendus et retouches photos — gain de temps immédiat, risque faible." });
  if (Object.values(scores).every((s) => s > 50))
    recs.push({ priority: "info", text: "Profil équilibré. Prochaine étape : formaliser votre charte IA et la partager avec vos partenaires." });
  if (recs.length === 0)
    recs.push({ priority: "info", text: "Continuez à développer vos usages IA tout en structurant votre gouvernance." });
  return recs;
}

const SCALE_LABELS = [
  { value: 0, label: "Nul" },
  { value: 1, label: "Faible" },
  { value: 2, label: "Moyen" },
  { value: 3, label: "Fort" },
  { value: 4, label: "Très fort" },
];

// ─────────────────────────────────────────────
// UI COMPONENTS
// ─────────────────────────────────────────────

function ProgressBar({ current, total }) {
  const pct = Math.round(((current + 1) / total) * 100);
  const num = String(current + 1).padStart(2, "0");
  return (
    <div style={{ marginBottom: 40 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BRAND.mono, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: BRAND.text3, marginBottom: 10 }}>
        <span>Section {num} / {String(total).padStart(2, "0")}</span>
        <span>{pct}%</span>
      </div>
      <div style={{ height: 1, background: BRAND.border, position: "relative" }}>
        <div style={{ position: "absolute", top: -1, left: 0, height: 3, background: BRAND.accent, width: `${pct}%`, transition: "width 0.4s ease" }} />
      </div>
    </div>
  );
}

function WelcomeScreen({ onStart }) {
  return (
    <div>
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 11, color: BRAND.accent, letterSpacing: 3, textTransform: "uppercase", marginBottom: 20 }}>Diagnostic</div>
        <h1 style={{ fontFamily: BRAND.serif, fontSize: 36, fontWeight: 400, lineHeight: 1.2, color: BRAND.text, margin: "0 0 24px" }}>
          Intelligence artificielle<br />& <em style={{ color: BRAND.accent }}>architecture</em>
        </h1>
        <p style={{ fontSize: 15, color: BRAND.text2, lineHeight: 1.7, maxWidth: 400 }}>
          Mesurez la maturité de votre agence face à l'intelligence artificielle générative.
          Cinq axes d'analyse, un score de maturité et des recommandations concrètes.
        </p>
      </div>
      <ol style={{ listStyle: "none", padding: 0, marginBottom: 48 }}>
        {SECTIONS.map((s, i) => (
          <li key={s.id} style={{ display: "grid", gridTemplateColumns: "48px 1fr", alignItems: "baseline", padding: "16px 0", borderTop: `1px solid ${BRAND.border}`, ...(i === SECTIONS.length - 1 ? { borderBottom: `1px solid ${BRAND.border}` } : {}) }}>
            <span style={{ fontFamily: BRAND.mono, fontSize: 12, color: BRAND.text3 }}>{s.num}</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: BRAND.text }}>{s.title}</span>
          </li>
        ))}
      </ol>
      <p style={{ fontFamily: BRAND.mono, fontSize: 11, color: BRAND.text3, letterSpacing: 0.5, marginBottom: 32 }}>
        <span style={{ color: BRAND.text2 }}>5 sections</span> — environ 10 minutes — résultats personnalisés
      </p>
      <button onClick={onStart} style={{ display: "block", width: "100%", padding: "18px 24px", background: BRAND.slate, color: "#fff", border: "none", fontFamily: BRAND.sans, fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
        Commencer le diagnostic
      </button>
    </div>
  );
}

function CheckboxQuestion({ question, value, onChange }) {
  const selected = Array.isArray(value) ? value : [];
  const isNone = value === "_none";
  const toggle = (val) => {
    if (isNone) { onChange([val]); return; }
    const next = selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val];
    onChange(next.length > 0 ? next : undefined);
  };
  const toggleNone = () => onChange(isNone ? undefined : "_none");
  return (
    <div>
      <p style={{ fontSize: 14, fontWeight: 500, color: BRAND.text, margin: "0 0 12px" }}>{question.text}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {question.options.map((opt) => {
          const checked = !isNone && selected.includes(opt.value);
          return (
            <div key={opt.value} onClick={() => toggle(opt.value)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", border: `1px solid ${checked ? BRAND.slate : "transparent"}`, background: checked ? "#F8FAFC" : "transparent", cursor: "pointer", transition: "all 0.12s", userSelect: "none" }}>
              <div style={{ width: 16, height: 16, border: `1.5px solid ${checked ? BRAND.slate : BRAND.borderDark}`, background: checked ? BRAND.slate : "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {checked && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="square"/></svg>}
              </div>
              <span style={{ fontSize: 13, color: checked ? BRAND.text : BRAND.text2, fontWeight: checked ? 500 : 400, transition: "color 0.12s" }}>{opt.label}</span>
            </div>
          );
        })}
        {question.noneOption && (
          <div onClick={toggleNone} style={{ padding: "12px 16px", border: `1px solid transparent`, borderLeft: `3px solid ${isNone ? BRAND.accent : "transparent"}`, background: isNone ? BRAND.accentDim : "transparent", cursor: "pointer", fontSize: 12, color: isNone ? BRAND.accent : BRAND.text3, fontStyle: "italic", marginTop: 4, transition: "all 0.12s" }}>
            {question.noneOption}
          </div>
        )}
      </div>
    </div>
  );
}

function YesNoQuestion({ question, value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <p style={{ fontSize: 14, fontWeight: 500, color: BRAND.text, margin: "0 0 10px", lineHeight: 1.5 }}>
        {question.text}
        {question.isPiege && <span style={{ display: "inline-block", fontFamily: BRAND.mono, fontSize: 9, fontWeight: 500, letterSpacing: 1, textTransform: "uppercase", color: BRAND.accent, border: `1px solid ${BRAND.accent}`, padding: "2px 8px", marginLeft: 8, verticalAlign: "middle" }}>Juridique</span>}
      </p>
      <div style={{ display: "flex", gap: 6 }}>
        {[{ label: "Oui", val: true }, { label: "Non", val: false }].map(({ label, val }) => {
          const active = value === val;
          return (
            <button key={label} onClick={() => onChange(val)} style={{ flex: 1, padding: 12, border: `1px solid ${active ? BRAND.slate : BRAND.border}`, background: active ? BRAND.slate : BRAND.card, fontFamily: BRAND.mono, fontSize: 12, fontWeight: 500, letterSpacing: 1, color: active ? "#fff" : BRAND.text3, cursor: "pointer", transition: "all 0.12s" }}>
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RadioQuestion({ question, value, onChange }) {
  return (
    <div>
      <p style={{ fontSize: 14, fontWeight: 500, color: BRAND.text, margin: "0 0 12px" }}>{question.text}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {question.options.map((opt) => {
          const active = value === opt.value;
          return (
            <div key={opt.value} onClick={() => onChange(opt.value)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", border: `1px solid ${active ? BRAND.slate : "transparent"}`, background: active ? "#F8FAFC" : "transparent", cursor: "pointer", transition: "all 0.12s", userSelect: "none" }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", border: `1.5px solid ${active ? BRAND.slate : BRAND.borderDark}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {active && <div style={{ width: 8, height: 8, borderRadius: "50%", background: BRAND.slate }} />}
              </div>
              <span style={{ fontSize: 13, color: active ? BRAND.text : BRAND.text2, fontWeight: active ? 500 : 400 }}>{opt.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Scale5Question({ question, value, onChange }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <p style={{ fontSize: 13, fontWeight: 500, color: BRAND.text, margin: "0 0 10px", lineHeight: 1.4 }}>{question.text}</p>
      <div style={{ display: "flex", gap: 3 }}>
        {SCALE_LABELS.map((s) => {
          const active = value === s.value;
          const activeColor = BRAND.scaleColors[s.value];
          return (
            <button key={s.value} onClick={() => onChange(s.value)} style={{ flex: 1, padding: "10px 4px", border: `1px solid ${active ? activeColor : BRAND.border}`, background: active ? activeColor : BRAND.card, fontFamily: BRAND.mono, fontSize: 9, fontWeight: active ? 500 : 400, letterSpacing: 0.5, color: active ? "#fff" : BRAND.text3, cursor: "pointer", textAlign: "center", transition: "all 0.12s", lineHeight: 1.2 }}>
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SectionScreen({ section, sectionIndex, totalSections, answers, onUpdateAnswer, onNext, onBack }) {
  return (
    <div>
      <ProgressBar current={sectionIndex} total={totalSections} />
      <div style={{ marginBottom: 40 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 11, color: BRAND.accent, letterSpacing: 2, marginBottom: 8 }}>{section.num}</div>
        <h2 style={{ fontFamily: BRAND.serif, fontSize: 24, fontWeight: 400, color: BRAND.text, margin: "0 0 8px" }}>{section.title}</h2>
        <p style={{ fontSize: 14, color: BRAND.text2, margin: 0 }}>{section.description}</p>
      </div>
      {section.groups.map((group, gi) => (
        <div key={gi} style={{ marginBottom: 36 }}>
          <div style={{ fontFamily: BRAND.mono, fontSize: 10, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", color: BRAND.accent, paddingBottom: 10, borderBottom: `1px solid ${BRAND.border}`, marginBottom: 16 }}>
            {group.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {group.questions.map((q) => {
              const val = answers[q.id];
              const update = (v) => onUpdateAnswer(q.id, v);
              if (q.type === "checkbox") return <CheckboxQuestion key={q.id} question={q} value={val} onChange={update} />;
              if (q.type === "yesno") return <YesNoQuestion key={q.id} question={q} value={val} onChange={update} />;
              if (q.type === "radio") return <RadioQuestion key={q.id} question={q} value={val} onChange={update} />;
              if (q.type === "scale5") return <Scale5Question key={q.id} question={q} value={val} onChange={update} />;
              return null;
            })}
          </div>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8, marginTop: 40, paddingTop: 24, borderTop: `1px solid ${BRAND.border}` }}>
        {sectionIndex > 0 && (
          <button onClick={onBack} style={{ flex: 1, padding: 16, border: `1px solid ${BRAND.border}`, background: "transparent", fontFamily: BRAND.sans, fontSize: 13, fontWeight: 500, color: BRAND.text2, cursor: "pointer" }}>
            Précédent
          </button>
        )}
        <button onClick={onNext} style={{ flex: 2, padding: 16, border: "none", background: BRAND.slate, fontFamily: BRAND.sans, fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: "#fff", cursor: "pointer" }}>
          {sectionIndex < totalSections - 1 ? "Section suivante" : "Voir mes résultats"}
        </button>
      </div>
    </div>
  );
}

function ContactForm({ onSubmit, loading }) {
  const [form, setForm] = useState({ nom: "", agence: "", email: "", telephone: "", tranche_age: "", taille_agence: "" });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const handleSubmit = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = true;
    if (!form.email.trim() || !form.email.includes("@")) e.email = true;
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit(form);
  };
  const inputStyle = (hasErr) => ({
    width: "100%", padding: "12px 14px", border: `1px solid ${hasErr ? "#EF4444" : BRAND.border}`,
    fontSize: 14, fontFamily: BRAND.sans, background: "#fff", outline: "none", boxSizing: "border-box",
  });
  const labelStyle = { display: "block", fontFamily: BRAND.mono, fontSize: 10, fontWeight: 500, letterSpacing: 1, textTransform: "uppercase", color: BRAND.text2, marginBottom: 6 };
  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 11, color: BRAND.accent, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>Dernière étape</div>
        <h2 style={{ fontFamily: BRAND.serif, fontSize: 24, fontWeight: 400, color: BRAND.text, margin: "0 0 8px" }}>Vos résultats sont prêts</h2>
        <p style={{ fontSize: 14, color: BRAND.text2 }}>Renseignez vos coordonnées pour accéder à votre diagnostic personnalisé.</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div><label style={labelStyle}>Nom / Pseudo *</label><input value={form.nom} onChange={(e) => set("nom", e.target.value)} style={inputStyle(errors.nom)} placeholder="Votre nom" /></div>
        <div><label style={labelStyle}>Agence</label><input value={form.agence} onChange={(e) => set("agence", e.target.value)} style={inputStyle()} placeholder="Nom de votre agence" /></div>
        <div><label style={labelStyle}>Email *</label><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} style={inputStyle(errors.email)} placeholder="votre@email.fr" /></div>
        <div><label style={labelStyle}>Téléphone</label><input value={form.telephone} onChange={(e) => set("telephone", e.target.value)} style={inputStyle()} placeholder="06 ..." /></div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}><label style={labelStyle}>Tranche d'âge</label>
            <select value={form.tranche_age} onChange={(e) => set("tranche_age", e.target.value)} style={{ ...inputStyle(), cursor: "pointer" }}>
              <option value="">—</option><option value="30_moins">30 ans et moins</option><option value="30_50">30-50 ans</option><option value="50_plus">Plus de 50 ans</option>
            </select>
          </div>
          <div style={{ flex: 1 }}><label style={labelStyle}>Taille agence</label>
            <select value={form.taille_agence} onChange={(e) => set("taille_agence", e.target.value)} style={{ ...inputStyle(), cursor: "pointer" }}>
              <option value="">—</option><option value="1_3">3 pers. et moins</option><option value="4_10">4-10 pers.</option><option value="11_20">11-20 pers.</option><option value="20_plus">Plus de 20</option>
            </select>
          </div>
        </div>
      </div>
      <button onClick={handleSubmit} disabled={loading} style={{ display: "block", width: "100%", padding: 18, marginTop: 24, background: BRAND.slate, color: "#fff", border: "none", fontFamily: BRAND.sans, fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", cursor: loading ? "wait" : "pointer", opacity: loading ? 0.7 : 1 }}>
        {loading ? "Envoi en cours..." : "Voir mon diagnostic"}
      </button>
    </div>
  );
}

function ResultsScreen({ answers, contact, scores, onRestart }) {
  const totalPct = Math.round(SECTIONS.reduce((a, s) => a + (scores[s.id] || 0) * WEIGHTS[s.id], 0));
  const level = getLevel(totalPct);
  const recs = getRecommendations(scores);
  return (
    <div>
      {/* Score header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: BRAND.text3, marginBottom: 24 }}>Votre diagnostic</div>
        <div style={{ fontFamily: BRAND.serif, fontSize: 72, fontWeight: 400, color: BRAND.text, lineHeight: 1 }}>
          {totalPct}<span style={{ color: BRAND.accent, fontSize: 36 }}>%</span>
        </div>
        <div style={{ fontFamily: BRAND.mono, fontSize: 13, fontWeight: 500, letterSpacing: 4, textTransform: "uppercase", color: BRAND.slate, marginTop: 16 }}>{level.label}</div>
        <p style={{ fontSize: 14, color: BRAND.text2, marginTop: 8 }}>{level.desc}</p>
      </div>

      {/* Axis bars */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: BRAND.text3, marginBottom: 20, paddingBottom: 10, borderBottom: `1px solid ${BRAND.border}` }}>Score par axe</div>
        {SECTIONS.map((s) => {
          const pct = scores[s.id] || 0;
          return (
            <div key={s.id} style={{ display: "grid", gridTemplateColumns: "160px 1fr 44px", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid ${BRAND.border}` }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: BRAND.text }}>{s.title}</span>
              <div style={{ height: 2, background: BRAND.border, position: "relative" }}>
                <div style={{ position: "absolute", top: -1, left: 0, height: 4, background: pct >= 60 ? BRAND.accent : BRAND.slate, width: `${pct}%`, transition: "width 0.6s ease" }} />
              </div>
              <span style={{ fontFamily: BRAND.mono, fontSize: 13, fontWeight: 500, color: BRAND.text, textAlign: "right" }}>{pct}%</span>
            </div>
          );
        })}
      </div>

      {/* Recommendations */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: BRAND.text3, marginBottom: 20, paddingBottom: 10, borderBottom: `1px solid ${BRAND.border}` }}>Recommandations</div>
        {recs.map((r, i) => (
          <div key={i} style={{ padding: "16px 20px", borderLeft: `3px solid ${r.priority === "urgent" ? "#EF4444" : r.priority === "action" ? BRAND.accent : BRAND.borderDark}`, background: r.priority === "urgent" ? "#FEF2F2" : r.priority === "action" ? "#FDF8F6" : "transparent", marginBottom: 8, fontSize: 13, lineHeight: 1.6, color: BRAND.text2 }}>
            {r.text}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ padding: 32, background: BRAND.slate, marginBottom: 16 }}>
        <div style={{ fontFamily: BRAND.mono, fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#94A3B8", marginBottom: 12 }}>Aller plus loin</div>
        <h3 style={{ fontFamily: BRAND.serif, fontSize: 20, fontWeight: 400, color: "#fff", margin: "0 0 8px" }}>Structurez votre adoption IA</h3>
        <p style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.6, margin: "0 0 20px" }}>
          Constructech Club accompagne les agences d'architecture dans la mise en place d'une stratégie IA cohérente et maîtrisée.
        </p>
        <a href="https://calendly.com/construisonsensemble/echange-avec-diana-constructech-club" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "14px 28px", background: BRAND.accent, color: "#fff", textDecoration: "none", fontFamily: BRAND.sans, fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>
          Réserver un appel
        </a>
      </div>

      <button onClick={onRestart} style={{ display: "block", width: "100%", padding: 16, background: "transparent", border: `1px solid ${BRAND.border}`, fontFamily: BRAND.sans, fontSize: 13, fontWeight: 500, color: BRAND.text2, cursor: "pointer" }}>
        Recommencer le diagnostic
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scores, setScores] = useState({});
  const containerRef = useRef(null);

  const scrollTop = () => {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateAnswer = (qId, value) => setAnswers((a) => ({ ...a, [qId]: value }));

  const handleNextSection = () => {
    if (currentSection < SECTIONS.length - 1) { setCurrentSection((c) => c + 1); scrollTop(); }
    else { setScreen("contact"); scrollTop(); }
  };

  const handleBackSection = () => {
    if (currentSection > 0) { setCurrentSection((c) => c - 1); scrollTop(); }
  };

  const handleContactSubmit = async (form) => {
    setContact(form);
    setLoading(true);
    const sc = {};
    SECTIONS.forEach((s) => { sc[s.id] = computeAxisScore(s, answers); });
    setScores(sc);
    const totalPct = Math.round(SECTIONS.reduce((a, s) => a + (sc[s.id] || 0) * WEIGHTS[s.id], 0));
    const level = getLevel(totalPct);
    // Build human-readable answers
    const readableAnswers = SECTIONS.map((section) => {
      const lines = section.groups.flatMap((g) =>
        g.questions.map((q) => {
          const ans = answers[q.id];
          let display = "Non répondu";
          if (q.type === "checkbox") {
            if (ans === "_none") display = q.noneOption || "Aucun";
            else if (Array.isArray(ans)) display = ans.map((v) => q.options.find((o) => o.value === v)?.label || v).join(", ");
          } else if (q.type === "yesno") {
            if (ans === true) display = "Oui";
            else if (ans === false) display = "Non";
          } else if (q.type === "radio") {
            const opt = q.options?.find((o) => o.value === ans);
            if (opt) display = opt.label;
          } else if (q.type === "scale5" && ans !== undefined) {
            display = SCALE_LABELS.find((s) => s.value === ans)?.label || String(ans);
          }
          return `  ${q.text}\n  → ${display}`;
        })
      );
      return `${section.num} ${section.title} — ${sc[section.id]}%\n${lines.join("\n")}`;
    }).join("\n\n");

    const payload = {
      created_at: new Date().toISOString(),
      nom: form.nom, agence: form.agence || "", email: form.email,
      telephone: form.telephone || "", tranche_age: form.tranche_age || "",
      taille_agence: form.taille_agence || "", score_total: totalPct, niveau: level.label,
      score_usages: sc.usages, score_gouvernance: sc.gouvernance,
      score_avantages: sc.avantages, score_risques: sc.risques, score_charte: sc.charte,
      reponses_lisibles: readableAnswers,
      reponses_json: JSON.stringify(answers),
    };
    if (GOOGLE_SCRIPT_URL) {
      try {
        await fetch(GOOGLE_SCRIPT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload) });
      } catch (err) { console.error("Google Sheets error:", err); }
    }
    setLoading(false);
    setScreen("results");
    scrollTop();
  };

  const handleRestart = () => { setScreen("welcome"); setAnswers({}); setCurrentSection(0); setContact(null); setScores({}); scrollTop(); };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; } html { -webkit-font-smoothing: antialiased; }`}</style>
      <div ref={containerRef} style={{ fontFamily: BRAND.sans, background: BRAND.bg, color: BRAND.text, minHeight: "100vh", lineHeight: 1.5 }}>
        <div style={{ maxWidth: 520, margin: "0 auto", padding: "48px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 20, borderBottom: `1px solid ${BRAND.border}`, marginBottom: 48 }}>
            <div style={{ width: 6, height: 24, background: BRAND.accent }} />
            <span style={{ fontFamily: BRAND.mono, fontSize: 11, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase", color: BRAND.text2 }}>Constructech Club</span>
          </div>
          {screen === "welcome" && <WelcomeScreen onStart={() => setScreen("quiz")} />}
          {screen === "quiz" && (
            <SectionScreen section={SECTIONS[currentSection]} sectionIndex={currentSection} totalSections={SECTIONS.length}
              answers={answers} onUpdateAnswer={handleUpdateAnswer} onNext={handleNextSection} onBack={handleBackSection} />
          )}
          {screen === "contact" && <ContactForm onSubmit={handleContactSubmit} loading={loading} />}
          {screen === "results" && contact && <ResultsScreen answers={answers} contact={contact} scores={scores} onRestart={handleRestart} />}
        </div>
      </div>
    </>
  );
}
