import { gql } from "@apollo/client";

export const GET_CHARACTERS = gql`
  query Results($page: Int) {
    characters(page: $page) {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        status
        image
      }
    }
  }
`;

export const GET_CHARACTER = gql`
  query Character($characterId: ID!) {
    character(id: $characterId) {
      name
      species
      status
      origin {
        name
      }
    }
  }
`;