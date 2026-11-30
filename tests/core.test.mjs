import assert from "node:assert/strict";
import test from "node:test";

import {
  ANIMALS,
  buildResult,
  comparisonFor,
  formatCount,
  normalizeInput,
  selectAnimal,
  validateInput,
} from "../site/core.js";

test("imperial and metric measurements normalize equivalently", () => {
  const metric = normalizeInput({ units: "metric", weight: "68.0388555", heightCm: "170.18" });
  const imperial = normalizeInput({ units: "imperial", weight: "150", heightFeet: "5", heightInches: "7" });
  assert.ok(Math.abs(metric.weightKg - imperial.weightKg) < 0.00001);
  assert.ok(Math.abs(metric.heightCm - imperial.heightCm) < 0.00001);
});

test("validates canonical boundaries and imperial inch shape", () => {
  assert.equal(validateInput({ units: "metric", weight: 10, heightCm: 60 }).valid, true);
  assert.equal(validateInput({ units: "metric", weight: 500, heightCm: 260 }).valid, true);
  assert.deepEqual(
    Object.keys(validateInput({ units: "metric", weight: 9, heightCm: 261 }).errors).sort(),
    ["height", "weight"],
  );
  assert.match(
    validateInput({ units: "imperial", weight: 150, heightFeet: 5, heightInches: 12 }).errors.height,
    /0 through 11\.9/,
  );
});

test("rejects blank and non-numeric input", () => {
  const result = validateInput({ units: "imperial", weight: "", heightFeet: "", heightInches: "" });
  assert.equal(result.valid, false);
  assert.ok(result.errors.weight);
  assert.ok(result.errors.height);
});

test("formats playful counts without false precision", () => {
  assert.equal(formatCount(31.42), "31");
  assert.equal(formatCount(4.24), "4.2");
  assert.equal(formatCount(4.3), "4.3");
  assert.equal(formatCount(1.26), "1.3");
  assert.equal(formatCount(1.02), "1");
});

test("comparison arithmetic uses the animal reference measurement", () => {
  const rabbit = ANIMALS.find((animal) => animal.id === "rabbit");
  const result = comparisonFor(10, rabbit, "weight");
  assert.equal(result.ratio, 5);
  assert.match(result.text, /5 European rabbits/);
});

test("red panda comparison uses Smithsonian body length without counting the tail", () => {
  const redPanda = ANIMALS.find((animal) => animal.id === "red-panda");
  assert.equal(redPanda.massKg, 5.65);
  assert.equal(redPanda.sizeCm, 59.25);
  assert.match(redPanda.sizePhrase, /stacked nose-to-rump by body length \(tails not included\)/);
  assert.match(redPanda.fact, /56–62\.5 cm.*37–47\.2 cm.*3\.6–7\.7 kg/);
  const james = normalizeInput({
    units: "imperial",
    weight: 200,
    heightFeet: 8,
    heightInches: 3,
  });
  const comparison = comparisonFor(james.heightCm, redPanda, "height");
  assert.equal(comparison.count, "4.2");
  assert.match(comparison.text, /4\.2 red pandas stacked nose-to-rump.*tails not included/);
  assert.doesNotMatch(comparison.text, /nose-to-tail/);
});

test("every height comparison explicitly describes a stacked measurement", () => {
  for (const animal of ANIMALS) {
    assert.match(animal.sizePhrase, /^stacked /, `${animal.id} clearly describes stacking`);
  }
  const penguin = ANIMALS.find((animal) => animal.id === "emperor-penguin");
  const alpaca = ANIMALS.find((animal) => animal.id === "alpaca");
  assert.match(comparisonFor(233, penguin, "height").text, /stacked foot-to-head by standing height/);
  assert.match(comparisonFor(237.5, alpaca, "height").text, /stacked hoof-to-shoulder by standing height/);
});

