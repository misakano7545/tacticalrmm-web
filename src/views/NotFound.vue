<template>
  <div class="fixed-center text-center">
    <p class="text-faded">
      {{ $t("Sorry, nothing here...") }}
      <strong>(404)</strong>
    </p>
    <q-btn color="secondary" style="width: 200px" @click="$router.push('/')">
      {{ $t("Go back") }}
    </q-btn>
  </div>
</template>

<script>
export default {
  name: "NotFound",
};
</script>
