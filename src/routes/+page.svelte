<script>
	// Importiert die Funktion add aus calc.js
	import { add } from '#lib/calc.js';
 
	// Speichert die zwei eingegebenen Zahlen und das Ergebnis
	let number1 = $state('');
	let number2 = $state('');
	let result = $state('');
 
	// Wird ausgeführt, wenn der Benutzer auf den Button klickt
	function calculate() {
		// Wandelt die Eingaben in Zahlen um und addiert sie
		result = add(Number(number1), Number(number2));
	}
</script>
 
<h1>Calculator</h1>
 
<!-- Eingabefeld für die erste Zahl -->
<input type="number" aria-label="Erste Zahl" bind:value={number1} />
 
<!-- Eingabefeld für die zweite Zahl -->
<input type="number" aria-label="Zweite Zahl" bind:value={number2} />
 
<!-- Führt die Funktion calculate aus -->
<button onclick={calculate}>Calc Addieren</button>
 
<!-- Zeigt das Ergebnis an -->
<p>{result}</p>