<template>
  <div>
    <h2>Quiz Page</h2>
    <card />
  </div>
</template>
<script>
import card from "./card.vue";
export default {
  components: {
    card,
  },
};
</script>
<style lang="scss" scoped>
div {
  background-color: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 1rem 2rem;
}
h2 {
  color: blue;
  font-size: 2rem;
}
</style>
