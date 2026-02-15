<template>
  <div id="card-container">
    <div class="card" v-for="(card, index) in quizData" :key="index">
      <div class="card-img">
        <img :src="card.image" alt="" />
      </div>
      <p class="card-description">{{ card.name }}</p>
      <span>{{ card.description }}</span>
      <button
        @click="$router.push({ name: 'Quizedata', params: { id: card.id } })"
      >
        Start
      </button>
    </div>
  </div>
</template>

<script>
import sourceData from "/quizData.json";
export default {
  name: "QuizCard",
  data() {
    return {
      // Fetching quiz data from the JSON file
      quizData: sourceData,
    };
  },
  methods: {
    // Method to handle button click
    startQuiz() {
      console.log(this.quizData);
    },
  },
};
</script>

<style lang="scss" scoped>
#card-container {
  width: 100%;
  height: 100%;
  background-color: #000;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  grid-gap: 2rem;
  padding: 2rem 4rem;
  .card {
    background-color: rgb(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
    align-items: flex-start;

    .card-img {
      width: 100%;
      height: 30vh;
      border-radius: 8px;
      img {
        border-radius: 0.4rem 0.4rem 0rem 0rem;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    .card-description {
      background-color: #1a1a1a;
      font-size: 1.1rem;
      color: rgb(255, 255, 255, 0.4);
      font-weight: 500;
    }
    button {
      // width: 100%;
      padding: 0.5rem;
      border: none;
      border-radius: 0.4rem;
      background-color: #452a70;
      font-size: 1rem;
      transition: all 0.3s ease;

      &:hover {
        background-color: #5a3686;
        transform: translateY(-2px);
      }
    }
  }
}
</style>
