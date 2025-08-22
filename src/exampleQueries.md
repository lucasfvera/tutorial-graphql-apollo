In localhost you have a playground to run queries against the server.



```js
// Get all games with those specific fields
query GamesQuery {
  games {
    title,
    platform
  }
}

// Get a single review with that id and only those fields
query ReviewQuery($id: ID!) {
  review(id: $id) {
    content,
    rating
  }
}

```

For mutating data we create the `type Mutation` in the defs and then the query is a `mutation`

```js
mutation AddMutation($game: AddGameInput!){
  addGame(game: $game){
    id,
    title,
    platform
  }
}
```