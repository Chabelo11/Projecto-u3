<template>
  <div>
    <h1>Directiva v-bind:key (o :key)</h1>
    <p>
      Cuando se usa <strong>v-for</strong>, Vue necesita identificar de manera
      única cada nodo para actualizar el DOM eficientemente. El atributo
      <code>:key</code> (abreviatura de <code>v-bind:key</code>) cumple esa función.
      Debe ser un valor <strong>único e inmutable</strong> por ítem, generalmente el ID.
    </p>

    <p>
      Sin <code>:key</code> Vue reutiliza elementos por posición, lo que puede
      causar errores visuales al agregar, eliminar o reordenar ítems. Con
      <code>:key</code>, Vue rastrea cada nodo por su identificador y aplica
      únicamente los cambios necesarios.
    </p>

    <h2>Demostración: Agregar y eliminar tareas</h2>
    <div style="display:flex;gap:0.5rem;margin-bottom:1rem;flex-wrap:wrap">
      <input v-model="nuevaTarea" placeholder="Nueva tarea..."
             style="padding:0.4rem 0.8rem;border:1px solid #cbd5e0;border-radius:8px;flex:1;min-width:160px"
             @keyup.enter="agregar" />
      <button @click="agregar">Agregar</button>
    </div>

    <ul class="result-box" style="padding-left:1.5rem;min-height:3rem">
      <li v-for="tarea in tareas" :key="tarea.id"
          style="display:flex;align-items:center;gap:0.5rem;margin:0.4rem 0">
        <span>{{ tarea.texto }}</span>
        <button @click="eliminar(tarea.id)"
                style="background:#e53e3e;padding:0.2rem 0.6rem;font-size:0.8rem">✕</button>
      </li>
      <li v-if="tareas.length === 0" style="color:#a0aec0">No hay tareas aún.</li>
    </ul>

    <h2>Código fuente</h2>
    <pre v-pre>
&lt;!-- :key usa el ID único de cada tarea --&gt;
&lt;li v-for="tarea in tareas" :key="tarea.id"&gt;
  {{ tarea.texto }}
  &lt;button @click="eliminar(tarea.id)"&gt;✕&lt;/button&gt;
&lt;/li&gt;

import { ref } from 'vue'

let nextId = 1

const tareas = ref([
  { id: nextId++, texto: 'Leer documentación de Vue' },
  { id: nextId++, texto: 'Crear componentes' }
])

const nuevaTarea = ref('')

function agregar() {
  if (nuevaTarea.value.trim()) {
    tareas.value.push({ id: nextId++, texto: nuevaTarea.value.trim() })
    nuevaTarea.value = ''
  }
}

function eliminar(id) {
  tareas.value = tareas.value.filter(t => t.id !== id)
}
</pre>
  </div>
</template>

<script setup>
import { ref } from 'vue'
let nextId = 3
const tareas = ref([
  { id: 1, texto: 'Leer documentación de Vue' },
  { id: 2, texto: 'Crear componentes' },
])
const nuevaTarea = ref('')

function agregar() {
  if (nuevaTarea.value.trim()) {
    tareas.value.push({ id: nextId++, texto: nuevaTarea.value.trim() })
    nuevaTarea.value = ''
  }
}
function eliminar(id) {
  tareas.value = tareas.value.filter(t => t.id !== id)
}
</script>
