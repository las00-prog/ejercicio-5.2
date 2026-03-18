
        function Maxim(num1, num2) {
            if (num1 > num2) {
                return num1;
            } else if (num2 > num1) {
                return num2;
            } else {
                return 3; 
            }
        }

        function Init_Maxim() {
            const num1 = parseFloat(document.getElementById("num1").value);
            const num2 = parseFloat(document.getElementById("num2").value);
            const resultado = document.getElementById("resultado");
            

            const mayor = Maxim(num1, num2);

            if (mayor ===3 ) {
                resultado.innerHTML= `Los dos números son iguales`;
            } else {
                resultado.innerHTML= ` El mayor es: ${mayor}`;
            }
        }