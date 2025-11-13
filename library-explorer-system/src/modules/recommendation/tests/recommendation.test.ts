import { Recommender } from '../engine/recommender';

describe('Recommender', () => {
    let recommender: Recommender;

    beforeEach(() => {
        recommender = new Recommender();
    });

    test('should recommend movies based on user preferences', () => {
        const userPreferences = { genre: 'Action', minRating: 4 };
        const recommendations = recommender.recommendMovies(userPreferences);
        expect(recommendations).toBeDefined();
        expect(recommendations.length).toBeGreaterThan(0);
    });

    test('should return an empty array if no movies match the criteria', () => {
        const userPreferences = { genre: 'NonexistentGenre', minRating: 5 };
        const recommendations = recommender.recommendMovies(userPreferences);
        expect(recommendations).toEqual([]);
    });

    test('should get recommendations for a specific user', () => {
        const userId = '12345';
        const recommendations = recommender.getRecommendations(userId);
        expect(recommendations).toBeDefined();
        expect(recommendations.length).toBeGreaterThan(0);
    });

    test('should return an empty array for a user with no recommendations', () => {
        const userId = '67890'; // Assuming this user has no recommendations
        const recommendations = recommender.getRecommendations(userId);
        expect(recommendations).toEqual([]);
    });
});