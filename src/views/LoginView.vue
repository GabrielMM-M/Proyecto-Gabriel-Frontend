<script setup lang="ts">
import {ref} from "vue";
import { useAuthStore }from "@/stores/index";

const usuario = ref("");
const clave = ref ("");
const error = ref(false);

function onSubmit(){
    const authStore = useAuthStore();
    authStore.login(usuario.value, clave.value).catch(()=> error.value=true );
}
</script>

<template>
<div class="login">
    <h1 class="tille"> Iniciar Sesión </h1>
    <form class="form"   @submit.prevent="onSubmit">
        <label class="form-label">Usuario:</label>
        <input v-model="usuario" type="text" class="form-input" placeholder="Usuario"></input>

         <label class="form-label">Contraseña:</label>
        <input v-model="clave" type="password" class="form-input" placeholder="Contraseña"></input>

        <p v-if="error" class="text-danger">Usuario y/o Contraseña incorrectos</p>
        <input   type="submit" class="form-submit" value="Ingresar"></input>
    </form>

</div>
</template>

<style>
</style> 