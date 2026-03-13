// 1. Kurs ma'lumotlari (1 dollarga nisbatan)
const rates = {
  USD: 1,
  UZS: 12650,
  EUR: 0.92,
  RUB: 91.5
};

// 2. Konvertatsiya funksiyasi
function convert(amount, fromCurrency, toCurrency) {
  // Avval hamma narsani USD ga o'tkazamiz, keyin maqsadli valyutaga
  const inUsd = amount / rates[fromCurrency];
  const result = inUsd * rates[toCurrency];
  
  return result.toFixed(2); // Verguldan keyin 2 ta raqam
}

// 3. Turli xil amallarni bajarib ko'ramiz
const sumInUzs = 500000;
const toUsd = convert(sumInUzs, "UZS", "USD");
const toEur = convert(100, "USD", "EUR");

// 4. Natijalarni chiroyli chiqarish
console.log(`${sumInUzs} so'm = ${toUsd} dollar`);
console.log(`100 dollar = ${toEur} evro`);

// 5. Dinamik xabar yaratish
const report = `Hozirgi kurs bo'yicha 1 RUB = ${convert(1, "RUB", "UZS")} UZS`;
console.log(report);
