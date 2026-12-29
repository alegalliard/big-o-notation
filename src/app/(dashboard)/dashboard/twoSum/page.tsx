import CodeBlock from '@/app/components/CodeBlock';
import { FileWarningIcon, LucideMessageCircleWarning } from 'lucide-react';
import Link from 'next/link';

export default function TwoSum() {
  return (
    <>
      <header className="flex content-center">
        <h1 className="grow">Two Sum</h1>
        <Link href={'/dashboard'}>voltar</Link>
      </header>
      <small>
        Exercício originalmente publicado no{' '}
        <a
          href="https://leetcode.com/problems/two-sum/description/?envType=study-plan-v2&envId=top-interview-150"
          target="_blank"
        >
          Leetcode
        </a>
      </small>
      <p>Você recebe um array de números inteiros nums e um número inteiro target (valor-alvo).</p>
      <p>Retorne os índices dos dois números cuja soma seja igual a target.</p>
      <p>
        Você pode assumir que cada entrada possui exatamente uma solução e que não é permitido
        utilizar o mesmo elemento duas vezes.
      </p>
      <p>Você pode retornar a resposta em qualquer ordem.</p>
      <p>Pontos importantes para interpretar o enunciado</p>
      <ul>
        <li>- Indices: você deve retornar as posições dos elementos no array, não seus valores.</li>
        <li>
          - Exactly one solution: existe exatamente um par de elementos que satisfaz a condição.
        </li>
        <li>
          - Same element twice: você não pode utilizar o mesmo índice duas vezes, mas pode utilizar
          elementos de valores iguais em índices diferentes.
        </li>
        <li>
          - Any order: tanto [0, 1] quanto [1, 0] são respostas válidas para o mesmo par de índices.
        </li>
      </ul>

      <hr />

      <h2>Minha solução</h2>
      <p>
        Resolvi com força bruta usando 2 <code>for</code> aninhados, com o primeiro ponteiro pegando
        o índice <code>0</code> (i) e o segundo apontando pro índice <code>1</code> (j). Assim, cada
        i executa uma iteração para os elementos j seguintes e confere se a soma é igual o target.
      </p>
      <pre>
        <code>
          {`function twoSum(nums: number[], target: number): number[] {
    for(let i = 0; i < nums.length; i++) {
        for(let x = i+1; x < nums.length; x++) {
            if(nums[x] === target - nums[i]) {
                return [i, x];
            } 
        }
    }
    return [];
}; `}
        </code>
      </pre>
      <p>
        Ou seja, se o array nums fosse {`[1,5,7,9]`}, a sequência de execução seria... <br />1 + 5{' '}
        <br />1 + 7 <br />1 + 9 <br />5 + 7 <br />
        etc... <br />E se o target fosse 14, eu retornaria os índices das posições 1 e 3
        (correspondentes a 5 + 7).
      </p>

      <h3>Análise de complexidade</h3>
      <p>
        <strong>Tempo:</strong> O(n²) <br />O array é percorrido 2x. Para cada ponteiro,
      </p>

      <CodeBlock
        lang="typescript"
        code={`for (let i = 0; i < nums.length; i++) { //aqui já é um O(n) de tempo
  for (let j = i + 1; j < nums.length; j++) { // adiciona outro O(n) de tempo, por isso fica O(n²) 
  }
}`}
      />

      <p>
        <strong>Espaço: O(1)</strong> <br />
        Não depende do tamanho do array input, então ele só usa o tempo constante.
      </p>

      <p className="text-green-600">
        Ou seja, essa solução tem um trade-off entre complexidade de tempo e complexidade de espaço.
      </p>

      <p>
        Não é possível afirmar que a força bruta necessariamente será mais rápida para entradas
        pequenas. E sim que ela pode ser suficientemente eficiente para atender aos requisitos do
        negócio.
      </p>

      <p>
        Essa solução é vantajosa quando...: <br />- O tamanho da entrada é pequeno; <br />- Há
        restrições severas na memória; <br />- A simplicidadade da implementação é prioritária; - O
        custo computacional adicional é aceitável.
      </p>

      <h3>Outros cenários práticos</h3>
      <p>
        - Front-end Detectar: interseções entre poucos elementos gráficos em um canvas; <br />-
        E-commerce Encontrar dois produtos de uma pequena seleção que correspondam a um orçamento.{' '}
        <br />- Back-end Comparar pares de registros dentro de um lote pequeno e limitado. <br />-
        Agenda Identificar conflitos entre os compromissos de um único dia.
      </p>

      <p className="text-green-600">
        <LucideMessageCircleWarning />
        Importante: otimizar um algoritmo e escolher a solução mais adequada para um problema são
        competências diferentes.
      </p>

      <h3>Questões matemáticas</h3>
      <p>
        A complexidade de tempo do algoritmo cresce quadraticamente em relação ao tamanho da
        entrada, pois analisando como a quantidade de operações cresce em função da quantidade de
        elementos {`(n)`}.
      </p>

      <table>
        <thead>
          <tr>
            <th>Tamanho da entrada (n)</th>
            <th>Máximo de comparações</th>
            <th>
              Ex de soma <sup>*</sup>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10</td>
            <td>45</td>
            <td>9+8+7+6+5+4+3+2+1</td>
          </tr>
          <tr>
            <td>20</td>
            <td>190</td>
            <td>189+188+(...)+2+1</td>
          </tr>
          <tr>
            <td>40</td>
            <td>780</td>
            <td></td>
          </tr>
        </tbody>
      </table>

      <p>
        Matematicamente, a quantidade de comparações em cada iteração é: <em>n-i-1</em>
      </p>

      <p>
        <sup>*</sup> um elemento não pode formar um par consigo mesmo, por isso a contagem começa no
        tamanho do array - 1. na primeira iteração, tem 10 elementos, mas um deles já foi escolhido.
        Portanto, restam apenas 9 para comparação.
      </p>

      <h4>Entrevistas</h4>

      <p>
        <strong>Explicando isso em inglês:</strong> The brute-force approach is less time-efficient
        because it has a quuadratic time complexity of O(n²). However, it is more space-efficient
        because it requires only O(1) auxiliary space. Using a hash map improves time complexity to
        O(n) on average, at the cost of O(n) additional space. Thos os a classic time-space
        trade-off. <br />
        Although the brute-force approach has a quadratic time complexity, it can be a reasonable
        choice when the input size is small and bounded. In such scenarios, its constant auxiliary
        space complexity and implementation simplicity may outweigh the benefits of a more complex
        optimization.
      </p>
    </>
  );
}
