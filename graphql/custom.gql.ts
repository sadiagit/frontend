export default `
directive @cacheControl(maxAge: Int) on FIELD_DEFINITION | OBJECT

type Todo @cacheControl(maxAge: 240) {
    todo_id: String!    
    title: String!
    completed: Boolean!
    description: String!
    created_at: String!
    updated_at: String!
}`