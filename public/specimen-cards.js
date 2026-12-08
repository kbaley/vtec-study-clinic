// Numeric asset IDs correspond to Wikimedia Commons page IDs.
function specimen(id, topic, question, alt, answer, author, license) {
  return { id, topic, question, alt, answer, author, license, format: 'Image identification' };
}

function quokkaField(panel, question, alt, answer) {
  return {
    ...specimen(`field-${panel}`, 'Blood cells', question, alt, answer,
      'P. A. Martínez-Pérez, T. H. Hyndman and P. A. Fleming', 'BY 4.0'),
    source: 'https://doi.org/10.1371/journal.pone.0239060.g001',
    modification: 'Cropped from Figure 1'
  };
}

// Locations are percentages of the displayed photo, measured from the top left.
const plateletField = {
  ...specimen(136997705, 'Blood cells', 'Select every numbered location that contains a platelet.',
    'Blood film with a large lobed white cell and several small purple bodies among pink discs.',
    'Locations 1, 3 and 5 contain platelets. Each is a small purple fragment, much smaller than the surrounding erythrocytes. Location 2 marks a leukocyte and location 4 marks a red cell.',
    'Ajay Kumar Chaurasiya', 'BY-SA 4.0'),
  format: 'Select locations',
  targets: [
    { x: 9.7, y: 10.6, clue: 'Small purple dot between red cells', correct: true },
    { x: 46, y: 40, clue: 'Large cell with a lobed nucleus' },
    { x: 10.4, y: 45.3, clue: 'Small round purple body in a clear space', correct: true },
    { x: 46.8, y: 65.6, clue: 'Pink disc with central pallor' },
    { x: 87.2, y: 74, clue: 'Small purple body just left of a red cell', correct: true }
  ]
};

const overlappingPlatelet = {
  ...specimen(112700252, 'Blood cells', 'Select the location where a platelet lies over a red cell.',
    'Close-up with pink red cells and two smaller purple structures, one free and one over a disc.',
    'Location 2. The granular purple body sits within the outline of a pink erythrocyte. Compare it with the free platelet at location 1. The overlap can make a platelet look like an inclusion in the red cell.',
    'Mikael Häggström', 'CC0'),
  format: 'Select location',
  targets: [
    { x: 14, y: 19, clue: 'Purple body against a white background' },
    { x: 51, y: 54, clue: 'Granular purple body against a pink disc', correct: true },
    { x: 79, y: 23, clue: 'Pale centre of a pink disc' }
  ]
};

export const specimens = [
  quokkaField(4, 'Classify the two adjacent white cells in this quokka smear. Which feature do they share?',
    'Two purple cells have round, dark nuclei and little visible cytoplasm.',
    'Lymphocytes. Both have a dense round nucleus occupying most of the cell. Compare the narrow cytoplasmic rim with the broader grey cytoplasm of a monocyte.'),
  plateletField,
  quokkaField(5, 'Identify the large leukocyte in the centre of this quokka field. What distinguishes it from a small lymphocyte?',
    'The large central cell has an indented purple nucleus and abundant pale blue-grey cytoplasm.',
    'Monocyte. Its folded nucleus has looser chromatin, and the broad rim of grey-blue cytoplasm is visible around it.'),
  quokkaField(3, 'Which granulocyte is centred above the scale bar in this quokka smear?',
    'The cell contains numerous deeply purple granules that obscure much of its nucleus.',
    'Basophil. The deep blue-purple granules stand out across the cell. Eosinophil granules in this species stain pink to red.'),
  overlappingPlatelet,
  quokkaField(1, 'Identify the central leukocyte in this quokka blood smear. Trace the nucleus before you answer.',
    'A pale cell among pink red cells has several dark nuclear lobes connected by narrow bridges.',
    'Segmented neutrophil. The dark lobes belong to a single nucleus and are linked by thin strands.'),
  quokkaField(2, 'Which leukocyte is in the centre of this quokka smear? Which feature helps when another granulocyte also has a lobed nucleus?',
    'The cell has purple nuclear lobes and pink-red granules across the cytoplasm.',
    'Eosinophil. Its pink-red cytoplasmic granules are the strongest clue here. Both eosinophils and mature neutrophils can have lobed nuclei.'),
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
  const source = card.source ?? `https://commons.wikimedia.org/?curid=${card.id}`;
  const license = card.license === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' :
    `https://creativecommons.org/licenses/${terms}/${version}/`;
  return `<small>Photo by ${card.author} · <a href="${source}">Original photograph</a> · <a href="${license}">${card.license === 'CC0' ? 'CC0' : 'CC ' + card.license}</a>${card.modification ? ' · ' + card.modification : ''}</small>`;
}
