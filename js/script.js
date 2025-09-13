function multiplicar() {
  // Obtenemos los valores de los inputs
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;

  // Convertimos a número
  n1 = parseFloat(n1);
  n2 = parseFloat(n2);

  // Calculamos el resultado
  let resultado = n1 * n2;

  // Mostramos en la página
  document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
