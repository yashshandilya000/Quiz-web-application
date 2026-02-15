<template>
  <div id="Intro-container">
    <div class="left">
      <h1>Welcome to the amazing popular <span>Quiz</span> game</h1>
      <p>Test your knowledge and have fun!</p>
      <button @click="$router.push('/quiz-cards')">Start Quiz</button>
    </div>
    <div class="right">
      <img
        src="https://static.vecteezy.com/system/resources/previews/003/206/208/original/quiz-time-neon-signs-style-text-free-vector.jpg"
        alt=""
      />
    </div>
  </div>
</template>
<script>
export default {};
</script>
<style lang="scss">
@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Italiana&family=Manrope:wght@200..800&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Raleway:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap");
#Intro-container {
  @include boilercode(100%, 100%, space-between, row);
  min-height: 100vh;
  padding: 2rem 4rem;
  background-color: #000;
}
.left {
  padding: 5rem 0rem 0rem 3rem;
  width: 40%;
  display: flex;
  flex-direction: column;
  gap: 1.9rem;
  align-items: flex-start;
  h1 {
    font-size: 4vw;
    line-height: 1.2;
  }
  span {
    font-family: "Italiana", sans-serif;
    color: #f9ee7a;
  }

  p {
    font-size: 1.5vw;
    line-height: 1.2;
  }
  button {
    font-size: 1.2vw;
    padding: 0.7vw;
    outline: none;
    border: 2px solid #fff;
    border-radius: 1.2vw;
    background-color: #452a70;
  }
}
.right {
  width: 40%;
  display: flex;
  justify-content: center;
  align-items: center;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
