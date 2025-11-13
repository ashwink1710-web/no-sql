import express from 'express';
import { setUserRoutes } from './modules/user-management/routes/userRoutes';
import { setMovieRoutes } from './modules/movie-database/routes/movieRoutes';
import { setRecommendationRoutes } from './modules/recommendation/routes/recommendationRoutes';
import { setAnalyticsRoutes } from './modules/analytics/routes/analyticsRoutes';
import { config } from './config';

const app = express();
const PORT = config.port || 3000;

app.use(express.json());

setUserRoutes(app);
setMovieRoutes(app);
setRecommendationRoutes(app);
setAnalyticsRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});