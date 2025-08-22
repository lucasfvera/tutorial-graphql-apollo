import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.js";
// mocked db
import db from "./_db.js";

const resolvers = {
    Query: {
        games() {
            return db.games;
        },
        game(_, args) {
            const gameId = args.id;
            return db.games.find((game) => game.id === gameId);
        },
        authors() {
            return db.authors;
        },
        author(_, args) {
            const authorId = args.id;
            return db.authors.find((author) => author.id === authorId);
        },
        reviews() {
            return db.reviews;
        },
        // Allowed arguments: parent query, args, context
        review(_, args) {
            const reviewId = args.id;
            return db.reviews.find((review) => review.id === reviewId);
        },
    },
    // We define how to run Game query nested in the original Query
    Game: {
        // parent: value returned by the previous resolver
        reviews(parent) {
            // The Game object
            return db.reviews.filter((r) => r.game_id === parent.id);
        },
    },
    Author: {
        // parent: value returned by the previous resolver
        reviews(parent) {
            // The Author object
            return db.reviews.filter((r) => r.author_id === parent.id);
        },
    },
    Review: {
        author(parent) {
            return db.authors.find((a) => a.id === parent.author_id);
        },
        game(parent) {
            return db.games.find((g) => g.id === parent.game_id);
        },
    },
    Mutation: {
        deleteGame(_, args) {
            db.games = db.games.filter((g) => g.id !== args.id);

            return db.games;
        },
        addGame(_, args) {
            const game = {
                ...args.game,
                // Awful way of defining an id
                id: Math.floor(Math.random() * 10000).toString(),
            };

            db.games.push(game);
            return game;
        },
        updateGame(_, args) {
            db.games = db.games.map((g) => {
                if (g.id === args.id) {
                    return { ...g, ...args.edits };
                }
                return g;
            });

            return db.games.find((g) => g.id === args.id);
        },
    },
};

// The ApolloServer constructor requires two parameters: your schema
// definition and your set of resolvers.
const server = new ApolloServer({
    typeDefs,
    resolvers,
});
// Passing an ApolloServer instance to the `startStandaloneServer` function:
//  1. creates an Express app
//  2. installs your ApolloServer instance as middleware
//  3. prepares your app to handle incoming requests
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});
console.log(`🚀  Server ready at: ${url}`);
