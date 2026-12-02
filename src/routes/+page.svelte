<script>
import { add } from '../lib/calc.js';

	let number1 = $state('');
	let number2 = $state('');
	let result = $state('');

	function calculate() {
		result = add(Number(number1), Number(number2));
	}
</script>

<h1>Calculator</h1>

<input type="number" bind:value={number1} />

<input type="number" bind:value={number2} />

<button onclick={calculate}>Calc Addieren</button>

<p>{result}</p>