<template>
  <nav>
    <div id="Logo"><span>Quiz</span>mania</div>
    <div id="Center_nav">
      <a href="">Home</a><a href="">Quizs</a><a href="">About us</a>
    </div>
    <div id="Center_nav"><a href="">Login</a><a href="">Signup</a></div>
  </nav>
</template>
<script>
export default {};
</script>
<style lang="scss" scoped>
@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Italiana&family=Manrope:wght@200..800&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Raleway:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap");
nav {
  background-color: #000;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0.7rem 2rem;
  border-bottom: 1px solid rgb(255, 255, 255, 0.2);
}

#Logo {
  // font-family: "Italiana", sans-serif;
  font-size: 1.9vw;
  font-weight: bold;
  span {
    color: #f9ee7a;
    font-family: "Italiana", sans-serif;
  }
}

#Center_nav {
  display: flex;
  gap: 3.5rem;
  font-size: 1.1vw;
  a {
    @extend %reset-anchor-typo;
  }
}
</style>
