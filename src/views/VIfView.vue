<template>
  <div>
    <h1>Directiva v-if / v-else-if / v-else</h1>
    <p>
      <strong>v-if</strong> renderiza condicionalmente un elemento en el DOM.
      Si la condición es <em>false</em>, el elemento <strong>no existe</strong> en el árbol DOM.
      Se puede encadenar con <strong>v-else-if</strong> y <strong>v-else</strong>
      para crear ramas de decisión, igual que un if-else clásico.
    </p>

    <h2>Ejemplo interactivo</h2>
    <p>Selecciona tu calificación:</p>
    <button @click="nota = 90">Nota: 90 (A)</button>
    <button @click="nota = 75">Nota: 75 (B)</button>
    <button @click="nota = 60">Nota: 60 (C)</button>
    <button @click="nota = 40">Nota: 40 (Reprobado)</button>

    <div class="result-box">
      <p v-if="nota >= 90">🏆 Calificación: <strong>A – Excelente</strong></p>
      <p v-else-if="nota >= 80">🎉 Calificación: <strong>B – Muy bien</strong></p>
      <p v-else-if="nota >= 70">✅ Calificación: <strong>C – Bien</strong></p>
      <p v-else-if="nota >= 60">⚠️  Calificación: <strong>D – Suficiente</strong></p>
      <p v-else>❌ Calificación: <strong>Reprobado</strong></p>
      <p style="color:#888;font-size:0.85rem">Nota actual: {{ nota }}</p>
    </div>

    <h2>Código fuente</h2>
    <pre>
&lt;p v-if="nota &gt;= 90"&gt;A – Excelente&lt;/p&gt;
&lt;p v-else-if="nota &gt;= 80"&gt;B – Muy bien&lt;/p&gt;
&lt;p v-else-if="nota &gt;= 70"&gt;C – Bien&lt;/p&gt;
&lt;p v-else-if="nota &gt;= 60"&gt;D – Suficiente&lt;/p&gt;
&lt;p v-else&gt;Reprobado&lt;/p&gt;</pre>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const nota = ref(90)
</script>
