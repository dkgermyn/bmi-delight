export const LIMITS = Object.freeze({
  minWeightKg: 10,
  maxWeightKg: 500,
  minHeightCm: 60,
  maxHeightCm: 260,
});

export const ANIMALS = Object.freeze([
  {
    id: "rabbit",
    name: "European rabbit",
    plural: "European rabbits",
    massKg: 2,
    sizeCm: 44,
    sizePhrase: "stacked nose-to-rump by body length",
    fact: "European rabbits are the ancestors of every domestic rabbit breed.",
    source: "https://animaldiversity.org/accounts/Oryctolagus_cuniculus/",
    sourceName: "Animal Diversity Web",
  },
  {
    id: "fennec",
    name: "fennec fox",
    plural: "fennec foxes",
    massKg: 1.15,
    sizeCm: 38.1,
    sizePhrase: "stacked nose-to-rump by body length (tails not included)",
    fact: "Their enormous ears release heat and can hear prey moving under desert sand.",
    source: "https://nationalzoo.si.edu/animals/fennec-fox",
    sourceName: "Smithsonian's National Zoo",
  },
  {
    id: "quokka",
    name: "quokka",
    plural: "quokkas",
    massKg: 3.45,
    sizeCm: 47,
    sizePhrase: "stacked nose-to-rump by head-and-body length",
    fact: "Quokkas can climb trees and live in places with remarkably little fresh water.",
    source: "https://perthzoo.wa.gov.au/data/animals/quokka",
    sourceName: "Perth Zoo",
    sexMeasurements: {
      female: {
        massKg: {
          value: 2.9,
          basis: "average",
          source: "https://www.agriculture.gov.au/sites/default/files/documents/survey-guidelines-mammals.pdf",
          sourceName: "Australian Government",
        },
        sizeCm: {
          value: 46.8,
          basis: "average",
          source: "https://www.parliament.wa.gov.au/publications/tabledpapers.nsf/displaypaper/4112317c1d0d6d1fc7cdfec5482589d5000998b5/$file/tp-2317.pdf",
          sourceName: "Government of Western Australia",
        },
      },
      male: {
        massKg: {
          value: 3.6,
          basis: "average",
          source: "https://www.agriculture.gov.au/sites/default/files/documents/survey-guidelines-mammals.pdf",
          sourceName: "Australian Government",
        },
        sizeCm: {
          value: 48.7,
          basis: "average",
          source: "https://www.parliament.wa.gov.au/publications/tabledpapers.nsf/displaypaper/4112317c1d0d6d1fc7cdfec5482589d5000998b5/$file/tp-2317.pdf",
          sourceName: "Government of Western Australia",
        },
      },
    },
  },
  {
    id: "ring-tailed-lemur",
    name: "ring-tailed lemur",
    plural: "ring-tailed lemurs",
    massKg: 2.2,
    sizeCm: 42.5,
    sizePhrase: "stacked nose-to-rump by body length (tails not included)",
    fact: "Ring-tailed lemurs rub scent onto their tails and waft it at rivals in dramatic “stink battles.”",
    source: "https://animaldiversity.org/accounts/Lemur_catta/",
    sourceName: "Animal Diversity Web",
  },
  {
    id: "meerkat",
    name: "meerkat",
    plural: "meerkats",
    massKg: 0.725,
    sizeCm: 26.7,
    sizePhrase: "stacked nose-to-rump by head-to-rump length (tails not included)",
    fact: "Meerkat mobs rotate sentinel duty while the rest of the group forages.",
    source: "https://animaldiversity.org/accounts/Suricata_suricatta/",
    sourceName: "Animal Diversity Web",
  },
  {
    id: "striped-skunk",
    name: "striped skunk",
    plural: "striped skunks",
    massKg: 3.5,
    sizeCm: 64,
    sizePhrase: "stacked nose-to-tail by total length",
    fact: "A striped skunk can accurately spray its defensive musk as far as 6 metres.",
    source: "https://animaldiversity.org/accounts/Mephitis_mephitis/",
    sourceName: "Animal Diversity Web",
  },
  {
    id: "raccoon",
    name: "raccoon",
    plural: "raccoons",
    massKg: 10.5,
    sizeCm: 30,
    sizePhrase: "stacked paw-to-shoulder by standing height",
    fact: "Raccoons have highly dexterous front paws and have been known to open locks and trash cans.",
    source: "https://animals.sandiegozoo.org/animals/raccoon",
    sourceName: "San Diego Zoo Wildlife Alliance",
  },
  {
    id: "green-iguana",
    name: "green iguana",
    plural: "green iguanas",
    massKg: 6,
    sizeCm: 175,
    sizePhrase: "stacked nose-to-tail by total length",
    fact: "A green iguana has a light-sensing parietal eye on top of its head that helps detect shadows from above.",
    source: "https://animaldiversity.org/accounts/Iguana_iguana/",
    sourceName: "Animal Diversity Web",
  },
  {
    id: "binturong",
    name: "binturong",
    plural: "binturongs",
    massKg: 14.5,
    sizeCm: 78,
    sizePhrase: "stacked nose-to-rump by body length (prehensile tails not included)",
    fact: "Binturongs smell like buttered popcorn because their scent contains the same aroma compound.",
    source: "https://nationalzoo.si.edu/animals/binturong",
    sourceName: "Smithsonian's National Zoo",
  },
  {
    id: "red-panda",
    name: "red panda",
    plural: "red pandas",
    massKg: 5.65,
    sizeCm: 59.25,
    sizePhrase: "stacked nose-to-rump by body length (tails not included)",
    fact: "Adults are 56–62.5 cm long before their 37–47.2 cm tails are counted, and weigh 3.6–7.7 kg.",
    source: "https://nationalzoo.si.edu/animals/red-panda",
    sourceName: "Smithsonian's National Zoo",
  },
  {
    id: "chinchilla",
    name: "chinchilla",
    plural: "chinchillas",
    massKg: 0.68,
    sizeCm: 23,
    sizePhrase: "stacked nose-to-rump by body length (fluffy tails not included)",
    fact: "A chinchilla can release a clump of fur if a predator grabs it—a defense called a fur slip.",
    source: "https://animals.sandiegozoo.org/animals/chinchilla",
    sourceName: "San Diego Zoo Wildlife Alliance",
  },
  {
    id: "pallas-cat",
    name: "Pallas's cat",
    plural: "Pallas's cats",
    massKg: 3.4,
    sizeCm: 56,
    sizePhrase: "stacked nose-to-rump by body length (tails not included)",
    fact: "Their round ears sit low on their heads, helping them peek over rocks while keeping their ears hidden.",
    source: "https://nationalzoo.si.edu/animals/pallas-cat",
    sourceName: "Smithsonian's National Zoo",
  },
  {
    id: "koala",
    name: "koala",
    plural: "koalas",
    massKg: 10,
    sizeCm: 70,
    sizePhrase: "stacked nose-to-rump by head-and-body length",
    fact: "Koalas can sleep 18 to 22 hours a day to conserve energy.",
    source: "https://animals.sandiegozoo.org/animals/koala",
    sourceName: "San Diego Zoo Wildlife Alliance",
  },
  {
    id: "wombat",
    name: "common wombat",
    plural: "common wombats",
    massKg: 32.5,
    sizeCm: 76,
    sizePhrase: "stacked nose-to-rump by body length",
    fact: "A wombat can take up to 14 days to completely digest one meal.",
    source: "https://animals.sandiegozoo.org/animals/wombat",
    sourceName: "San Diego Zoo Wildlife Alliance",
  },
  {
    id: "sea-otter",
    name: "sea otter",
    plural: "sea otters",
    massKg: 27.5,
    sizeCm: 120,
    sizePhrase: "stacked nose-to-tail by total length",
    fact: "Sea otters can have more than a million hairs in a single square inch of fur.",
    source: "https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/sea-otter",
    sourceName: "Monterey Bay Aquarium",
    sexMeasurements: {
      female: {
        massKg: {
          value: 20,
          basis: "average",
          source: "https://animaldiversity.org/accounts/Enhydra_lutris/",
          sourceName: "Animal Diversity Web",
        },
        sizeCm: {
          value: 120,
          basis: "range midpoint",
          source: "https://animaldiversity.org/accounts/Enhydra_lutris/",
          sourceName: "Animal Diversity Web",
        },
      },
      male: {
        massKg: {
          value: 29,
          basis: "average",
          source: "https://animaldiversity.org/accounts/Enhydra_lutris/",
          sourceName: "Animal Diversity Web",
        },
        sizeCm: {
          value: 135,
          basis: "range midpoint",
          source: "https://animaldiversity.org/accounts/Enhydra_lutris/",
          sourceName: "Animal Diversity Web",
        },
      },
    },
  },
  {
    id: "emperor-penguin",
    name: "emperor penguin",
    plural: "emperor penguins",
    massKg: 35,
    sizeCm: 116.5,
    sizePhrase: "stacked foot-to-head by standing height",
    fact: "Emperor penguins are the largest penguins and can stand more than a metre tall.",
    source: "https://animaldiversity.org/accounts/Aptenodytes_forsteri/",
    sourceName: "Animal Diversity Web",
  },
  {
    id: "capybara",
    name: "capybara",
    plural: "capybaras",
    massKg: 53,
    sizeCm: 115,
    sizePhrase: "stacked nose-to-rump by body length",
    fact: "Capybaras can stay underwater for up to five minutes when hiding from danger.",
    source: "https://animals.sandiegozoo.org/animals/capybara",
    sourceName: "San Diego Zoo Wildlife Alliance",
    sexMeasurements: {
      female: {
        massKg: {
          value: 62,
          basis: "average",
          source: "https://www.biotaneotropica.org.br/BN/article/view/110",
          sourceName: "Biota Neotropica",
        },
      },
      male: {
        massKg: {
          value: 54.1,
          basis: "average",
          source: "https://www.biotaneotropica.org.br/BN/article/view/110",
          sourceName: "Biota Neotropica",
        },
      },
    },
  },
  {
    id: "alpaca",
    name: "alpaca",
    plural: "alpacas",
    massKg: 67.5,
    sizeCm: 95,
    sizePhrase: "stacked hoof-to-shoulder by standing height",
    fact: "Alpacas communicate with gentle hums as well as ear, tail, and neck movements.",
    source: "https://nationalzoo.si.edu/animals/alpaca",
    sourceName: "Smithsonian's National Zoo",
  },
  {
    id: "giant-panda",
    name: "giant panda",
    plural: "giant pandas",
    massKg: 108.5,
    sizeCm: 150,
    sizePhrase: "stacked nose-to-rump by body length",
    fact: "Giant pandas can chirp, honk, bleat, chomp, and bark to communicate.",
    source: "https://nationalzoo.si.edu/animals/giant-panda",
    sourceName: "Smithsonian's National Zoo",
  },
]);

