const xicaras = Number(process.argv[2]);
const po = xicaras * 10;
const agua = xicaras * 150;

console.log(`Pó: ${po}g, água: ${agua} ml`);

if (xicaras > 12) {
  console.log("limite é 12 xicaras");
  return;
}

if (xicaras < 6) {
  console.log("passa uma");
} else {
  console.log("passa duas");
}
