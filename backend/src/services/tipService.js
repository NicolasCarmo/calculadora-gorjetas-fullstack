function roundToTwo(value) {
  return Number(value.toFixed(2));
}

function calculateTip(billAmount, tipPercentage, peopleCount) {
  const parsedBillAmount = Number(billAmount);
  const parsedTipPercentage = Number(tipPercentage);
  const parsedPeopleCount = Number(peopleCount);

  if (!parsedBillAmount || parsedBillAmount <= 0) {
    throw new Error("O valor da conta deve ser maior que zero");
  }

  if (parsedTipPercentage < 0) {
    throw new Error("A porcentagem da gorjeta não pode ser negativa");
  }

  if (!parsedPeopleCount || parsedPeopleCount <= 0) {
    throw new Error("A quantidade de pessoas deve ser maior que zero");
  }

  const tipAmount = parsedBillAmount * (parsedTipPercentage / 100);
  const totalAmount = parsedBillAmount + tipAmount;
  const amountPerPerson = totalAmount / parsedPeopleCount;

  return {
    billAmount: roundToTwo(parsedBillAmount),
    tipPercentage: roundToTwo(parsedTipPercentage),
    peopleCount: parsedPeopleCount,
    tipAmount: roundToTwo(tipAmount),
    totalAmount: roundToTwo(totalAmount),
    amountPerPerson: roundToTwo(amountPerPerson)
  };
}

module.exports = {
  calculateTip
};