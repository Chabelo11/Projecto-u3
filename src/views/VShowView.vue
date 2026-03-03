<template>
  <div>
    <h1>Directiva v-show</h1>
    <p>
      <strong>v-show</strong> controla la visibilidad de un elemento usando CSS
      (<code>display: none</code>), pero el elemento <strong>siempre existe en el DOM</strong>.
      Es preferible a <em>v-if</em> cuando el contenido se alterna con frecuencia,
      ya que evita destruir y recrear el nodo.
    </p>

    <h2>Ejemplo interactivo</h2>
    <button @click="visible = !visible">
      {{ visible ? 'Ocultar' : 'Mostrar' }} información
    </button>

    <div class="result-box" v-show="visible">
      <p>📌 Este cuadro usa <strong>v-show</strong>.</p>
      <p>Aunque hagas clic en "Ocultar", el elemento sigue en el DOM;
         solo se agrega <code>display:none</code> al estilo.</p>
    </div>

    <h2>Diferencia clave con v-if</h2>
    <p>Abre las DevTools del navegador y observa el elemento: con <em>v-show</em>
       siempre aparece en el HTML, solo cambia su estilo. Con <em>v-if</em>
       desaparece completamente del árbol.</p>

    <h2>Código fuente</h2>
    <pre>
&lt;button @click="visible = !visible"&gt;Toggle&lt;/button&gt;

&lt;div v-show="visible"&gt;
  Este contenido se oculta con CSS, no se destruye.
&lt;/div&gt;

&lt;script setup&gt;
import { ref } from 'vue'
const visible = ref(true)
&lt;/script&gt;</pre>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const visible = ref(true)
</script>