const AFFIRMATIONS = Object.freeze({
  neutral: [
    "You make the world more wonderfully you-shaped.",
    "You are already worthy of kindness, exactly as you are.",
    "Your curiosity looks excellent on you.",
    "You bring something irreplaceable to every room you enter.",
    "You deserve the same gentleness you give to others.",
    "No number could summarize your sparkle.",
  ],
  warm: [
    "You are a whole constellation of excellent qualities.",
    "You have impeccable taste in tiny delightful facts.",
    "The world is better with your particular kind of magic in it.",
  ],
});

function numberOrNaN(value) {
  if (value === "" || value === null || value === undefined) return Number.NaN;
  return Number(value);
}

export function normalizeInput(input) {
  const weight = numberOrNaN(input.weight);
  if (input.units === "metric") {
    return { weightKg: weight, heightCm: numberOrNaN(input.heightCm) };
  }

  const feet = numberOrNaN(input.heightFeet);
  const inches = numberOrNaN(input.heightInches);
  return {
    weightKg: weight * 0.45359237,
    heightCm: (feet * 12 + inches) * 2.54,
  };
}

export function validateInput(input) {
  const errors = {};
  const normalized = normalizeInput(input);

  if (!Number.isFinite(normalized.weightKg)) {
    errors.weight = "Enter your weight so the animals know how many friends to bring.";
  } else if (
    normalized.weightKg < LIMITS.minWeightKg ||
    normalized.weightKg > LIMITS.maxWeightKg
  ) {
    errors.weight = input.units === "metric"
      ? "Enter a weight from 10 to 500 kg."
      : "Enter a weight from 22.1 to 1,102 lb.";
  }

  if (input.units === "imperial") {
    const feet = numberOrNaN(input.heightFeet);
    const inches = numberOrNaN(input.heightInches);
    if (!Number.isInteger(feet) || !Number.isFinite(inches)) {
      errors.height = "Enter both feet and inches.";
    } else if (inches < 0 || inches >= 12) {
      errors.height = "Use 0 through 11.9 inches; add another foot at 12.";
    }
  }

  if (!errors.height && !Number.isFinite(normalized.heightCm)) {
    errors.height = "Enter your height so the animals can line up properly.";
  } else if (
    !errors.height &&
    (normalized.heightCm < LIMITS.minHeightCm || normalized.heightCm > LIMITS.maxHeightCm)
  ) {
    errors.height = input.units === "metric"
      ? "Enter a height from 60 to 260 cm."
      : "Enter a height from about 2 ft to 8 ft 6 in.";
  }

  return { valid: Object.keys(errors).length === 0, errors, normalized };
}

