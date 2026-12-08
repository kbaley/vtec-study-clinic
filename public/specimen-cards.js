// Each ID is the Wikimedia Commons page ID for the accompanying licensed photograph.
function specimen(id, topic, question, alt, answer, author, license) {
  return { id, topic, question, alt, answer, author, license, format: 'Image identification' };
}

export const specimens = [
  specimen(64157267, 'Blood cells', 'Identify the white cell in the centre of this canine blood film. Which nuclear feature supports your answer?',
    'A pale cell near the centre contains several dark purple nuclear lobes joined by thin strands.',
    'Segmented neutrophil. Trace the narrow connections between the lobes of its nucleus. The surrounding red cells provide a size comparison.', 'Lance Wheeler', 'BY 4.0'),
  specimen(681722, 'Ectoparasites', 'This organism was found in a canine skin scraping. Identify its genus from the specimen just to the right of the dark hair.',
    'Beside the hair is a long, narrow organism with short legs clustered toward one end and a tapered abdomen.',
    'Demodex. The short legs cluster at the front of an elongated, cigar-shaped body. The much darker structure beside it is a hair.', 'Joel Mills', 'BY-SA 3.0'),
  specimen(951822, 'Parasite ova', 'Identify the egg in this canine fecal specimen. Which feature would you check at both ends?',
    'A brown, barrel-shaped egg lies diagonally in the field. A pale cap projects from each end.',
    'Canine whipworm (Trichuris vulpis). Look for the two polar plugs on the thick, smooth, barrel-shaped shell.', 'Joel Mills', 'BY-SA 3.0'),
  specimen(7761793, 'Blood cells', 'Which leukocyte is in the centre of this stained blood film? Give one cytoplasmic clue.',
    'One large cell among red cells has a two-lobed purple nucleus and numerous coarse reddish granules.',
    'Eosinophil. The coarse red-orange cytoplasmic granules and lobed nucleus are the identifying features in this example. Granule appearance varies by species.', 'Bobjgalindo', 'BY-SA 4.0'),
  specimen(1771604, 'Ectoparasites', 'A coat comb recovered this specimen. Identify the type of ectoparasite and the feature of its legs that helps you recognize it.',
    'A brown, wingless insect in side view has a deep body and a large jointed hind leg extending behind it.',
    'Flea (a cat flea in this photograph). The enlarged hind legs are adapted for jumping. The side view shows its deep body profile.', 'Evanherk', 'BY-SA 3.0'),
  specimen(1634620, 'Parasite ova', 'Which group of intestinal parasites produces an egg like this one from a dog? Give two visible clues.',
    'An elongated oval object with a thin smooth shell encloses a cluster of rounded cells.',
    'Hookworm-type egg. Look for the thin oval shell and the cluster of dividing cells (blastomeres). Several canine hookworms produce similar eggs.', 'Joel Mills', 'BY-SA 3.0'),
  specimen(162891141, 'Blood cells', 'Identify the canine blood cells marked with crossed measurement lines. What causes their pale centres?',
    'Crossed lines mark round pink discs with a darker rim and a lighter centre. The scale bar represents 7 µm.',
    'Erythrocytes (red blood cells). The biconcave disc is thinner at its centre, producing central pallor. The crossed lines are measurement marks.', 'A. L. Montoya-Navarrete, A. L. Guerrero-Barrera, T. Quezada-Tristán, A. G. Valdivia-Flores and M. J. Cano-Rábano', 'BY 4.0'),
  specimen(24865274, 'Ectoparasites', 'This specimen came from a puppy’s external ear canal. Which mite is most consistent with the image and collection site?',
    'An oval-bodied mite occupies the centre of the field, with jointed legs extending beyond its body margin.',
    'Otodectes cynotis, the ear mite. Its oval body and projecting legs, together with the ear-canal collection site, support the identification.', 'Fourrure', 'BY-SA 2.0'),
  specimen(1065404, 'Parasite ova', 'Which ascarid genus fits this egg from a dog? Inspect the shell surface as well as the outline.',
    'A nearly round brown egg with a thick outline and a finely textured outer surface.',
    'Toxocara (T. canis in this photograph). The nearly spherical shape and rough, pitted shell help distinguish it from the smooth-shelled Toxascaris egg.', 'Joel Mills', 'BY-SA 3.0')
];

export function specimenCredit(card) {
  const [terms, version] = card.license.toLowerCase().split(' ');
  return `<small>Photo by ${card.author} · <a href="https://commons.wikimedia.org/?curid=${card.id}">Original photograph</a> · <a href="https://creativecommons.org/licenses/${terms}/${version}/">CC ${card.license}</a></small>`;
}
