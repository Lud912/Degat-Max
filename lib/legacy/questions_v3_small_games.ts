import { Question } from './questions';

export const SMALL_GAMES_V3_QUESTIONS: Question[] = [
  // =========================================================================
  // SENTENCE v2 (30 chefs d'accusation absurdes - IDs 2001 à 2030)
  // Format : Accusé ({j1}), Procureur ({j2}), Jury (le groupe)
  // =========================================================================
  {
    id: 2001,
    text: "{j1}, vous êtes accusé(e) d'avoir dit « je pars dans 5 minutes » il y a 40 minutes et d'être toujours assis(e) ici.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'soiree']
  },
  {
    id: 2002,
    text: "{j1}, vous êtes accusé(e) d'avoir mis un like sur la photo d'un(e) ex à 3h14 du matin « par accident ».",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'ex']
  },
  {
    id: 2003,
    text: "{j1}, vous êtes accusé(e) de faire semblant d'avoir vu la série culte dont tout le monde parle juste pour ne pas être exclu(e).",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'culture']
  },
  {
    id: 2004,
    text: "{j1}, vous êtes accusé(e) d'avoir répondu « j'arrive, je suis dans le bus » alors que vous étiez encore dans votre lit.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'retard']
  },
  {
    id: 2005,
    text: "{j1}, vous êtes accusé(e) d'avoir envoyé un audio de 6 minutes à {j2} pour raconter quelque chose qui tenait en deux phrases.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'audio']
  },
  {
    id: 2006,
    text: "{j1}, vous êtes accusé(e) de « ne plus avoir d'argent pour sortir » tout en commandant des Uber Eats trois fois par semaine.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'argent']
  },
  {
    id: 2007,
    text: "{j1}, vous êtes accusé(e) d'avoir pris le dernier morceau de pizza sans demander si quelqu'un d'autre le voulait.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'bouffe']
  },
  {
    id: 2008,
    text: "{j1}, vous êtes accusé(e) d'avoir volontairement lu un message dans la barre de notification pour ne pas déclencher le « vu ».",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'telephone']
  },
  {
    id: 2009,
    text: "{j1}, vous êtes accusé(e) d'avoir jugé silencieusement la playlist de {j2} en hochant la tête poliment.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'musique']
  },
  {
    id: 2010,
    text: "{j1}, vous êtes accusé(e) d'avoir menti sur votre taille, votre âge ou votre niveau de sport lors d'un premier rendez-vous.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'date']
  },
  {
    id: 2011,
    text: "{j1}, vous êtes accusé(e) d'avoir emprunté un chargeur, un pull ou un briquet en sachant pertinemment que vous ne le rendriez jamais.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'vol']
  },
  {
    id: 2012,
    text: "{j1}, vous êtes accusé(e) de mettre « j'écoute tout » sur vos goûts musicaux alors que vous écoutez les mêmes 12 sons depuis 2019.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'musique']
  },
  {
    id: 2013,
    text: "{j1}, vous êtes accusé(e) d'avoir créé un deuxième compte ou utilisé le téléphone de {j2} pour stalker quelqu'un.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'stalk']
  },
  {
    id: 2014,
    text: "{j1}, vous êtes accusé(e) d'avoir dit « je t'aime » ou « tu me manques » uniquement parce que vous aviez trop bu.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'alcool']
  },
  {
    id: 2015,
    text: "{j1}, vous êtes accusé(e) de rire un peu trop fort à vos propres blagues avant même d'arriver à la chute.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'humour']
  },
  {
    id: 2016,
    text: "{j1}, vous êtes accusé(e) d'avoir déjà préparé une fausse urgence familiale pour quitter une soirée qui vous ennuyait.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'soiree']
  },
  {
    id: 2017,
    text: "{j1}, vous êtes accusé(e) d'avoir dit « c'est toi qui vois pour le resto » puis d'avoir refusé les cinq propositions suivantes.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'bouffe']
  },
  {
    id: 2018,
    text: "{j1}, vous êtes accusé(e) d'avoir gardé le silence pendant qu'une personne de la table payait votre part par erreur.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'argent']
  },
  {
    id: 2019,
    text: "{j1}, vous êtes accusé(e) d'avoir un onglet ouvert dans votre navigateur que vous fermez immédiatement dès que quelqu'un approche.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'secret']
  },
  {
    id: 2020,
    text: "{j1}, vous êtes accusé(e) d'avoir fait une « pause » de 24h sur un réseau social puis d'y être retourné(e) en cachette.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'reseaux']
  },
  {
    id: 2021,
    text: "{j1}, vous êtes accusé(e) d'avoir raconté un secret de {j2} en commençant par « ne dis pas que ça vient de moi ».",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'secret']
  },
  {
    id: 2022,
    text: "{j1}, vous êtes accusé(e) d'avoir dit « j'ai pas le temps de répondre » tout en regardant trois heures de Reels.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'reseaux']
  },
  {
    id: 2023,
    text: "{j1}, vous êtes accusé(e) d'avoir déjà flirté avec quelqu'un uniquement pour obtenir un verre gratuit ou une faveur.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'flirt']
  },
  {
    id: 2024,
    text: "{j1}, vous êtes accusé(e) de mettre un réveil toutes les 5 minutes pendant une heure en réveillant tout le monde sauf vous.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'quotidien']
  },
  {
    id: 2025,
    text: "{j1}, vous êtes accusé(e) d'avoir déjà accusé un ami ou un animal de compagnie d'un bruit ou d'une odeur suspecte.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'honte']
  },
  {
    id: 2026,
    text: "{j1}, vous êtes accusé(e) de dire « on devrait vraiment se revoir bientôt » à des gens que vous n'avez aucune intention de revoir.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'social']
  },
  {
    id: 2027,
    text: "{j1}, vous êtes accusé(e) d'avoir pris une photo de votre plat avant de le manger alors qu'il n'était même pas appétissant.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'bouffe']
  },
  {
    id: 2028,
    text: "{j1}, vous êtes accusé(e) d'avoir déjà envoyé un message très gênant au mauvais destinataire et d'avoir voulu déménager.",
    game: 'sentence',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['tribunal', 'fail']
  },
  {
    id: 2029,
    text: "{j1}, vous êtes accusé(e) d'avoir juré que vous n'aimiez pas les potins tout en étant la personne la mieux informée de la pièce.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'potins']
  },
  {
    id: 2030,
    text: "{j1}, vous êtes accusé(e) d'avoir déjà simulé un fou rire pour ne pas avouer que vous n'aviez rien compris à la blague.",
    game: 'sentence',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['tribunal', 'social']
  },

  // =========================================================================
  // PHRASES À TROUS (25 nouvelles phrases - IDs 2031 à 2055)
  // =========================================================================
  {
    id: 2031,
    text: "La raison la plus stupide pour laquelle j'ai bloqué quelqu'un, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['reseaux', 'fun']
  },
  {
    id: 2032,
    text: "Si ma vie amoureuse était un titre de film, ça s'appellerait ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['amour', 'humour']
  },
  {
    id: 2033,
    text: "La dernière chose que j'ai achetée sur un coup de tête et que je regrette amèrement, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['argent', 'quotidien']
  },
  {
    id: 2034,
    text: "Ce qui pourrait me faire quitter un premier rendez-vous en moins de 5 minutes, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['date', 'redflag']
  },
  {
    id: 2035,
    text: "Le pire conseil que j'aie jamais donné à un ami, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['amitie', 'fail']
  },
  {
    id: 2036,
    text: "Mon plus grand talent complètement inutile, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['talent', 'fun']
  },
  {
    id: 2037,
    text: "Si je devenais président(e) demain, ma toute première loi serait ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['absurde', 'groupe']
  },
  {
    id: 2038,
    text: "Le mensonge que je raconte le plus souvent à mes proches, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['mensonge', 'secret']
  },
  {
    id: 2039,
    text: "La photo dans ma galerie que je ne voudrais jamais montrer à la police, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['telephone', 'honte']
  },
  {
    id: 2040,
    text: "Ce que j'ai volé au moins une fois sans jamais me faire prendre, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['secret', 'illegal']
  },
  {
    id: 2041,
    text: "Mon plus gros red flag selon mes anciens partenaires, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['amour', 'redflag']
  },
  {
    id: 2042,
    text: "La chanson que je connais par cœur alors que j'en ai honte, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['musique', 'honte']
  },
  {
    id: 2043,
    text: "Le truc le plus bizarre qui me fait craquer chez quelqu'un, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['crush', 'seduction']
  },
  {
    id: 2044,
    text: "Si je devais disparaître pour refaire ma vie, je partirais avec ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['imaginaire', 'soiree']
  },
  {
    id: 2045,
    text: "La pire excuse que j'aie inventée pour annuler un plan, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['excuse', 'fun']
  },
  {
    id: 2046,
    text: "Ce qui m'excite ou m'attire secrètement mais que je n'avoue jamais, c'est ________.",
    game: 'phrases_a_trous',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['hot', 'secret']
  },
  {
    id: 2047,
    text: "Le surnom le plus honteux qu'on m'ait donné, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['honte', 'enfance']
  },
  {
    id: 2048,
    text: "Si quelqu'un pouvait lire mes pensées pendant 10 secondes, il découvrirait que ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['secret', 'groupe']
  },
  {
    id: 2049,
    text: "La pire chose que j'aie faite sous l'effet de l'alcool, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['alcool', 'soiree']
  },
  {
    id: 2050,
    text: "Mon plus grand caprice de star si j'avais 10 millions d'euros, ce serait ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['argent', 'fun']
  },
  {
    id: 2051,
    text: "Ce que {j1} ferait en premier en cas d'apocalypse zombie, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['groupe', 'absurde']
  },
  {
    id: 2052,
    text: "Le compliment le plus bizarre que j'aie jamais reçu, c'est ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['seduction', 'fun']
  },
  {
    id: 2053,
    text: "La dernière personne que j'ai recherchée sur Instagram, c'est ________.",
    game: 'phrases_a_trous',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['reseaux', 'stalk']
  },
  {
    id: 2054,
    text: "Ce que je refuse catégoriquement d'accepter au lit, c'est ________.",
    game: 'phrases_a_trous',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['hot', 'couple']
  },
  {
    id: 2055,
    text: "Si je devais me battre contre un animal pour ma survie, je pourrais battre ________.",
    game: 'phrases_a_trous',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'absurde']
  },

  // =========================================================================
  // C'EST UN 10 MAIS... (25 nouvelles cartes - IDs 2056 à 2080)
  // =========================================================================
  {
    id: 2056,
    text: "C'est un 10 mais... il/elle applaudit quand l'avion atterrit.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'fun']
  },
  {
    id: 2057,
    text: "C'est un 10 mais... il/elle répond uniquement par des notes vocales de 4 minutes.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['telephone', 'debat']
  },
  {
    id: 2058,
    text: "C'est un 10 mais... il/elle dort avec des chaussettes même en plein mois d'août.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['quotidien', 'fun']
  },
  {
    id: 2059,
    text: "C'est un 10 mais... il/elle appelle sa mère tous les soirs à 21h en haut-parleur.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['famille', 'debat']
  },
  {
    id: 2060,
    text: "C'est un 10 mais... il/elle demande à partager l'addition au centime près dès le premier rendez-vous.",
    game: 'cest_un_10',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['argent', 'date']
  },
  {
    id: 2061,
    text: "C'est un 10 mais... il/elle ne lit jamais et dit fièrement que les livres « ça sert à rien ».",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['culture', 'debat']
  },
  {
    id: 2062,
    text: "C'est un 10 mais... il/elle a son propre prénom tatoué en gros dans le dos.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['ego', 'fun']
  },
  {
    id: 2063,
    text: "C'est un 10 mais... il/elle parle mal aux serveurs quand le plat arrive 5 minutes en retard.",
    game: 'cest_un_10',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['redflag', 'debat']
  },
  {
    id: 2064,
    text: "C'est un 10 mais... il/elle met du ketchup sur absolument tout, même les sushis et les pâtes carbonara.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['bouffe', 'absurde']
  },
  {
    id: 2065,
    text: "C'est un 10 mais... il/elle croit premier degré aux complots sur les pigeons drones.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['absurde', 'debat']
  },
  {
    id: 2066,
    text: "C'est un 10 mais... il/elle veut que tu lui envoies ta localisation en direct 24h/24.",
    game: 'cest_un_10',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['redflag', 'couple']
  },
  {
    id: 2067,
    text: "C'est un 10 mais... il/elle garde tous les cadeaux de ses ex bien en vue dans sa chambre.",
    game: 'cest_un_10',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['ex', 'debat']
  },
  {
    id: 2068,
    text: "C'est un 10 mais... il/elle fait des blagues beaufs à voix haute devant tes parents.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['humour', 'famille']
  },
  {
    id: 2069,
    text: "C'est un 10 mais... il/elle utilise encore l'expression « c'est carré dans l'axe » dans chaque phrase.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['humour', 'social']
  },
  {
    id: 2070,
    text: "C'est un 10 mais... il/elle ne lave ses draps qu'une fois tous les deux mois.",
    game: 'cest_un_10',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['hygiene', 'redflag']
  },
  {
    id: 2071,
    text: "C'est un 10 mais... il/elle est toujours en retard d'au moins 30 minutes et ne s'excuse jamais.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['retard', 'debat']
  },
  {
    id: 2072,
    text: "C'est un 10 mais... il/elle a le rire exact d'un essuie-glace qui grince.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['humour', 'physique']
  },
  {
    id: 2073,
    text: "C'est un 10 mais... il/elle prend 40 selfies avant de réussir à s'endormir ou de manger.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['reseaux', 'ego']
  },
  {
    id: 2074,
    text: "C'est un 10 mais... il/elle te trompe une fois par an mais promet que « c'est juste physique ».",
    game: 'cest_un_10',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['hot', 'couple']
  },
  {
    id: 2075,
    text: "C'est un 10 mais... il/elle est convaincu(e) que l'astrologie explique tous ses défauts.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['astro', 'debat']
  },
  {
    id: 2076,
    text: "C'est un 10 mais... il/elle a un mot de passe différent que toi sur son téléphone et le retourne systématiquement face cachée.",
    game: 'cest_un_10',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['confiance', 'couple']
  },
  {
    id: 2077,
    text: "C'est un 10 mais... il/elle regarde des TikToks à fond sans écouteurs dans les transports.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['social', 'redflag']
  },
  {
    id: 2078,
    text: "C'est un 10 mais... il/elle n'accepte jamais de perdre à un jeu de société et fait la tête pendant 2 heures.",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['jeu', 'debat']
  },
  {
    id: 2079,
    text: "C'est un 10 mais... il/elle met un point d'interrogation à la fin de chaque message « ok? » « bien? ».",
    game: 'cest_un_10',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['telephone', 'fun']
  },
  {
    id: 2080,
    text: "C'est un 10 mais... il/elle est totalement nul(le) au lit et refuse d'écouter tes conseils.",
    game: 'cest_un_10',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['hot', 'couple']
  },

  // =========================================================================
  // DÉBATS & VOTES (20 nouveaux dilemmes - IDs 2081 à 2100)
  // =========================================================================
  {
    id: 2081,
    text: "Rester ami(e) avec son ex : preuve de maturité ou bombe à retardement ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'ex']
  },
  {
    id: 2082,
    text: "Fouiller dans le téléphone de son partenaire si on a un gros doute : justifiable ou impardonnable ?",
    game: 'debats_votes',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['debat', 'couple']
  },
  {
    id: 2083,
    text: "Un baiser en soirée en étant bourré(e) : c'est déjà tromper ou ça passe ?",
    game: 'debats_votes',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['debat', 'couple']
  },
  {
    id: 2084,
    text: "Doit-on dire immédiatement la vérité si l'on sait que le partenaire d'un ami le trompe ?",
    game: 'debats_votes',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['debat', 'amitie']
  },
  {
    id: 2085,
    text: "Partir sans payer ou laisser un pourboire de 0€ quand le service est catastrophique ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'social']
  },
  {
    id: 2086,
    text: "Peut-on vraiment être meilleur(e) ami(e) avec quelqu'un du sexe opposé sans aucune ambiguïté ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'amitie']
  },
  {
    id: 2087,
    text: "Au premier rendez-vous : celui qui invite paie tout ou on fait moitié-moitié ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'date']
  },
  {
    id: 2088,
    text: "Supprimer un ami sur les réseaux juste parce qu'il a des opinions politiques opposées : normal ou excessif ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'reseaux']
  },
  {
    id: 2089,
    text: "Le ghosting après 3 rendez-vous : lâcheté totale ou façon douce de ne pas blesser ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'date']
  },
  {
    id: 2090,
    text: "Avoir un coup de foudre pour le/la frère/sœur de son meilleur ami : on tente ou c'est interdit à vie ?",
    game: 'debats_votes',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['debat', 'amitie']
  },
  {
    id: 2091,
    text: "Le couple libre : l'avenir des relations modernes ou une excuse pour éviter l'engagement ?",
    game: 'debats_votes',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['debat', 'hot']
  },
  {
    id: 2092,
    text: "Mentir sur le nombre de partenaires passés pour ne pas effrayer l'autre : acceptable ou red flag ?",
    game: 'debats_votes',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['debat', 'couple']
  },
  {
    id: 2093,
    text: "Partir en vacances avec ses amis sans son/sa partenaire : indispensable ou suspect ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'couple']
  },
  {
    id: 2094,
    text: "Les pains au chocolat ou chocolatines : la minorité boit 3 gorgées !",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'fun']
  },
  {
    id: 2095,
    text: "L'ananas sur la pizza : chef-d'œuvre sucré-salé ou crime contre l'humanité ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'bouffe']
  },
  {
    id: 2096,
    text: "Le coup de foudre existe-t-il vraiment ou est-ce uniquement de l'attirance physique ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'amour']
  },
  {
    id: 2097,
    text: "Offrir un cadeau de la même valeur que l'année dernière : normal ou manque d'effort ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'argent']
  },
  {
    id: 2098,
    text: "La jalousie dans un couple : une preuve d'amour ou un pur manque de confiance ?",
    game: 'debats_votes',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['debat', 'couple']
  },
  {
    id: 2099,
    text: "Faut-il toujours tout dire à ses parents ou garder une grosse part de jardin secret ?",
    game: 'debats_votes',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['debat', 'famille']
  },
  {
    id: 2100,
    text: "Si ton partenaire avait un fantasme un peu bizarre mais inoffensif : tu testes au moins une fois ou tu refuses direct ?",
    game: 'debats_votes',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['debat', 'hot']
  },

  // =========================================================================
  // TEST DE PURETÉ (20 nouvelles affirmations - IDs 2101 à 2120)
  // =========================================================================
  {
    id: 2101,
    text: "Déjà fait semblant d'être au téléphone pour éviter de dire bonjour à quelqu'un.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'social']
  },
  {
    id: 2102,
    text: "Déjà vomi en soirée ou dans un endroit public.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'alcool']
  },
  {
    id: 2103,
    text: "Déjà eu un trou noir complet après une soirée.",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'alcool']
  },
  {
    id: 2104,
    text: "Déjà pleuré devant un film Disney ou un dessin animé.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'emotion']
  },
  {
    id: 2105,
    text: "Déjà été viré(e) d'un bar, d'une boîte ou d'une soirée.",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'soiree']
  },
  {
    id: 2106,
    text: "Déjà menti sur son CV ou lors d'un entretien d'embauche.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'travail']
  },
  {
    id: 2107,
    text: "Déjà ghosté quelqu'un sans aucune explication.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'date']
  },
  {
    id: 2108,
    text: "Déjà fouillé dans le téléphone d'un(e) partenaire ou d'un(e) ami(e).",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'secret']
  },
  {
    id: 2109,
    text: "Déjà embrassé deux personnes différentes le même soir.",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'flirt']
  },
  {
    id: 2110,
    text: "Déjà envoyé un nude ou une photo très osée.",
    game: 'test_de_purete',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['purete', 'hot']
  },
  {
    id: 2111,
    text: "Déjà fait l'amour dans un lieu public ou semi-public.",
    game: 'test_de_purete',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['purete', 'hot']
  },
  {
    id: 2112,
    text: "Déjà passé une nuit entière à discuter avec quelqu'un sans dormir.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'amour']
  },
  {
    id: 2113,
    text: "Déjà eu un crush sur l'ex d'un(e) ami(e) proche.",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'amitie']
  },
  {
    id: 2114,
    text: "Déjà conduit sans ceinture ou grillé un feu rouge volontairement.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'route']
  },
  {
    id: 2115,
    text: "Déjà pris le train, le métro ou le bus sans ticket en priant pour ne pas croiser de contrôleur.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'illegal']
  },
  {
    id: 2116,
    text: "Déjà volé un verre ou un objet souvenir dans un bar.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'soiree']
  },
  {
    id: 2117,
    text: "Déjà regretté un tatouage, un piercing ou une coupe de cheveux.",
    game: 'test_de_purete',
    level: 1,
    theme: 'soft',
    type: 'question',
    tags: ['purete', 'physique']
  },
  {
    id: 2118,
    text: "Déjà eu un rêve érotique impliquant quelqu'un présent dans cette pièce.",
    game: 'test_de_purete',
    level: 3,
    theme: 'hot',
    type: 'question',
    tags: ['purete', 'hot']
  },
  {
    id: 2119,
    text: "Déjà fait une crise de jalousie complètement exagérée.",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'couple']
  },
  {
    id: 2120,
    text: "Déjà stalké un(e) ex ou son nouveau partenaire pendant plus de 20 minutes.",
    game: 'test_de_purete',
    level: 2,
    theme: 'hard',
    type: 'question',
    tags: ['purete', 'reseaux']
  }
];

