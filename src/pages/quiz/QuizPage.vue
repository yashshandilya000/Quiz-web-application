<template>
  <div class="quiz-container" v-for="i in filterQuiz" :key="i.id">
    <div class="quiz-header">
      <div class="header-content">
        <div class="quiz-title">{{ i.title }}</div>
        <div class="quiz-description">{{ i.description }}</div>
      </div>
      <div class="totalQuestion">
        {{ questionIndex + 1 }}/{{ i.questions.length }}
      </div>
    </div>
    <div class="quiz-content">
      <div class="question-section">
        <div class="question-card">
          <div class="question-number">
            Q{{ i.questions[questionIndex].id }}
          </div>
          <h2 class="question-text">
            {{ i.questions[questionIndex].question }}
          </h2>
        </div>
      </div>

      <ul class="option-card">
        <li
          class="options-grid"
          v-for="(option, index) in i.questions[questionIndex].options"
          :key="index"
          :class="
            clickanswer
              ? index == i.questions[questionIndex].correctAnswer
                ? 'correctAnswer'
                : 'wrongAnswer'
              : ''
          "
        >
          <span
            @click="
              selectAnswer(index, i.questions[questionIndex].correctAnswer)
            "
            >{{ option }}</span
          >
        </li>
      </ul>
      <button
        @click.pre="jumpToNext"
        style="
          background-color: rgba(255, 255, 255, 0.7);
          color: black;
          padding: 0.5rem;
          margin: 0px;
          border: none;
          border-radius: 0.5rem;
        "
      >
        Go Next
      </button>
    </div>
    <div class="result">{{}}</div>
  </div>
</template>

<script>
import quizData from "/quizData.json";
import swal from "sweetalert";

export default {
  name: "QuizPage",
  props: ["language"],
  data() {
    return {
      showAnswer: false,
      Data: quizData,
      answer: null,
      questionIndex: 0,
      clickanswer: false,
      correctQuiz: 0,
      incorrectQuiz: 0,
    };
  },
  computed: {
    filterQuiz() {
      return this.Data.filter((romi) => {
        if (romi.id == this.$route.params.id) {
          return romi;
        }
      });
    },
    // createQuestion() {
    //   console.log(this.learn[this.questionIndex].questions, "learn");
    //   this.learn.questions[this.questionIndex];
    // },
  },
  methods: {
    selectAnswer(index, correctAnswer) {
      this.answer = index;
      this.clickanswer = true;
      if (this.answer === correctAnswer) {
        this.correctQuiz += 1;
        swal({
          title: "Correct!",
          text: "Your click option is right !",
          icon: "success",
        });

        console.log(this.correctQuiz);
      } else {
        // swal({
        //   title: "Incorrect!",
        //   text: "your click option is wrong ! ",
        //   icon: "warning",
        // });
        return;
        // alert("Wrong Answer! The correct answer is: " + correctAnswer);
      }
    },
    jumpToNext() {
      console.log("jump to next");
      if (this.questionIndex == this.filterQuiz[0].questions.length - 1) {
        return this.showResult();
      } else {
        this.questionIndex++;
        this.clickanswer = false;
        console.log(this.questionIndex);
      }
    },
    showResult() {
      this.incorrectQuiz = 5 - this.correctQuiz;
      this.$swal(
        "total Correct Quiz ",
        this.correctQuiz,
        "and Incorrect Quiz",

        this.incorrectQuiz
      );
    },
  },
};
</script>

<style lang="scss" scoped>
// Main container
.quiz-container {
  width: 100%;
  height: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
}

// Header section
.quiz-header {
  max-width: 800px;
  margin: 0 auto 3rem;
  text-align: center;

  .header-content {
    margin-bottom: 2rem;

    .quiz-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: white;
      margin-bottom: 0.5rem;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .quiz-description {
      font-size: 1.2rem;
      color: rgba(255, 255, 255, 0.9);
      margin: 0;
    }
  }
}
// Quiz content
.quiz-content {
  max-width: 800px;
  margin: 0 auto;

  margin-bottom: 3rem;
}

// Question section
.question-section {
  .question-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 1rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: start;
    gap: 2rem;

    .question-number {
      display: inline-block;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 25px;
      font-weight: 600;
      font-size: 0.9rem;
      margin-bottom: 0rem;
    }

    .question-text {
      font-size: 1.5rem;
      font-weight: 600;
      color: #2d3748;
      line-height: 1.4;
      margin: 0;
    }
  }
}

// Options section
.options-section {
  margin-bottom: 3rem;
}

li {
  list-style-type: disc;
}
.options-grid {
  background: rgba(244, 231, 231, 0.9);
  width: 100%;
  // display: grid;
  gap: 1rem;
  padding: 1rem;
  border-radius: 10px;
  // grid-template-rows: repeat(4, 1fr);
  a {
    text-decoration: none;
  }
}
.correctAnswer {
  background-color: rgb(97, 219, 97);
}
.wrongAnswer {
  background-color: rgb(246, 55, 55);
}
span {
  color: #000;
}

.option-enter-active {
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  transition-delay: var(--delay);
}

.option-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.9);
}

.option-card {
  // background: rgba(244, 231, 231, 0.9);
  border: 2px solid transparent;
  border-radius: 15px;
  padding: 1.5rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  position: relative;
  overflow: hidden;
  .options-grid {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    color: #2d3748;
  }
  a {
    color: #2d3748;
    transition: color 0.3s ease;
  }
}
// Results section
.result-enter-active {
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.result-enter-from {
  opacity: 0;
  transform: scale(0.8) translateY(50px);
}

// Responsive design
@media (max-width: 768px) {
  .quiz-container {
    padding: 1rem;
  }

  .quiz-header .header-content .quiz-title {
    font-size: 2rem;
  }

  .question-card {
    padding: 2rem 1.5rem;

    .question-text {
      font-size: 1.3rem;
    }
  }

  .option-card {
    padding: 1.2rem;

    .option-text {
      font-size: 1rem;
    }
  }

  .quiz-result {
    padding: 2rem 1.5rem;
  }

  .result-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
