<template>
  <div>
    <h1>Directiva v-for</h1>
    <p>
      <strong>v-for</strong> itera sobre un arreglo (u objeto) y renderiza
      un elemento por cada ítem. La sintaxis es
      <code>v-for="item in lista"</code>. También se puede acceder al índice:
      <code>v-for="(item, index) in lista"</code>.
    </p>

    <h2>Ejemplo: Lista de frutas</h2>
    <ul class="result-box" style="padding-left:1.5rem">
      <li v-for="(fruta, index) in frutas" :key="fruta.id">
        {{ index + 1 }}. {{ fruta.emoji }} {{ fruta.nombre }}
      </li>
    </ul>

    <h2>Ejemplo: Tabla de estudiantes</h2>
    <div class="result-box" style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:0.9rem">
        <thead>
          <tr style="background:#1a56db;color:#fff">
            <th style="padding:0.5rem">#</th>
            <th style="padding:0.5rem">Nombre</th>
            <th style="padding:0.5rem">Nota</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(est, i) in estudiantes" :key="est.id"
              :style="{ background: i % 2 === 0 ? '#f7fafc' : '#fff' }">
            <td style="padding:0.4rem 0.5rem;text-align:center">{{ i + 1 }}</td>
            <td style="padding:0.4rem 0.5rem">{{ est.nombre }}</td>
            <td style="padding:0.4rem 0.5rem;text-align:center">{{ est.nota }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Código fuente</h2>
    <pre v-pre>
&lt;li v-for="(fruta, index) in frutas" :key="fruta.id"&gt;
  {{ index + 1 }}. {{ fruta.nombre }}
&lt;/li&gt;

const frutas = [
  { id: 1, nombre: 'Manzana', emoji: '🍎' },
  { id: 2, nombre: 'Banana',  emoji: '🍌' }
]
</pre>
  </div>
</template>

<script setup>
const frutas = [
  { id: 1, nombre: 'Manzana', emoji: '🍎' },
  { id: 2, nombre: 'Banana',  emoji: '🍌' },
  { id: 3, nombre: 'Naranja', emoji: '🍊' },
  { id: 4, nombre: 'Uva',     emoji: '🍇' },
  { id: 5, nombre: 'Fresa',   emoji: '🍓' },
]

const estudiantes = [
  { id: 1, nombre: 'Ana López',    nota: 95 },
  { id: 2, nombre: 'Carlos Ruiz',  nota: 82 },
  { id: 3, nombre: 'María Torres', nota: 78 },
  { id: 4, nombre: 'Luis Gómez',   nota: 91 },
]
</script>
