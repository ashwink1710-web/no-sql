export type User = {
    id: string;
    name: string;
    email: string;
    password: string;
};

export type Movie = {
    id: string;
    title: string;
    genre: string;
    releaseDate: Date;
};

export interface Recommendation {
    movieId: string;
    userId: string;
    score: number;
}

export interface Analytics {
    userId: string;
    movieId: string;
    watchTime: number;
    rating: number;
}