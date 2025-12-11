# UI Age-Friendliness Questionnaire System

This is a Nuxt 3 application designed to survey elderly users about UI age-friendliness.

## Features

- **Survey Interface**: Displays images or HTML pages for evaluation.
- **Question Types**: Star rating, Multiple choice, Boolean (Yes/No).
- **Configuration**: Questions are defined in `assets/questions.json`.
- **Resources**: Images and HTML files are stored in `public/resources`.
- **Data Collection**: Collects user info (age, gender, UA) and answers.
- **Backend**: Saves submissions to JSON files and maintains aggregated statistics.
- **Admin Dashboard**: View survey results at `/admin`.

## Setup

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open http://localhost:3000

## Configuration

### Modifying Questions

Edit `assets/questions.json`.
Format:
```json
[
  {
    "id": 1,
    "type": "rating", // 'rating', 'choice', 'boolean'
    "resourceType": "image", // 'image', 'html'
    "resourcePath": "/resources/images/your-image.jpg",
    "question": "Your question text",
    "options": ["A", "B"] // For 'choice' type
  }
]
```

### Adding Resources

- Place images in `public/resources/images/`
- Place HTML files in `public/resources/html/`

## Admin

Access `/admin` to view the results.

## Data Storage

- Individual submissions: `data/submissions/`
- Aggregated stats: `data/stats.json`

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