test("expanded comparison pool includes sourced animals across a useful size range", () => {
  for (const id of [
    "chinchilla",
    "pallas-cat",
    "koala",
    "wombat",
    "ring-tailed-lemur",
    "green-iguana",
    "striped-skunk",
    "raccoon",
    "meerkat",
    "binturong",
  ]) {
    const animal = ANIMALS.find((candidate) => candidate.id === id);
    assert.ok(animal, `${id} is present`);
    assert.ok(animal.massKg > 0);
    assert.ok(animal.sizeCm > 0);
    assert.match(animal.source, /^https:\/\//);
    assert.ok(animal.fact.length > 20);
  }
  assert.equal(ANIMALS.length, 19);
});

test("ordinary measurements can reach the new animals instead of only the five nearest", () => {
  const seen = new Set();
  for (let index = 0; index < 200; index += 1) {
    const random = () => index / 200;
    seen.add(selectAnimal(70, "weight", random).id);
    seen.add(selectAnimal(175, "height", random).id);
  }
  for (const id of [
    "ring-tailed-lemur",
    "green-iguana",
    "striped-skunk",
    "raccoon",
    "meerkat",
    "binturong",
    "capybara",
    "giant-panda",
  ]) {
    assert.ok(seen.has(id), `${id} is reachable for ordinary measurements`);
  }
});

test("animal choice is bounded, randomizable, and honors exclusions", () => {
  const first = selectAnimal(70, "weight", () => 0);
  const last = selectAnimal(70, "weight", () => 0.999999);
  assert.notEqual(first.id, last.id);
  assert.notEqual(selectAnimal(180, "height", () => 0, first.id).id, first.id);
});

test("result never exposes BMI or a BMI category", () => {
  const result = buildResult({ weightKg: 70, heightCm: 175 }, "prefer-not-to-say", () => 0.2);
  assert.equal("bmi" in result, false);
  assert.equal("category" in result, false);
  assert.doesNotMatch(JSON.stringify(result), /underweight|overweight|obese/i);
});

test("female and male selections use published sex-specific animal references", () => {
  const capybara = ANIMALS.find((animal) => animal.id === "capybara");
  const femaleCapybara = comparisonFor(62, capybara, "weight", "female");
  const maleCapybara = comparisonFor(62, capybara, "weight", "male");
  const generalCapybara = comparisonFor(62, capybara, "weight");
  assert.equal(femaleCapybara.count, "1");
  assert.equal(maleCapybara.count, "1.1");
  assert.equal(generalCapybara.count, "1.2");
  assert.match(femaleCapybara.measurementNote, /published adult female average/);
  assert.match(femaleCapybara.measurementSource, /biotaneotropica/);

  const quokka = ANIMALS.find((animal) => animal.id === "quokka");
  assert.equal(comparisonFor(93.6, quokka, "height", "female").count, "2");
  assert.equal(comparisonFor(93.6, quokka, "height", "male").count, "1.9");

  const seaOtter = ANIMALS.find((animal) => animal.id === "sea-otter");
  const maleOtter = comparisonFor(135, seaOtter, "height", "male");
  assert.equal(maleOtter.count, "1");
  assert.match(maleOtter.measurementNote, /midpoint.*adult male range/);
  assert.match(maleOtter.measurementSource, /animaldiversity/);
});

test("result building carries the selected sex into animal comparisons", () => {
  let capybaraResult;
  for (let index = 0; index < 100 && !capybaraResult; index += 1) {
    const result = buildResult({ weightKg: 62, heightCm: 175 }, "female", () => index / 100);
    if (result.weight.animal.id === "capybara") capybaraResult = result;
  }
  assert.ok(capybaraResult, "capybara remains reachable");
  assert.equal(capybaraResult.weight.count, "1");
  assert.match(capybaraResult.weight.measurementNote, /adult female average/);
});

test("other sex responses retain the general species reference", () => {
  const capybara = ANIMALS.find((animal) => animal.id === "capybara");
  const general = comparisonFor(62, capybara, "weight");
  for (const sex of ["intersex", "self-described", "prefer-not-to-say", ""]) {
    const comparison = comparisonFor(62, capybara, "weight", sex);
    assert.equal(comparison.ratio, general.ratio);
    assert.equal(comparison.measurementNote, "");
    assert.equal(comparison.measurementSource, "");
  }
});
