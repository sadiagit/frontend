import gql from 'graphql-tag';
import todoTypeDefs from './custom.gql';
import queryTypeDefs from './query';

const typeDefs = gql`
    ${todoTypeDefs}
    type Query {
        ${queryTypeDefs}
    }
`;
export { typeDefs };