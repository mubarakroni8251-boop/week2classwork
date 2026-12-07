
const members = 10;
const PaymentperWeek = 5000;
let totalPot = 0;

for (let week = 1; week <= members; week++) {
  let collectingMember = week;
  
  console.log(`Week ${week}: Member ${collectingMember} collects.`);
  totalPot += (members * PaymentperWeek);
}

console.log(`Total pot: ₦${totalPot}`);