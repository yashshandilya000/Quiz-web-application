# Quiz Game - AI Coding Assistant Instructions

## Project Overview
This is a Vue 3 + Vite quiz application with dynamic programming language quizzes. The app features animated transitions, interactive quiz gameplay, and a modular component structure.

## Architecture & Data Flow

### Core Data Structure
- **Central Data**: All quiz content lives in `/quizData.json` at project root (not in src/)
- **JSON Schema**: Each quiz has `{id, name, title, description, image, questions[]}` where questions contain `{id, question, options[], correctAnswer, explanation}`
- **Data Access**: Import as `import quizData from "/quizData.json"` (note the leading slash)

### Routing Pattern
```javascript
// Router.js uses dynamic parameters for quiz selection
"/quiz-cards/:id" → QuizPage.vue (receives quiz ID as route param)
```

### Component Hierarchy
```
App.vue
├── pages/index.vue (layout wrapper with Header)
│   ├── pages/homePages/Introduction.vue (home content)
│   └── pages/quiz/index.vue (quiz listing page)
│       └── pages/quiz/card.vue (quiz card grid)
└── pages/quiz/QuizPage.vue (main quiz gameplay)
```

## Development Patterns

### Vue Component Structure
- **Script Style**: Uses Options API (not Composition API or `<script setup>`)
- **Data Filtering**: Common pattern is computed properties that filter main data array by route params:
  ```javascript
  computed: {
    filterQuiz() {
      return this.Data.filter(item => item.id == this.$route.params.id);
    }
  }
  ```

### Styling Architecture
- **SCSS Setup**: Global SCSS auto-imported via Vite config (`main.scss` + `placehoder.scss`)
- **Scoped Styles**: Each component uses `<style lang="scss" scoped>`
- **Design System**: Gradient backgrounds (`linear-gradient(135deg, #667eea 0%, #764ba2 100%)`), glass morphism effects (`backdrop-filter: blur(10px)`)
- **Utility Mixins**: Available globally via `@mixin center` and `@mixin boilercode($width, $height, $justify, $flex)`

### Animation Patterns
- **Vue Transitions**: Uses named transitions (`<transition name="slide">`, `<transition name="fade">`)
- **CSS Animations**: Extensive keyframe animations for UI feedback (pulse, bounce, ripple, celebration)
- **Staggered Animations**: Options animate with CSS custom properties for delay (`--delay: index * 0.1 + 's'`)

## Key Development Workflows

### Local Development
```bash
npm run dev    # Start Vite dev server
npm run build  # Production build
npm run preview # Preview production build
```

### Adding New Quiz Categories
1. Add new quiz object to `/quizData.json` with unique `id`
2. Follow existing schema: ensure `correctAnswer` uses 0-based index
3. Cards auto-populate from JSON data in `card.vue`

### Component Data Binding
- **Quiz Selection**: Route params drive data filtering (`this.$route.params.id`)
- **State Management**: Local component state for quiz progress (`questionIndex`, `answer`, `showAnswer`)
- **Navigation**: Programmatic routing with `this.$router.push({name: 'Quizedata', params: {id}})`

## Critical Integration Points

### JSON Data Import
- Always import from project root: `"/quizData.json"` (not relative paths)
- Data structure is fixed - changing schema requires updating all consuming components

### Router Configuration
- Uses `createWebHistory` for clean URLs
- Dynamic routes require exact parameter names (`id` parameter specifically)
- Lazy loading with `() => import()` syntax for all routes

### Styling Dependencies
- SCSS preprocessor with auto-imports configured in `vite.config.js`
- Global font imports from Google Fonts in `main.scss`
- Placeholder selectors (`%reset-anchor-typo`) for consistent styling

## Component-Specific Patterns

### QuizPage.vue
- Filters quiz data by route ID: `this.Data.filter(item => item.id == this.$route.params.id)`
- Manages question navigation with `questionIndex` state
- Answer validation compares selected index to `correctAnswer` property
- Uses v-for with quiz array even for single quiz (consistent pattern)

### card.vue
- Grid layout with CSS Grid (`grid-template-columns: repeat(auto-fill, minmax(350px, 1fr))`)
- Direct routing to quiz page: `$router.push({name: 'Quizedata', params: {id: card.id}})`

## Common Gotchas
- Quiz data import path must include leading slash
- Route parameter is string, quiz IDs are numbers (use `==` not `===` for comparison)
- SCSS mixins are globally available but must be referenced correctly
- Animation delays use CSS custom properties, not JavaScript timing
