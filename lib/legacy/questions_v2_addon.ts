// ============================================================
// DÉGÀT MAX — Nouvelles questions v2 ADDON (+850)
// À fusionner dans lib/questions.ts
// IDs commencent à 1404 (suite des deux fichiers existants)
// ============================================================

import { Question, ChronoDefi, MalusCard, GlobalEventCard } from './questions';

// ============================================================
// NOUVEAUX MODES SUGGÉRÉS (à intégrer dans games.ts)
// ============================================================
// paranoia         → "PARANOIA" (👂) — chuchotements + révélations
// qui_probable     → "QUI A LE PLUS PROBABLEMENT..." (🎯) — vote collectif style Drunk Stoned or Stupid
// red_flags        → "RED FLAGS" (🚩) — jeu de séduction avec défauts
// 36_questions     → "36 QUESTIONS" (🔐) — connexion progressive (mode Se Découvrir)
// ============================================================

export const ADDON_QUESTIONS: Question[] = [

  // ============================================================
  // ⚡ ACTION OU VÉRITÉ — Soft +30
  // ============================================================
  { id: 1404, text: `Quelle est la chose la plus absurde que tu aies achetée en ligne après minuit ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1405, text: `As-tu déjà répondu "ça va" quand tu allais vraiment très mal ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1406, text: `Quel est le sujet sur lequel tu peux parler pendant 1 heure sans t'arrêter même si personne ne s'y intéresse ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1407, text: `As-tu déjà menti sur une compétence dans un CV ou une présentation ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1408, text: `Quelle est la chose la plus long à répondre dans tes messages non lus ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1409, text: `As-tu déjà dit "je suis en route" depuis ton canapé ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1410, text: `Quelle est la chose dont tu es jaloux(se) chez quelqu'un ici ce soir ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['groupe'] },
  { id: 1411, text: `As-tu déjà recyclé un cadeau que tu avais reçu pour l'offrir à quelqu'un d'autre ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1412, text: `Quelle est la règle de société que tu ne respectes jamais ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1413, text: `As-tu déjà regardé ta propre story juste pour voir comment tu apparais ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1414, text: `Quelle est la chose la plus dramatique que tu aies faite pour attirer l'attention de quelqu'un ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1415, text: `As-tu déjà relu une conversation entière avec quelqu'un juste pour voir si tu avais dit quelque chose de bizarre ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1416, text: `Quel est ton péché mignon alimentaire le plus honteux ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1417, text: `As-tu déjà bloqué quelqu'un puis débloquer pour voir ce qu'il post ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1418, text: `Quelle est la chose que tu fais le matin avant même de regarder ton téléphone ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1419, text: `As-tu déjà fait semblant de connaître quelqu'un de célèbre pour impressionner ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1420, text: `Quelle est la fête ou soirée dont tu aimerais effacer la participation de ta mémoire collective ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1421, text: `As-tu déjà pleuré devant un film que tu avais dit de ne jamais t'affecter ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1422, text: `Quelle est la chose la plus longtemps que tu aies portée sans la laver ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1423, text: `As-tu déjà inventé une urgence pour quitter un endroit où tu t'ennuyais ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1424, text: `Quelle est ta conviction la plus bizarre sur quelque chose de complètement banal ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1425, text: `As-tu déjà tagué quelqu'un dans un mème qui te visait directement toi ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1426, text: `Quelle est la chose que tu as fait semblant de ne pas savoir faire pour éviter de devoir la faire ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1427, text: `As-tu déjà aimé une publication de quelqu'un que tu n'aimes pas du tout pour rester dans ses bonnes grâces ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1428, text: `Quelle est la dernière chose que tu as googelée et dont tu rougirais si quelqu'un voyait ton historique ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1429, text: `As-tu déjà passé plus d'une heure à choisir une photo de profil ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1430, text: `Quelle est la chose que tu fais différemment dès que tu sais que quelqu'un te regarde ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1431, text: `As-tu déjà envoyé un message de rupture ou de tension par texto pour éviter la confrontation ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['classique'] },
  { id: 1432, text: `Quelle est la chanson que tu mets en boucle quand tu te sens supérieur aux autres ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },
  { id: 1433, text: `As-tu déjà attendu que quelqu'un soit hors ligne pour publier quelque chose sur les réseaux ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['ridicule'] },

  // ⚡ ACTION OU VÉRITÉ — Hard +30
  { id: 1434, text: `Quelle est la chose que tu regrettes le plus de ne pas avoir dit à quelqu'un qui n'est plus là ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1435, text: `Y a-t-il une version de toi du passé dont tu as du mal à être fier(e) ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1436, text: `Quelle est la chose que tu assumes en public mais qui te ronge en privé ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1437, text: `Y a-t-il quelqu'un dans ta vie que tu continues de fréquenter par obligation et non par envie ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1438, text: `Quelle est la chose que tu te reproches dans ta dernière relation importante ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1439, text: `As-tu déjà été jaloux(se) d'un ami(e) à un niveau qui t'a surpris toi-même ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1440, text: `Quelle est la chose la plus dure que tu aies dite à quelqu'un et que tu ne peux pas reprendre ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1441, text: `Y a-t-il une ambition que tu as abandonnée et qui te manque encore ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1442, text: `Quelle est la chose que tu caches aux gens qui t'aiment pour ne pas les décevoir ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1443, text: `As-tu déjà pris la défense de quelqu'un publiquement tout en sachant qu'il/elle avait tort ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1444, text: `Quelle est la chose que tu penses de toi-même que personne dans ce groupe ne croirait ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel', 'groupe'] },
  { id: 1445, text: `Y a-t-il une décision que tu as prise par lâcheté et que tu as appelée "sagesse" ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1446, text: `Quelle est la chose dont tu es le plus fier(e) que personne autour de toi ne valorise vraiment ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1447, text: `As-tu déjà menti à un(e) thérapeute, médecin ou psy pour lui donner une meilleure image de toi ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1448, text: `Quelle est la chose que tu fais régulièrement pour te saboter sans l'admettre ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1449, text: `Y a-t-il une personne que tu as perdu de vue et que tu regrettes sincèrement ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1450, text: `Quelle est la critique que tu as reçue qui t'a le plus touché(e) même si tu ne l'as pas montré ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1451, text: `As-tu déjà blessé quelqu'un intentionnellement et justifié ça ensuite ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1452, text: `Quelle est la chose que tu aimerais que tes parents aient faite différemment ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1453, text: `Y a-t-il quelque chose dans ta vie que tu fais uniquement pour prouver quelque chose à quelqu'un ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1454, text: `Quelle est la chose que tu n'as jamais pu pardonner même si tu prétends l'avoir fait ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1455, text: `As-tu déjà choisi la facilité plutôt que l'honnêteté dans une situation importante ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1456, text: `Quelle est la vraie raison pour laquelle tu n'es pas encore là où tu voulais être à cet âge ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1457, text: `Y a-t-il quelqu'un à qui tu penses encore que tu n'as clairement pas oublié ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1458, text: `Quelle est la chose que tu avais promis de ne jamais faire et que tu as quand même faite ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1459, text: `As-tu déjà gardé un secret sur quelqu'un qui aurait mérité d'être révélé ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1460, text: `Quelle est la chose que tu attends de quelqu'un d'autre sans jamais le demander clairement ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1461, text: `Y a-t-il quelque chose que tu sais sur quelqu'un ici que tu ne diras jamais ce soir ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel', 'groupe'] },
  { id: 1462, text: `Quelle est la chose dont tu as le plus besoin en ce moment mais que tu ne sais pas demander ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },
  { id: 1463, text: `As-tu déjà eu envie de tout recommencer à zéro — pas juste en paroles ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['personnel'] },

  // ⚡ ACTION OU VÉRITÉ — Hot +30
  { id: 1464, text: `Quelle est la chose la plus osée que tu aies faite avec quelqu'un que tu connaissais depuis moins de 24h ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot', 'personnel'] },
  { id: 1465, text: `As-tu déjà utilisé un prétexte pour revoir quelqu'un qui t'attirait ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1466, text: `Quelle est la situation la plus compromettante dans laquelle tu t'es retrouvé(e) ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1467, text: `As-tu déjà eu des sentiments pour quelqu'un dans un contexte où c'était clairement interdit ou compliqué ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1468, text: `Quelle est la chose que tu aimes dans la séduction mais que tu n'assumes pas vraiment ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1469, text: `As-tu déjà flirté sérieusement avec quelqu'un en couple, le leur ou le tien ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1470, text: `Quelle est la chose la plus directe qu'on t'ait dite sur ton physique et comment tu l'as reçu ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1471, text: `As-tu déjà eu une attirance pour quelqu'un que tout le monde dans ton entourage trouvait étrange ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1472, text: `Quelle est la chose que tu ressens physiquement quand tu es vraiment attiré(e) par quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1473, text: `As-tu déjà entretenu une tension avec quelqu'un sans jamais la résoudre — et tu aimais ça ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1474, text: `Quelle est la chose la plus audacieuse que tu aies faite pour approcher quelqu'un qui te plaisait ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1475, text: `As-tu déjà entamé une conversation avec quelqu'un uniquement parce qu'il/elle te plaisait sans autre raison ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1476, text: `Quelle est la chose que tu trouves irrésistible chez quelqu'un mais que tu n'avoues jamais ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1477, text: `As-tu déjà regretté de ne pas avoir embrassé quelqu'un ce soir-là ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1478, text: `Quelle est la dernière fois que tu as ressenti une tension physique avec quelqu'un et qu'est-ce qui s'est passé ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1479, text: `As-tu déjà continué une conversation qui allait clairement vers quelque chose mais tu as choisi de ne pas conclure ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1480, text: `Quelle est la chose que tu fais consciemment pour rendre quelqu'un accro à toi ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1481, text: `As-tu déjà envoyé un message ambigu dans le seul but de voir la réaction de quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1482, text: `Quelle est la chose qu'on t'a dite une fois qui t'a rendu(e) fou/folle sur le moment ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1483, text: `As-tu déjà été jaloux(se) d'une façon que tu n'étais pas fier(e) de toi ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1484, text: `Quelle est la chose la plus décalée qui t'ait attiré(e) chez quelqu'un ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1485, text: `As-tu déjà aimé la jalousie de quelqu'un d'autre — juste un peu ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1486, text: `Quelle est la situation où tu t'es senti(e) le plus désirable de ta vie ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1487, text: `As-tu déjà eu envie de faire le premier pas et reculé à la dernière seconde ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1488, text: `Quelle est la chose que tu fais naturellement qui te rend, selon toi, irrésistible ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1489, text: `As-tu déjà eu des sentiments pour quelqu'un beaucoup plus jeune ou plus âgé que toi ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1490, text: `Quelle est la chose que tu voudrais qu'on te dise physiquement sans que tu l'aies à demander ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1491, text: `As-tu déjà eu une relation qui n'avait pas de nom mais qui comptait autant qu'une vraie ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1492, text: `Quelle est la chose que tu n'assumes pas sur ta façon d'être en séduction ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },
  { id: 1493, text: `As-tu déjà laissé quelqu'un croire que tu avais plus de sentiments que tu n'en avais vraiment ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['hot'] },

  // ============================================================
  // 🙈 JE N'AI JAMAIS — Soft +30
  // ============================================================
  { id: 1494, text: `Je n'ai jamais mangé de la nourriture périmée en me disant "ça ira quand même".`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1495, text: `Je n'ai jamais utilisé le mode avion pour éviter un appel que je ne voulais pas.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1496, text: `Je n'ai jamais inventé une excuse médicale pour éviter quelque chose.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1497, text: `Je n'ai jamais dansé seul(e) dans ma cuisine en croyant être dans un clip.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1498, text: `Je n'ai jamais fait semblant de dormir pour éviter une conversation.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1499, text: `Je n'ai jamais commandé de la nourriture chez moi alors que j'avais déjà mangé.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1500, text: `Je n'ai jamais raté un rendez-vous à cause d'une sieste imprévue.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1501, text: `Je n'ai jamais commencé un régime un lundi et l'abandonné avant jeudi.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1502, text: `Je n'ai jamais répondu "oui j'ai lu" à un contrat sans l'avoir lu.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1503, text: `Je n'ai jamais liké une photo vieille de 3 ans en stalker et paniqué après.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1504, text: `Je n'ai jamais passé plus d'une heure à choisir quoi regarder sans finalement rien choisir.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1505, text: `Je n'ai jamais dit "je suis presque prêt(e)" alors que je sortais à peine du lit.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1506, text: `Je n'ai jamais feint l'enthousiasme pour un cadeau nul.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1507, text: `Je n'ai jamais partagé quelque chose sur les réseaux juste pour avoir des réactions.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1508, text: `Je n'ai jamais eu honte de ma liste de lecture et l'ai cachée à quelqu'un.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1509, text: `Je n'ai jamais payé quelque chose que j'aurais pu emprunter juste pour pas avoir à demander.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1510, text: `Je n'ai jamais oublié le prénom de quelqu'un que j'avais rencontré 5 fois.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1511, text: `Je n'ai jamais ignoré une notification de batterie faible jusqu'à extinction totale.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  { id: 1512, text: `Je n'ai jamais volontairement laissé une tâche ménagère à quelqu'un d'autre en faisant semblant de ne pas la voir.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['classique'] },
  { id: 1513, text: `Je n'ai jamais googelé les symptômes d'une maladie et conclu que j'avais quelque chose de grave.`, game: 'je_nai_jamais', level: 1, theme: 'soft', type: 'never', tags: ['ridicule'] },
  // Hard never have I ever
  { id: 1514, text: `Je n'ai jamais menti à quelqu'un que j'aimais pour le protéger et regretté après.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1515, text: `Je n'ai jamais coupé contact avec quelqu'un sans explication réelle.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1516, text: `Je n'ai jamais pensé à une ex/un ex à un moment vraiment inapproprié.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1517, text: `Je n'ai jamais lu les messages privés de quelqu'un sans sa permission.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1518, text: `Je n'ai jamais gardé une rancune pendant plus de 6 mois sans en parler.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1519, text: `Je n'ai jamais intentionnellement rendu quelqu'un jaloux.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1520, text: `Je n'ai jamais dit du mal d'un(e) ami(e) à quelqu'un qui le/la connaissait aussi.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1521, text: `Je n'ai jamais fréquenté quelqu'un uniquement parce que j'avais peur d'être seul(e).`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1522, text: `Je n'ai jamais menti sur ma situation pour paraître plus stable ou intéressant(e).`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  { id: 1523, text: `Je n'ai jamais pardonné quelqu'un sans vraiment le penser pour éviter le conflit.`, game: 'je_nai_jamais', level: 2, theme: 'hard', type: 'never', tags: ['personnel'] },
  // Hot never have I ever
  { id: 1524, text: `Je n'ai jamais eu des pensées pour quelqu'un dans ce groupe.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot', 'groupe'] },
  { id: 1525, text: `Je n'ai jamais embrassé quelqu'un dans les 2 premières heures d'une rencontre.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1526, text: `Je n'ai jamais envoyé un message que je n'aurais pas envoyé sobre.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1527, text: `Je n'ai jamais eu une aventure d'un soir qui s'est mieux passée que prévu.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1528, text: `Je n'ai jamais retexté quelqu'un après une rupture à 2h du matin.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1529, text: `Je n'ai jamais menti sur quelque chose d'important pour rester avec quelqu'un.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1530, text: `Je n'ai jamais eu une conversation de séduction qui a duré jusqu'à l'aube.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1531, text: `Je n'ai jamais flirté avec quelqu'un en présence de mon/ma partenaire.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1532, text: `Je n'ai jamais eu des sentiments pour quelqu'un qui ne savait pas que j'existais.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },
  { id: 1533, text: `Je n'ai jamais fait quelque chose uniquement pour l'histoire à raconter.`, game: 'je_nai_jamais', level: 3, theme: 'hot', type: 'never', tags: ['hot'] },

  // ============================================================
  // 👀 QUI EST LE PLUS... — Soft +20
  // ============================================================
  { id: 1534, text: `Qui dans le groupe est le plus susceptible de raconter une histoire qui finit sans chute ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1535, text: `Qui est le plus susceptible de donner des conseils qu'il/elle ne suit jamais lui-même ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1536, text: `Qui dans le groupe est le plus susceptible de rire à sa propre blague avant de la finir ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1537, text: `Qui est le plus susceptible d'être encore debout à 6h du matin sans raison valable ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1538, text: `Qui dans le groupe est le plus susceptible de se perdre avec Google Maps ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1539, text: `Qui est le plus susceptible de commencer un projet ambitieux et l'abandonner après 3 jours ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1540, text: `Qui dans le groupe est le plus susceptible de se battre pour choisir le restaurant pendant 45 minutes ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'ridicule'], needsPlayers: true },
  { id: 1541, text: `Qui est le plus susceptible de savoir les ragots de tout le monde mais de rien révéler ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_dans_groupe', 'classique'], needsPlayers: true },
  { id: 1542, text: `Qui dans le groupe est le plus susceptible de tomber amoureux(se) de quelqu'un qu'il/elle a rencontré ce soir ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1543, text: `Qui est le plus susceptible d'avoir un plan B amoureux en ce moment ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1544, text: `Qui dans le groupe est le plus susceptible de ne jamais admettre avoir tort même quand c'est évident ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1545, text: `Qui est le plus susceptible d'avoir des attentes très élevées dans une relation et ne jamais les dire ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1546, text: `Qui dans le groupe est le plus susceptible d'être totalement différent(e) en tête-à-tête vs en groupe ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_dans_groupe', 'personnel'], needsPlayers: true },
  { id: 1547, text: `Qui est le plus susceptible d'avoir un côté sauvage que personne ici ne soupçonne ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1548, text: `Qui dans le groupe est le plus susceptible d'être l'amant(e) idéal(e) mais un(e) partenaire compliqué(e) ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1549, text: `Qui est le plus susceptible de tout plaquer pour vivre une passion sans réfléchir ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1550, text: `Qui dans le groupe est le plus susceptible de tomber amoureux(se) trop vite et de s'en vouloir après ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1551, text: `Qui est le plus susceptible de savoir exactement quoi faire pour rendre quelqu'un accro à lui/elle ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },
  { id: 1552, text: `Qui dans le groupe est le plus susceptible de faire une soirée dont personne ne se souvient clairement le lendemain ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot', 'alcool'], needsPlayers: true },
  { id: 1553, text: `Qui est le plus susceptible d'avoir un fantasme secret qui surprendrait tout le monde ici ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_dans_groupe', 'hot'], needsPlayers: true },

  // ============================================================
  // 🎭 DILEMMES — Tu préfères Soft +20
  // ============================================================
  { id: 1554, text: `Tu préfères : Avoir la mémoire parfaite de tout OU tout oublier après 24h et tout redécouvrir ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1555, text: `Tu préfères : Parler toutes les langues du monde OU jouer de tous les instruments ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1556, text: `Tu préfères : Passer 1 an sans Internet OU 1 an sans pouvoir sortir de chez toi ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1557, text: `Tu préfères : Être le plus intelligent de toute pièce OU le plus apprécié de toute pièce ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1558, text: `Tu préfères : Ne jamais avoir faim OU ne jamais avoir sommeil ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1559, text: `Tu préfères : Savoir quand les gens mentent OU savoir ce que les gens pensent vraiment de toi ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1560, text: `Tu préfères : Voyager dans le futur OU dans le passé — mais sans pouvoir changer quoi que ce soit ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1561, text: `Tu préfères : Avoir la peau qui brille sous la lumière du soleil comme un vampire OU laisser une odeur de fleur partout où tu passes ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'ridicule'] },
  { id: 1562, text: `Tu préfères : Être trop honnête avec tout le monde OU toujours devoir mentir pour rester poli(e) ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'classique'] },
  { id: 1563, text: `Tu préfères : Avoir un super pouvoir inutile mais très amusant OU aucun pouvoir mais une vie parfaite ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['dilemme', 'ridicule'] },
  // Dilemmes Hard +10
  { id: 1564, text: `Tu préfères : Que ton/ta meilleur(e) ami(e) tombe amoureux(se) de toi OU que ton crush tombe amoureux d'un(e) autre ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1565, text: `Tu préfères : Avoir une relation passionnée mais courte OU une relation solide mais terne ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1566, text: `Tu préfères : Savoir que tu feras une erreur grave dans 1 an sans savoir laquelle OU ne jamais le savoir ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1567, text: `Tu préfères : Être aimé(e) par quelqu'un que tu n'aimes pas OU aimer quelqu'un qui ne t'aime pas ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1568, text: `Tu préfères : Découvrir un secret dévastateur sur quelqu'un que tu aimes OU ne jamais le savoir ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1569, text: `Tu préfères : Que tout le monde sache combien tu gagnes OU ce que tu fais vraiment la nuit seul(e) ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1570, text: `Tu préfères : Perdre tous tes souvenirs heureux OU n'avoir que des souvenirs douloureux ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1571, text: `Tu préfères : Que ton ex soit heureux(se) sans toi OU malheureux(se) à cause de toi ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1572, text: `Tu préfères : Avoir beaucoup d'amis superficiels OU deux amis qui savent absolument tout de toi ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  { id: 1573, text: `Tu préfères : Vivre sans regrets en prenant tous les risques OU vivre en sécurité mais toujours avec des "et si" ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['dilemme', 'hard'] },
  // Dilemmes Hot +15
  { id: 1574, text: `Tu préfères : Être avec quelqu'un d'irrésistible mais instable OU quelqu'un de stable mais sans frisson ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1575, text: `Tu préfères : Une nuit parfaite sans lendemain OU un lendemain parfait après une nuit ratée ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1576, text: `Tu préfères : Que quelqu'un te désire physiquement sans te connaître OU te connaisse parfaitement mais sans désir ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1577, text: `Tu préfères : Tomber fou/folle amoureux(se) et souffrir après OU ne jamais vraiment tomber amoureux(se) ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1578, text: `Tu préfères : Que ton/ta partenaire soit très attirant(e) mais froid(e) en privé OU ordinaire mais brûlant(e) rien qu'entre vous deux ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1579, text: `Tu préfères : Être l'objet du fantasme de quelqu'un que tu connais OU d'un inconnu ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1580, text: `Tu préfères : Parler de tes désirs à quelqu'un ou les laisser deviner eux-mêmes — et pourquoi ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1581, text: `Tu préfères : Que quelqu'un soit passionné mais imprévisible OU doux mais prévisible ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1582, text: `Tu préfères : Avoir un corps de rêve mais une libido nulle OU une libido intense mais une image ordinaire ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1583, text: `Tu préfères : Que la première fois avec quelqu'un soit parfaite OU que ça s'améliore exponentiellement après un début médiocre ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1584, text: `Tu préfères : Que ton/ta partenaire ait eu beaucoup d'expériences OU peu mais intenses ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1585, text: `Tu préfères : Être totalement transparent(e) sur tes désirs OU garder une part de mystère ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1586, text: `Tu préfères : Une relation ouverte avec quelqu'un que tu adores vraiment OU exclusivité totale avec quelqu'un de bien mais pas parfait ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1587, text: `Tu préfères : Être le premier amour de quelqu'un OU son plus grand amour ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },
  { id: 1588, text: `Tu préfères : Que quelqu'un te dise "je t'aime" après 3 semaines OU attende 3 ans sans rien dire mais te le montre ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['dilemme', 'hot'] },

  // ============================================================
  // 💑 COUPLE — Nouvelles +30
  // ============================================================
  { id: 1589, text: `Quel serait le surnom parfait pour ton/ta partenaire selon ce que tu sais de lui/elle ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1590, text: `Ton/ta partenaire a-t-il/elle une peur secrète qu'il/elle ne montre qu'à toi ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1591, text: `Quelle est la chose que ton/ta partenaire ferait en premier dans une situation de crise totale ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1592, text: `Ton/ta partenaire préfère recevoir ou donner dans une relation ? Comment tu le sais ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1593, text: `Quelle est la chose que ton/ta partenaire dit qu'il/elle ne supporte pas mais tolère chez toi ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1594, text: `Quel est le moment de la journée où ton/ta partenaire est le/la plus lui/elle-même ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1595, text: `Quelle décision difficile ton/ta partenaire a-t-il/elle prise qui t'a surpris(e) mais dont tu es fier(e) ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1596, text: `Quelle est la chose que ton/ta partenaire aurait besoin d'entendre plus souvent de ta part ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1597, text: `Quel est le souvenir précis où tu t'es dit "je veux rester avec cette personne" ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1598, text: `Quelle est la chose que vous faites ensemble et qui dure plus longtemps que prévu à chaque fois ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1599, text: `Ton/ta partenaire a-t-il/elle un sujet tabou qu'il/elle n'évoque jamais mais qui te préoccupe parfois ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1600, text: `Quelle est la chose la plus enfantine que vous faites encore ensemble sans vous en excuser ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1601, text: `Si ton/ta partenaire devait décrire votre relation en 3 mots, lesquels choisirait-il/elle ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1602, text: `Quelle est la chose que tu as appris(e) sur toi-même grâce à ton/ta partenaire ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1603, text: `Quel est le geste que ton/ta partenaire fait qui signifie "je t'aime" sans mots ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1604, text: `Quelle est la chose que tu fais pour ton/ta partenaire qui lui fait le plus plaisir sans qu'il/elle l'ait jamais demandé(e) ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1605, text: `Ton/ta partenaire préfère les disputes silencieuses ou les explications à voix haute ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1606, text: `Quelle est la chose qui vous différencie le plus mais qui vous complète paradoxalement ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1607, text: `Quel est le défaut de ton/ta partenaire que tu trouves finalement attendrissant ?`, game: 'connais_ton_partenaire', level: 1, theme: 'soft', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  { id: 1608, text: `Quelle est la chose que ton/ta partenaire ferait en premier si tu lui disais que tu as besoin d'aide ?`, game: 'connais_ton_partenaire', level: 2, theme: 'hard', type: 'couple', tags: ['couple'], isCoupleOnly: true },
  // Hot couple
  { id: 1609, text: `Quelle est la chose que ton/ta partenaire a faite une seule fois et qui t'a complètement retourné(e) ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1610, text: `Y a-t-il quelque chose que vous n'avez pas encore essayé mais dont vous avez tous les deux envie sans l'avoir dit ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1611, text: `Quelle est la chose que ton/ta partenaire fait inconsciemment qui te donne envie de lui/elle sur le moment ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1612, text: `Si ton/ta partenaire pouvait changer une seule chose dans votre intimité, ce serait quoi selon toi ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1613, text: `Quelle est la chose que ton/ta partenaire t'a dite ou faite une fois et dont tu repenses encore parfois ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1614, text: `Ton/ta partenaire est-il/elle quelqu'un qui préfère l'impulsion ou la planification — même dans l'intimité ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1615, text: `Quelle est la chose qui rend ton/ta partenaire particulièrement attrayant(e) quand il/elle ne fait aucun effort ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1616, text: `Y a-t-il quelque chose que vous avez voulu faire ensemble mais n'avez jamais osé proposer clairement ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1617, text: `Quelle est la chose qui te rend encore fou/folle de ton/ta partenaire après tout ce temps ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },
  { id: 1618, text: `Ton/ta partenaire est-il/elle plutôt quelqu'un qui exprime ses désirs en mots ou en actes ?`, game: 'connais_ton_partenaire', level: 3, theme: 'hot', type: 'couple', tags: ['couple', 'hot'], isCoupleOnly: true },

  // ============================================================
  // 🕯️ CONFESSIONS — Nouvelles +30
  // ============================================================
  { id: 1619, text: `Confesse la chose la plus immature que tu fasses encore et que tu assumes en secret.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1620, text: `Confesse quelque chose que tu as fait par vengeance — même petite vengeance — et dont tu n'es pas fier(e).`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1621, text: `Confesse la dernière fois que tu as demandé conseil à quelqu'un mais fait le contraire quand même.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1622, text: `Confesse quelque chose que tu penses sur les relations amoureuses que tu n'oses pas dire à tes amis.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1623, text: `Confesse la chose la plus mesquine que tu aies pensé sur quelqu'un que tu considères comme un ami.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1624, text: `Confesse quelque chose que tu n'as jamais dit à tes parents et ne leur diras probablement jamais.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1625, text: `Confesse ta vraie opinion sur les réseaux sociaux alors que tu les utilises quand même.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1626, text: `Confesse la chose la plus stupide pour laquelle tu as dépensé beaucoup d'argent.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'classique'] },
  { id: 1627, text: `Confesse un moment où tu as fait semblant de comprendre quelque chose pendant une longue conversation et rien n'était clair pour toi.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'ridicule'] },
  { id: 1628, text: `Confesse quelque chose que tu trouves cool à faire seul(e) mais dont tu mourrais de honte si on te voyait.`, game: 'confessions', level: 1, theme: 'soft', type: 'confession', tags: ['confession', 'ridicule'] },
  { id: 1629, text: `Confesse le mensonge le plus gros que tu aies dit sans être jamais rattrapé(e) dessus.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1630, text: `Confesse quelque chose que tu regretteras probablement de ne pas avoir fait dans 10 ans.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1631, text: `Confesse la chose que tu as faite par jalousie et dont tu n'es toujours pas fier(e).`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1632, text: `Confesse quelque chose que tu penses des relations amoureuses à long terme que la plupart des gens ne partageraient pas.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'personnel'] },
  { id: 1633, text: `Confesse la chose dont tu as le plus honte dans ton historique de navigation internet.`, game: 'confessions', level: 2, theme: 'hard', type: 'confession', tags: ['confession', 'ridicule'] },
  // Confessions hot
  { id: 1634, text: `Confesse la pensée la plus osée que tu aies eu sur quelqu'un que tu voyais régulièrement.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1635, text: `Confesse quelque chose que tu trouves attirant et que la plupart des gens trouveraient étrange.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1636, text: `Confesse la chose la plus directe que tu aies jamais faite pour attirer quelqu'un.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1637, text: `Confesse ce que tu penses quand quelqu'un te dit "je n'ai pas d'attentes" en début de relation.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1638, text: `Confesse quelque chose que tu as fait ou dit pour garder l'attention de quelqu'un qui t'attirait.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1639, text: `Confesse ton plus grand red flag en relation que tu connais mais n'assumes pas encore.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1640, text: `Confesse quelque chose sur ta façon d'être en séduction que tu ne diras jamais à quelqu'un que tu veux séduire.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1641, text: `Confesse la chose qui te fait rester dans une relation même quand tu sais que ce n'est plus vraiment là.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1642, text: `Confesse le fantasme que tu n'assumes pas car tu penses qu'il en dit trop sur toi.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1643, text: `Confesse quelque chose sur ta vie intime que personne dans ce groupe ne se douterait.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1644, text: `Confesse la vraie raison pour laquelle tu as dit non à quelqu'un qui te plaisait pourtant.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1645, text: `Confesse si tu as déjà entretenu une relation parallèle — même émotionnelle seulement.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1646, text: `Confesse ce que tu attends physiquement d'une rencontre sans jamais oser le dire à voix haute.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1647, text: `Confesse si tu as déjà simulé quelque chose pour éviter une situation inconfortable.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },
  { id: 1648, text: `Confesse le moment précis où tu as su que tu voulais quelqu'un mais tu as quand même fait semblant que non.`, game: 'confessions', level: 3, theme: 'hot', type: 'confession', tags: ['confession', 'hot'] },

  // ============================================================
  // 😈 SENTENCE — Nouvelles (s'ajoutent à SENTENCE_QUESTIONS)
  // ============================================================
  // NB : ces questions sont à copier dans le tableau SENTENCE_QUESTIONS avec IDs sq31+
  // On les met ici en format question pour référence
  { id: 1649, text: `Le groupe juge : qui mérite le plus d'être mis en quarantaine des réseaux sociaux pour 1 semaine ?`, game: 'sentence', level: 1, theme: 'soft', type: 'question', tags: ['sentence', 'groupe'], needsPlayers: true },
  { id: 1650, text: `Le groupe décide : qui doit envoyer un message gênant à quelqu'un dans ses contacts — le groupe choisit à qui.`, game: 'sentence', level: 1, theme: 'soft', type: 'question', tags: ['sentence', 'groupe'], needsPlayers: true },
  { id: 1651, text: `Le groupe condamne : qui doit faire une déclaration sincère à voix haute devant tout le monde ?`, game: 'sentence', level: 2, theme: 'hard', type: 'question', tags: ['sentence', 'groupe'], needsPlayers: true },
  { id: 1652, text: `Le groupe statue : qui est le moins fiable pour garder un secret ? La personne désignée doit confirmer ou démentir.`, game: 'sentence', level: 2, theme: 'hard', type: 'question', tags: ['sentence', 'groupe'], needsPlayers: true },
  { id: 1653, text: `Le groupe prononce : qui a le plus grand écart entre son image publique et sa vraie personnalité ?`, game: 'sentence', level: 2, theme: 'hard', type: 'question', tags: ['sentence', 'groupe'], needsPlayers: true },
  { id: 1654, text: `Le groupe tranche : qui ici est le plus susceptible de tomber amoureux(se) de la mauvaise personne à répétition ?`, game: 'sentence', level: 3, theme: 'hot', type: 'question', tags: ['sentence', 'groupe', 'hot'], needsPlayers: true },
  { id: 1655, text: `Le groupe décide : qui doit choisir entre embrasser quelqu'un dans le groupe ou partager son écran de téléphone pendant 1 minute ?`, game: 'sentence', level: 3, theme: 'hot', type: 'question', tags: ['sentence', 'groupe', 'hot'], needsPlayers: true },

  // ============================================================
  // ✏️ PHRASES À TROUS — Pool élargi (+20 à ajouter dans PHRASES_A_TROUS_POOL)
  // ============================================================
  { id: 1656, text: `Si je devais te décrire en une odeur, ce serait ___. Et oui, j'assume complètement.`, game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1657, text: `Mon plus grand red flag en soirée c'est ___, mais dans le bon sens du terme.`, game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1658, text: `Je suis inarrêtable dès que ___. Personne peut rien faire contre ça.`, game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1659, text: `La personne à ma gauche mérite une médaille pour ___. Je le pense vraiment.`, game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['phrases_a_trous', 'groupe'] },
  { id: 1660, text: `Si ma vie était un film, le titre serait "___" et le genre serait surprenant.`, game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1661, text: `Mon talent caché qui ne sert à rien mais que j'adore c'est ___. Oui vraiment.`, game: 'phrases_a_trous', level: 1, theme: 'soft', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1662, text: `La chose la plus honnête que je pourrais dire sur moi en ce moment c'est ___.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous', 'personnel'] },
  { id: 1663, text: `Si quelqu'un dans ce groupe me connaissait vraiment, il/elle saurait que ___.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous', 'groupe'] },
  { id: 1664, text: `Je suis complètement irrésistible quand ___. Ne me contredis pas.`, game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['phrases_a_trous', 'hot'] },
  { id: 1665, text: `La chose que je trouverais irrésistible chez quelqu'un ce soir c'est si il/elle ___.`, game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['phrases_a_trous', 'hot'] },
  { id: 1666, text: `Je ne dirais jamais ça à quelqu'un que je veux séduire, mais entre nous : ___.`, game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['phrases_a_trous', 'hot'] },
  { id: 1667, text: `Mon type exact en une phrase : quelqu'un qui ___ mais qui aussi ___.`, game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['phrases_a_trous', 'hot'] },
  { id: 1668, text: `Ce qui me fait craquer instantanément pour quelqu'un c'est quand il/elle ___.`, game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['phrases_a_trous', 'hot'] },
  { id: 1669, text: `Je suis ___ en relation, et je le revendique même si ça surprend les gens.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1670, text: `La chose que j'aurais aimé qu'on me dise avant mes premières relations c'est ___.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous', 'personnel'] },
  { id: 1671, text: `Si je devais résumer ma vie amoureuse en un meme, ce serait ___.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1672, text: `La chose que je refuse d'admettre mais que tout le monde ici sait probablement c'est ___.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous', 'groupe'] },
  { id: 1673, text: `Si tu passais une soirée dans ma tête, tu serais surpris(e) de voir ___.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1674, text: `Mon ex dirait que mon plus gros défaut en relation c'est ___. Et il/elle aurait pas tort.`, game: 'phrases_a_trous', level: 2, theme: 'hard', type: 'trous', tags: ['phrases_a_trous'] },
  { id: 1675, text: `La vraie raison pour laquelle je suis encore célibataire / encore ensemble c'est ___.`, game: 'phrases_a_trous', level: 3, theme: 'hot', type: 'trous', tags: ['phrases_a_trous', 'hot'] },

  // ============================================================
  // 🎯 TEST DE PURETÉ — Nouvelles (game: test_de_purete)
  // ============================================================
  { id: 1676, text: `Tu as déjà parlé à quelqu'un uniquement parce qu'il/elle te plaisait et sans aucune autre raison.`, game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete'] },
  { id: 1677, text: `Tu as déjà relu tes propres messages dans une conversation pour te convaincre que tu n'étais pas trop intense.`, game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete'] },
  { id: 1678, text: `Tu as déjà créé une occasion de revoir quelqu'un sans avoir l'air d'en avoir envie.`, game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete'] },
  { id: 1679, text: `Tu as déjà mal interprété un signe de quelqu'un et construit une histoire dans ta tête.`, game: 'test_de_purete', level: 1, theme: 'soft', type: 'purete', tags: ['purete'] },
  { id: 1680, text: `Tu as déjà menti sur une expérience pour paraître plus à l'aise que tu n'étais.`, game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete'] },
  { id: 1681, text: `Tu as déjà utilisé la jalousie comme outil de séduction volontairement.`, game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete'] },
  { id: 1682, text: `Tu as déjà choisi quelqu'un par défaut plutôt que par réelle envie.`, game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete'] },
  { id: 1683, text: `Tu as déjà gardé quelqu'un "en attente" sans lui dire clairement que tu n'étais pas intéressé(e).`, game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete'] },
  { id: 1684, text: `Tu as déjà eu une tension physique avec quelqu'un et préféré ne rien faire pour l'entretenir plus longtemps.`, game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete'] },
  { id: 1685, text: `Tu as déjà envoyé un message ambigu à quelqu'un juste pour voir sa réaction sans vouloir aller plus loin.`, game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete'] },
  { id: 1686, text: `Tu as déjà été dans une situation où tu n'as pas dit stop alors que tu aurais dû.`, game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete'] },
  { id: 1687, text: `Tu as déjà eu une conversation de 4h avec quelqu'un en te disant que ça ne menait nulle part.`, game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete'] },
  { id: 1688, text: `Tu as déjà fait semblant d'être moins intéressé(e) pour ne pas avoir l'air trop disponible.`, game: 'test_de_purete', level: 2, theme: 'hard', type: 'purete', tags: ['purete'] },
  { id: 1689, text: `Tu as déjà eu des sentiments pour quelqu'un de complètement inaccessible et alimenté ça volontairement.`, game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete'] },
  { id: 1690, text: `Tu as déjà confondu l'envie physique avec des sentiments plus profonds au moins une fois.`, game: 'test_de_purete', level: 3, theme: 'hot', type: 'purete', tags: ['purete'] },

  // ============================================================
  // 🎯 QUI A LE PLUS PROBABLEMENT... — Nouveau mode (type: vote)
  // Inspiré de Drunk Stoned or Stupid / KiKaDi
  // ============================================================
  { id: 1691, text: `Qui a le plus probablement déjà quitté une soirée sans prévenir personne ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_probable', 'ridicule'], needsPlayers: true },
  { id: 1692, text: `Qui a le plus probablement une playlist secrète qu'il/elle n'assume pas ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_probable', 'ridicule'], needsPlayers: true },
  { id: 1693, text: `Qui a le plus probablement parlé en mal de quelqu'un 5 minutes après lui avoir dit que tout allait bien ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_probable', 'classique'], needsPlayers: true },
  { id: 1694, text: `Qui a le plus probablement des tonnes de captures d'écran de conversations compromettantes ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_probable', 'classique'], needsPlayers: true },
  { id: 1695, text: `Qui a le plus probablement envoyé un message d'amour accidentellement à la mauvaise personne ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_probable', 'ridicule'], needsPlayers: true },
  { id: 1696, text: `Qui a le plus probablement invité quelqu'un en sachant pertinemment que ça allait être gênant ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'classique'], needsPlayers: true },
  { id: 1697, text: `Qui a le plus probablement eu une conversation complète dans sa tête avec quelqu'un et ne l'a jamais eue en vrai ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'ridicule'], needsPlayers: true },
  { id: 1698, text: `Qui a le plus probablement déjà dit "je suis pas jaloux(se)" en étant complètement jaloux(se) ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'hard'], needsPlayers: true },
  { id: 1699, text: `Qui a le plus probablement eu un plan pour séduire quelqu'un qui s'est totalement retourné contre lui/elle ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_probable', 'hot'], needsPlayers: true },
  { id: 1700, text: `Qui a le plus probablement déjà fait semblant de ne pas être attiré(e) par quelqu'un dans ce groupe ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_probable', 'hot', 'groupe'], needsPlayers: true },
  { id: 1701, text: `Qui a le plus probablement une théorie sur chaque personne dans ce groupe qu'il/elle n'a jamais dite ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'groupe'], needsPlayers: true },
  { id: 1702, text: `Qui a le plus probablement commencé une relation qu'il/elle savait déjà vouée à l'échec ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_probable', 'hot'], needsPlayers: true },
  { id: 1703, text: `Qui a le plus probablement cherché quelqu'un de ce groupe sur les réseaux avant de le/la rencontrer en vrai ?`, game: 'qui_dans_groupe', level: 1, theme: 'soft', type: 'vote', tags: ['qui_probable', 'classique', 'groupe'], needsPlayers: true },
  { id: 1704, text: `Qui a le plus probablement des attentes très précises pour une soirée romantique mais ne les dira jamais ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_probable', 'hot'], needsPlayers: true },
  { id: 1705, text: `Qui a le plus probablement pleuré sur quelqu'un qui n'en valait vraiment pas la peine ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'hard'], needsPlayers: true },
  { id: 1706, text: `Qui a le plus probablement menti sur un chiffre — son âge, ses partenaires, son salaire — pour paraître mieux ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'hard'], needsPlayers: true },
  { id: 1707, text: `Qui a le plus probablement un crush actuel dans ce groupe et fait semblant de ne pas l'avoir ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_probable', 'hot', 'groupe'], needsPlayers: true },
  { id: 1708, text: `Qui a le plus probablement encore le numéro d'un ex enregistré sous un alias ?`, game: 'qui_dans_groupe', level: 3, theme: 'hot', type: 'vote', tags: ['qui_probable', 'hot'], needsPlayers: true },
  { id: 1709, text: `Qui a le plus probablement dit "j'ai pas de type particulier" en ayant un type très précis ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'hard'], needsPlayers: true },
  { id: 1710, text: `Qui a le plus probablement des discussions de groupe pour parler de quelqu'un d'autre dans ce groupe ?`, game: 'qui_dans_groupe', level: 2, theme: 'hard', type: 'vote', tags: ['qui_probable', 'groupe'], needsPlayers: true },

  // ============================================================
  // 🔐 36 QUESTIONS — Mode Se Découvrir (nouveau)
  // Inspiré de la recherche "Fast Friends" — connexion progressive
  // ============================================================
  { id: 1711, text: `Si tu pouvais inviter n'importe quelle personne à dîner ce soir — morte ou vivante — qui serait-ce et pourquoi ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1712, text: `Y a-t-il quelque chose que tu as voulu faire depuis longtemps mais que tu n'as jamais osé ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1713, text: `Quelle est la chose dont tu es le plus reconnaissant(e) dans ta vie en ce moment ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1714, text: `Si tu pouvais changer une chose dans la façon dont tu as été élevé(e), ce serait quoi ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1715, text: `Prends 4 minutes et raconte à l'autre la plus longue histoire de ta vie. Vraiment. Commence maintenant.`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1716, text: `Si tu apprenais ce soir que tu mourras demain, qu'est-ce qui te manquerait le plus de ne pas avoir dit à quelqu'un ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1717, text: `Quel rôle joue l'amitié dans ta vie — et est-ce que tu as vraiment ce que tu cherches là-dedans ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1718, text: `Qu'est-ce qui te fait te sentir le plus vivant(e) ? Pas ce que tu devrais répondre — ce qui est vrai.`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1719, text: `Y a-t-il quelqu'un avec qui tu as perdu le contact et avec qui tu aimerais retrouver la relation que vous aviez ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1720, text: `Dis quelque chose de positif sur la personne en face de toi — une vraie observation, pas un compliment banal.`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['36questions', 'connexion', 'groupe'] },
  { id: 1721, text: `Qu'est-ce que tu considères comme trop intime pour partager avec quelqu'un que tu viens de rencontrer — et est-ce que tu l'as quand même dit ce soir ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1722, text: `Si on devenait proches toi et moi — quelle serait la chose dont tu aimerais que je sois conscient(e) sur toi ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['36questions', 'connexion'] },
  { id: 1723, text: `Qu'est-ce que tu cherches vraiment dans une rencontre en ce moment — honnêtement ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['36questions', 'connexion', 'hot'] },

  // ============================================================
  // 🚩 RED FLAGS — Nouveau mode (dilemmes de séduction)
  // Inspiré de Red Flags card game
  // ============================================================
  { id: 1724, text: `La personne parfaite pour toi vient de te contacter. Elle est drôle, attentionnée, et attirante. Mais elle répond à ses messages en moyenne 3 jours plus tard. Tu continues ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['red_flags', 'dilemme'] },
  { id: 1725, text: `Quelqu'un te plaît vraiment. Il/elle est tout ce que tu recherches. Mais il/elle suit encore son ex sur tous les réseaux et like tout ce qu'il/elle poste. Deal-breaker ?`, game: 'tu_preferes', level: 1, theme: 'soft', type: 'dilemme', tags: ['red_flags', 'dilemme'] },
  { id: 1726, text: `Tu rencontres quelqu'un d'incroyable. Parfaite connexion. Mais il/elle te dit très vite "je tombe vite amoureux(se), j'y peux rien". Attrayant ou alarmant ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['red_flags', 'dilemme'] },
  { id: 1727, text: `La personne de tes rêves. Mais elle est amie intime avec son ex — ils se voient régulièrement. Ça te va ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['red_flags', 'dilemme'] },
  { id: 1728, text: `Tout est parfait avec quelqu'un. Mais quand tu lui poses une vraie question sur lui/elle, il/elle sourit et change de sujet. Charmant ou inquiétant ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['red_flags', 'dilemme'] },
  { id: 1729, text: `Quelqu'un de fantastique. Mais il/elle dit clairement "j'ai pas besoin de m'attacher". Est-ce que tu tentes quand même ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['red_flags', 'hot'] },
  { id: 1730, text: `La connexion est réelle. Mais il/elle a eu 3 relations sérieuses qui se sont toutes terminées de la même façon selon lui/elle — par la faute de l'autre. Question : tu stays ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['red_flags', 'hot'] },
  { id: 1731, text: `Quelqu'un d'irrésistible. Mais il/elle te dit en souriant "j'aime pas qu'on me mette la pression" — alors que tu n'as rien dit encore. Tu le décode comment ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['red_flags', 'hot'] },
  { id: 1732, text: `Tu craques totalement pour quelqu'un. La chimie est là. Mais il/elle te dit "je suis honnête, je cherche quelque chose de léger pour l'instant". C'est assez pour toi ?`, game: 'tu_preferes', level: 3, theme: 'hot', type: 'dilemme', tags: ['red_flags', 'hot'] },
  { id: 1733, text: `Quelqu'un te plaît vraiment. Mais il/elle ne t'a jamais demandé une seule question sur toi — et la conversation était bonne quand même. Est-ce un red flag ou juste son style ?`, game: 'tu_preferes', level: 2, theme: 'hard', type: 'dilemme', tags: ['red_flags', 'hard'] },

  // ============================================================
  // 👂 PARANOIA — Nouveau mode (chuchotements + révélations)
  // Le joueur actif chuchote une question à son voisin. Le voisin
  // répond à voix haute (un prénom ou oui/non). Si la cible veut
  // connaître la question, elle boit ou accomplit un gage.
  // ============================================================
  { id: 1734, text: `[Paranoia] Qui dans ce groupe serait le meilleur colocataire ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },
  { id: 1735, text: `[Paranoia] Qui dans ce groupe tu appellerais en premier si tu avais un problème grave ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },
  { id: 1736, text: `[Paranoia] Qui dans ce groupe serait le plus dangereux à avoir comme ennemi ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },
  { id: 1737, text: `[Paranoia] Qui dans ce groupe tu ne laisserais jamais conduire ?`, game: 'verite_ou_bois', level: 1, theme: 'soft', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },
  { id: 1738, text: `[Paranoia] Qui dans ce groupe mérite le plus d'entendre quelque chose de difficile ce soir ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },
  { id: 1739, text: `[Paranoia] Qui dans ce groupe tu verrais bien dans 10 ans avec une vie complètement différente ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },
  { id: 1740, text: `[Paranoia] Qui dans ce groupe tu trouves le plus attirant(e) sans avoir à faire d'effort ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['paranoia', 'groupe', 'hot'], needsPlayers: true },
  { id: 1741, text: `[Paranoia] Qui dans ce groupe tu embrasserais si vous étiez les deux derniers sur Terre ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['paranoia', 'groupe', 'hot'], needsPlayers: true },
  { id: 1742, text: `[Paranoia] Qui dans ce groupe a la meilleure énergie romantique sans même le chercher ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['paranoia', 'groupe', 'hot'], needsPlayers: true },
  { id: 1743, text: `[Paranoia] Qui dans ce groupe tu verrais bien passer la nuit ici ce soir ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['paranoia', 'groupe', 'hot'], needsPlayers: true },
  { id: 1744, text: `[Paranoia] Qui dans ce groupe semble calme mais doit être intense en relation ?`, game: 'verite_ou_bois', level: 3, theme: 'hot', type: 'question', tags: ['paranoia', 'groupe', 'hot'], needsPlayers: true },
  { id: 1745, text: `[Paranoia] Qui dans ce groupe semble avoir quelque chose à cacher ce soir ?`, game: 'verite_ou_bois', level: 2, theme: 'hard', type: 'question', tags: ['paranoia', 'groupe'], needsPlayers: true },

  // ============================================================
  // ⚡ GAGES DÉFIS — Nouveaux (+20 Soft +20 Hard +20 Hot)
  // ============================================================
  // Soft
  { id: 1746, text: `Fais une imitation de quelqu'un dans le groupe sans dire son nom. Le groupe devine en 30 secondes.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1747, text: `Envoie un message vocal de 20 secondes sur ta vision de la soirée parfaite — sans filtre. Le groupe écoute.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1748, text: `Fais un discours de 45 secondes pour te vendre comme partenaire idéal(e). Le groupe vote.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1749, text: `Explique en 1 minute pourquoi la personne à ta droite devrait gagner un Oscar. Le groupe juge.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1750, text: `Poste quelque chose de sincère (pas de meme, pas d'ironie) sur tes réseaux. Le groupe choisit le sujet.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1751, text: `Fais semblant d'être au téléphone avec quelqu'un que le groupe désigne pendant 1 minute. Sans script.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1752, text: `Crée un titre de film avec les prénoms de 3 personnes dans le groupe. Explique le synopsis.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule', 'groupe'] },
  { id: 1753, text: `Décris la soirée de ce soir comme si tu écrivais une critique pour un journal. 30 secondes.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1754, text: `Parle pendant 1 minute d'un sujet que le groupe impose — en faisant semblant d'être un expert absolu.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1755, text: `Envoie à quelqu'un dans tes contacts "Hey, je pensais à toi". Le groupe choisit à qui.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1756, text: `Montre au groupe les 3 dernières photos de ta galerie et commente chacune honnêtement.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1757, text: `Fais 1 tour complet de la pièce en marchant comme si tu étais un mannequin sur un défilé. Musique optionnelle.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1758, text: `Change ta photo de profil principale pour une photo que le groupe choisit. Tu la gardes 30 minutes minimum.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'ridicule'] },
  { id: 1759, text: `Raconte en 45 secondes ton pire souvenir de séduction — l'histoire complète. Avec les détails.`, game: 'action_ou_verite', level: 1, theme: 'soft', type: 'defi', tags: ['gage', 'classique'] },
  // Hard gages
  { id: 1760, text: `Donne ton téléphone à la personne à ta gauche. Elle peut envoyer un seul message à n'importe quel contact. Elle choisit.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'hard'] },
  { id: 1761, text: `Réponds à 5 questions directes du groupe sur ta vie amoureuse actuelle. Sans esquiver une seule fois.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1762, text: `Envoie un message vocal de 30 secondes à la personne à qui tu penses le plus en ce moment. Le groupe écoute avant l'envoi.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1763, text: `Dis à chaque personne du groupe une chose vraie que tu n'as jamais dite — une par personne. Tu as 2 minutes.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1764, text: `Montre ta liste Spotify "récemment joué" et commente les 5 premières sans te défendre.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1765, text: `Envoie un message "on devrait se voir bientôt, j'y pense souvent" à quelqu'un que tu n'as pas vu depuis longtemps. Le groupe vérifie.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1766, text: `Fais un bilan honnête de ta dernière relation en 1 minute. Qui avait tort, qui avait raison, et pourquoi ça n'a pas marché vraiment.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel'] },
  { id: 1767, text: `Dis à voix haute ce que tu veux vraiment de ce soir. Une seule réponse honnête.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'groupe', 'personnel'] },
  { id: 1768, text: `Montre les 5 applications que tu utilises le plus. Commente chacune sans te justifier.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1769, text: `Révèle le dernier message que tu as taché de ne pas lire trop vite pour ne pas avoir à répondre.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'classique'] },
  { id: 1770, text: `Dis au groupe la chose la plus honnête sur toi en ce moment — pas ce que tu veux projeter, ce qui est vrai.`, game: 'action_ou_verite', level: 2, theme: 'hard', type: 'defi', tags: ['gage', 'personnel', 'groupe'] },
  // Hot gages
  { id: 1771, text: `Désigne quelqu'un dans le groupe et dis-lui en 3 phrases ce qui te plaît physiquement chez lui/elle. Maintenant.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1772, text: `Envoie un message flirty à quelqu'un que tu trouves attirant(e) — que le groupe connaît ou non. Le groupe lit la réponse s'il y en a une.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1773, text: `Dis au groupe ce que tu ferais si tu avais carte blanche ce soir sans conséquences. Honnêtement.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1774, text: `Classe les personnes du groupe par ordre d'attraction physique. Le groupe peut commenter.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'], needsPlayers: true },
  { id: 1775, text: `Envoie un message à quelqu'un de tes contacts en lui disant quelque chose que tu aurais voulu dire. Le groupe choisit à qui.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1776, text: `Raconte en 1 minute la situation la plus tendue sexuellement que tu aies vécue sans que ça ne soit allé plus loin.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1777, text: `Dis à la personne de ton choix dans le groupe ce qu'elle dégage qui t'attire — en étant précis(e) et sans sourire gêné.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1778, text: `Montre le contact dans ton téléphone enregistré sous un alias ou un emoji — et explique pourquoi.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot'] },
  { id: 1779, text: `Fais semblant de draguer la personne en face de toi en utilisant uniquement des questions. 1 minute. Le groupe juge sur 10.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },
  { id: 1780, text: `Révèle ce que tu recherches vraiment dans une rencontre en ce moment — version brutalement honnête.`, game: 'action_ou_verite', level: 3, theme: 'hot', type: 'defi', tags: ['gage', 'hot', 'groupe'] },

];

// ============================================================
// NOUVELLES CARTES ÉVÉNEMENTS
// ============================================================

// Chrono Défis supplémentaires (IDs c19-c30)
export const NEW_CHRONO_DEFIS: ChronoDefi[] = [
  { id: `c19`, text: `Fais le tour de la pièce en touchant 5 objets différents imposés par le groupe en moins de 20 secondes.`, seconds: 20, penaltySips: 2, variant: 'physical' },
  { id: `c20`, text: `Dis 10 prénoms de célébrités de nationalités différentes en 30 secondes. Pas deux fois le même pays.`, seconds: 30, penaltySips: 3, variant: 'mental' },
  { id: `c21`, text: `Fais 30 secondes de danse non-stop dans le style que le groupe impose. Pas de pause.`, seconds: 30, penaltySips: 3, variant: 'physical' },
  { id: `c22`, text: `Répète la phrase "Je suis le/la plus charismatique de ce groupe" 5 fois avec des intonations différentes en 20 secondes.`, seconds: 20, penaltySips: 1, variant: 'mental' },
  { id: `c23`, text: `Nomme 7 films avec le même acteur/actrice en 20 secondes. Le groupe choisit l'acteur.`, seconds: 20, penaltySips: 1, variant: 'mental' },
  { id: `c24`, text: `Envoie un emoji à chaque membre du groupe qui le représente parfaitement en 45 secondes. Le groupe juge.`, seconds: 45, penaltySips: 2, variant: 'physical' },
  { id: `c25`, text: `Chante le refrain de 3 chansons imposées par le groupe en moins de 40 secondes. À la suite.`, seconds: 40, penaltySips: 2, variant: 'mental' },
  { id: `c26`, text: `Compte à rebours de 30 à 1 en n'utilisant que des nombres impairs. Le groupe vérifie.`, seconds: 25, penaltySips: 3, variant: 'physical' },
  { id: `c27`, text: `Dessine un portrait de la personne à ta gauche en 30 secondes. Le groupe note sur 10.`, seconds: 30, penaltySips: 1, variant: 'physical' },
  { id: `c28`, text: `Trouve une rime pour chaque prénom des personnes dans le groupe en 45 secondes.`, seconds: 45, penaltySips: 1, variant: 'mental' },
  { id: `c29`, text: `Mime une scène de film romantique connu en 30 secondes sans parler. Le groupe devine.`, seconds: 30, penaltySips: 3, variant: 'mental' },
  { id: `c30`, text: `Explique en 20 secondes pourquoi tu mérites de gagner ce jeu. Sois convaincant(e).`, seconds: 20, penaltySips: 2, variant: 'physical' },
];

// Malus Durables supplémentaires (IDs m13-m20)
export const NEW_MALUS_CARDS: MalusCard[] = [
  { id: `m13`, title: `Tu dois commencer chaque`, description: `Tu dois commencer chaque phrase par "Honnêtement..." pendant les 5 prochaines questions.`, turns: 5, penaltyText: `2 gorgées si tu oublies` },
  { id: `m14`, title: `Tu dois parler en`, description: `Tu dois parler en chuchotant jusqu'à la prochaine carte événement.`, turns: 999, penaltyText: `2 gorgées si tu oublies` },
  { id: `m15`, title: `Tu ne peux plus`, description: `Tu ne peux plus dire "je" — remplace par ton prénom pendant 4 tours.`, turns: 4, penaltyText: `2 gorgées si tu oublies` },
  { id: `m16`, title: `Tu dois sourire pendant`, description: `Tu dois sourire pendant chaque réponse que tu donnes, peu importe le sujet, pendant 3 tours.`, turns: 3, penaltyText: `2 gorgées si tu oublies` },
  { id: `m17`, title: `Chaque fois que tu`, description: `Chaque fois que tu passes, tu dois dire quelque chose de sincère sur la personne à ta gauche.`, turns: 999, penaltyText: `2 gorgées si tu oublies` },
  { id: `m18`, title: `Tu dois répondre à`, description: `Tu dois répondre à toutes tes questions en commençant par raconter un souvenir lié au sujet.`, turns: 3, penaltyText: `2 gorgées si tu oublies` },
  { id: `m19`, title: `Interdiction de croiser les`, description: `Interdiction de croiser les bras ou les jambes pendant 5 tours. Si tu oublies, 1 gorgée.`, turns: 5, penaltyText: `2 gorgées si tu oublies` },
  { id: `m20`, title: `Tu dois donner ton`, description: `Tu dois donner ton vrai avis sur chaque question en plus de ta réponse pendant 3 tours.`, turns: 3, penaltyText: `2 gorgées si tu oublies` },
];

// Événements Globaux supplémentaires (IDs g13-g20)
export const NEW_GLOBAL_EVENTS: GlobalEventCard[] = [
  { id: `g13`, emoji: `🌪️`, title: `Tout le groupe`, description: `Tout le groupe : chacun dit quelque chose qu'il n'a jamais dit à voix haute dans ce groupe. Aucune exception.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g14`, emoji: `🎯`, title: `Tout le groupe`, description: `Tout le groupe vote : qui ici est le plus susceptible de faire une décision impulsive ce soir ? La personne choisie boit et répond à une question bonus.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g15`, emoji: `💬`, title: `Pause vérité `, description: `Pause vérité : chaque joueur pose une question à la personne de son choix dans le groupe. Tout le monde répond.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g16`, emoji: `🔄`, title: `Round silencieux `, description: `Round silencieux : pendant 2 minutes, la seule communication autorisée est gestuelle. Si quelqu'un parle, il boit.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g17`, emoji: `🎭`, title: `Tout le groupe`, description: `Tout le groupe : chacun complète la phrase "Ce soir, si je pouvais dire une chose sans conséquences, ce serait..."`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g18`, emoji: `⚡`, title: `Moment de gratitude`, description: `Moment de gratitude chaotique : chaque joueur dit quelque chose de sincère sur la personne à sa droite. Pas de sarcasme autorisé.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g19`, emoji: `🌊`, title: `Vote collectif `, description: `Vote collectif : quel duo dans ce groupe dégagerait le plus de tension si on les laissait seuls 5 minutes ? Le duo désigné fait un défi ensemble.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
  { id: `g20`, emoji: `🎪`, title: `Le groupe décide`, description: `Le groupe décide d'un gage collectif. Chacun propose une option, le groupe vote. Tout le monde s'y soumet.`, targetDescription: `Tout le groupe`, sips: 2, direction: `drink` },
];
