<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title @click="$router.push('/')">Vue 2 Todo App</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn text @click="$router.push('/')"><v-icon>mdi-home</v-icon></v-btn>
      <v-btn text @click="$router.push('/todos')"><v-icon left>mdi-format-list-bulleted</v-icon></v-btn>
      <v-btn text @click="$router.push('/details')"><v-icon left>mdi-file-document-outline</v-icon></v-btn>
    </v-app-bar>

    <v-main>
      <v-container class="mt-5">
        <router-view></router-view>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>

export default {
  name: "App"
};
</script>

<style>
</style>