export function formatCount(value) {
  if (Math.abs(value - 1) < 0.05) return "1";
  if (value >= 20) return String(Math.round(value));
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function choose(items, random) {
  return items[Math.min(items.length - 1, Math.floor(random() * items.length))];
}

function measurementFor(animal, dimension, sex) {
  const key = dimension === "weight" ? "massKg" : "sizeCm";
  const sexMeasurement = (sex === "female" || sex === "male")
    ? animal.sexMeasurements?.[sex]?.[key]
    : null;
  if (!sexMeasurement) {
    return { value: animal[key], sexSpecific: false };
  }
  const description = sexMeasurement.basis === "range midpoint"
    ? `the midpoint of a published adult ${sex} range`
    : `a published adult ${sex} average`;
  return {
    ...sexMeasurement,
    description,
    sexSpecific: true,
  };
}

export function selectAnimal(
  value,
  dimension,
  random = Math.random,
  excludedId = null,
  sex = "",
) {
  const [minimumRatio, maximumRatio] = dimension === "weight" ? [0.5, 40] : [0.75, 8];
  const available = ANIMALS
    .filter((animal) => animal.id !== excludedId)
    .filter((animal) => {
      const ratio = value / measurementFor(animal, dimension, sex).value;
      return ratio >= minimumRatio && ratio <= maximumRatio;
    });

  if (available.length > 0) return choose(available, random);

  const closest = ANIMALS
    .filter((animal) => animal.id !== excludedId)
    .sort((a, b) => (
      Math.abs(Math.log(value / measurementFor(a, dimension, sex).value))
      - Math.abs(Math.log(value / measurementFor(b, dimension, sex).value))
    ));
  return choose(closest.slice(0, 5), random);
}

export function comparisonFor(value, animal, dimension, sex = "") {
  const measurement = measurementFor(animal, dimension, sex);
  const ratio = value / measurement.value;
  const count = formatCount(ratio);
  const creature = Math.abs(ratio - 1) < 0.05 ? animal.name : animal.plural;
  const text = dimension === "weight"
    ? `You weigh about as much as ${count} ${creature}.`
    : `Your height is about the same as ${count} ${creature} ${animal.sizePhrase}.`;
  return {
    ratio,
    count,
    text,
    measurementNote: measurement.sexSpecific
      ? `Uses ${measurement.description} for this species.`
      : "",
    measurementSource: measurement.source ?? "",
    measurementSourceName: measurement.sourceName ?? "",
  };
}

export function buildResult(normalized, sex = "", random = Math.random) {
  const pool = sex && sex !== "prefer-not-to-say"
    ? [...AFFIRMATIONS.neutral, ...AFFIRMATIONS.warm]
    : AFFIRMATIONS.neutral;
  const weightAnimal = selectAnimal(normalized.weightKg, "weight", random, null, sex);
  const heightAnimal = selectAnimal(normalized.heightCm, "height", random, weightAnimal.id, sex);
  return {
    affirmation: choose(pool, random),
    weight: {
      animal: weightAnimal,
      ...comparisonFor(normalized.weightKg, weightAnimal, "weight", sex),
    },
    height: {
      animal: heightAnimal,
      ...comparisonFor(normalized.heightCm, heightAnimal, "height", sex),
    },
  };
}
