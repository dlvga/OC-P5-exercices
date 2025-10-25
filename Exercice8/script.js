//Votre code ici
function add(a, b) {
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);

  // Vérification si les deux conversions sont bien des nombres
  if (isNaN(num1) || isNaN(num2)) {
    throw new Error(
      "Les deux arguments doivent être des nombres ou des chaînes représentant des nombres."
    );
  }

  return num1 + num2;
}

 export default add;
