// Allowed types: int, boolean, String, Float, ID (unique graphql type)

export const typeDefs = `#graphql
    type Game {
        id: ID!
        title: String!
        platform: [String!]!
        # The reviews can be null (we don't have the ! at the end)
        reviews: [Review!]
    }
    type Review {
        id: ID!
        rating: Int!
        content: String!
        # How to relate data graphs
        game: Game!
        author: Author!
    }
    type Author {
        id: ID!
        name: String!
        verified: Boolean!
        reviews: [Review!]
    }
    # Entry point to the graph
    type Query {
        reviews: [Review]
        review(id: ID!): Review
        games: [Game]
        game(id: ID!): Game
        authors: [Author]
        author(id: ID!): Author
    }
    type Mutation {
        addGame(game: AddGameInput): Game
        # We define that we respond with the updated list of games (without the one just deleted)
        deleteGame(id: ID!): [Game]
        updateGame(id: ID!, edits: EditGameInput!): Game
    }
    input AddGameInput {
        title: String!
        platform: [String!]!
    }
    # We remove the required fields
    input EditGameInput {
        title: String
        platform: [String!]
    }
`;
